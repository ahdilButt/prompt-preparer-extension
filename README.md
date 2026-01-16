# Prompt Preparer - Chrome Extension

A lightweight Chrome extension that provides a floating overlay to help construct and format prompts for Large Language Models (LLMs). Designed for users who frequently work with AI assistants like ChatGPT, Claude, and other chat interfaces.

## Overview

Prompt Preparer adds a draggable floating window to any webpage, providing quick-insertion tools for Markdown headers, custom XML tags, and common prompt engineering patterns. Your work is automatically saved and persists across browser sessions.

## Features

- Floating, draggable interface that works on any webpage
- Quick-insertion buttons for common prompt patterns
- Custom XML tag generator
- Undo/redo functionality with keyboard shortcuts
- One-click copy to clipboard
- Template system for saving and reusing prompts
- Auto-save with local storage persistence
- Shadow DOM for complete style isolation

## Installation

### Prerequisites

- Google Chrome (version 88 or higher)
- Chrome browser with Developer Mode enabled

### Installation Steps

1. Download or clone this repository to your local machine:
   ```
   git clone https://github.com/yourusername/prompt-preparer-extension.git
   ```
   Or download as ZIP and extract to a folder.

2. Open Google Chrome and navigate to the Extensions page:
   ```
   chrome://extensions
   ```

3. Enable Developer Mode by clicking the toggle switch in the top-right corner.

4. Click the "Load unpacked" button that appears after enabling Developer Mode.

5. Navigate to and select the `prompt_preparer_extension` folder (the folder containing `manifest.json`).

6. The extension will now appear in your extensions list. You should see the Prompt Preparer icon in your Chrome toolbar.

7. Pin the extension to your toolbar for easy access by clicking the puzzle piece icon and selecting the pin next to Prompt Preparer.

## Usage

### Basic Usage

1. Click the Prompt Preparer icon in your Chrome toolbar to open the floating window.

2. The window will appear on your current webpage. Click and drag the title bar to reposition it anywhere on the screen.

3. Start typing in the text area or use the quick-insertion buttons to build your prompt.

4. When finished, click "Copy Prompt" to copy your text to the clipboard.

5. Your draft is automatically saved and will persist when you close and reopen the window or navigate to different pages.

### Quick-Insertion Tools

**Hash Button (#)**: Click to insert a Markdown header (`# `) at your cursor position.

**XML Button (<></>)**: Click to reveal an input field. Type a tag name and press Enter to insert opening and closing XML tags with your cursor positioned between them.

**Header Shortcuts**: Click any of the header buttons to insert common prompt engineering patterns:
- `##task` - Define the task or objective
- `##role` - Specify the AI's role
- `##tone` - Set the desired tone
- `##audience` - Define the target audience
- `##response` - Describe the expected response format
- `##user_message` - Mark user input sections
- `##system_message` - Mark system instructions
- `##context` - Provide context or background
- `##emotion` - Specify emotional tone

### Keyboard Shortcuts

- `Ctrl+Z` (or `Cmd+Z` on Mac): Undo last change
- `Ctrl+Y` (or `Cmd+Shift+Z` on Mac): Redo last undone change
- `Escape`: Minimize the window (when not typing in text areas)

### Template Management

1. After crafting a prompt, click "Save Template" to store it for later use.

2. Click the clock icon (🕐) in the title bar to open the saved prompts drawer.

3. Click any saved prompt to copy it to your clipboard.

4. Click the trash icon next to a saved prompt to delete it.

5. The extension stores up to 50 templates. When the limit is reached, the oldest template is automatically removed when saving a new one.

### Window Controls

- **Clock Icon (🕐)**: Opens the saved prompts drawer
- **Minimize (−)**: Hides the window (click extension icon to restore)
- **Close (×)**: Closes and clears your current draft (prompts confirmation if text exists)

## File Structure

```
prompt_preparer_extension/
├── manifest.json           Extension configuration
├── background.js           Service worker for toggle functionality
├── icons/                  Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── content/                Content scripts
│   ├── content.js          Main initialization and coordination
│   ├── ui.js               UI component builder (Shadow DOM)
│   ├── actions.js          Button handlers and text insertion
│   ├── history.js          Undo/redo system
│   ├── drag.js             Window dragging functionality
│   ├── storage.js          Chrome storage wrapper
│   ├── templates.js        Template management system
│   └── styles.css          Isolated styles
├── INSTALLATION.md         Detailed installation guide
└── README.md               This file
```

## Technical Specifications

**Manifest Version**: 3 (Chrome standard)

**Browser Compatibility**: Chrome 88+

**Permissions Required**:
- `storage` - For saving drafts and templates locally
- `clipboardWrite` - For copy-to-clipboard functionality
- `activeTab` - For injecting the UI into web pages
- `host_permissions: ["<all_urls>"]` - For working on all websites

**Technology Stack**:
- Vanilla JavaScript (no framework dependencies)
- Shadow DOM for CSS isolation
- Chrome Storage API for persistence
- Chrome Extension Manifest V3

**Data Storage**: All data is stored locally using `chrome.storage.local`. No data is transmitted to external servers.

## Privacy

This extension operates entirely on your local machine. All prompts, templates, and drafts are stored using Chrome's local storage and never leave your device. The extension does not collect, transmit, or store any personal information on external servers.

## Known Limitations

- Chrome-only (Manifest V3)
- Maximum 50 saved templates
- Local storage only (approximately 5MB limit)
- No cross-device synchronization

## Troubleshooting

**Extension icon doesn't appear**: Refresh the Extensions page and verify the extension is enabled.

**Window doesn't appear when clicking icon**: Check the browser console for errors. Try reloading the extension.

**Saved prompts not persisting**: Verify the extension has storage permissions in `chrome://extensions`.

**Keyboard shortcuts not working**: Ensure your cursor is inside the text area and no other extension is intercepting the shortcuts.

**Styles look broken**: Clear your browser cache and reload the extension. Verify `styles.css` is loading correctly.

## Version

Current Version: 1.0.0

## License

MIT License - See LICENSE file for details.

## Contributing

Contributions are welcome. Please open an issue or submit a pull request for any improvements or bug fixes.

## Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.
