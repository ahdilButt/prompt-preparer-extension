# Installation Guide - Prompt Preparer Extension

## Development Installation

### Prerequisites
- Google Chrome browser (or Chromium-based browser)
- Basic understanding of Chrome extensions

### Step-by-Step Installation

1. **Open Chrome Extensions Page**
   - Navigate to `chrome://extensions/` in your Chrome browser
   - Or go to: Menu → Extensions → Manage Extensions

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load the Extension**
   - Click the "Load unpacked" button
   - Navigate to the `prompt_preparer_extension` folder
   - Click "Select Folder"

4. **Verify Installation**
   - The extension should appear in your extensions list
   - You should see the "Prompt Preparer" extension with a purple "P" icon
   - Pin the extension to your toolbar for easy access (click the puzzle icon, then pin)

### First Use

1. **Navigate to any webpage** (e.g., google.com, github.com, etc.)

2. **Click the extension icon** in your toolbar
   - The floating prompt builder window should appear

3. **Test basic functionality:**
   - Type some text in the textarea
   - Click the `#` button to insert a markdown header
   - Try the common header buttons (##task, ##role, etc.)
   - Click "Copy Prompt" to copy text to clipboard

### Updating the Extension

After making code changes:

1. Go to `chrome://extensions/`
2. Find "Prompt Preparer"
3. Click the refresh icon (🔄)
4. Reload any open webpages to see changes

### Debugging

**Console Logs:**
- Open DevTools on any webpage (F12)
- Check the Console tab for "Prompt Preparer:" logs

**Background Script Logs:**
- Go to `chrome://extensions/`
- Click "service worker" link under Prompt Preparer
- View logs in the popup console

**Storage Inspection:**
- Open DevTools (F12)
- Go to: Application → Storage → Extension Storage
- View saved data under the extension ID

## Common Issues

### Extension doesn't appear on webpage
- Check that you're on a normal webpage (not chrome:// pages)
- Refresh the page after loading the extension
- Check DevTools console for errors

### Styles look broken
- Ensure `content/styles.css` exists
- Check Shadow DOM is properly initialized
- Inspect element and verify Shadow Root

### Buttons don't work
- Check console for JavaScript errors
- Verify all script files are loaded in correct order
- Ensure manifest.json includes all required files

### Storage not persisting
- Verify "storage" permission in manifest.json
- Check chrome.storage.local in DevTools
- Ensure storage.js is loaded properly

## Uninstalling

1. Go to `chrome://extensions/`
2. Find "Prompt Preparer"
3. Click "Remove"
4. Confirm removal

All stored data will be cleared automatically.

## Production Build (Future)

For distribution on Chrome Web Store, you would:
1. Remove all console.log statements
2. Minify JavaScript files
3. Optimize icon files
4. Create privacy policy
5. Package as .zip file
6. Submit to Chrome Web Store

---

**Need Help?** Check the README.md for more documentation.
