// ===== MAIN JAVASCRIPT FILE =====

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize mobile animation handler
  initMobileAnimations();

  // Initialize AOS (Animate On Scroll)
  AOS.init({
    duration: 1000,
    easing: "ease-in-out",
    once: true,
    mirror: false,
  });

  // Initialize all components
  initNavbar();
  initScrollEffects();
  initCounters();
  initSmoothScroll();
  initLoadingScreen();
  initParallax();
  initDonationForm();
});

// ===== MOBILE ANIMATION HANDLER =====
function initMobileAnimations() {
  function handleMobileAnimations() {
    const isMobile = window.innerWidth <= 768;
    const elementsWithMobileAos = document.querySelectorAll("[data-aos-mobile]");

    elementsWithMobileAos.forEach((element) => {
      const originalAos = element.getAttribute("data-aos");
      const mobileAos = element.getAttribute("data-aos-mobile");

      if (isMobile && mobileAos) {
        // Use mobile animation
        element.setAttribute("data-aos", mobileAos);
      } else if (!isMobile && originalAos) {
        // Use original animation for desktop
        const desktopAos = element.getAttribute("data-aos-desktop") || originalAos;
        element.setAttribute("data-aos", desktopAos);
      }
    });

    // Refresh AOS to apply new animations
    if (typeof AOS !== "undefined") {
      AOS.refresh();
    }
  }

  // Run on load
  handleMobileAnimations();

  // Run on resize with debounce
  let resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleMobileAnimations, 250);
  });
}

// ===== NAVBAR FUNCTIONALITY =====
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");

  // Navbar scroll effect
  window.addEventListener("scroll", function () {
    if (window.scrollY > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Mobile menu close on link click
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      const navbarCollapse = document.querySelector(".navbar-collapse");
      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });
}

// ===== SCROLL EFFECTS =====
function initScrollEffects() {
  // Scroll indicator
  const scrollIndicator = document.querySelector(".scroll-indicator");
  if (scrollIndicator) {
    scrollIndicator.addEventListener("click", function () {
      const aboutSection = document.querySelector(".about-section");
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // Hide scroll indicator on scroll
  window.addEventListener("scroll", function () {
    if (scrollIndicator) {
      if (window.scrollY > 100) {
        scrollIndicator.style.opacity = "0";
      } else {
        scrollIndicator.style.opacity = "1";
      }
    }
  });

  // Parallax effect for hero section
  const heroSection = document.querySelector(".hero-section");
  if (heroSection) {
    window.addEventListener("scroll", function () {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      heroSection.style.transform = `translateY(${rate}px)`;
    });
  }
}

// ===== COUNTER ANIMATION =====
function initCounters() {
  const counters = document.querySelectorAll(".stat-number");
  const speed = 200;

  const animateCounter = (counter) => {
    const target = parseInt(counter.innerText);
    const count = +counter.getAttribute("data-count") || 0;
    const inc = target / speed;

    if (count < target) {
      counter.setAttribute("data-count", Math.ceil(count + inc));
      counter.innerText = Math.ceil(count + inc);
      setTimeout(() => animateCounter(counter), 1);
    } else {
      counter.innerText = target;
    }
  };

  // Intersection Observer for counters
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          counter.setAttribute("data-count", "0");
          animateCounter(counter);
          counterObserver.unobserve(counter);
        }
      });
    },
    { threshold: 0.7 }
  );

  counters.forEach((counter) => {
    counterObserver.observe(counter);
  });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80;

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}

// ===== LOADING SCREEN =====
function initLoadingScreen() {
  const loading = document.querySelector(".loading");

  if (loading) {
    window.addEventListener("load", function () {
      setTimeout(() => {
        loading.classList.add("fade-out");
        setTimeout(() => {
          loading.remove();
        }, 500);
      }, 1000);
    });
  }
}

// ===== DONATION FORM HANDLER =====
function initDonationForm() {
  const donationForm = document.getElementById("donationForm");

  if (donationForm) {
    donationForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const formData = {
        name: document.getElementById("donorName").value,
        phone: document.getElementById("donorPhone").value,
        email: document.getElementById("donorEmail").value || "Tidak diisi",
        amount: document.getElementById("donationAmount").value,
        method: document.getElementById("donationMethod").value,
        date: document.getElementById("donationDate").value,
        note: document.getElementById("donationNote").value || "Tidak ada catatan",
      };

      // Validate required fields
      if (!formData.name || !formData.phone || !formData.amount || !formData.method || !formData.date) {
        showNotification("Mohon lengkapi semua field yang wajib diisi!", "error");
        return;
      }

      // Check privacy agreement
      const privacyCheck = document.getElementById("privacyCheck");
      if (!privacyCheck.checked) {
        showNotification("Mohon setujui kebijakan privasi terlebih dahulu!", "error");
        return;
      }

      // Format amount with thousand separator
      const formattedAmount = new Intl.NumberFormat("id-ID").format(formData.amount);

      // Create WhatsApp message
      const message =
        `*KONFIRMASI DONASI MASJID BAITUL AZIZ*\n\n` +
        `👤 *Nama:* ${formData.name}\n` +
        `📱 *No. Telepon:* ${formData.phone}\n` +
        `📧 *Email:* ${formData.email}\n` +
        `💰 *Jumlah Donasi:* Rp ${formattedAmount}\n` +
        `💳 *Metode Donasi:* ${getMethodName(formData.method)}\n` +
        `📅 *Tanggal Transfer:* ${formatDate(formData.date)}\n` +
        `📝 *Catatan:* ${formData.note}\n\n` +
        `Terima kasih atas donasi Anda untuk pembangunan Masjid Baitul Aziz. Semoga Allah SWT membalas kebaikan Anda. Aamiin 🤲`;

      // WhatsApp number
      const waNumber = "628128535194"; // Added country code

      // Create WhatsApp URL
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

      // Show success notification
      showNotification("Mengarahkan ke WhatsApp...", "success");

      // Redirect to WhatsApp after short delay
      setTimeout(() => {
        window.open(waUrl, "_blank");
      }, 1000);
    });
  }
}

