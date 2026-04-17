/* ═══════════════════════════════════════════════════════ */
/* Joon Dental Family Care - Main Script                   */
/* ═══════════════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {
    // ─── Scroll Reveal (Intersection Observer) ───
    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    revealElements.forEach((el) => revealObserver.observe(el));

    // Signal JS is ready, then trigger observer for above-fold elements
    requestAnimationFrame(() => {
        document.body.classList.add("js-ready");
    });

    // ─── Navbar scroll effect ───
    const navbar = document.getElementById("navbar");
    const handleNavScroll = () => {
        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    };
    window.addEventListener("scroll", handleNavScroll, { passive: true });
    handleNavScroll();

    // ─── Active nav link on scroll ───
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link[data-section]");
    const mobileNavLinks = document.querySelectorAll(".mobile-nav-link[data-section]");

    const updateActiveNav = () => {
        const scrollPos = window.scrollY + 120;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach((link) => {
                    link.classList.toggle("active", link.dataset.section === id);
                });
                mobileNavLinks.forEach((link) => {
                    link.classList.toggle("active", link.dataset.section === id);
                });
            }
        });
    };
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    // ─── Mobile menu toggle ───
    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("open");
        if (mobileMenu.style.maxHeight && mobileMenu.style.maxHeight !== "0px") {
            mobileMenu.style.maxHeight = "0px";
        } else {
            mobileMenu.style.maxHeight = mobileMenu.scrollHeight + "px";
        }
    });

    // Close mobile menu on link click
    document.querySelectorAll("#mobile-menu a").forEach((link) => {
        link.addEventListener("click", () => {
            menuToggle.classList.remove("open");
            mobileMenu.style.maxHeight = "0px";
        });
    });

    // ─── Smooth scroll for anchor links ───
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const targetId = anchor.getAttribute("href");
            if (targetId === "#") return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: "smooth",
                });
            }
        });
    });

    // ─── Mobile CTA bar ───
    const mobileCta = document.getElementById("mobile-cta");
    if (mobileCta) {
        const ctaObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        mobileCta.classList.add("visible");
                    } else {
                        mobileCta.classList.remove("visible");
                    }
                });
            },
            { threshold: 0 }
        );
        const heroSection = document.getElementById("home");
        if (heroSection) ctaObserver.observe(heroSection);
    }

    // ─── HMO toggle ───
    const hmoToggle = document.getElementById("hmo-toggle");
    const hmoFields = document.getElementById("hmo-fields");
    const hmoHasInsurance = document.getElementById("hmo-has-insurance");

    if (hmoToggle) {
        hmoToggle.addEventListener("click", () => {
            const isOn = hmoToggle.classList.toggle("on");
            hmoToggle.setAttribute("aria-checked", isOn);
            hmoHasInsurance.value = isOn ? "yes" : "no";
            if (isOn) {
                hmoFields.classList.remove("hidden");
            } else {
                hmoFields.classList.add("hidden");
            }
        });
    }

    // ─── HMO file upload label update ───
    const hmoCardPhoto = document.getElementById("hmo-card-photo");
    const hmoUploadText = document.getElementById("hmo-upload-text");
    const hmoUploadLabel = document.getElementById("hmo-upload-label");

    if (hmoCardPhoto) {
        hmoCardPhoto.addEventListener("change", () => {
            if (hmoCardPhoto.files.length > 0) {
                hmoUploadText.textContent = hmoCardPhoto.files[0].name;
                hmoUploadLabel.classList.add("border-primary");
                hmoUploadLabel.classList.remove("border-outline-variant");
            }
        });

        // Drag and drop support
        hmoUploadLabel.addEventListener("dragover", (e) => {
            e.preventDefault();
            hmoUploadLabel.classList.add("drag-over");
        });
        hmoUploadLabel.addEventListener("dragleave", () => {
            hmoUploadLabel.classList.remove("drag-over");
        });
        hmoUploadLabel.addEventListener("drop", (e) => {
            e.preventDefault();
            hmoUploadLabel.classList.remove("drag-over");
            const file = e.dataTransfer.files[0];
            if (file) {
                hmoUploadText.textContent = file.name;
                hmoUploadLabel.classList.add("border-primary");
            }
        });
    }

    // ─── Form submission handler ───
    const form = document.getElementById("appointment-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            // Collect form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);

            // Show confirmation
            const button = form.querySelector('button[type="submit"]');
            const originalText = button.textContent;
            button.textContent = "Request Sent!";
            button.style.backgroundColor = "#008189";
            button.disabled = true;

            setTimeout(() => {
                button.textContent = originalText;
                button.style.backgroundColor = "";
                button.disabled = false;
                form.reset();
            }, 3000);
        });
    }
});