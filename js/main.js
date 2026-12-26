/**
 * NexaScale Digital — Interactive Multi-Page Business Website Scripts
 */

(function () {
  /* ------------------------------------------------------------------------
     1. Responsive Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("primary-menu");

  if (navToggle && navMenu) {
    function setMenuOpen(isOpen) {
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navMenu.classList.toggle("is-open", isOpen);
    }

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });

    document.addEventListener("click", (event) => {
      if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Scroll-to-Top Floating Button
     ------------------------------------------------------------------------ */
  const scrollTopBtn = document.getElementById("scroll-top-btn");
  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      scrollTopBtn.hidden = window.scrollY < 280;
    });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     3. Home Page — Interactive Testimonials Carousel
     ------------------------------------------------------------------------ */
  const testimonialWidget = document.querySelector("[data-testimonial-widget]");
  if (testimonialWidget) {
    const testimonials = [
      {
        quote:
          '"NexaScale Digital redesigned our customer portal and cut page load times by 62%. Their communication and execution were top-notch."',
        author: "Rohan Mehta",
        role: "Founder, FinPulse Analytics",
      },
      {
        quote:
          '"From wireframes to cloud launch, the team delivered on schedule and gave our mobile conversions an immediate lift."',
        author: "Neha Kulkarni",
        role: "Product Manager, CartFlow Retail",
      },
      {
        quote:
          '"Clean architecture, responsive support, and zero guesswork. They feel like an extension of our internal engineering team."',
        author: "Vikram Desai",
        role: "Director, EduBridge Systems",
      },
    ];

    let currentIndex = 0;
    const quoteEl = document.getElementById("testimonial-quote");
    const authorEl = document.getElementById("testimonial-author");
    const roleEl = document.getElementById("testimonial-role");
    const prevBtn = document.getElementById("prev-testimonial");
    const nextBtn = document.getElementById("next-testimonial");
    const dots = testimonialWidget.querySelectorAll(".dot");

    function renderTestimonial(index) {
      currentIndex = (index + testimonials.length) % testimonials.length;
      const item = testimonials[currentIndex];
      quoteEl.textContent = item.quote;
      authorEl.textContent = item.author;
      roleEl.textContent = item.role;

      dots.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === currentIndex);
      });
    }

    prevBtn.addEventListener("click", () => renderTestimonial(currentIndex - 1));
    nextBtn.addEventListener("click", () => renderTestimonial(currentIndex + 1));
    dots.forEach((dot) => {
      dot.addEventListener("click", () => renderTestimonial(Number(dot.dataset.index)));
    });
  }

  /* ------------------------------------------------------------------------
     4. About Page — Mission / Vision / Values Tabs
     ------------------------------------------------------------------------ */
  const tabsWidget = document.querySelector("[data-tabs-widget]");
  if (tabsWidget) {
    const tabButtons = tabsWidget.querySelectorAll(".tab-btn");
    const tabPanels = tabsWidget.querySelectorAll(".tab-panel");

    tabButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.dataset.tab;

        tabButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });

        tabPanels.forEach((panel) => {
          const match = panel.dataset.panel === target;
          panel.classList.toggle("is-active", match);
          panel.hidden = !match;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Services Page — Category Filter & Pricing Toggle
     ------------------------------------------------------------------------ */
  const filterPills = document.querySelectorAll("[data-service-filter]");
  const serviceCards = document.querySelectorAll(".service-card");

  if (filterPills.length > 0 && serviceCards.length > 0) {
    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const category = pill.dataset.serviceFilter;

        filterPills.forEach((btn) => {
          const active = btn === pill;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });

        serviceCards.forEach((card) => {
          const matches = category === "all" || card.dataset.category === category;
          card.hidden = !matches;
        });
      });
    });
  }

  const billingButtons = document.querySelectorAll("[data-billing]");
  const priceValues = document.querySelectorAll(".price-value");

  if (billingButtons.length > 0 && priceValues.length > 0) {
    billingButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.billing;

        billingButtons.forEach((btn) => {
          btn.classList.toggle("is-active", btn === button);
        });

        priceValues.forEach((priceEl) => {
          priceEl.textContent =
            mode === "retainer" ? priceEl.dataset.retainer : priceEl.dataset.project;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. FAQ Page — Accordion & Live Search
     ------------------------------------------------------------------------ */
  const faqList = document.getElementById("faq-list");
  if (faqList) {
    const faqItems = faqList.querySelectorAll(".faq-item");
    const faqSearch = document.getElementById("faq-search");
    const faqEmpty = document.getElementById("faq-empty");

    faqItems.forEach((item) => {
      const questionBtn = item.querySelector(".faq-question");
      const answerEl = item.querySelector(".faq-answer");
      const iconEl = item.querySelector(".faq-icon");

      questionBtn.addEventListener("click", () => {
        const isExpanded = questionBtn.getAttribute("aria-expanded") === "true";
        questionBtn.setAttribute("aria-expanded", String(!isExpanded));
        answerEl.hidden = isExpanded;
        iconEl.textContent = isExpanded ? "+" : "−";
      });
    });

    if (faqSearch) {
      faqSearch.addEventListener("input", () => {
        const query = faqSearch.value.trim().toLowerCase();
        let visibleCount = 0;

        faqItems.forEach((item) => {
          const matches = item.textContent.toLowerCase().includes(query);
          item.hidden = !matches;
          if (matches) visibleCount += 1;
        });

        if (faqEmpty) {
          faqEmpty.hidden = visibleCount > 0;
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Contact Page — Functional Validated Contact Form
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const fullNameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const serviceSelect = document.getElementById("service");
    const messageInput = document.getElementById("message");
    const formSuccess = document.getElementById("form-success");
    const successSummary = document.getElementById("success-summary");
    const ticketIdEl = document.getElementById("ticket-id");
    const newInquiryBtn = document.getElementById("new-inquiry-btn");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setFieldError(inputEl, errorId, message) {
      const errorEl = document.getElementById(errorId);
      if (errorEl) {
        errorEl.textContent = message;
      }
      inputEl.classList.toggle("is-invalid", Boolean(message));
    }

    function validateForm() {
      let valid = true;

      if (fullNameInput.value.trim().length < 2) {
        setFieldError(fullNameInput, "error-full-name", "Please enter your full name.");
        valid = false;
      } else {
        setFieldError(fullNameInput, "error-full-name", "");
      }

      if (!emailRegex.test(emailInput.value.trim())) {
        setFieldError(emailInput, "error-email", "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError(emailInput, "error-email", "");
      }

      const phoneVal = phoneInput.value.trim();
      if (phoneVal && phoneVal.replace(/\D/g, "").length < 7) {
        setFieldError(phoneInput, "error-phone", "Enter a valid phone number or leave blank.");
        valid = false;
      } else {
        setFieldError(phoneInput, "error-phone", "");
      }

      if (!serviceSelect.value) {
        setFieldError(serviceSelect, "error-service", "Please choose a service.");
        valid = false;
      } else {
        setFieldError(serviceSelect, "error-service", "");
      }

      if (messageInput.value.trim().length < 10) {
        setFieldError(
          messageInput,
          "error-message",
          "Please share at least 10 characters about your project."
        );
        valid = false;
      } else {
        setFieldError(messageInput, "error-message", "");
      }

      return valid;
    }

    [fullNameInput, emailInput, phoneInput, serviceSelect, messageInput].forEach((field) => {
      field.addEventListener("input", () => {
        if (field.classList.contains("is-invalid")) {
          validateForm();
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!validateForm()) {
        return;
      }

      const ticketRef = `NS-${Math.floor(100000 + Math.random() * 900000)}`;
      const name = fullNameInput.value.trim();
      const service = serviceSelect.value;

      // Save last inquiry locally for reference
      try {
        localStorage.setItem(
          "nexascale_last_inquiry",
          JSON.stringify({
            ticketRef,
            name,
            email: emailInput.value.trim(),
            service,
            submittedAt: new Date().toISOString(),
          })
        );
      } catch (error) {
        console.warn("Could not store inquiry locally:", error);
      }

      successSummary.textContent = `Thank you, ${name}! Your inquiry for ${service} has been submitted. Our team will contact you at ${emailInput.value.trim()} within 24 hours.`;
      ticketIdEl.textContent = ticketRef;

      contactForm.hidden = true;
      formSuccess.hidden = false;
      contactForm.reset();
    });

    if (newInquiryBtn) {
      newInquiryBtn.addEventListener("click", () => {
        formSuccess.hidden = true;
        contactForm.hidden = false;
      });
    }
  }
})();
