// Actions Module - Button handlers and insertion logic
// Handles all user interactions with buttons and text insertion

class PromptActions {
  constructor(elements) {
    this.elements = elements;
    this.textarea = elements.textarea;
  }

  // Initialize all event listeners
  init() {
    this.setupHashButton();
    this.setupXmlButton();
    this.setupHeaderButtons();
    this.setupCopyButton();
  }

  // Setup copy button
  setupCopyButton() {
    this.elements.copyBtn.addEventListener('click', async () => {
      await this.copyPrompt();
    });
  }

  // Copy textarea content to clipboard
  async copyPrompt() {
    const text = this.textarea.value;

    if (!text) {
      this.showToast('Nothing to copy!');
      return;
    }

    try {
      await navigator.clipboard.writeText(text);

      // Visual feedback
      const originalText = this.elements.copyBtn.textContent;
      this.elements.copyBtn.textContent = '✓ Copied!';
      this.elements.copyBtn.style.background = '#10b981';
      this.elements.copyBtn.style.borderColor = '#10b981';

      setTimeout(() => {
        this.elements.copyBtn.textContent = originalText;
        this.elements.copyBtn.style.background = '';
        this.elements.copyBtn.style.borderColor = '';
      }, 1500);

      console.log('Copied to clipboard:', text.substring(0, 50) + '...');
    } catch (err) {
      console.error('Copy failed:', err);
      this.showToast('Copy failed!');
    }
  }

  // Show toast notification
  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'pp-toast';
    toast.textContent = message;
    this.elements.shadowRoot.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 2000);
  }

  // Setup # button for markdown headers
  setupHashButton() {
    this.elements.hashBtn.addEventListener('click', () => {
      this.insertAtCursor('#');
    });
  }

  // Setup XML tag generator button
  setupXmlButton() {
    this.elements.xmlTrigger.addEventListener('click', () => {
      // Toggle input visibility
      this.elements.xmlInput.classList.toggle('hidden');
      if (!this.elements.xmlInput.classList.contains('hidden')) {
        this.elements.xmlInput.focus();
      }
    });

    // Handle Enter key in XML input
    this.elements.xmlInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const tagName = this.elements.xmlInput.value.trim();
        if (tagName) {
          this.insertXmlTags(tagName);
          this.elements.xmlInput.value = '';
          this.elements.xmlInput.classList.add('hidden');
        }
      } else if (e.key === 'Escape') {
        this.elements.xmlInput.value = '';
        this.elements.xmlInput.classList.add('hidden');
        this.textarea.focus();
      }
    });

    // Close input when clicking outside (both input and trigger button)
    document.addEventListener('click', (e) => {
      const clickedInput = e.target === this.elements.xmlInput;
      const clickedTrigger = e.target === this.elements.xmlTrigger ||
                             this.elements.xmlTrigger.contains(e.target);

      // Close if clicked outside both input and trigger button
      if (!clickedInput && !clickedTrigger &&
          !this.elements.xmlInput.classList.contains('hidden')) {
        this.elements.xmlInput.classList.add('hidden');
      }
    }, true); // Use capture phase to catch clicks before they bubble
  }

  // Setup common header buttons
  setupHeaderButtons() {
    this.elements.headerBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const insertText = btn.getAttribute('data-insert');
        if (insertText) {
          this.insertAtCursor(insertText);
        }
      });
    });
  }

  // Insert text at cursor position
  insertAtCursor(text) {
    const start = this.textarea.selectionStart;
    const end = this.textarea.selectionEnd;
    const before = this.textarea.value.substring(0, start);
    const after = this.textarea.value.substring(end);

    // Insert text
    this.textarea.value = before + text + after;

    // Position cursor after inserted text
    const newPos = start + text.length;
    this.textarea.selectionStart = this.textarea.selectionEnd = newPos;

    // Return focus to textarea
    this.textarea.focus();

    // Trigger input event for history tracking
    this.textarea.dispatchEvent(new Event('input', { bubbles: true }));

    console.log('Inserted text:', text);
  }

  // Insert XML tags with cursor positioned between them
  insertXmlTags(tagName) {
    const start = this.textarea.selectionStart;
    const end = this.textarea.selectionEnd;
    const before = this.textarea.value.substring(0, start);
    const after = this.textarea.value.substring(end);

    // Create XML structure
    const openTag = `<${tagName}>\n`;
    const closeTag = `\n</${tagName}>`;
    const fullText = openTag + closeTag;

    // Insert XML tags
    this.textarea.value = before + fullText + after;

    // Position cursor between tags (after opening tag and newline)
    const cursorPos = start + openTag.length;
    this.textarea.selectionStart = this.textarea.selectionEnd = cursorPos;

    // Return focus to textarea
    this.textarea.focus();

    // Trigger input event for history tracking
    this.textarea.dispatchEvent(new Event('input', { bubbles: true }));

    console.log('Inserted XML tags:', tagName);
  }
}
