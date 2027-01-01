/**
 * header.js — Mizpah Lodge No. 302
 *
 * Injects the shared site header and handles:
 *   - Active nav-link highlighting based on the current page
 *   - Mobile hamburger toggle
 *   - Mobile dropdown toggle
 *
 * Usage: place <script src="js/header.js"></script> as the first
 * element inside <body> on every page. The header is inserted
 * immediately before this script tag so it appears at the top.
 */
(function () {
  var headerHTML = `
  <header class="site-header">
    <div class="header-inner">
      <a href="index.html" class="logo">
        <img src="images/mizpah-name-on-dark.svg" alt="Mizpah Lodge No. 302 A.F. &amp; A.M." class="logo-img" width="224" height="46">
      </a>

      <button class="nav-toggle" aria-label="Toggle navigation" aria-controls="mainNav" aria-expanded="false" onclick="toggleNav()">
        <span></span><span></span><span></span>
      </button>

      <nav class="main-nav" id="mainNav">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="gallery.html">Gallery</a></li>
          <li><a href="calendar.html">Calendar</a></li>
          <li><a href="membership.html">Membership</a></li>
          <li><a href="dues.html">Lodge Dues</a></li>
          <li><a href="contact.html">Contact Us</a></li>
          <li><a href="https://www.paypal.me/mizpah302" target="_blank" rel="noopener" class="btn-donate">Donate</a></li>
        </ul>
      </nav>
    </div>
  </header>`;

  // Inject the header HTML immediately before this script tag
  document.currentScript.insertAdjacentHTML("beforebegin", headerHTML);

  // Highlight the nav link matching the current page
  var page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a[href]").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === page || (page === "" && href === "index.html")) {
      link.classList.add("active");
      // If this link is inside a dropdown, also mark the parent anchor active
      var dropdown = link.closest(".has-dropdown");
      if (dropdown) {
        var parentLink = dropdown.querySelector(":scope > a");
        if (parentLink) parentLink.classList.add("active");
      }
    }
  });

  // Mobile hamburger toggle
  window.toggleNav = function () {
    var open = document.getElementById("mainNav").classList.toggle("open");
    var toggle = document.querySelector(".nav-toggle");
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };

  // Mobile dropdown toggle — prevent navigation on small screens, toggle instead
  document.querySelectorAll(".has-dropdown > a").forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        this.parentElement.classList.toggle("open");
      }
    });
  });

  // Keep the footer copyright year current
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".copyright-year").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  });
})();

var _u = document.createElement("script");
_u.defer = true;
_u.src = "https://umami.omahamasons.com/script.js";
_u.setAttribute("data-website-id", "59da12ef-1feb-4cec-8ac4-1278e08635eb");
document.head.appendChild(_u);
