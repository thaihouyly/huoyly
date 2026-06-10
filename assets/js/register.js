// ================================
//  CREATE ACCOUNT PAGE — script.js
// ================================

document.addEventListener("DOMContentLoaded", () => {
  // ---- Form submit ----
  const form = document.getElementById("registerForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const tmc = document.getElementById("tmc").checked;

    // Validation
    if (!email || !password || !confirmPassword) {
      showError("Please fill in all fields.");
      return;
    }

    if (!isValidEmail(email)) {
      showError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      showError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      showError("Passwords do not match.");
      return;
    }

    if (!tmc) {
      showError("You must accept the Terms and Conditions.");
      return;
    }

    // Success
    console.log("Account created:", { email });
    alert("Account created successfully! Welcome.");
    form.reset();
  });

  // ---- Social buttons ----
  document.getElementById("btnGoogle").addEventListener("click", (e) => {
    e.preventDefault();
    alert("Sign up with Google clicked.");
  });

  document.getElementById("btnApple").addEventListener("click", (e) => {
    e.preventDefault();
    alert("Sign up with Apple clicked.");
  });

  document.getElementById("btnFacebook").addEventListener("click", (e) => {
    e.preventDefault();
    alert("Sign up with Facebook clicked.");
  });
});

// ---- Helpers ----
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(msg) {
  alert(msg);
}
