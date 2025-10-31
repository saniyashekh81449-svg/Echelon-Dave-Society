// Basic interactions: modal open/close, simple form handling, hamburger toggle
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal');
  const joinBtn = document.getElementById('joinBtn');
  const joinBtn2 = document.getElementById('joinBtn2');
  const joinBtnHeader = document.getElementById('joinBtnHeader');
  const modalClose = document.getElementById('modalClose');
  const modalCancel = document.getElementById('modalCancel');
  const backdrop = document.getElementById('backdrop');
  const joinForm = document.getElementById('joinForm');
  const formMsg = document.getElementById('formMsg');
  const yearSpan = document.getElementById('year');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');

  // set year
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // modal helpers
  function openModal() {
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    formMsg.textContent = '';
    // focus first input
    setTimeout(() => {
      const first = document.getElementById('name');
      if (first) first.focus();
    }, 50);
  }
  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // event listeners
  [joinBtn, joinBtn2, joinBtnHeader].forEach(b => {
    if (b) b.addEventListener('click', (e) => { e.preventDefault(); openModal(); });
  });
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCancel) modalCancel.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  // esc to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // simple responsive hamburger
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      if (navLinks.style.display === 'flex') {
        navLinks.style.display = '';
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.right = '18px';
        navLinks.style.top = '62px';
        navLinks.style.background = 'rgba(6,10,16,0.9)';
        navLinks.style.padding = '12px';
        navLinks.style.borderRadius = '8px';
      }
    });
  }

  // form submit (demo only — no server)
  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const interest = document.getElementById('interest').value;

      if (!name || !email) {
        formMsg.textContent = 'Please provide your name and a valid email.';
        return;
      }
      // very simple email check
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        formMsg.textContent = 'Please enter a valid email address.';
        return;
      }

      // emulate an async signup and show success (no background calls)
      formMsg.textContent = 'Sending request…';
      setTimeout(() => {
        formMsg.textContent = `Thanks, ${name}! Your request for "${interest}" has been received. We'll contact you at ${email}.`;
        joinForm.reset();
        // keep modal open so user sees confirmation; close after short delay
        setTimeout(closeModal, 2200);
      }, 900);
    });
  }
});
// ===== Popup join button =====
const popupBtn = document.getElementById("popupBtn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

popupBtn.addEventListener("click", () => {
  popup.style.display = "flex";
});

closePopup.addEventListener("click", () => {
  popup.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});

