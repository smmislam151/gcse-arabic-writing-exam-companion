/* ============================================================================
   Google Sign-In (GIS OAuth 2.0) & Private Google Drive appDataFolder Sync
   Site: Pearson Edexcel GCSE Arabic (1AA0) Paper 4 Writing Companion
   100% client-side, zero-backend, guest-first localStorage + smart cloud merge
   ============================================================================ */
(function () {
  "use strict";

  // Dedicated Google Cloud OAuth 2.0 Web Client ID for this site ONLY.
  // Replace with your *.apps.googleusercontent.com Client ID after Google Cloud setup.
  const GOOGLE_CLIENT_ID = "660491308481-dbqitccl7fdssahl2f01f13eplkia27m.apps.googleusercontent.com";

  const DRIVE_FILENAME = "gcse-arabic-writing-progress.json";
  const SETTINGS_KEY = "gcse-arabic-writing-settings";
  const SESSION_KEY = "gcse-arabic-writing-auth-session";
  const SYNC_EVENT = "gcse-arabic-writing-sync";
  const DEBOUNCE_MS = 1200;

  const SCOPES = [
    "openid",
    "https://www.googleapis.com/auth/userinfo.profile",
    "https://www.googleapis.com/auth/userinfo.email",
    "https://www.googleapis.com/auth/drive.appdata"
  ].join(" ");

  const PAPER_IDS = [
    "edexcel-1aa0-4h-jun26", "edexcel-1aa0-4f-jun26",
    "edexcel-1aa0-4h-jun25", "edexcel-1aa0-4f-jun25",
    "edexcel-1aa0-4h-jun24", "edexcel-1aa0-4f-jun24",
    "edexcel-1aa0-4h-jun23", "edexcel-1aa0-4f-jun23",
    "edexcel-1aa0-4h-jun22", "edexcel-1aa0-4f-jun22"
  ];

  const DEFAULT_SETTINGS = {
    theme: "light",
    tashkeel: "full",
    viewMode: "selftest",
    sidebarHidden: false,
    overviewHidden: false,
    hideMpTags: false,
    hideTranslations: false,
    hideTips: false,
    hubTier: "all"
  };

  let tokenClient = null;
  let syncTimer = null;
  let syncStatus = "idle"; // "idle" | "syncing" | "synced" | "expired" | "error"
  let dropdownOpen = false;
  let pendingReconnectAction = false;

  /* --------------------------------------------------------------------------
     1. Safe Storage Helpers & Legacy Key Migration
     -------------------------------------------------------------------------- */
  function readJSON(storage, key, fallback) {
    try {
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(storage, key, value) {
    try {
      storage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function migrateLegacySettingsOnce() {
    if (localStorage.getItem(SETTINGS_KEY)) return;
    const migrated = Object.assign({}, DEFAULT_SETTINGS);
    try {
      const hubTheme = localStorage.getItem("theme_hub");
      if (hubTheme === "dark" || hubTheme === "light") migrated.theme = hubTheme;
      for (let i = 0; i < PAPER_IDS.length; i++) {
        const pid = PAPER_IDS[i];
        const pt = localStorage.getItem("theme_" + pid);
        if (!hubTheme && (pt === "dark" || pt === "light")) migrated.theme = pt;
        const tk = localStorage.getItem("tashkeel_" + pid);
        if (tk === "full" || tk === "partial" || tk === "off") {
          migrated.tashkeel = tk;
          break;
        }
      }
      if (localStorage.getItem("arabic_sidebar_hidden") === "1") migrated.sidebarHidden = true;
      if (localStorage.getItem("arabic_overview_hidden") === "1") migrated.overviewHidden = true;
    } catch (e) {}
    writeJSON(localStorage, SETTINGS_KEY, migrated);
  }

  function sanitizeSettings(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    return {
      theme: src.theme === "dark" ? "dark" : "light",
      tashkeel: (src.tashkeel === "full" || src.tashkeel === "partial" || src.tashkeel === "off") ? src.tashkeel : "full",
      viewMode: (src.viewMode === "selftest" || src.viewMode === "practice" || src.viewMode === "review" || src.viewMode === "paper") ? src.viewMode : "selftest",
      sidebarHidden: Boolean(src.sidebarHidden),
      overviewHidden: Boolean(src.overviewHidden),
      hideMpTags: Boolean(src.hideMpTags),
      hideTranslations: Boolean(src.hideTranslations),
      hideTips: Boolean(src.hideTips),
      hubTier: (src.hubTier === "all" || src.hubTier === "higher" || src.hubTier === "foundation") ? src.hubTier : "all"
    };
  }

  function readGlobalSettings() {
    migrateLegacySettingsOnce();
    return sanitizeSettings(readJSON(localStorage, SETTINGS_KEY, DEFAULT_SETTINGS));
  }

  function writeGlobalSettings(partial, options) {
    const opts = options || {};
    const next = sanitizeSettings(Object.assign({}, readGlobalSettings(), partial || {}));
    writeJSON(localStorage, SETTINGS_KEY, next);
    if (!opts.silent) {
      scheduleSync();
    }
    return next;
  }

  /* --------------------------------------------------------------------------
     2. Unified Profile Snapshot & Smart Guest + Cloud Merge
     -------------------------------------------------------------------------- */
  function exportLocalPayload() {
    const settings = readGlobalSettings();
    const modules = {};
    for (let i = 0; i < PAPER_IDS.length; i++) {
      const pid = PAPER_IDS[i];
      const rag = readJSON(localStorage, "rag_" + pid, {});
      const work = readJSON(localStorage, "work_" + pid, {});
      const hasRag = rag && Object.keys(rag).some(k => rag[k]);
      const hasWork = work && Object.keys(work).some(k => {
        const entry = work[k];
        if (!entry) return false;
        const hasNotes = Boolean(entry.notes && entry.notes.trim());
        const hasDraft = Boolean(entry.draft && entry.draft.trim());
        const hasChecks = Boolean(entry.checks && Object.values(entry.checks).some(Boolean));
        return hasNotes || hasDraft || hasChecks;
      });
      if (hasRag || hasWork) {
        modules[pid] = {
          rag: rag || {},
          work: work || {}
        };
      }
    }
    return {
      version: 1,
      updatedAt: new Date().toISOString(),
      settings: settings,
      modules: modules
    };
  }

  function mergeModuleState(localMod, remoteMod) {
    const lRag = (localMod && localMod.rag) || {};
    const rRag = (remoteMod && remoteMod.rag) || {};
    const mergedRag = {};
    const ragKeys = new Set([...Object.keys(rRag), ...Object.keys(lRag)]);
    ragKeys.forEach(k => {
      const lv = lRag[k];
      const rv = rRag[k];
      if (lv === "red" || lv === "amber" || lv === "green") mergedRag[k] = lv;
      else if (rv === "red" || rv === "amber" || rv === "green") mergedRag[k] = rv;
    });

    const lWork = (localMod && localMod.work) || {};
    const rWork = (remoteMod && remoteMod.work) || {};
    const mergedWork = {};
    const workKeys = new Set([...Object.keys(rWork), ...Object.keys(lWork)]);
    workKeys.forEach(qId => {
      const lw = lWork[qId] || {};
      const rw = rWork[qId] || {};
      const notes = (lw.notes && lw.notes.trim()) ? lw.notes : (rw.notes || "");
      const draft = (lw.draft && lw.draft.trim()) ? lw.draft : (rw.draft || "");
      const checks = {};
      const lChecks = lw.checks || {};
      const rChecks = rw.checks || {};
      const checkKeys = new Set([...Object.keys(rChecks), ...Object.keys(lChecks)]);
      checkKeys.forEach(ci => {
        if (lChecks[ci] || rChecks[ci]) checks[ci] = true;
      });
      if (notes.trim() || draft.trim() || Object.keys(checks).length) {
        mergedWork[qId] = { notes: notes, draft: draft, checks: checks };
      }
    });

    return { rag: mergedRag, work: mergedWork };
  }

  function mergeRemoteAndLocal(remotePayload) {
    const localPayload = exportLocalPayload();
    const remote = remotePayload && typeof remotePayload === "object" ? remotePayload : null;

    // On sign-in: apply remote settings (falling back to local defaults for missing fields)
    const mergedSettings = remote && remote.settings
      ? sanitizeSettings(Object.assign({}, localPayload.settings, remote.settings))
      : localPayload.settings;

    const mergedModules = {};
    const allPids = new Set([
      ...PAPER_IDS,
      ...Object.keys(localPayload.modules || {}),
      ...Object.keys((remote && remote.modules) || {})
    ]);

    allPids.forEach(pid => {
      const merged = mergeModuleState(
        localPayload.modules && localPayload.modules[pid],
        remote && remote.modules && remote.modules[pid]
      );
      if (Object.keys(merged.rag).length || Object.keys(merged.work).length) {
        mergedModules[pid] = merged;
      }
      if (Object.keys(merged.rag).length) writeJSON(localStorage, "rag_" + pid, merged.rag);
      if (Object.keys(merged.work).length) writeJSON(localStorage, "work_" + pid, merged.work);
    });

    writeJSON(localStorage, SETTINGS_KEY, mergedSettings);

    const finalPayload = {
      version: 1,
      updatedAt: new Date().toISOString(),
      settings: mergedSettings,
      modules: mergedModules
    };

    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: finalPayload }));
    return finalPayload;
  }

  /* --------------------------------------------------------------------------
     3. Session Continuity (sessionStorage)
     -------------------------------------------------------------------------- */
  function readSession() {
    return readJSON(sessionStorage, SESSION_KEY, null);
  }

  function writeSession(data) {
    if (!data) {
      try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
      return;
    }
    writeJSON(sessionStorage, SESSION_KEY, data);
  }

  function isSessionTokenValid(sess) {
    return Boolean(sess && sess.accessToken && sess.expiresAt && Date.now() < (sess.expiresAt - 60000));
  }

  /* --------------------------------------------------------------------------
     4. Google Drive v3 appDataFolder REST API
     -------------------------------------------------------------------------- */
  async function driveFetch(url, options, accessToken) {
    const headers = Object.assign({}, (options && options.headers) || {}, {
      Authorization: "Bearer " + accessToken
    });
    const res = await fetch(url, Object.assign({}, options, { headers: headers }));
    if (res.status === 401) {
      const err = new Error("TOKEN_EXPIRED");
      err.code = "TOKEN_EXPIRED";
      throw err;
    }
    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      throw new Error("Drive API " + res.status + ": " + txt);
    }
    return res;
  }

  async function findDriveFileId(accessToken) {
    const q = encodeURIComponent("name='" + DRIVE_FILENAME + "' and trashed=false");
    const url = "https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=" + q + "&fields=files(id,modifiedTime)&pageSize=1";
    const res = await driveFetch(url, { method: "GET" }, accessToken);
    const data = await res.json();
    return data.files && data.files.length ? data.files[0].id : null;
  }

  async function readDriveFile(accessToken, fileId) {
    const url = "https://www.googleapis.com/drive/v3/files/" + encodeURIComponent(fileId) + "?alt=media";
    const res = await driveFetch(url, { method: "GET" }, accessToken);
    return res.json();
  }

  async function writeDriveFile(accessToken, existingFileId, payload) {
    const bodyStr = JSON.stringify(payload);
    if (existingFileId) {
      const url = "https://www.googleapis.com/upload/drive/v3/files/" + encodeURIComponent(existingFileId) + "?uploadType=media";
      await driveFetch(url, {
        method: "PATCH",
        headers: { "Content-Type": "application/json; charset=UTF-8" },
        body: bodyStr
      }, accessToken);
      return existingFileId;
    }

    const boundary = "gcse_arabic_boundary_" + Date.now();
    const metadata = JSON.stringify({
      name: DRIVE_FILENAME,
      parents: ["appDataFolder"]
    });
    const multipartBody =
      "--" + boundary + "\r\n" +
      "Content-Type: application/json; charset=UTF-8\r\n\r\n" +
      metadata + "\r\n" +
      "--" + boundary + "\r\n" +
      "Content-Type: application/json; charset=UTF-8\r\n\r\n" +
      bodyStr + "\r\n" +
      "--" + boundary + "--";

    const url = "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id";
    const res = await driveFetch(url, {
      method: "POST",
      headers: { "Content-Type": "multipart/related; boundary=" + boundary },
      body: multipartBody
    }, accessToken);
    const created = await res.json();
    return created.id;
  }

  async function fetchUserProfile(accessToken) {
    const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: "Bearer " + accessToken }
    });
    if (!res.ok) return { name: "Student", given_name: "Student", email: "", picture: "" };
    return res.json();
  }

  /* --------------------------------------------------------------------------
     5. Sync Orchestration & Debounced Auto-Sync
     -------------------------------------------------------------------------- */
  function formatTime(isoOrMs) {
    if (!isoOrMs) return "";
    const d = new Date(isoOrMs);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function showNotice(msg) {
    const toast = document.getElementById("toast");
    if (toast) {
      toast.textContent = msg;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2600);
    }
  }

  function scheduleSync() {
    const sess = readSession();
    if (!sess) return;
    if (!isSessionTokenValid(sess)) {
      syncStatus = "expired";
      renderAuthUI();
      return;
    }
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      syncNow();
    }, DEBOUNCE_MS);
  }

  async function syncNow() {
    clearTimeout(syncTimer);
    const sess = readSession();
    if (!sess) return;
    if (!isSessionTokenValid(sess)) {
      syncStatus = "expired";
      renderAuthUI();
      return;
    }

    syncStatus = "syncing";
    renderAuthUI();

    try {
      const payload = exportLocalPayload();
      let fileId = sess.fileId || await findDriveFileId(sess.accessToken);
      fileId = await writeDriveFile(sess.accessToken, fileId, payload);
      sess.fileId = fileId;
      sess.lastSyncedAt = Date.now();
      writeSession(sess);
      syncStatus = "synced";
      renderAuthUI();
    } catch (err) {
      if (err && err.code === "TOKEN_EXPIRED") {
        syncStatus = "expired";
      } else {
        syncStatus = "error";
        console.error("[ArabicAuthSync] Sync failed:", err);
      }
      renderAuthUI();
    }
  }

  async function handleTokenResponse(resp) {
    if (!resp || resp.error || !resp.access_token) {
      syncStatus = "error";
      renderAuthUI();
      return;
    }

    const accessToken = resp.access_token;
    const expiresInSec = Number(resp.expires_in) || 3500;
    const expiresAt = Date.now() + expiresInSec * 1000;

    syncStatus = "syncing";
    renderAuthUI();

    try {
      const existingSess = readSession();
      const profile = (existingSess && existingSess.profile && pendingReconnectAction)
        ? existingSess.profile
        : await fetchUserProfile(accessToken);

      pendingReconnectAction = false;

      let fileId = await findDriveFileId(accessToken);
      let remotePayload = null;
      if (fileId) {
        try {
          remotePayload = await readDriveFile(accessToken, fileId);
        } catch (e) {
          remotePayload = null;
        }
      }

      const merged = mergeRemoteAndLocal(remotePayload);
      fileId = await writeDriveFile(accessToken, fileId, merged);

      writeSession({
        accessToken: accessToken,
        expiresAt: expiresAt,
        profile: {
          name: profile.name || "Student",
          givenName: profile.given_name || (profile.name ? profile.name.split(" ")[0] : "Student"),
          email: profile.email || "",
          picture: profile.picture || ""
        },
        fileId: fileId,
        lastSyncedAt: Date.now()
      });

      syncStatus = "synced";
      renderAuthUI();
      showNotice("Signed in & synced with Google Drive");
    } catch (err) {
      console.error("[ArabicAuthSync] Sign-in merge failed:", err);
      syncStatus = err && err.code === "TOKEN_EXPIRED" ? "expired" : "error";
      renderAuthUI();
      showNotice("Could not sync with Google Drive — local progress is safe");
    }
  }

  function isClientIdConfigured() {
    return Boolean(
      GOOGLE_CLIENT_ID &&
      GOOGLE_CLIENT_ID.endsWith(".apps.googleusercontent.com") &&
      !GOOGLE_CLIENT_ID.startsWith("REPLACE_WITH_")
    );
  }

  function ensureTokenClient() {
    if (tokenClient) return tokenClient;
    if (!window.google || !window.google.accounts || !window.google.accounts.oauth2) {
      return null;
    }
    tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: SCOPES,
      callback: handleTokenResponse
    });
    return tokenClient;
  }

  function startSignIn(isReconnect) {
    if (!isClientIdConfigured()) {
      showNotice("Google OAuth Client ID not configured yet — see setup steps");
      return;
    }
    const client = ensureTokenClient();
    if (!client) {
      showNotice("Google Sign-In is still loading — try again in a moment");
      return;
    }
    pendingReconnectAction = Boolean(isReconnect);
    client.requestAccessToken({ prompt: isReconnect ? "" : "select_account" });
  }

  function signOutKeepLocal() {
    const sess = readSession();
    clearTimeout(syncTimer);
    if (sess && sess.accessToken && window.google && window.google.accounts && window.google.accounts.oauth2) {
      try { window.google.accounts.oauth2.revoke(sess.accessToken, function () {}); } catch (e) {}
    }
    writeSession(null);
    syncStatus = "idle";
    dropdownOpen = false;
    renderAuthUI();
    showNotice("Signed out (local copy kept on this device)");
  }

  function clearAllLocalData() {
    try {
      localStorage.removeItem(SETTINGS_KEY);
      localStorage.removeItem("theme_hub");
      localStorage.removeItem("arabic_sidebar_hidden");
      localStorage.removeItem("arabic_overview_hidden");
      for (let i = 0; i < PAPER_IDS.length; i++) {
        const pid = PAPER_IDS[i];
        localStorage.removeItem("rag_" + pid);
        localStorage.removeItem("work_" + pid);
        localStorage.removeItem("theme_" + pid);
        localStorage.removeItem("tashkeel_" + pid);
      }
    } catch (e) {}
  }

  function signOutClearSharedPC() {
    const sess = readSession();
    clearTimeout(syncTimer);
    const finish = function () {
      writeSession(null);
      clearAllLocalData();
      window.location.reload();
    };
    if (sess && sess.accessToken && window.google && window.google.accounts && window.google.accounts.oauth2) {
      try {
        window.google.accounts.oauth2.revoke(sess.accessToken, finish);
        setTimeout(finish, 600);
        return;
      } catch (e) {}
    }
    finish();
  }

  /* --------------------------------------------------------------------------
     6. Auth UI Rendering (Zero Inline Styles / Zero Inline Handlers)
     -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getInitials(name) {
    const parts = String(name || "S").trim().split(/\s+/);
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }

  function renderAuthUI() {
    const mount = document.getElementById("auth-mount");
    if (!mount) return;

    const sess = readSession();
    if (!sess) {
      mount.innerHTML =
        '<button type="button" class="btn-ghost btn-icon auth-google-btn" data-auth-action="signin" ' +
        'title="Sign in with Google to sync preferences, drafts & progress to your private Google Drive" ' +
        'aria-label="Sign in with Google">' +
          '<svg class="auth-g-icon" viewBox="0 0 24 24" aria-hidden="true">' +
            '<path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.65z"/>' +
            '<path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.88-3c-1.07.72-2.45 1.15-4.05 1.15-3.12 0-5.76-2.11-6.7-4.94H1.3v3.09A12 12 0 0 0 12 24z"/>' +
            '<path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.61H1.3a12 12 0 0 0 0 10.78l4-3.09z"/>' +
            '<path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.3 6.61l4 3.09c.94-2.83 3.58-4.94 6.7-4.94z"/>' +
          '</svg>' +
        '</button>';
      return;
    }

    const expired = syncStatus === "expired" || !isSessionTokenValid(sess);
    let pillText = "Synced";
    let pillClass = "auth-pill auth-pill-synced";
    let pillAction = "sync";

    if (syncStatus === "syncing") {
      pillText = "Syncing…";
      pillClass = "auth-pill auth-pill-syncing";
    } else if (expired) {
      pillText = "Reconnect";
      pillClass = "auth-pill auth-pill-warn";
      pillAction = "reconnect";
    } else if (syncStatus === "error") {
      pillText = "Retry Sync";
      pillClass = "auth-pill auth-pill-warn";
      pillAction = "sync";
    } else if (sess.lastSyncedAt) {
      pillText = "Synced " + formatTime(sess.lastSyncedAt);
    }

    const profile = sess.profile || { name: "Student", givenName: "Student", email: "", picture: "" };
    const avatarHTML = profile.picture
      ? '<img class="auth-avatar-img" src="' + escapeHtml(profile.picture) + '" alt="" referrerpolicy="no-referrer" />'
      : '<span class="auth-avatar-initials">' + escapeHtml(getInitials(profile.name)) + '</span>';

    const syncMenuBtn = expired
      ? '<button type="button" class="auth-menu-item" data-auth-action="reconnect">Reconnect Google Drive</button>'
      : '<button type="button" class="auth-menu-item" data-auth-action="sync">Sync to Drive Now</button>';

    mount.innerHTML =
      '<div class="auth-signed-in">' +
        '<button type="button" class="' + pillClass + '" data-auth-action="' + pillAction + '" title="Google Drive sync status">' + escapeHtml(pillText) + '</button>' +
        '<div class="auth-menu-wrap">' +
          '<button type="button" class="auth-user-btn" data-auth-action="toggle-menu" aria-expanded="' + (dropdownOpen ? "true" : "false") + '" aria-haspopup="menu">' +
            avatarHTML +
            '<span class="auth-user-name">' + escapeHtml(profile.givenName || "Student") + '</span>' +
          '</button>' +
          '<div class="auth-dropdown' + (dropdownOpen ? " open" : "") + '" role="menu">' +
            '<div class="auth-dropdown-head">' +
              '<strong>' + escapeHtml(profile.name) + '</strong>' +
              '<span>' + escapeHtml(profile.email) + '</span>' +
            '</div>' +
            syncMenuBtn +
            '<button type="button" class="auth-menu-item" data-auth-action="signout">Sign Out (Keep Local Copy)</button>' +
            '<button type="button" class="auth-menu-item auth-menu-danger" data-auth-action="signout-clear">Sign Out &amp; Clear Shared PC</button>' +
            '<a class="auth-menu-item auth-menu-link" href="privacy.html">Privacy &amp; Data Info</a>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* --------------------------------------------------------------------------
     7. Delegated Event Listeners & Boot
     -------------------------------------------------------------------------- */
  document.addEventListener("click", function (e) {
    const actionEl = e.target.closest("[data-auth-action]");
    if (actionEl) {
      const action = actionEl.getAttribute("data-auth-action");
      if (action === "signin") {
        startSignIn(false);
      } else if (action === "reconnect") {
        dropdownOpen = false;
        startSignIn(true);
      } else if (action === "sync") {
        dropdownOpen = false;
        syncNow();
      } else if (action === "toggle-menu") {
        dropdownOpen = !dropdownOpen;
        renderAuthUI();
      } else if (action === "signout") {
        signOutKeepLocal();
      } else if (action === "signout-clear") {
        signOutClearSharedPC();
      }
      return;
    }

    if (dropdownOpen && !e.target.closest(".auth-menu-wrap")) {
      dropdownOpen = false;
      renderAuthUI();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && dropdownOpen) {
      dropdownOpen = false;
      renderAuthUI();
    }
  });

  function initAuthSync() {
    migrateLegacySettingsOnce();
    const sess = readSession();
    if (sess) {
      syncStatus = isSessionTokenValid(sess) ? "synced" : "expired";
    }
    renderAuthUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAuthSync);
  } else {
    initAuthSync();
  }

  window.ArabicAuthSync = {
    SETTINGS_KEY: SETTINGS_KEY,
    SYNC_EVENT: SYNC_EVENT,
    PAPER_IDS: PAPER_IDS,
    DEFAULT_SETTINGS: DEFAULT_SETTINGS,
    readGlobalSettings: readGlobalSettings,
    writeGlobalSettings: writeGlobalSettings,
    scheduleSync: scheduleSync,
    syncNow: syncNow,
    mergeRemoteAndLocal: mergeRemoteAndLocal,
    exportLocalPayload: exportLocalPayload,
    clearAllLocalData: clearAllLocalData
  };
})();
