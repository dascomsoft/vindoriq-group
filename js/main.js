/* ============================================================
   VINDORIQ GROUP — Point d'entrée principal
   ============================================================ */
(function () {
  'use strict';

  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.getElementById('contact-form');
  if (!form) return;

  const successMsg = document.getElementById('form-success');
  const errorMsg = document.getElementById('form-error');

  const showError = (field, message) => {
    const el = form.querySelector(`[data-error-for="${field}"]`);
    if (el) el.textContent = message;
  };

  const clearErrors = () => {
    form.querySelectorAll('.form__error').forEach((el) => (el.textContent = ''));
    if (errorMsg) errorMsg.className = 'form__message';
    if (successMsg) successMsg.className = 'form__message';
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Pré-sélection du pôle via ?pole=xxx
  const params = new URLSearchParams(window.location.search);
  const preselectedPole = params.get('pole');
  if (preselectedPole && form.pole) {
    const option = Array.from(form.pole.options).find(
      (opt) => opt.value === preselectedPole
    );
    if (option) form.pole.value = preselectedPole;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    let valid = true;

    const firstName = form.firstname.value.trim();
    const lastName = form.lastname.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const company = form.company.value.trim();
    const pole = form.pole.value;
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();
    const consent = form.consent.checked;

    if (!firstName) { showError('firstname', 'Le prénom est requis.'); valid = false; }
    if (!lastName) { showError('lastname', 'Le nom est requis.'); valid = false; }
    if (!email) { showError('email', "L'adresse e-mail est requise."); valid = false; }
    else if (!validateEmail(email)) { showError('email', 'Adresse e-mail invalide.'); valid = false; }
    if (!phone) { showError('phone', 'Le téléphone est requis.'); valid = false; }
    if (!company) { showError('company', "L'entreprise est requise."); valid = false; }
    if (!pole) { showError('pole', 'Veuillez sélectionner un pôle.'); valid = false; }
    if (!subject) { showError('subject', "L'objet est requis."); valid = false; }
    if (!message) { showError('message', 'Le message est requis.'); valid = false; }
    if (!consent) { showError('consent', 'Le consentement est requis.'); valid = false; }

    if (!valid) {
      if (errorMsg) {
        errorMsg.textContent = 'Veuillez corriger les erreurs ci-dessus avant d’envoyer.';
        errorMsg.className = 'form__message error';
      }
      return;
    }

    if (successMsg) {
      successMsg.textContent =
        'Merci pour votre message. Votre demande a bien été enregistrée localement. ' +
        "Un service d'envoi sera connecté prochainement — en attendant, vous pouvez nous écrire directement à contact@vindoriq.group.";
      successMsg.className = 'form__message success';
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    form.reset();
  });
})();