/**
 * Contact & Utilities Module
 * Copy email action, live PKT time ticker, toast feedback, and accessible form validation
 */

export function initContact() {
  const copyBtn = document.getElementById('btn-copy-email');
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');
  const timeClock = document.getElementById('local-time-display');

  // Copy Email to Clipboard
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'abdulsamadchishti07@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email address copied to clipboard!');
        const btnText = copyBtn.querySelector('.btn-copy-text');
        if (btnText) {
          const original = btnText.textContent;
          btnText.textContent = 'Copied!';
          setTimeout(() => {
            btnText.textContent = original;
          }, 2000);
        }
      } catch (err) {
        // Fallback prompt if clipboard API is restricted
        prompt('Copy email address:', email);
      }
    });
  }

  // Modern Accessible Form Validation (:user-invalid sync with aria-invalid)
  if (contactForm) {
    const inputs = contactForm.querySelectorAll('input:not([name="_honey"]):not([type="hidden"]), textarea');
    const formStatus = document.getElementById('form-status');

    const setFormStatus = (type, message) => {
      if (formStatus) {
        formStatus.hidden = false;
        formStatus.className = `form-status ${type === 'success' ? 'is-success' : 'is-error'}`;
        formStatus.textContent = `${type === 'success' ? '✓' : '⚠'} ${message}`;
      }
      showToast(message);
    };

    const syncAria = (el) => {
      if (!el.validity.valid) {
        el.setAttribute('aria-invalid', 'true');
      } else {
        el.removeAttribute('aria-invalid');
      }
    };

    inputs.forEach((input) => {
      input.addEventListener('blur', () => {
        if (input.value !== '' || input.matches(':user-invalid')) syncAria(input);
      });
      input.addEventListener('input', () => {
        if (input.hasAttribute('aria-invalid')) {
          syncAria(input);
        }
      });
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        inputs.forEach((input) => {
          if (!input.validity.valid) input.setAttribute('aria-invalid', 'true');
        });
        contactForm.reportValidity();
        contactForm.querySelector(':invalid')?.focus();
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalHtml = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending...</span>`;
      if (formStatus) formStatus.hidden = true;

      // FormSubmit.co AJAX endpoint (free, zero API key, forwards to abdulsamadchishti07@gmail.com)
      const FORM_ENDPOINT = 'https://formsubmit.co/ajax/abdulsamadchishti07@gmail.com';

      const formData = new FormData(contactForm);
      const payload = {
        name: formData.get('name') || '',
        email: formData.get('email') || '',
        subject: formData.get('subject') || 'New Portfolio Message',
        message: formData.get('message') || '',
        _honey: formData.get('_honey') || '',
        _subject: `Portfolio Contact: ${formData.get('subject') || 'General Inquiry'} (${formData.get('name') || 'Visitor'})`
      };

      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json().catch(() => null);
        const succeeded = res.ok && data && (data.success === true || data.success === 'true');

        if (succeeded) {
          contactForm.reset();
          inputs.forEach((input) => input.removeAttribute('aria-invalid'));
          setFormStatus('success', 'Message sent. Thanks for reaching out — I will reply shortly.');
        } else {
          const detail = data && typeof data.message === 'string' && data.message.trim()
            ? ` (${data.message.trim()})`
            : '';
          throw new Error(`Submission rejected${detail}`);
        }
      } catch (err) {
        // Keep form values intact on error so visitors never lose their message
        setFormStatus('error', 'Could not send message. Your text was kept — try again or email abdulsamadchishti07@gmail.com directly.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
    });
  }

  // Floating Toast System
  function showToast(message) {
    if (!toast) return;
    const toastMessage = toast.querySelector('.toast-message') || toast;
    toastMessage.textContent = message;
    toast.classList.add('show');
    toast.setAttribute('aria-hidden', 'false');

    setTimeout(() => {
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden', 'true');
    }, 3500);
  }

  // Local Time Clock according to visitor's system timezone
  function updateTime() {
    if (!timeClock) return;
    try {
      const now = new Date();
      timeClock.textContent = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (e) {
      timeClock.textContent = '';
    }
  }

  updateTime();
  setInterval(updateTime, 30000);
}
