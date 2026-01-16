// Storage Module - Chrome storage wrapper
// Handles all persistence operations for the extension

class StorageManager {
  constructor(textarea, windowEl) {
    this.textarea = textarea;
    this.windowEl = windowEl;
    this.saveTimeout = null;
  }

  // Initialize storage functionality
  init() {
    // Auto-save textarea content on input
    this.textarea.addEventListener('input', () => {
      this.debouncedSaveDraft();
    });

    // Load saved data
    this.loadData();

    console.log('Storage manager initialized');
  }

  // Debounced save for draft content
  debouncedSaveDraft() {
    clearTimeout(this.saveTimeout);
    this.saveTimeout = setTimeout(() => {
      this.saveDraft();
    }, 500); // 500ms debounce
  }

  // Save current draft
  saveDraft() {
    const draft = this.textarea.value;
    chrome.storage.local.set({ currentDraft: draft }, () => {
      console.log('Draft saved');
    });
  }

  // Load all saved data
  async loadData() {
    return new Promise((resolve) => {
      chrome.storage.local.get(['currentDraft', 'windowPosition', 'isVisible'], (data) => {
        // Restore draft content
        if (data.currentDraft) {
          this.textarea.value = data.currentDraft;
          console.log('Draft restored');
        }

        // Restore window position (handled by DragManager)
        if (data.windowPosition) {
          this.windowEl.style.left = data.windowPosition.left + 'px';
          this.windowEl.style.top = data.windowPosition.top + 'px';
          console.log('Window position restored');
        }

        // Restore visibility state (default to visible on first load)
        if (data.isVisible === false) {
          this.windowEl.classList.add('hidden');
          console.log('Window hidden (per saved state)');
        } else if (data.isVisible === undefined) {
          // First load - set default to visible
          this.saveVisibility(true);
          console.log('Window visible (default on first load)');
        } else {
          console.log('Window visible (per saved state)');
        }

        resolve(data);
      });
    });
  }

  // Save visibility state
  saveVisibility(isVisible) {
    chrome.storage.local.set({ isVisible: isVisible }, () => {
      console.log('Visibility saved:', isVisible);
    });
  }

  // Clear draft
  clearDraft() {
    chrome.storage.local.remove('currentDraft', () => {
      console.log('Draft cleared');
    });
  }

  // Get all storage data
  static async getAllData() {
    return new Promise((resolve) => {
      chrome.storage.local.get(null, (data) => {
        resolve(data);
      });
    });
  }

  // Clear all storage data
  static async clearAll() {
    return new Promise((resolve) => {
      chrome.storage.local.clear(() => {
        console.log('All storage cleared');
        resolve();
      });
    });
  }
}
