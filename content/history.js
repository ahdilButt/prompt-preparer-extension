// History Module - Undo/Redo functionality with history stack
// Manages textarea history for undo/redo operations

class HistoryManager {
  constructor(textarea) {
    this.textarea = textarea;
    this.history = [''];
    this.historyIndex = 0;
    this.maxHistory = 100;
    this.saveTimeout = null;
    this.isRestoring = false;
  }

  // Initialize history tracking
  init() {
    // Track changes with debouncing
    this.textarea.addEventListener('input', () => {
      if (this.isRestoring) return; // Don't save when restoring from history
      this.debouncedSave();
    });

    // Initial state
    this.saveState(this.textarea.value);
  }

  // Debounced save to avoid excessive history entries
  debouncedSave() {
    clearTimeout(this.saveTimeout);
    this.saveTimeout = setTimeout(() => {
      this.saveState(this.textarea.value);
    }, 300); // 300ms debounce
  }

  // Save current state to history
  saveState(text) {
    // Don't save if text hasn't changed
    if (text === this.history[this.historyIndex]) {
      return;
    }

    // Remove any redo states (we're creating a new branch)
    this.history = this.history.slice(0, this.historyIndex + 1);

    // Add new state
    this.history.push(text);

    // Enforce max history limit
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    } else {
      this.historyIndex++;
    }

    console.log('History saved. Index:', this.historyIndex, 'Total:', this.history.length);
  }

  // Undo to previous state
  undo() {
    if (this.historyIndex > 0) {
      this.historyIndex--;
      this.restoreState(this.history[this.historyIndex]);
      console.log('Undo to index:', this.historyIndex);
      return true;
    }
    console.log('Nothing to undo');
    return false;
  }

  // Redo to next state
  redo() {
    if (this.historyIndex < this.history.length - 1) {
      this.historyIndex++;
      this.restoreState(this.history[this.historyIndex]);
      console.log('Redo to index:', this.historyIndex);
      return true;
    }
    console.log('Nothing to redo');
    return false;
  }

  // Restore textarea to a specific state
  restoreState(text) {
    this.isRestoring = true;
    const cursorPos = this.textarea.selectionStart;
    this.textarea.value = text;

    // Try to maintain cursor position
    const newCursorPos = Math.min(cursorPos, text.length);
    this.textarea.selectionStart = this.textarea.selectionEnd = newCursorPos;

    this.textarea.focus();

    // Reset flag after a short delay
    setTimeout(() => {
      this.isRestoring = false;
    }, 10);
  }

  // Check if undo is available
  canUndo() {
    return this.historyIndex > 0;
  }

  // Check if redo is available
  canRedo() {
    return this.historyIndex < this.history.length - 1;
  }

  // Get current state
  getCurrentState() {
    return this.history[this.historyIndex];
  }

  // Clear history
  clearHistory() {
    this.history = [this.textarea.value];
    this.historyIndex = 0;
  }
}
