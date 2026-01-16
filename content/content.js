// Prompt Preparer - Content Script
// Main entry point that initializes the UI and coordinates all functionality

(function() {
  'use strict';

  console.log('Prompt Preparer: Content script loading...');

  let storageManager = null; // Make storageManager accessible in outer scope

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  async function init() {
    console.log('Prompt Preparer: Initializing...');

    // Create and inject UI
    const ui = new PromptPreparerUI();
    const elements = await ui.init();

    console.log('Prompt Preparer: UI injected successfully');

    // Initialize all features
    await initializeFeatures(elements);

    // Phase 8: Listen for toggle messages from background script
    chrome.runtime.onMessage.addListener((message) => {
      if (message.action === 'toggle') {
        elements.window.classList.toggle('hidden');
        const isVisible = !elements.window.classList.contains('hidden');
        if (storageManager) {
          storageManager.saveVisibility(isVisible);
        }
        console.log('Window visibility toggled:', isVisible);
      }
    });

    console.log('Prompt Preparer: Initialization complete');
  }

  async function initializeFeatures(elements) {
    // Phase 7: Initialize storage and load saved data first
    storageManager = new StorageManager(elements.textarea, elements.window);
    await storageManager.loadData();

    // Phase 3: Initialize core interaction logic
    const actions = new PromptActions(elements);
    actions.init();

    // Phase 4: Initialize undo/redo system
    const historyManager = new HistoryManager(elements.textarea);
    historyManager.init();

    // Phase 6: Initialize drag functionality
    const dragManager = new DragManager(elements.window, elements.titlebar);
    dragManager.init();

    // Start auto-saving
    storageManager.init();

    // Undo/Redo button handlers
    elements.undoBtn.addEventListener('click', () => {
      historyManager.undo();
    });

    elements.redoBtn.addEventListener('click', () => {
      historyManager.redo();
    });

    // Keyboard shortcuts for undo/redo
    elements.textarea.addEventListener('keydown', (e) => {
      // Ctrl+Z or Cmd+Z for undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        historyManager.undo();
      }
      // Ctrl+Y or Ctrl+Shift+Z or Cmd+Shift+Z for redo
      else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        historyManager.redo();
      }
    });

    console.log('Prompt Preparer: History manager initialized');

    // Phase 9: Initialize template manager
    const templateManager = new TemplateManager(elements);
    templateManager.init();

    console.log('Prompt Preparer: Template manager initialized');

    // Window control buttons
    // Helper function for toast notifications
    function showToast(message) {
      const toast = document.createElement('div');
      toast.className = 'pp-toast';
      toast.textContent = message;
      elements.shadowRoot.appendChild(toast);
      setTimeout(() => toast.remove(), 2000);
    }

    // Minimize button - hides window but keeps draft
    elements.minimizeBtn.addEventListener('click', () => {
      elements.window.classList.add('hidden');
      storageManager.saveVisibility(false);
      showToast('Minimized. Click extension icon to restore.');
      console.log('Window minimized');
    });

    // Close button - asks confirmation if content exists, then clears draft
    elements.closeBtn.addEventListener('click', async () => {
      const hasContent = elements.textarea.value.trim().length > 0;

      if (hasContent) {
        // Show confirmation dialog
        const confirmed = confirm(
          'Close Prompt Preparer?\n\n' +
          'Current draft will be cleared.\n\n' +
          'Click "Save Template" first to keep this prompt.'
        );

        if (!confirmed) return;
      }

      // Hide window
      elements.window.classList.add('hidden');
      storageManager.saveVisibility(false);

      // Clear draft
      elements.textarea.value = '';
      storageManager.saveDraft();

      // Show toast
      showToast('Closed. Click extension icon to reopen.');
      console.log('Window closed and draft cleared');
    });

    // Escape key handler - minimizes window if not typing in textarea
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !elements.window.classList.contains('hidden')) {
        // Check if user is typing in textarea or XML input
        const activeEl = elements.shadowRoot.activeElement || document.activeElement;
        if (activeEl !== elements.textarea && activeEl !== elements.xmlInput) {
          elements.minimizeBtn.click(); // Simulate minimize
        }
      }
    });

    console.log('Prompt Preparer: All phases complete!');

    // Return managers for potential external access
    return {
      storageManager,
      actions,
      historyManager,
      dragManager,
      templateManager
    };
  }
})();
