(() => {
  "use strict";
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // Mobile navigation: closes after selection and when Escape is pressed.
  const menuButton = $(".menu-toggle");
  const navigation = $("#primary-navigation");
  if (menuButton && navigation) {
    const closeMenu = () => { menuButton.setAttribute("aria-expanded", "false"); menuButton.setAttribute("aria-label", "Open navigation"); navigation.classList.remove("is-open"); };
    menuButton.addEventListener("click", () => {
      const opening = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(opening));
      menuButton.setAttribute("aria-label", opening ? "Close navigation" : "Open navigation");
      navigation.classList.toggle("is-open", opening);
    });
    $$("a", navigation).forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  }

  // Active section indicator for the sticky navigation.
  if ("IntersectionObserver" in window) {
    const navLinks = $$(".primary-nav a[href^=\"#\"]");
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        if (link.getAttribute("href") === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }), { rootMargin: "-25% 0px -60% 0px", threshold: 0 });
    ["home", "about", "music", "gallery", "events", "heritage", "booking"].forEach(id => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }

  // Reveal motion is progressive enhancement; content remains visible without IntersectionObserver.
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealItems.forEach(item => item.classList.add("will-reveal"));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  }

  // Minimal analytics event hook. Connect a provider after selecting one; no tracker runs by default.
  window.djMusaTrack = (eventName, details = {}) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...details });
  };
  $$('a[href*="wa.me"]').forEach(link => link.addEventListener("click", () => window.djMusaTrack("whatsapp_click", { location: link.closest("section")?.id || "footer" })));
  $$('a[href^="mailto:"]').forEach(link => link.addEventListener("click", () => window.djMusaTrack("email_click", { location: link.closest("section")?.id || "footer" })));
  $$(".header-booking, .hero-actions .button, .booking-actions .button").forEach(link => link.addEventListener("click", () => window.djMusaTrack("booking_cta_click", { label: link.textContent.trim() })));

  // Render YouTube mixes from js/music-data.js. The iframe is only created after a click.
  const featuredMount = $("#featured-mix");
  const mixGrid = $("#mix-grid");
  const thumbnail = id => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
  const playerMarkup = (mix, featured = false) => `
    <div class="mix-card ${featured ? "mix-card-featured" : ""}" data-video-id="${mix.youtubeId}">
      <button class="video-launch" type="button" aria-label="Play ${escapeHTML(mix.title)}">
        <img src="${thumbnail(mix.youtubeId)}" alt="" loading="lazy" width="480" height="360">
        <span class="play-button" aria-hidden="true">▶</span>
      </button>
      <div class="mix-card-copy"><span class="eyebrow">${featured ? "FEATURED MIX" : "FROM THE COLLECTION"}</span><h3>${escapeHTML(mix.title)}</h3><p>${escapeHTML(mix.description || "A Rumba selection from DJ MUSA.")}</p></div>
    </div>`;
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
  if (Array.isArray(window.musicData) && window.musicData.length) {
    const featured = window.musicData.find(mix => mix.featured) || window.musicData[0];
    if (featuredMount) featuredMount.innerHTML = playerMarkup(featured, true);
    if (mixGrid) mixGrid.innerHTML = window.musicData.filter(mix => mix.id !== featured.id).map(mix => playerMarkup(mix)).join("");
  } else {
    if (featuredMount) featuredMount.innerHTML = '<p class="empty-note">Music mixes will be added here soon.</p>';
    if (mixGrid) mixGrid.innerHTML = "";
  }
  document.addEventListener("click", event => {
    const button = event.target.closest(".video-launch");
    if (!button) return;
    const card = button.closest(".mix-card");
    const videoId = card?.dataset.videoId;
    if (!videoId) return;
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    frame.title = `YouTube video player: ${card.querySelector("h3")?.textContent || "DJ MUSA mix"}`;
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    frame.loading = "lazy";
    button.replaceWith(frame);
    window.djMusaTrack("music_play", { video_id: videoId });
  });

  // Render gallery and accessible lightbox.
  const galleryMount = $("#gallery-grid");
  const lightbox = $("#lightbox");
  let activeImage = 0;
  const renderLightbox = index => {
    if (!Array.isArray(window.galleryData) || !window.galleryData[index]) return;
    activeImage = index;
    const item = window.galleryData[index];
    const image = $("figure img", lightbox);
    image.src = item.src; image.alt = item.alt;
    $("figcaption", lightbox).textContent = item.caption || "";
  };
  if (galleryMount && Array.isArray(window.galleryData) && window.galleryData.length) {
    galleryMount.innerHTML = window.galleryData.map((item, index) => `<button class="gallery-item" type="button" data-gallery-index="${index}" aria-label="View image: ${escapeHTML(item.caption || item.alt)}"><img src="${item.src}" alt="${escapeHTML(item.alt)}" loading="lazy" width="${item.width || 640}" height="${item.height || 800}"><span>${escapeHTML(item.caption || "View photograph")} <b aria-hidden="true">↗</b></span></button>`).join("");
    galleryMount.addEventListener("click", event => {
      const trigger = event.target.closest("[data-gallery-index]");
      if (!trigger || !lightbox) return;
      renderLightbox(Number(trigger.dataset.galleryIndex));
      if (typeof lightbox.showModal === "function") lightbox.showModal();
      window.djMusaTrack("gallery_open", { image_index: activeImage });
    });
  } else if (galleryMount) galleryMount.innerHTML = '<p class="empty-note">Photographs will be added here soon.</p>';
  if (lightbox) {
    $(".lightbox-close", lightbox).addEventListener("click", () => lightbox.close());
    $(".lightbox-prev", lightbox).addEventListener("click", () => renderLightbox((activeImage - 1 + window.galleryData.length) % window.galleryData.length));
    $(".lightbox-next", lightbox).addEventListener("click", () => renderLightbox((activeImage + 1) % window.galleryData.length));
    lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });
    lightbox.addEventListener("keydown", event => {
      if (event.key === "ArrowRight") renderLightbox((activeImage + 1) % window.galleryData.length);
      if (event.key === "ArrowLeft") renderLightbox((activeImage - 1 + window.galleryData.length) % window.galleryData.length);
    });
  }

  const year = $("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();