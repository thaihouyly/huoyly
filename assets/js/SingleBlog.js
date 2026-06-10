/* ============================================================
   main.js — Blog Post Interactions
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  // ── 1. Intersection Observer: fade-up on scroll ──────────
  const fadeCandidates = [
    ".article-intro",
    ".article-subheading",
    ".article-body",
    ".article-figure",
    ".article-quote",
    ".article-meta",
    ".comment",
    ".comment-form-wrapper",
    ".comments-heading",
  ];

  const observerOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-up");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(fadeCandidates.join(", ")).forEach((el) => {
    el.style.opacity = "0"; // hide until observed
    observer.observe(el);
  });

  // ── 2. Comment form submission ───────────────────────────
  const submitBtn = document.getElementById("submitBtn");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const commentList = document.querySelector(".comment-list");

  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      // Basic validation
      if (!name || !message) {
        shake(name ? messageInput : nameInput);
        return;
      }

      // Build a new comment element
      const commentEl = buildComment(name, message);
      commentList.appendChild(commentEl);

      // Animate it in
      commentEl.style.opacity = "0";
      requestAnimationFrame(() => {
        commentEl.classList.add("fade-up");
      });

      // Update comment heading count
      updateCommentCount();

      // Clear the form
      nameInput.value = "";
      emailInput.value = "";
      messageInput.value = "";

      // Scroll to new comment
      commentEl.scrollIntoView({ behavior: "smooth", block: "center" });

      // Show brief toast
      showToast("Comment submitted — pending approval.");
    });
  }

  // ── 3. Share buttons ─────────────────────────────────────
  document.querySelectorAll(".share-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const url = encodeURIComponent(window.location.href);
      const title = encodeURIComponent(document.title);
      const href = btn.getAttribute("href");

      if (btn.getAttribute("aria-label")?.includes("Twitter")) {
        window.open(
          `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
          "_blank",
          "width=560,height=400",
        );
      } else if (btn.getAttribute("aria-label")?.includes("Facebook")) {
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${url}`,
          "_blank",
          "width=560,height=400",
        );
      } else {
        // Copy link
        navigator.clipboard
          .writeText(window.location.href)
          .then(() => {
            showToast("Link copied to clipboard!");
          })
          .catch(() => {
            showToast("Could not copy link.");
          });
      }
    });
  });

  // ── Helpers ───────────────────────────────────────────────

  function buildComment(name, message) {
    const article = document.createElement("article");
    article.className = "comment";

    const initials = name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    const today = new Date().toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    article.innerHTML = `
      <div class="comment-avatar">
        <div class="comment-avatar-placeholder" aria-label="${name}">${initials}</div>
      </div>
      <div class="comment-body">
        <div class="comment-meta">
          <span class="comment-author">${escapeHtml(name)}</span>
          <span class="comment-date">Published on ${today}</span>
        </div>
        <p class="comment-text">${escapeHtml(message)}</p>
      </div>
    `;

    // Inline style for placeholder avatar
    const placeholder = article.querySelector(".comment-avatar-placeholder");
    if (placeholder) {
      Object.assign(placeholder.style, {
        width: "38px",
        height: "38px",
        borderRadius: "50%",
        background: "#c8a96e",
        color: "#fff",
        display: "grid",
        placeItems: "center",
        fontSize: "13px",
        fontWeight: "600",
        fontFamily: "var(--ff-body)",
      });
    }

    return article;
  }

  function updateCommentCount() {
    const heading = document.querySelector(".comments-heading");
    if (!heading) return;
    const count = document.querySelectorAll(".comment").length;
    heading.textContent = `${count} Comment${count !== 1 ? "s" : ""}`;
  }

  function shake(el) {
    el.style.transition = "none";
    el.style.borderColor = "#e05252";
    el.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(-6px)" },
        { transform: "translateX(6px)" },
        { transform: "translateX(-4px)" },
        { transform: "translateX(4px)" },
        { transform: "translateX(0)" },
      ],
      { duration: 320, easing: "ease-out" },
    ).finished.then(() => {
      el.style.borderColor = "";
    });
    el.focus();
  }

  function showToast(text) {
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = text;

    Object.assign(toast.style, {
      position: "fixed",
      bottom: "28px",
      left: "50%",
      transform: "translateX(-50%) translateY(20px)",
      background: "#1a1a1a",
      color: "#fff",
      padding: "10px 22px",
      borderRadius: "4px",
      fontSize: "13px",
      fontFamily: "var(--ff-body)",
      letterSpacing: ".03em",
      zIndex: "9999",
      opacity: "0",
      transition: "opacity .25s, transform .25s",
      pointerEvents: "none",
      whiteSpace: "nowrap",
    });

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateX(-50%) translateY(0)";
    });

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-50%) translateY(10px)";
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
});
