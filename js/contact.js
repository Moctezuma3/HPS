/* ============================================
   CONTACT.JS — Multi-step form logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('contactForm');
  const successEl = document.getElementById('formSuccess');
  const progressSteps = document.querySelectorAll('.form-progress__step');

  let currentStep = 1;
  const totalSteps = 6;

  /* ── Update progress bar ── */
  function updateProgress(step) {
    progressSteps.forEach((el, i) => {
      el.classList.remove('active', 'completed');
      if (i + 1 < step) el.classList.add('completed');
      if (i + 1 === step) el.classList.add('active');
    });
  }

  /* ── Show step ── */
  function goToStep(step) {
    const prev = document.getElementById(`step${currentStep}`);
    const next = document.getElementById(`step${step}`);

    if (!next) return;

    // Animate out
    gsap.to(prev, {
      opacity: 0,
      x: step > currentStep ? -30 : 30,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: () => {
        prev.classList.remove('active');
        next.classList.add('active');
        gsap.fromTo(next,
          { opacity: 0, x: step > currentStep ? 30 : -30 },
          { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' }
        );
      }
    });

    currentStep = step;
    updateProgress(step);
  }

  /* ── Button wiring ── */
  // Step 1
  document.getElementById('next1')?.addEventListener('click', () => {
    goToStep(2);
  });

  // Step 2
  document.getElementById('back2')?.addEventListener('click', () => goToStep(1));
  document.getElementById('next2')?.addEventListener('click', () => goToStep(3));

  // Step 3
  document.getElementById('back3')?.addEventListener('click', () => goToStep(2));
  document.getElementById('next3')?.addEventListener('click', () => goToStep(4));

  // Step 4
  document.getElementById('back4')?.addEventListener('click', () => goToStep(3));
  document.getElementById('next4')?.addEventListener('click', () => goToStep(5));

  // Step 5
  document.getElementById('back5')?.addEventListener('click', () => goToStep(4));
  document.getElementById('next5')?.addEventListener('click', () => goToStep(6));

  // Step 6
  document.getElementById('back6')?.addEventListener('click', () => goToStep(5));

  /* ── Form submit ── */
  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const email = document.getElementById('email');
    const firstName = document.getElementById('firstName');
    const company = document.getElementById('company');

    if (!email?.value || !firstName?.value || !company?.value) {
      // Highlight empty fields
      [email, firstName, company].forEach(field => {
        if (field && !field.value) {
          field.style.borderColor = 'var(--error)';
          setTimeout(() => field.style.borderColor = '', 2000);
        }
      });
      return;
    }

    // Animate form out, show success
    gsap.to(form, {
      opacity: 0,
      y: -20,
      duration: 0.4,
      ease: 'power2.in',
      onComplete: () => {
        form.style.display = 'none';
        document.querySelector('.form-progress').style.display = 'none';
        successEl.classList.add('active');
        gsap.from(successEl, { opacity: 0, y: 20, duration: 0.5, ease: 'power2.out' });
      }
    });
  });

  /* ── Auto-advance on radio select ── */
  const radioStepMap = {
    'requestType': 'next1',
    'clientType': 'next2',
    'volume': 'next3',
    'urgency': 'next5'
  };

  Object.entries(radioStepMap).forEach(([name, btnId]) => {
    document.querySelectorAll(`input[name="${name}"]`).forEach(radio => {
      radio.addEventListener('change', () => {
        // Short delay for visual feedback
        setTimeout(() => {
          document.getElementById(btnId)?.click();
        }, 400);
      });
    });
  });

});
