// script.js
// Paper §9: Script Engine — validation, screen logic, LLM-style guidance
// "Scripts handle predictable tasks; LLMs handle adaptive language tasks."

// ── Validation (paper §9 baseline) ────────────────────────────────
function validateLogin(email, password) {
  if (!email.trim())       return { field: 'email',    msg: 'Please enter your email or username.' };
  if (password.length < 6) return { field: 'password', msg: 'Please enter at least 6 characters.' };
  return null;
}

// ── LLM-style suggestion (paper §9 guideButton logic) ─────────────
var LLM_SUGGESTIONS = {
  'Dashboard':      'Start with the Dashboard. It gives you a full overview of your workspace at a glance.',
  'My Tasks':       'Start with My Tasks. It shows the most common action and helps you continue step by step.',
  'Messages':       'Check Messages to stay updated. Unread messages from your team are shown first.',
  'Help me choose': 'Start with My Tasks. It shows the most common action and helps you continue step by step.'
};

// ── DOM ready ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {

  var emailInput        = document.getElementById('email');
  var passwordInput     = document.getElementById('password');
  var emailErr          = document.getElementById('email-err');
  var pwErr             = document.getElementById('pw-err');
  var signInBtn         = document.getElementById('sign-in-btn');
  var loginScreen       = document.getElementById('login-screen');
  var menuScreen        = document.getElementById('menu-screen');
  var suggestionBox     = document.getElementById('suggestion-box');
  var loginSuggestion   = document.getElementById('login-suggestion-box');
  var menuBtns          = document.querySelectorAll('.menu-btn');
  var helpLink          = document.getElementById('help-link');
  var passkeyLink       = document.getElementById('passkey-link');

  // Clear errors on input
  emailInput.addEventListener('input', function () {
    emailErr.textContent = '';
    emailInput.classList.remove('error');
  });
  passwordInput.addEventListener('input', function () {
    pwErr.textContent = '';
    passwordInput.classList.remove('error');
  });

  // Sign in button — paper §9
  signInBtn.addEventListener('click', function () {
    emailErr.textContent = '';
    pwErr.textContent = '';
    emailInput.classList.remove('error');
    passwordInput.classList.remove('error');

    var err = validateLogin(emailInput.value, passwordInput.value);

    if (err) {
      if (err.field === 'email') {
        emailErr.textContent = err.msg;
        emailInput.classList.add('error');
        emailInput.focus();
      } else {
        pwErr.textContent = err.msg;
        passwordInput.classList.add('error');
        passwordInput.focus();
      }
      return;
    }

    // Success: transition to menu screen — paper §9 showScreen('menu')
    loginScreen.classList.add('hidden');
    menuScreen.classList.remove('hidden');

    // Auto-show LLM suggestion for "Help me choose"
    suggestionBox.textContent = LLM_SUGGESTIONS['Help me choose'];
    suggestionBox.classList.add('visible');
    document.getElementById('help-me-btn').classList.add('active');
  });

  // Menu buttons — track clicks, show LLM suggestion
  menuBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      menuBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      suggestionBox.textContent = LLM_SUGGESTIONS[btn.dataset.item] || '';
      suggestionBox.classList.add('visible');
    });
  });

  // Need help link
  helpLink.addEventListener('click', function (e) {
    e.preventDefault();
    loginSuggestion.textContent = 'Enter your registered email and a password of at least 6 characters to sign in.';
    loginSuggestion.classList.add('visible');
  });

  // Use passkey link — paper §3.1: FIDO passkey option
  passkeyLink.addEventListener('click', function (e) {
    e.preventDefault();
    loginSuggestion.textContent = 'Passkey sign-in uses your device biometric or PIN — no password needed. (Paper §3.1: FIDO Alliance)';
    loginSuggestion.classList.add('visible');
  });

});
