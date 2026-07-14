/**
 * script.js — Main portfolio page
 * Reads settings saved by the Admin Panel (localStorage) and applies
 * them to the page. If no settings exist yet, the default HTML values
 * (and default assets) are used as-is.
 */

const STORAGE_KEY = "portfolioSettings";

/** Reads saved settings from localStorage. Returns null if none exist. */
function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.error("Could not read saved portfolio settings:", err);
    return null;
  }
}

/** Shows/hides a social button and sets its link. */
function applySocialLink(id, url) {
  const el = document.getElementById(id);
  if (!el) return;

  const trimmed = (url || "").trim();
  if (trimmed) {
    el.href = trimmed;
    el.hidden = false;
  } else {
    el.hidden = true; // Empty link -> button stays hidden
  }
}

function applySettings(settings) {
  if (!settings) return;

  if (settings.name) {
    document.getElementById("profile-name").textContent = settings.name;
    document.title = settings.name;
  }

  if (settings.about) {
    document.getElementById("profile-about").textContent = settings.about;
  }

  if (settings.profilePhoto) {
    document.getElementById("profile-photo").src = settings.profilePhoto;
  }

  if (settings.bgVideo) {
    const video = document.getElementById("bg-video");
    const source = document.getElementById("bg-video-source");
    source.src = settings.bgVideo;
    video.load();
  }

  const socials = settings.socials || {};
  applySocialLink("social-youtube", socials.youtube);
  applySocialLink("social-facebook", socials.facebook);
  applySocialLink("social-tiktok", socials.tiktok);
  applySocialLink("social-instagram", socials.instagram);
}

document.addEventListener("DOMContentLoaded", () => {
  applySettings(loadSettings());
});
