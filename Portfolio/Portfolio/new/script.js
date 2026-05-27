// ================= PAGE LOADER =================

window.addEventListener('load', () => {

  const loader = document.getElementById('loader');

  setTimeout(() => {

    loader.style.opacity = '0';
    loader.style.visibility = 'hidden';

  }, 1200);

});


// ================= PROJECT CARD HOVER =================

const cards = document.querySelectorAll('.project-card');

cards.forEach((card) => {

  card.addEventListener('mouseenter', () => {

    card.style.transform = 'translateY(-10px) scale(1.02)';

  });

  card.addEventListener('mouseleave', () => {

    card.style.transform = 'translateY(0px) scale(1)';

  });

});


// ================= ACTIVE NAVBAR LINK =================

const navLinks = document.querySelectorAll('.navbar nav a');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.navbar nav');

navLinks.forEach((link) => {

  link.addEventListener('click', () => {

    navLinks.forEach((item) => {
      item.classList.remove('active');
    });

    link.classList.add('active');

    if (navMenu.classList.contains('nav-open')) {
      navMenu.classList.remove('nav-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }

  });

});


// ================= MOBILE NAV TOGGLE =================

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('nav-open');
    const isOpen = navMenu.classList.contains('nav-open');

    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}


// ================= CONTACT FORM =================

const contactForm = document.querySelector('.contact-form');
const formFeedback = document.getElementById('form-feedback');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (formFeedback) {
      formFeedback.classList.remove('success', 'error');
      formFeedback.style.display = 'block';
      formFeedback.textContent = 'Sending...';
    }

    const formData = new FormData(contactForm);
    // Ensure FormSubmit receives a reply-to address and a table template so the
    // sender's email and message show up consistently in the forwarded email.
    const emailValue = formData.get('email') || '';
    formData.set('_replyto', emailValue);
    formData.set('_template', 'table');

    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (res.ok) {
        if (formFeedback) {
          formFeedback.textContent = "Thank you for contacting Ayush Raj. Please be patient — you'll get a reply soon.";
          formFeedback.classList.add('success');
        }
        contactForm.reset();
      } else {
        const data = await res.json().catch(() => null);
        const msg = data && data.message ? data.message : 'Submission failed. Please try again later.';
        if (formFeedback) {
          formFeedback.textContent = msg;
          formFeedback.classList.add('error');
        }
      }
    } catch (err) {
      if (formFeedback) {
        formFeedback.textContent = 'Network error. Please try again later.';
        formFeedback.classList.add('error');
      }
    }

    // hide feedback after a while
    setTimeout(() => {
      if (formFeedback) {
        formFeedback.classList.remove('success', 'error');
        formFeedback.style.display = '';
      }
    }, 8000);
  });
}


// ================= SCROLL ANIMATION =================

const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {

  sections.forEach((section) => {

    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100) {

      section.style.opacity = '1';
      section.style.transform = 'translateY(0px)';

    }

  });

});