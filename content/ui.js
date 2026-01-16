// UI Builder for Prompt Preparer
// Creates the complete interface structure inside Shadow DOM

class PromptPreparerUI {
  constructor() {
    this.shadowHost = null;
    this.shadowRoot = null;
    this.elements = {};
  }

  // Initialize and inject the UI
  async init() {
    // Create shadow host element
    this.shadowHost = document.createElement('div');
    this.shadowHost.id = 'prompt-preparer-root';

    // Attach shadow DOM (closed mode for better isolation)
    this.shadowRoot = this.shadowHost.attachShadow({ mode: 'open' });

    // Build the UI structure
    await this.buildUI();

    // Inject into page
    document.body.appendChild(this.shadowHost);

    return this.elements;
  }

  // Build complete UI structure
  async buildUI() {
    // Create style element
    const styleEl = document.createElement('style');
    styleEl.textContent = await this.getStyles();
    this.shadowRoot.appendChild(styleEl);

    // Create main window
    const window = this.createWindow();
    this.shadowRoot.appendChild(window);

    // Create history drawer
    const drawer = this.createDrawer();
    this.shadowRoot.appendChild(drawer);

    // Store references to key elements
    this.elements = {
      window: window,
      titlebar: window.querySelector('.pp-titlebar'),
      textarea: window.querySelector('.pp-textarea'),
      hashBtn: window.querySelector('.pp-hash-btn'),
      xmlTrigger: window.querySelector('.pp-xml-trigger'),
      xmlInput: window.querySelector('.pp-xml-input'),
      historyBtn: window.querySelector('.pp-history-btn'),
      minimizeBtn: window.querySelector('.pp-minimize-btn'),
      closeBtn: window.querySelector('.pp-close-btn'),
      headerBtns: window.querySelectorAll('.pp-header-btn'),
      undoBtn: window.querySelector('.pp-undo'),
      redoBtn: window.querySelector('.pp-redo'),
      saveTemplateBtn: window.querySelector('.pp-save-template'),
      copyBtn: window.querySelector('.pp-copy'),
      drawer: drawer,
      drawerClose: drawer.querySelector('.pp-drawer-close'),
      drawerContent: drawer.querySelector('.pp-drawer-content'),
      shadowRoot: this.shadowRoot
    };
  }

  // Create main window structure
  createWindow() {
    const window = document.createElement('div');
    window.className = 'pp-window';

    window.innerHTML = `
      <!-- Title Bar -->
      <div class="pp-titlebar">
        <div class="pp-titlebar-left">
          <button class="pp-btn pp-hash-btn" data-insert="# ">#</button>
          <button class="pp-btn pp-xml-trigger">&lt;&gt;&lt;/&gt;</button>
          <input class="pp-xml-input hidden" placeholder="tag name" />
        </div>
        <span class="pp-title">Prompt Preparer</span>
        <div class="pp-titlebar-right">
          <button class="pp-btn pp-history-btn" title="Saved Prompts">🕐</button>
          <button class="pp-btn pp-minimize-btn" title="Minimize">−</button>
          <button class="pp-btn pp-close-btn" title="Close">×</button>
        </div>
      </div>

      <!-- Common Headers Row -->
      <div class="pp-toolbar-row">
        <button class="pp-header-btn" data-insert="## task\n">##task</button>
        <button class="pp-header-btn" data-insert="## role\n">##role</button>
        <button class="pp-header-btn" data-insert="## tone\n">##tone</button>
        <button class="pp-header-btn" data-insert="## audience\n">##audience</button>
        <button class="pp-header-btn" data-insert="## response\n">##response</button>
        <button class="pp-header-btn" data-insert="## user_message\n">##user_message</button>
        <button class="pp-header-btn" data-insert="## system_message\n">##system_message</button>
        <button class="pp-header-btn" data-insert="## context\n">##context</button>
        <button class="pp-header-btn" data-insert="## emotion\n">##emotion</button>
      </div>

      <!-- Main Textarea -->
      <textarea class="pp-textarea" placeholder="Start building your prompt..."></textarea>

      <!-- Footer Actions -->
      <div class="pp-footer-row">
        <button class="pp-btn pp-undo">undo</button>
        <button class="pp-btn pp-redo">redo</button>
        <button class="pp-btn pp-save-template">Save Template</button>
        <button class="pp-btn pp-copy">Copy Prompt</button>
      </div>
    `;

    return window;
  }

  // Create history drawer structure
  createDrawer() {
    const drawer = document.createElement('div');
    drawer.className = 'pp-drawer hidden';

    drawer.innerHTML = `
      <div class="pp-drawer-header">
        <span>Saved Prompts</span>
        <button class="pp-drawer-close">×</button>
      </div>
      <div class="pp-drawer-content">
        <!-- Dynamically populated with saved prompt cards -->
      </div>
    `;

    return drawer;
  }

  // Load CSS from external file (for better organization)
  async getStyles() {
    // For now, embed styles directly
    // In production, could fetch from styles.css
    try {
      const response = await fetch(chrome.runtime.getURL('content/styles.css'));
      return await response.text();
    } catch (error) {
      console.error('Failed to load styles:', error);
      return this.getFallbackStyles();
    }
  }

