// Drag Module - Window dragging functionality
// Makes the floating window draggable by the title bar

class DragManager {
  constructor(windowEl, handleEl) {
    this.windowEl = windowEl;
    this.handleEl = handleEl;
    this.isDragging = false;
    this.offsetX = 0;
    this.offsetY = 0;
  }

  // Initialize drag functionality
  init() {
    this.handleEl.addEventListener('mousedown', (e) => this.onMouseDown(e));
    document.addEventListener('mousemove', (e) => this.onMouseMove(e));
    document.addEventListener('mouseup', () => this.onMouseUp());

    console.log('Drag manager initialized');
  }

  onMouseDown(e) {
    // Only drag if clicking on the title bar itself (not buttons)
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') {
      return;
    }

    this.isDragging = true;
    this.offsetX = e.clientX - this.windowEl.offsetLeft;
    this.offsetY = e.clientY - this.windowEl.offsetTop;

    // Change cursor and add visual feedback
    this.handleEl.style.cursor = 'grabbing';
    e.preventDefault();

    console.log('Drag started');
  }

  onMouseMove(e) {
    if (!this.isDragging) return;

    // Calculate new position
    let newLeft = e.clientX - this.offsetX;
    let newTop = e.clientY - this.offsetY;

    // Constrain to viewport
    const maxLeft = window.innerWidth - this.windowEl.offsetWidth;
    const maxTop = window.innerHeight - this.windowEl.offsetHeight;

    newLeft = Math.max(0, Math.min(newLeft, maxLeft));
    newTop = Math.max(0, Math.min(newTop, maxTop));

    // Update position
    this.windowEl.style.left = newLeft + 'px';
    this.windowEl.style.top = newTop + 'px';
  }

  onMouseUp() {
    if (!this.isDragging) return;

    this.isDragging = false;
    this.handleEl.style.cursor = 'move';

    // Save position to storage
    this.savePosition();

    console.log('Drag ended');
  }

  // Save current position to chrome.storage
  savePosition() {
    const position = {
      left: parseInt(this.windowEl.style.left),
      top: parseInt(this.windowEl.style.top)
    };

    chrome.storage.local.set({ windowPosition: position }, () => {
      console.log('Window position saved:', position);
    });
  }

  // Restore position from storage
  static async restorePosition(windowEl) {
    return new Promise((resolve) => {
      chrome.storage.local.get(['windowPosition'], (data) => {
        if (data.windowPosition) {
          windowEl.style.left = data.windowPosition.left + 'px';
          windowEl.style.top = data.windowPosition.top + 'px';
          console.log('Window position restored:', data.windowPosition);
        }
        resolve();
      });
    });
  }
}
