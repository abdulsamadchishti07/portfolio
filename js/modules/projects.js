/**
 * Projects Module
 * Native <dialog> architecture deep-dive case study modal
 */

import { projectsData } from '../data/projectsData.js?v=6.1';

export function initProjects() {
  const modal = document.getElementById('case-study-modal');
  const modalWrapper = document.getElementById('modal-wrapper');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const grid = document.getElementById('projects-grid');

  // Attach event listeners to pre-rendered static HTML project cards
  function attachCardListeners() {
    if (!grid) return;
    grid.querySelectorAll('.btn-project-cta').forEach((btn) => {
      btn.addEventListener('click', () => {
        const projectId = btn.getAttribute('data-project-id');
        openCaseStudy(projectId);
      });
    });
  }

  attachCardListeners();

  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
  }

  async function closeTopLayer(element) {
    if (!element || !element.open) return;
    if (!supportsTopLayerExit()) {
      if (element.hasAttribute('data-closing')) return;
      element.setAttribute('data-closing', '');
      const animations = element.getAnimations ? element.getAnimations({ subtree: true }) : [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 600))
        ]);
      }
      if (!element.hasAttribute('data-closing')) return;
      element.removeAttribute('data-closing');
    }
    element.close();
  }

  // Modal Setup
  if (modal) {
    // Native light-dismiss: close when clicking backdrop
    modal.addEventListener('click', (e) => {
      const rect = modal.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width
      );
      if (!isInDialog) {
        closeTopLayer(modal);
      }
    });

    // Route Esc cancel through animated exit helper
    modal.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeTopLayer(modal);
    });

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', () => {
        closeTopLayer(modal);
      });
    }
  }

  function openCaseStudy(projectId) {
    const project = projectsData.find((p) => p.id === projectId);
    if (!project || !modal) return;

    const modalBody = document.getElementById('modal-body');
    const modalTitle = document.getElementById('modal-title');
    const modalBadge = document.getElementById('modal-badge');

    if (modalTitle) modalTitle.textContent = project.title;
    if (modalBadge) modalBadge.textContent = project.categoryLabel;

    if (modalBody) {
      modalBody.innerHTML = `
        <!-- Overview & Impact -->
        <div>
          <h4 class="modal-section-title">
            <span class="modal-section-indicator"></span>
            <span>System Overview</span>
          </h4>
          <p class="project-desc" style="font-size: var(--text-base); line-height: 1.7; margin-bottom: 0;">
            ${project.description}
          </p>
          <div class="modal-impact-banner">
            <span class="status-dot"></span>
            <span><strong>Impact:</strong> ${project.impactBanner}</span>
          </div>
        </div>

        <!-- Key Metrics Grid -->
        <div>
          <h4 class="modal-section-title">
            <span class="modal-section-indicator sage"></span>
            <span>Technical Highlights & Metrics</span>
          </h4>
          <div class="modal-metrics-grid">
            ${project.metrics.map((m) => `
              <div class="modal-metric-card">
                <span class="modal-metric-value">${m.value}</span>
                <span class="modal-metric-label">${m.label}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Architecture Flow Terminal Window -->
        <div>
          <h4 class="modal-section-title">
            <span class="modal-section-indicator amber"></span>
            <span>Architecture & Data Flow</span>
          </h4>
          <div class="terminal-window">
            <div class="terminal-header">
              <div class="terminal-dots">
                <span class="terminal-dot red"></span>
                <span class="terminal-dot yellow"></span>
                <span class="terminal-dot green"></span>
              </div>
              <span class="terminal-title">architecture-flow.diagram</span>
              <span style="font-family: var(--font-mono); font-size: 0.7rem; color: #626875;">ASCII View</span>
            </div>
            <pre class="terminal-content">${project.architecture}</pre>
          </div>
        </div>

        <!-- Engineering Challenges & Trade-offs -->
        <div>
          <h4 class="modal-section-title">
            <span class="modal-section-indicator"></span>
            <span>Engineering Challenges & Solutions</span>
          </h4>
          <div class="modal-tradeoffs-grid">
            ${project.challenges.map((c) => `
              <div class="tradeoff-card">
                <h5 class="tradeoff-title">⚡ ${c.title}</h5>
                <p class="tradeoff-desc">${c.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Technologies Used with Icon Slots -->
        <div>
          <h4 class="modal-section-title">
            <span class="modal-section-indicator sage"></span>
            <span>Stack & Tools</span>
          </h4>
          <div class="project-tech-tags" style="gap: 10px;">
            ${project.techStack.map((tech, idx) => `
              <div class="skill-item-row" style="padding: 6px 14px; background: var(--bg-subtle);">
                <div class="icon-slot icon-sm">
                  <img src="assets/icons/${project.techIcons[idx] || 'server.svg'}" alt="${tech} icon" onerror="this.parentElement.textContent='${tech[0]}';">
                </div>
                <span class="skill-name" style="margin-left: 8px;">${tech}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Actions Footer -->
        <div class="modal-actions-footer">
          <div class="modal-actions-links">
            <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="gap: 10px;">
              <div class="icon-slot icon-sm" style="background: rgba(255, 255, 255, 0.2); border: none;">
                <img src="assets/icons/github.svg" alt="GitHub icon" onerror="this.parentElement.textContent='GH';">
              </div>
              <span>View Repository on GitHub ↗</span>
            </a>
            ${project.benchmarkUrl ? `<a href="${project.benchmarkUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">View Benchmark Evidence ↗</a>` : ''}
            ${project.liveDocsUrl ? `<a href="${project.liveDocsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Live Swagger Docs ↗</a>` : ''}
            ${project.evidenceUrl ? `<a href="${project.evidenceUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">View RBAC Tests ↗</a>` : ''}
          </div>

          <button id="modal-footer-close-btn" type="button" class="btn btn-secondary" style="padding: 10px 20px;">
            <span>Close Case Study</span>
          </button>
        </div>
      `;

      // Attach listener to footer close button
      const footerCloseBtn = modalBody.querySelector('#modal-footer-close-btn');
      if (footerCloseBtn) {
        footerCloseBtn.addEventListener('click', () => {
          closeTopLayer(modal);
        });
      }
    }

    modal.removeAttribute('data-closing');
    modal.showModal();
  }
}
