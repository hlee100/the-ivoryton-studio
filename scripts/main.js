/* ==========================================================================
   The Ivoryton Studio — Navigation, Lightbox & Book Carousel
   ========================================================================== */

(function () {
    "use strict";

    /* ----------------------------------------------------------------------
       Header Scroll State & Mobile Navigation Drawer
       ---------------------------------------------------------------------- */
    const header = document.querySelector(".site-header");
    const navToggle = document.querySelector(".nav-toggle");
    const primaryNav = document.querySelector(".primary-nav");
    const backdrop = document.querySelector(".nav-backdrop");
    const dropdownItems = document.querySelectorAll(".nav-item.has-submenu");

    function updateHeaderScroll() {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    window.addEventListener("scroll", updateHeaderScroll, { passive: true });
    updateHeaderScroll();

    function closeAllDropdowns(exceptItem) {
        dropdownItems.forEach((item) => {
            if (item !== exceptItem) {
                item.classList.remove("is-open");
                const toggle = item.querySelector(".nav-dropdown-toggle");
                if (toggle) toggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    function setMobileNavOpen(open) {
        if (!navToggle || !primaryNav) return;
        primaryNav.classList.toggle("is-open", open);
        if (backdrop) backdrop.classList.toggle("is-visible", open);
        navToggle.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("no-scroll", open);
        if (!open) closeAllDropdowns(null);
    }

    if (navToggle && primaryNav) {
        navToggle.addEventListener("click", () => {
            const isOpen = primaryNav.classList.contains("is-open");
            setMobileNavOpen(!isOpen);
        });
    }

    if (backdrop) {
        backdrop.addEventListener("click", () => setMobileNavOpen(false));
    }

    if (primaryNav) {
        primaryNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                if (primaryNav.classList.contains("is-open")) {
                    setMobileNavOpen(false);
                }
            });
        });
    }

    dropdownItems.forEach((item) => {
        const toggle = item.querySelector(".nav-dropdown-toggle");
        if (!toggle) return;

        toggle.addEventListener("click", (e) => {
            e.preventDefault();
            const isOpen = item.classList.contains("is-open");
            closeAllDropdowns(item);
            item.classList.toggle("is-open", !isOpen);
            toggle.setAttribute("aria-expanded", String(!isOpen));
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeAllDropdowns(null);
            if (primaryNav && primaryNav.classList.contains("is-open")) {
                setMobileNavOpen(false);
                if (navToggle) navToggle.focus();
            }
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1024 && primaryNav && primaryNav.classList.contains("is-open")) {
            setMobileNavOpen(false);
        }
    });

    /* ----------------------------------------------------------------------
       Editorial Lightbox
       ---------------------------------------------------------------------- */
    const galleryTriggers = Array.from(document.querySelectorAll("[data-lightbox]"));

    if (galleryTriggers.length > 0) {
        const lightbox = document.createElement("div");
        lightbox.className = "lightbox";
        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-modal", "true");
        lightbox.setAttribute("aria-label", "Photograph Viewer");
        lightbox.innerHTML = `
            <div class="lightbox-top">
                <span class="lightbox-counter" id="lb-counter">1 / 1</span>
                <button type="button" class="lightbox-close" aria-label="Close photograph viewer">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
            <div class="lightbox-stage">
                <button type="button" class="lightbox-nav lightbox-nav--prev" aria-label="Previous photograph">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <div class="lightbox-frame">
                    <img id="lb-image" alt="" />
                </div>
                <button type="button" class="lightbox-nav lightbox-nav--next" aria-label="Next photograph">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            </div>
            <div class="lightbox-bottom">
                <span class="lightbox-caption" id="lb-caption"></span>
                <span class="lightbox-badge" id="lb-badge"></span>
            </div>
        `;
        document.body.appendChild(lightbox);

        const lbImg = lightbox.querySelector("#lb-image");
        const lbCounter = lightbox.querySelector("#lb-counter");
        const lbCaption = lightbox.querySelector("#lb-caption");
        const lbBadge = lightbox.querySelector("#lb-badge");
        const lbClose = lightbox.querySelector(".lightbox-close");
        const lbPrev = lightbox.querySelector(".lightbox-nav--prev");
        const lbNext = lightbox.querySelector(".lightbox-nav--next");

        let currentIndex = 0;
        let lastFocused = null;
        let touchStartX = 0;

        function getSlideInfo(trigger) {
            const img = trigger.querySelector("img");
            const src = trigger.getAttribute("data-full") || (img ? img.getAttribute("src") : "");
            const caption = trigger.getAttribute("data-caption") || (img ? img.getAttribute("alt") : "");
            return { src, caption, img };
        }

        function updateArchivalMode() {
            const w = lbImg.naturalWidth || 0;
            const isSmallArchival = w > 0 && w < 480;
            lightbox.classList.toggle("is-archival", isSmallArchival);
            lbBadge.textContent = isSmallArchival ? "Archival Studio Print" : "Full-Resolution Plate";
        }

        lbImg.addEventListener("load", updateArchivalMode);

        function showSlide(index) {
            currentIndex = (index + galleryTriggers.length) % galleryTriggers.length;
            const info = getSlideInfo(galleryTriggers[currentIndex]);
            lbImg.src = info.src;
            lbImg.alt = info.caption || "The Ivoryton Studio Photograph";
            lbCaption.textContent = info.caption || "";
            lbCounter.textContent = `${currentIndex + 1} / ${galleryTriggers.length}`;
            lbBadge.textContent = "";
            if (lbImg.complete && lbImg.naturalWidth > 0) {
                updateArchivalMode();
            }
            const showArrows = galleryTriggers.length > 1;
            lbPrev.style.display = showArrows ? "inline-flex" : "none";
            lbNext.style.display = showArrows ? "inline-flex" : "none";
        }

        function openLightbox(index) {
            lastFocused = document.activeElement;
            showSlide(index);
            lightbox.classList.add("is-open");
            document.body.classList.add("no-scroll");
            lbClose.focus();
        }

        function closeLightbox() {
            lightbox.classList.remove("is-open");
            document.body.classList.remove("no-scroll");
            lbImg.removeAttribute("src");
            if (lastFocused && typeof lastFocused.focus === "function") {
                lastFocused.focus();
            }
        }

        galleryTriggers.forEach((trigger, index) => {
            trigger.addEventListener("click", (e) => {
                e.preventDefault();
                openLightbox(index);
            });
            if (trigger.tagName !== "BUTTON" && trigger.tagName !== "A") {
                trigger.setAttribute("tabindex", "0");
                trigger.setAttribute("role", "button");
                trigger.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openLightbox(index);
                    }
                });
            }
        });

        lbClose.addEventListener("click", closeLightbox);
        lbPrev.addEventListener("click", () => showSlide(currentIndex - 1));
        lbNext.addEventListener("click", () => showSlide(currentIndex + 1));

        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox || e.target.classList.contains("lightbox-stage")) {
                closeLightbox();
            }
        });

        lightbox.addEventListener("touchstart", (e) => {
            touchStartX = e.changedTouches[0].clientX;
        }, { passive: true });

        lightbox.addEventListener("touchend", (e) => {
            const dx = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(dx) > 45) {
                showSlide(dx > 0 ? currentIndex - 1 : currentIndex + 1);
            }
        }, { passive: true });

        document.addEventListener("keydown", (e) => {
            if (!lightbox.classList.contains("is-open")) return;
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
            if (e.key === "ArrowRight") showSlide(currentIndex + 1);
        });
    }

    /* ----------------------------------------------------------------------
       Amos Congdon Book Carousel
       ---------------------------------------------------------------------- */
    const carousels = document.querySelectorAll("[data-carousel]");

    carousels.forEach((root) => {
        const track = root.querySelector(".carousel-track");
        const slides = Array.from(root.querySelectorAll(".carousel-slide"));
        const thumbs = Array.from(root.querySelectorAll(".carousel-thumb"));
        const prevBtn = root.querySelector("[data-carousel-prev]");
        const nextBtn = root.querySelector("[data-carousel-next]");
        const captionEl = root.querySelector("[data-carousel-caption]");
        const counterEl = root.querySelector("[data-carousel-counter]");

        if (!track || slides.length === 0) return;

        let index = 0;
        let timer = null;
        let touchStartX = 0;

        function goTo(newIndex) {
            index = (newIndex + slides.length) % slides.length;
            track.style.transform = `translateX(-${index * 100}%)`;

            const activeSlide = slides[index];
            const caption = activeSlide.getAttribute("data-caption") || "";
            if (captionEl) captionEl.textContent = caption;
            if (counterEl) counterEl.textContent = `${index + 1} / ${slides.length}`;

            thumbs.forEach((thumb, i) => {
                thumb.classList.toggle("is-active", i === index);
                thumb.setAttribute("aria-current", i === index ? "true" : "false");
            });
        }

        function startTimer() {
            stopTimer();
            timer = window.setInterval(() => goTo(index + 1), 6500);
        }

        function stopTimer() {
            if (timer) {
                window.clearInterval(timer);
                timer = null;
            }
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                goTo(index - 1);
                startTimer();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                goTo(index + 1);
                startTimer();
            });
        }

        thumbs.forEach((thumb, i) => {
            thumb.addEventListener("click", () => {
                goTo(i);
                startTimer();
            });
        });

        root.addEventListener("mouseenter", stopTimer);
        root.addEventListener("mouseleave", startTimer);

        track.addEventListener("touchstart", (e) => {
            touchStartX = e.changedTouches[0].clientX;
        }, { passive: true });

        track.addEventListener("touchend", (e) => {
            const dx = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(dx) > 40) {
                goTo(dx > 0 ? index - 1 : index + 1);
                startTimer();
            }
        }, { passive: true });

        goTo(0);
        startTimer();
    });
})();