// Helper function to get method display name
function getMethodName(method) {
  const methods = {
    bni: "Bank BNI",
    bri: "Bank BRI",
    mandiri: "Bank Mandiri",
    bca: "Bank BCA",
    dana: "DANA",
    gopay: "GoPay",
    ovo: "OVO",
    cash: "Tunai",
  };
  return methods[method] || method;
}

// Helper function to format date
function formatDate(dateString) {
  const date = new Date(dateString);
  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Jakarta",
  };
  return date.toLocaleDateString("id-ID", options);
}

// ===== PARALLAX EFFECTS =====
function initParallax() {
  const parallaxElements = document.querySelectorAll("[data-parallax]");

  if (parallaxElements.length > 0) {
    window.addEventListener("scroll", function () {
      const scrollTop = window.pageYOffset;

      parallaxElements.forEach((element) => {
        const speed = element.getAttribute("data-parallax") || 0.5;
        const yPos = -(scrollTop * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    });
  }
}

// ===== UTILITY FUNCTIONS =====

// Debounce function for performance
function debounce(func, wait, immediate) {
  let timeout;
  return function executedFunction() {
    const context = this;
    const args = arguments;
    const later = function () {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
}

// Throttle function for scroll events
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return rect.top >= 0 && rect.left >= 0 && rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) && rect.right <= (window.innerWidth || document.documentElement.clientWidth);
}

// Format number with commas
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// ===== FORM VALIDATION =====
function validateForm(form) {
  const inputs = form.querySelectorAll("input[required], textarea[required]");
  let isValid = true;

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      input.classList.add("is-invalid");
      isValid = false;
    } else {
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
    }
  });

  return isValid;
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = "info", duration = 5000) {
  const notification = document.createElement("div");
  notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
  notification.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    `;

  notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

  document.body.appendChild(notification);

  // Auto remove after duration
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, duration);
}

// ===== LAZY LOADING =====
function initLazyLoading() {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

// ===== SEARCH FUNCTIONALITY =====
function initSearch() {
  const searchInput = document.querySelector("#searchInput");
  const searchResults = document.querySelector("#searchResults");

  if (searchInput && searchResults) {
    const debouncedSearch = debounce(function (query) {
      if (query.length > 2) {
        performSearch(query);
      } else {
        searchResults.innerHTML = "";
        searchResults.style.display = "none";
      }
    }, 300);

    searchInput.addEventListener("input", function () {
      debouncedSearch(this.value);
    });
  }
}

function performSearch(query) {
  // Implement search logic here
  console.log("Searching for:", query);
}

// ===== MODAL FUNCTIONALITY =====
function initModals() {
  const modalTriggers = document.querySelectorAll("[data-modal-target]");

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", function () {
      const targetModal = document.querySelector(this.dataset.modalTarget);
      if (targetModal) {
        const modal = new bootstrap.Modal(targetModal);
        modal.show();
      }
    });
  });
}

// ===== BACK TO TOP BUTTON =====
function initBackToTop() {
  const backToTopBtn = document.createElement("button");
  backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
  backToTopBtn.className = "btn btn-primary position-fixed";
  backToTopBtn.style.cssText = `
        bottom: 20px;
        right: 20px;
        z-index: 999;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        display: none;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    `;

  document.body.appendChild(backToTopBtn);

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backToTopBtn.style.display = "block";
    } else {
      backToTopBtn.style.display = "none";
    }
  });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Initialize back to top button
document.addEventListener("DOMContentLoaded", function () {
  initBackToTop();
});

// ===== ERROR HANDLING =====
window.addEventListener("error", function (e) {
  console.error("JavaScript Error:", e.error);
});

// ===== PERFORMANCE MONITORING =====
if ("performance" in window) {
  window.addEventListener("load", function () {
    setTimeout(function () {
      const perfData = performance.getEntriesByType("navigation")[0];
      console.log("Page Load Time:", perfData.loadEventEnd - perfData.loadEventStart, "ms");
    }, 0);
  });
}
