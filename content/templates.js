// Template Manager - Save and manage prompt templates
// Handles saved prompts and history drawer functionality

class TemplateManager {
  constructor(elements) {
    this.elements = elements;
    this.textarea = elements.textarea;
    this.drawer = elements.drawer;
    this.drawerContent = elements.drawerContent;
    this.maxTemplates = 50;
  }

  // Initialize template management
  init() {
    // Save Template button
    this.elements.saveTemplateBtn.addEventListener('click', () => {
      this.saveTemplate();
    });

    // History button (clock icon)
    this.elements.historyBtn.addEventListener('click', () => {
      this.toggleDrawer();
    });

    // Close drawer button
    this.elements.drawerClose.addEventListener('click', () => {
      this.closeDrawer();
    });

    // Drawer content click handler (for cards and delete buttons)
    this.drawerContent.addEventListener('click', (e) => {
      this.handleDrawerClick(e);
    });

    console.log('Template manager initialized');
  }

  // Save current textarea content as template
  async saveTemplate() {
    const text = this.textarea.value.trim();

    if (!text) {
      this.showToast('Nothing to save!');
      return;
    }

    // Get existing templates
    const data = await this.getStorageData(['savedPrompts']);
    let prompts = data.savedPrompts || [];

    // Create new template
    const newTemplate = {
      id: Date.now(),
      text: text,
      preview: text.substring(0, 80) + (text.length > 80 ? '...' : ''),
      createdAt: new Date().toISOString()
    };

    // Add to beginning
    prompts.unshift(newTemplate);

    // Enforce limit (FIFO - remove oldest)
    if (prompts.length > this.maxTemplates) {
      prompts = prompts.slice(0, this.maxTemplates);
    }

    // Save to storage
    await this.setStorageData({ savedPrompts: prompts });

    this.showToast('Template saved!');
    console.log('Template saved:', newTemplate.id);
  }

  // Toggle drawer visibility
  async toggleDrawer() {
    if (this.drawer.classList.contains('hidden')) {
      await this.openDrawer();
    } else {
      this.closeDrawer();
    }
  }

  // Open drawer and load templates
  async openDrawer() {
    const data = await this.getStorageData(['savedPrompts']);
    const prompts = data.savedPrompts || [];

    this.renderPrompts(prompts);
    this.drawer.classList.remove('hidden');

    console.log('Drawer opened with', prompts.length, 'templates');
  }

  // Close drawer
  closeDrawer() {
    this.drawer.classList.add('hidden');
  }

  // Render prompt cards in drawer
  renderPrompts(prompts) {
    if (prompts.length === 0) {
      this.drawerContent.innerHTML = '<p class="pp-empty">No saved prompts yet.</p>';
      return;
    }

    this.drawerContent.innerHTML = prompts.map(p => `
      <div class="pp-prompt-card" data-id="${p.id}">
        <div class="pp-prompt-preview">${this.escapeHtml(p.preview)}</div>
        <div class="pp-prompt-meta">
          <span class="pp-prompt-time">${this.timeAgo(p.createdAt)}</span>
          <button class="pp-prompt-delete" data-id="${p.id}" title="Delete">🗑️</button>
        </div>
      </div>
    `).join('');
  }

  // Handle clicks within drawer
  async handleDrawerClick(e) {
    const card = e.target.closest('.pp-prompt-card');
    const deleteBtn = e.target.closest('.pp-prompt-delete');

    if (deleteBtn) {
      e.stopPropagation();
      const id = parseInt(deleteBtn.dataset.id);
      await this.deleteTemplate(id);
      return;
    }

    if (card) {
      const id = parseInt(card.dataset.id);
      await this.copyTemplateToClipboard(id);
    }
  }

  // Copy template to clipboard
  async copyTemplateToClipboard(id) {
    const data = await this.getStorageData(['savedPrompts']);
    const prompts = data.savedPrompts || [];
    const template = prompts.find(p => p.id === id);

    if (!template) {
      this.showToast('Template not found!');
      return;
    }

    try {
      await navigator.clipboard.writeText(template.text);
      this.showToast('Copied to clipboard!');
      console.log('Template copied:', id);
    } catch (err) {
      console.error('Copy failed:', err);
      this.showToast('Copy failed!');
    }
  }

  // Delete template
  async deleteTemplate(id) {
    const confirmed = confirm('Delete this saved prompt?');
    if (!confirmed) return;

    const data = await this.getStorageData(['savedPrompts']);
    let prompts = data.savedPrompts || [];

    // Remove template with matching ID
    prompts = prompts.filter(p => p.id !== id);

    await this.setStorageData({ savedPrompts: prompts });

    // Refresh drawer
    this.renderPrompts(prompts);

    this.showToast('Template deleted');
    console.log('Template deleted:', id);
  }

  // Helper: Get data from storage
  async getStorageData(keys) {
    return new Promise((resolve) => {
      chrome.storage.local.get(keys, (data) => {
        resolve(data);
      });
    });
  }

  // Helper: Set data in storage
  async setStorageData(data) {
    return new Promise((resolve) => {
      chrome.storage.local.set(data, () => {
        resolve();
      });
    });
  }

  // Helper: Calculate relative time
  timeAgo(dateString) {
    const seconds = Math.floor((new Date() - new Date(dateString)) / 1000);
    const intervals = [
      { label: 'year', seconds: 31536000 },
      { label: 'month', seconds: 2592000 },
      { label: 'day', seconds: 86400 },
      { label: 'hour', seconds: 3600 },
      { label: 'minute', seconds: 60 }
    ];

    for (const interval of intervals) {
      const count = Math.floor(seconds / interval.seconds);
      if (count >= 1) {
        return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
      }
    }
    return 'just now';
  }

  // Helper: Escape HTML
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Helper: Show toast notification
  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'pp-toast';
    toast.textContent = message;
    this.elements.shadowRoot.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 2000);
  }
}
