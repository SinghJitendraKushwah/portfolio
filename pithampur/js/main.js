/**
 * Main Application Logic (Clean, High-Readability 1-Page Layout)
 * ==============================================================================
 * Renders an ATS-optimized, single-page resume with enhanced font sizes,
 * comfortable line heights, and generous section spacing.
 * ==============================================================================
 */

(function () {
  const data = window.RESUME_DATA;
  if (!data) {
    console.error("Resume data not found. Please ensure content.js is loaded.");
    return;
  }

  let currentTrackId = getInitialTrack();

  document.addEventListener("DOMContentLoaded", () => {
    initControls();
    applyTrack(currentTrackId, false);
  });

  function getInitialTrack() {
    const params = new URLSearchParams(window.location.search);
    const trackParam = (params.get("track") || "").toLowerCase();
    if (data.tracks[trackParam]) {
      return trackParam;
    }
    return data.defaultTrack || "mis";
  }

  function initControls() {
    // Track buttons
    const trackButtons = document.querySelectorAll("[data-track-target]");
    trackButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetTrack = btn.getAttribute("data-track-target");
        if (targetTrack && data.tracks[targetTrack]) {
          applyTrack(targetTrack, true);
        }
      });
    });

    // Print button
    const printBtn = document.getElementById("printBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        window.print();
      });
    }
  }

  function applyTrack(trackId, updateUrl = true) {
    const track = data.tracks[trackId];
    if (!track) return;

    currentTrackId = trackId;

    // 1. Update Document Title
    const pageTitle = `${data.header.name} - ${track.targetTitle} (1-Page Resume)`;
    document.title = pageTitle;

    // 2. Update Active Button States
    document.querySelectorAll("[data-track-target]").forEach((btn) => {
      const active = btn.getAttribute("data-track-target") === trackId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    // 3. Render Header
    renderHeader(track);

    // 4. Render Professional Summary
    renderSummary(track);

    // 5. Render Skills Matrix
    renderSkills(track);

    // 6. Render Experience (4 strong, high-impact bullets)
    renderExperience(track);

    // 7. Render Education
    renderEducation(data.education);

    // 8. Render Practical Systems
    renderProjects(data.projects);

    // 9. Update URL search param
    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("track", trackId);
      window.history.replaceState({ track: trackId }, "", url.toString());
    }
  }

  function renderHeader(track) {
    const h = data.header;
    setText("resumeName", h.name);
    setText("resumeTitle", track.targetTitle);
    setText("resumeKeywords", track.subtitle);

    const contactBar = document.getElementById("resumeContactBar");
    if (contactBar) {
      contactBar.innerHTML = `
        <span>📍 ${escapeHtml(h.location)}</span>
        <span class="contact-separator">•</span>
        <span>📞 <a href="tel:${escapeHtml(h.phone)}">${escapeHtml(h.phone)}</a></span>
        <span class="contact-separator">•</span>
        <span>✉️ <a href="mailto:${escapeHtml(h.email)}">${escapeHtml(h.email)}</a></span>
        <span class="contact-separator">•</span>
        <span>🔗 <a href="${escapeHtml(h.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></span>
        <span class="contact-separator">•</span>
        <span>🌐 <a href="${escapeHtml(h.portfolio)}" target="_blank" rel="noopener">Portfolio</a></span>
      `;
    }
  }

  function renderSummary(track) {
    const summaryEl = document.getElementById("summaryContent");
    if (summaryEl) {
      summaryEl.textContent = track.summary;
    }
  }

  function renderSkills(track) {
    const container = document.getElementById("skillsContainer");
    if (!container) return;

    container.innerHTML = track.skillCategories
      .map(
        (cat) => `
        <div class="skill-row">
          <span class="skill-category-name">${escapeHtml(cat.category)}</span>
          <span class="skill-items">${escapeHtml(cat.skills)}</span>
        </div>
      `
      )
      .join("");
  }

  function renderExperience(track) {
    const container = document.getElementById("experienceContainer");
    if (!container) return;

    const exp = data.experience[0];
    if (!exp) return;

    // Use 4 comprehensive, readable bullets
    const bullets = track.experienceHighlights.slice(0, 4);

    container.innerHTML = `
      <div class="experience-block">
        <div class="experience-company-row">
          <span class="company-name">${escapeHtml(exp.company)}</span>
          <span class="company-period">${escapeHtml(exp.period)}</span>
        </div>
        <div class="role-title-row">
          <span>${escapeHtml(exp.role)}</span>
          <span class="company-location">${escapeHtml(exp.location)}</span>
        </div>
        <ul class="experience-bullets">
          ${bullets
            .map((bullet) => {
              const parts = bullet.split(":");
              if (parts.length > 1) {
                return `<li><span class="bullet-strong">${escapeHtml(parts[0])}:</span>${escapeHtml(
                  parts.slice(1).join(":")
                )}</li>`;
              }
              return `<li>${escapeHtml(bullet)}</li>`;
            })
            .join("")}
        </ul>
      </div>
    `;
  }

  function renderEducation(items) {
    const container = document.getElementById("educationContainer");
    if (!container) return;

    container.innerHTML = items
      .map((item) => {
        const isCopa = item.degree.includes("COPA");
        const badge = isCopa ? `<span class="item-badge-copa">NCVT Certified</span>` : "";

        return `
          <div class="education-item">
            <div class="item-header">
              <span class="item-title">${escapeHtml(item.degree)} ${badge}</span>
              <span class="item-period">${escapeHtml(item.duration)}</span>
            </div>
            <div class="item-sub">
              <span class="item-institution">${escapeHtml(item.institution)}</span>
              <span class="item-location">${escapeHtml(item.location)}</span>
            </div>
            ${item.details ? `<p class="item-desc">${escapeHtml(item.details)}</p>` : ""}
          </div>
        `;
      })
      .join("");
  }

  function renderProjects(projects) {
    const container = document.getElementById("projectsContainer");
    if (!container) return;

    container.innerHTML = projects
      .slice(0, 2)
      .map(
        (p) => `
        <div class="project-item">
          <div class="project-header">
            <span class="project-title">${escapeHtml(p.title)}</span>
            <span class="project-tools">[ ${escapeHtml(p.tools)} ]</span>
          </div>
          <p class="project-desc">${escapeHtml(p.description)}</p>
        </div>
      `
      )
      .join("");
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text || "";
  }

  function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
})();
