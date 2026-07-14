/**
 * admin.js — Admin Panel logic
 * Loads current settings into the form, and saves edits back to
 * localStorage so the main site (script.js) can pick them up.
 * No backend / server is used — everything lives in the browser.
 */

const STORAGE_KEY = "portfolioSettings";

// Defaults used the first time the panel is opened, or after a reset.
const DEFAULTS = {
  name: "Your Name",
  about: "Write a short line about who you are and what you do.",
  profilePhoto: "../assets/images/profile.jpg",
  bgVideo: "../assets/videos/bg.mp4",
  socials: {
    youtube: "",
    facebook: "",
    tiktok: "",
    instagram: "",
  },
};

const form = document.getElementById("admin-form");
const status = document.getElementById("save-status");

const fields = {
  name: document.getElementById("input-name"),
  about: document.getElementById("input-about"),
  photoFile: document.getElementById("input-photo"),
  videoFile: document.getElementById("input-video"),
  videoUrl: document.getElementById("input-video-url"),
  youtube: document.getElementById("input-youtube"),
  facebook: document.getElementById("input-facebook"),
  tiktok: document.getElementById("input-tiktok"),
  instagram: document.getElementById("input-instagram"),
};

const previewPhoto = document.getElementById("preview-photo");

/** Reads saved settings, falling back to defaults for anything missing. */
function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const saved = raw ? JSON.parse(raw) : {};
    return {
      ...DEFAULTS,
      ...saved,
      socials: { ...DEFAULTS.socials, ...(saved.socials || {}) },
    };
  } catch (err) {
    console.error("Could not read saved portfolio settings:", err);
    return DEFAULTS;
  }
}

/** Fills the form with the given settings object. */
function fillForm(settings) {
  fields.name.value = settings.name;
  fields.about.value = settings.about;
  fields.youtube.value = settings.socials.youtube;
  fields.facebook.value = settings.socials.facebook;
  fields.tiktok.value = settings.socials.tiktok;
  fields.instagram.value = settings.socials.instagram;

  previewPhoto.src = settings.profilePhoto;

  // Only show the saved video as a URL if it isn't a huge base64 string.
  if (settings.bgVideo && !settings.bgVideo.startsWith("data:")) {
    fields.videoUrl.value = settings.bgVideo;
  }
}

/** Converts a File to a base64 data URL. */
function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

/** Live preview when a new photo file is chosen. */
fields.photoFile.addEventListener("change", async () => {
  const file = fields.photoFile.files[0];
  if (!file) return;
  previewPhoto.src = await fileToDataURL(file);
});

/** Builds the settings object from current form values and saves it. */
async function saveSettings(event) {
  event.preventDefault();
  status.textContent = "Saving…";

  const current = loadSettings();

  const photoFile = fields.photoFile.files[0];
  const videoFile = fields.videoFile.files[0];

  const settings = {
    name: fields.name.value.trim() || DEFAULTS.name,
    about: fields.about.value.trim() || DEFAULTS.about,
    profilePhoto: photoFile ? await fileToDataURL(photoFile) : current.profilePhoto,
    // A newly uploaded video file wins; otherwise use the URL field if filled in.
    bgVideo: videoFile
      ? await fileToDataURL(videoFile)
      : fields.videoUrl.value.trim() || current.bgVideo,
    socials: {
      youtube: fields.youtube.value.trim(),
      facebook: fields.facebook.value.trim(),
      tiktok: fields.tiktok.value.trim(),
      instagram: fields.instagram.value.trim(),
    },
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    status.textContent = "Saved. Your changes are now live on the site.";
  } catch (err) {
    // Most likely a quota error from a large base64 video/photo.
    console.error("Could not save portfolio settings:", err);
    status.textContent =
      "Could not save — the file may be too large for browser storage. Try a smaller file or use the video URL field instead.";
  }

  // Clear file inputs so re-saving without a new file reuses the stored value correctly.
  fields.photoFile.value = "";
  fields.videoFile.value = "";
}

/** Resets the form (and storage) back to defaults. */
function resetToDefaults() {
  const confirmed = window.confirm("Reset all portfolio content to the default values?");
  if (!confirmed) return;

  localStorage.removeItem(STORAGE_KEY);
  fillForm(DEFAULTS);
  status.textContent = "Reset to defaults.";
}

form.addEventListener("submit", saveSettings);
document.getElementById("btn-reset").addEventListener("click", resetToDefaults);

document.addEventListener("DOMContentLoaded", () => {
  fillForm(loadSettings());
});