  // Fallback inline styles if fetch fails
  getFallbackStyles() {
    return `
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      .pp-window {
        position: fixed;
        top: 60px;
        left: 150px;
        width: 420px;
        max-width: 90vw;
        background: #ffffff;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        font-size: 14px;
        z-index: 2147483647;
        overflow: hidden;
      }

      .pp-window.hidden {
        display: none;
      }

      .pp-titlebar {
        background: #ffffff;
        padding: 8px 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: move;
        border-bottom: 1px solid #e2e8f0;
      }

      .pp-titlebar-left {
        display: flex;
        gap: 4px;
        align-items: center;
      }

      .pp-titlebar-right {
        display: flex;
        gap: 4px;
      }

      .pp-title {
        color: #14b8a6;
        font-weight: 600;
        font-size: 15px;
      }

      .pp-btn {
        padding: 4px 8px;
        border: 1px solid #d1d5db;
        background: #f9fafb;
        border-radius: 4px;
        cursor: pointer;
        font-size: 12px;
        color: #374151;
        transition: all 0.15s;
      }

      .pp-btn:hover {
        background: #f3f4f6;
        border-color: #9ca3af;
      }

      .pp-hash-btn, .pp-xml-trigger {
        font-family: monospace;
        font-weight: bold;
      }

      .pp-history-btn {
        background: transparent;
        border: none;
        font-size: 16px;
        cursor: pointer;
        padding: 4px;
      }

      .pp-xml-input {
        width: 80px;
        padding: 4px 8px;
        border: 1px solid #d1d5db;
        border-radius: 4px;
        font-size: 12px;
      }

      .pp-xml-input.hidden {
        display: none;
      }

      .pp-toolbar-row {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        padding: 8px 12px;
        border-bottom: 1px solid #e2e8f0;
        background: #f9fafb;
      }

      .pp-header-btn {
        padding: 4px 8px;
        border: none;
        background: transparent;
        cursor: pointer;
        font-size: 12px;
        color: #6b7280;
        font-family: monospace;
        transition: all 0.15s;
      }

      .pp-header-btn:hover {
        color: #14b8a6;
        background: #f0fdfa;
        border-radius: 4px;
      }

      .pp-textarea {
        width: 100%;
        min-height: 150px;
        padding: 12px;
        border: none;
        outline: none;
        resize: both;
        font-family: 'Monaco', 'Menlo', 'Consolas', monospace;
        font-size: 13px;
        line-height: 1.5;
        box-sizing: border-box;
        background: #ffffff;
        color: #1f2937;
      }

      .pp-textarea::placeholder {
        color: #9ca3af;
      }

      .pp-footer-row {
        display: flex;
        justify-content: flex-start;
        gap: 8px;
        padding: 8px 12px;
        border-top: 1px solid #e2e8f0;
        background: #f9fafb;
      }

      .pp-save-template {
        margin-left: auto;
      }

      .pp-copy {
        background: #14b8a6;
        color: white;
        border-color: #14b8a6;
      }

      .pp-copy:hover {
        background: #0d9488;
        border-color: #0d9488;
      }

      .pp-drawer {
        position: fixed;
        top: 60px;
        left: 580px;
        width: 300px;
        max-height: 400px;
        background: #ffffff;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 2147483647;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .pp-drawer.hidden {
        display: none;
      }

      .pp-drawer-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px;
        border-bottom: 1px solid #e2e8f0;
        font-weight: 600;
        color: #374151;
      }

      .pp-drawer-close {
        background: none;
        border: none;
        font-size: 18px;
        cursor: pointer;
        color: #6b7280;
      }

      .pp-drawer-content {
        flex: 1;
        overflow-y: auto;
        padding: 8px;
      }

      .pp-prompt-card {
        padding: 10px;
        margin-bottom: 8px;
        background: #f9fafb;
        border: 1px solid #e5e7eb;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.15s;
      }

      .pp-prompt-card:hover {
        background: #f0fdfa;
        border-color: #14b8a6;
      }

      .pp-prompt-preview {
        font-size: 12px;
        color: #374151;
        font-family: monospace;
        white-space: pre-wrap;
        word-break: break-word;
        max-height: 60px;
        overflow: hidden;
      }

      .pp-prompt-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 8px;
      }

      .pp-prompt-time {
        font-size: 11px;
        color: #9ca3af;
      }

      .pp-prompt-delete {
        background: none;
        border: none;
        cursor: pointer;
        font-size: 14px;
        opacity: 0.6;
        padding: 2px 4px;
      }

      .pp-prompt-delete:hover {
        opacity: 1;
        color: #ef4444;
      }

      .pp-empty {
        text-align: center;
        color: #9ca3af;
        padding: 20px;
        font-size: 13px;
      }

      .pp-toast {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #1f2937;
        color: white;
        padding: 10px 20px;
        border-radius: 6px;
        font-size: 13px;
        z-index: 2147483647;
        animation: pp-fadeInOut 2s ease-in-out;
        pointer-events: none;
      }

      @keyframes pp-fadeInOut {
        0% { opacity: 0; transform: translateX(-50%) translateY(10px); }
        15% { opacity: 1; transform: translateX(-50%) translateY(0); }
        85% { opacity: 1; transform: translateX(-50%) translateY(0); }
        100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
      }
    `;
  }
}
