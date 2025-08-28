// script.js
document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('contactForm');
  const emailInput = document.getElementById('email');
  const formMessage = document.getElementById('formMessage');
  const yearSpan = document.getElementById('year');

  // Set current year in footer
  yearSpan.textContent = new Date().getFullYear();

  // Form submission handler
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic email validation
    const emailValue = emailInput.value.trim();
    if (!emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Simulate form send
    formMessage.classList.remove('hidden');
    formMessage.style.opacity = '0';
    setTimeout(() => {
      formMessage.style.transition = 'opacity 0.5s ease-in-out';
      formMessage.style.opacity = '1';
    }, 50);

    // Reset form
    emailInput.value = '';

    // Hide message after 4 seconds
    setTimeout(() => {
      formMessage.style.opacity = '0';
      setTimeout(() => {
        formMessage.classList.add('hidden');
      }, 500);
    }, 4000);
  });
});

function toggleMenu() {
  var menu = document.getElementById("navMenu");
  if (menu.style.display === "flex") {
    menu.style.display = "none";
  } else {
    menu.style.display = "flex";
  }
}

function toggleDropdown(event) {
  // Prevent link click behavior
  event.preventDefault();
  var dropdown = document.getElementById("dropdownMenu");

  if (dropdown.style.display === "block") {
    dropdown.style.display = "none";
  } else {
    dropdown.style.display = "block";
  }
}
