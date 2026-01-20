const setCurrentYear = () => {
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
};

const enableScrollLinks = () => {
  const scrollButtons = document.querySelectorAll('[data-scroll]');
  scrollButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      const targetId = button.getAttribute('data-scroll');
      const target = document.getElementById(targetId);
      if (targetId === 'top') {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
};

const initModal = () => {
  const modalTriggers = document.querySelectorAll('[data-modal-trigger]');
  const focusableSelectors = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
  let previousFocus = null;
  const modalDefaults = {
    title: 'Project spotlight',
    desc: 'Detailed case study coming soon. Check back shortly for the full breakdown.',
    highlights: ['Tailored visual system rollout', 'Partner enablement toolkit', 'Performance recap + learnings'],
    image: 'assets/img/project-placeholder.svg',
    imageAlt: 'Placeholder project details graphic',
  };

  const populateModal = (modal, trigger) => {
    const titleEl = modal.querySelector('[data-modal-field="title"]');
    const descEl = modal.querySelector('[data-modal-field="desc"]');
    const listEl = modal.querySelector('[data-modal-field="list"]');
    const imageEl = modal.querySelector('[data-modal-field="image"]');

    const dataset = trigger?.dataset || {};
    const highlights = dataset.modalHighlights
      ? dataset.modalHighlights.split('|').map((item) => item.trim()).filter(Boolean)
      : modalDefaults.highlights;

    if (titleEl) {
      titleEl.textContent = dataset.modalTitle || modalDefaults.title;
    }

    if (descEl) {
      descEl.textContent = dataset.modalDesc || modalDefaults.desc;
    }

    if (listEl) {
      listEl.innerHTML = '';
      highlights.forEach((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        listEl.appendChild(li);
      });
    }

    if (imageEl) {
      imageEl.src = dataset.modalImage || modalDefaults.image;
      imageEl.alt = dataset.modalImageAlt || modalDefaults.imageAlt;
    }
  };

  const trapFocus = (event, modal) => {
    const focusable = modal.querySelectorAll(focusableSelectors);
    if (!focusable.length) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.key === 'Tab') {
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const closeModal = (modal) => {
    if (!modal) {
      return;
    }
    modal.setAttribute('aria-hidden', 'true');
    modal.removeEventListener('keydown', modal._trapHandler);
    document.removeEventListener('keydown', modal._escHandler);
    modal._trapHandler = null;
    modal._escHandler = null;
    if (previousFocus) {
      previousFocus.focus();
    }
  };

  const openModal = (modal, trigger) => {
    if (!modal) {
      return;
    }
    populateModal(modal, trigger);
    previousFocus = document.activeElement;
    modal.setAttribute('aria-hidden', 'false');
    const focusable = modal.querySelectorAll(focusableSelectors);
    if (focusable.length) {
      focusable[0].focus();
    }

    modal._trapHandler = (event) => trapFocus(event, modal);
    modal._escHandler = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal(modal);
      }
    };

    modal.addEventListener('keydown', modal._trapHandler);
    document.addEventListener('keydown', modal._escHandler);
  };

  document.querySelectorAll('[data-modal-close]').forEach((closeButton) => {
    closeButton.addEventListener('click', () => {
      const modal = closeButton.closest('.modal');
      closeModal(modal);
    });
  });

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-modal-target');
      const modal = document.getElementById(targetId);
      openModal(modal, trigger);
    });
  });
};

const initTooltips = () => {
  const triggers = document.querySelectorAll('[data-tooltip-trigger]');
  if (!triggers.length) {
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const positionTooltip = (trigger, tooltip, gap = 12) => {
    const rect = trigger.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    const viewportTop = 0;
    const viewportBottom = window.innerHeight;

    let top = rect.top - tooltipRect.height - gap;
    if (top < viewportTop + 8) {
      top = rect.bottom + gap;
    }

    const maxTop = viewportBottom - tooltipRect.height - 8;
    const minTop = viewportTop + 8;
    top = Math.min(Math.max(top, minTop), maxTop);

    let left = rect.left + rect.width / 2 - tooltipRect.width / 2;
    const minLeft = 12;
    const maxLeft = window.innerWidth - tooltipRect.width - 12;
    left = Math.min(Math.max(left, minLeft), maxLeft);

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
  };

  const showTooltip = (trigger, tooltip, gap) => {
    if (!tooltip) {
      return;
    }
    tooltip.hidden = false;
    positionTooltip(trigger, tooltip, gap);
    tooltip.classList.add('is-visible');
    trigger.setAttribute('data-tooltip-active', 'true');
  };

  const hideTooltip = (trigger, tooltip) => {
    if (!tooltip) {
      return;
    }
    tooltip.classList.remove('is-visible');
    trigger.removeAttribute('data-tooltip-active');
    tooltip.hidden = true;
  };

  triggers.forEach((trigger) => {
    const tooltipId = trigger.getAttribute('data-tooltip-id');
    const tooltip = document.getElementById(tooltipId);
    if (!tooltip) {
      return;
    }

    const customOffset = parseInt(trigger.getAttribute('data-tooltip-offset') || '', 10);
    const tooltipOffset = Number.isNaN(customOffset) ? 12 : customOffset;

    const handleEnter = () => showTooltip(trigger, tooltip, tooltipOffset);
    const handleLeave = () => hideTooltip(trigger, tooltip);

    trigger.addEventListener('mouseenter', handleEnter);
    trigger.addEventListener('mouseleave', handleLeave);
    trigger.addEventListener('focus', handleEnter);
    trigger.addEventListener('blur', handleLeave);

    window.addEventListener('scroll', () => {
      if (trigger.getAttribute('data-tooltip-active') === 'true') {
        positionTooltip(trigger, tooltip, tooltipOffset);
      }
    });

    if (!prefersReducedMotion) {
      window.addEventListener('resize', () => {
        if (trigger.getAttribute('data-tooltip-active') === 'true') {
          positionTooltip(trigger, tooltip, tooltipOffset);
        }
      });
    }
  });
};

const initScrollReveal = () => {
  const revealItems = document.querySelectorAll('.reveal-on-scroll');
  if (!revealItems.length) {
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: '0px 0px -10% 0px',
    }
  );

  revealItems.forEach((item) => observer.observe(item));
};

window.addEventListener('DOMContentLoaded', () => {
  setCurrentYear();
  enableScrollLinks();
  initModal();
  initTooltips();
  initScrollReveal();
});
