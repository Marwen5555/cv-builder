      // Mobile menu toggle
      document
        .getElementById("mobileMenuButton")
        .addEventListener("click", function () {
          const mobileMenu = document.getElementById("mobileMenu");
          const menuIcon = document.getElementById("menuIcon");

          mobileMenu.classList.toggle("show");

          // Toggle between hamburger and X icon
          if (mobileMenu.classList.contains("show")) {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-times");
          } else {
            menuIcon.classList.remove("fa-times");
            menuIcon.classList.add("fa-bars");
          }
        });

      // Close mobile menu when clicking on links
      document.querySelectorAll("#mobileMenu a").forEach((link) => {
        link.addEventListener("click", () => {
          const mobileMenu = document.getElementById("mobileMenu");
          const menuIcon = document.getElementById("menuIcon");

          mobileMenu.classList.remove("show");
          menuIcon.classList.remove("fa-times");
          menuIcon.classList.add("fa-bars");
        });
      });

      // Smooth scrolling for anchor links
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const targetId = this.getAttribute("href");
          if (targetId === "#") return;
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: "smooth",
            });
          }
        });
      });

      // Scroll to top functionality
      function initScrollToTop() {
        const scrollToTopButton = document.getElementById("scrollToTop");
        const featuresSection = document.getElementById("fonctionnalites");

        function toggleScrollToTopButton() {
          if (!featuresSection) return;
          
          const featuresSectionTop = featuresSection.offsetTop;
          const scrollPosition = window.scrollY;
          
          if (scrollPosition > featuresSectionTop) {
            scrollToTopButton.classList.add("show");
          } else {
            scrollToTopButton.classList.remove("show");
          }
        }

        // Scroll to top when button is clicked
        if (scrollToTopButton) {
          scrollToTopButton.addEventListener("click", function() {
            window.scrollTo({
              top: 0,
              behavior: "smooth"
            });
          });

          // Show/hide button based on scroll position
          window.addEventListener("scroll", toggleScrollToTopButton);
        }
      }

      // Testimonial Carousel
      function initCarousel() {
        const carousel = document.getElementById("testimonialCarousel");
        const prevButton = document.getElementById("prevTestimonial");
        const nextButton = document.getElementById("nextTestimonial");
        const indicators = document.querySelectorAll(".carousel-indicator");
        const slides = document.querySelectorAll("#testimonialCarousel > div");

        let currentSlide = 0;
        const slideWidth = slides[0] ? slides[0].offsetWidth + 24 : 0;

        // Navigation functions
        function goToSlide(slideIndex) {
          if (!slides.length) return;
          currentSlide = slideIndex;
          carousel.scrollTo({
            left: slideIndex * slideWidth,
            behavior: "smooth",
          });
          updateIndicators();
        }

        function updateIndicators() {
          indicators.forEach((indicator, index) => {
            if (index === currentSlide) {
              indicator.classList.add("bg-mainColor", "scale-125");
              indicator.classList.remove("bg-gray-300");
            } else {
              indicator.classList.add("bg-gray-300");
              indicator.classList.remove("bg-mainColor", "scale-125");
            }
          });
        }

        // Event listeners for carousel
        if (prevButton && nextButton) {
          prevButton.addEventListener("click", () => {
            currentSlide =
              currentSlide > 0 ? currentSlide - 1 : slides.length - 1;
            goToSlide(currentSlide);
          });

          nextButton.addEventListener("click", () => {
            currentSlide =
              currentSlide < slides.length - 1 ? currentSlide + 1 : 0;
            goToSlide(currentSlide);
          });

          indicators.forEach((indicator, index) => {
            indicator.addEventListener("click", () => goToSlide(index));
          });

          // Touch/swipe support for mobile
          let startX = 0;
          let endX = 0;

          carousel.addEventListener("touchstart", (e) => {
            startX = e.touches[0].clientX;
          });

          carousel.addEventListener("touchend", (e) => {
            endX = e.changedTouches[0].clientX;
            handleSwipe();
          });

          function handleSwipe() {
            const swipeThreshold = 50;
            if (startX - endX > swipeThreshold) {
              currentSlide =
                currentSlide < slides.length - 1 ? currentSlide + 1 : 0;
            } else if (endX - startX > swipeThreshold) {
              currentSlide =
                currentSlide > 0 ? currentSlide - 1 : slides.length - 1;
            }
            goToSlide(currentSlide);
          }
        }
      }

      // Initialize everything when DOM is loaded
      document.addEventListener("DOMContentLoaded", function () {
        initScrollToTop();
        initCarousel();
      });
  