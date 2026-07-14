# Personal Portfolio Website

A simple, clean, modern personal portfolio site — pure HTML, CSS, and JavaScript, no frameworks and no backend.

## Structure

```
index.html          Main site
style.css
script.js

admin/
  admin.html         Admin Panel
  admin.css
  admin.js

assets/
  images/profile.jpg  Default profile photo
  videos/bg.mp4        Default background video
```

## How to use

1. Open `index.html` in any browser — that's the live site.
2. Open `admin/admin.html` (or tap the "Admin" link in the bottom-right corner of the site) to edit content:
   - Profile photo
   - Background video
   - Name
   - About Me text
   - YouTube / Facebook / TikTok / Instagram links
3. Click **Save changes**. Edits are stored in the browser's `localStorage` and appear on the site immediately — no code editing, no server.

## Notes

- Leaving a social link empty automatically hides that icon button on the site.
- For the background video, uploading a file works but is stored as base64 in `localStorage`, which has a small size limit (a few MB). For longer/larger videos, use the **video URL / relative path** field in the Admin Panel instead (e.g. `assets/videos/myvideo.mp4`).
- Settings are stored per-browser. Clearing browser data will reset the site back to the defaults in `assets/`.
- Click **Reset to defaults** in the Admin Panel to clear all saved edits.
