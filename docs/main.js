(function () {
  'use strict';

  var header = document.querySelector('[data-header]');
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var nav = document.querySelector('[data-nav]');
  var dropdown = document.querySelector('[data-dropdown]');
  var dropdownTrigger = document.querySelector('[data-dropdown-trigger]');
  var dropdownMenu = document.querySelector('[data-dropdown-menu]');

  // 1. Subtle sticky header hairline on scroll
  function syncHeaderBorder() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  syncHeaderBorder();
  window.addEventListener('scroll', syncHeaderBorder, { passive: true });

  // 2. Mobile navigation drawer
  function setMenuOpen(open) {
    if (!header || !menuToggle) return;
    header.classList.toggle('is-menu-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) setDropdownOpen(false);
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      var isOpen = header.classList.contains('is-menu-open');
      setMenuOpen(!isOpen);
    });
  }

  if (nav) {
    nav.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (link) setMenuOpen(false);
    });
  }

  // 3. Accessible Packages dropdown
  function setDropdownOpen(open) {
    if (!dropdown || !dropdownTrigger) return;
    dropdown.classList.toggle('is-open', open);
    dropdownTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (dropdownTrigger && dropdown) {
    dropdownTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = dropdown.classList.contains('is-open');
      setDropdownOpen(!isOpen);
    });

    dropdownTrigger.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setDropdownOpen(true);
        var firstItem = dropdownMenu && dropdownMenu.querySelector('a');
        if (firstItem) firstItem.focus();
      }
    });
  }

  document.addEventListener('click', function (e) {
    if (dropdown && !dropdown.contains(e.target)) {
      setDropdownOpen(false);
    }
    if (header && header.classList.contains('is-menu-open') && !header.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (dropdown && dropdown.classList.contains('is-open')) {
      setDropdownOpen(false);
      if (dropdownTrigger) dropdownTrigger.focus();
      return;
    }
    if (header && header.classList.contains('is-menu-open')) {
      setMenuOpen(false);
      if (menuToggle) menuToggle.focus();
    }
  });

  // 4. Scrollspy for active nav section
  var sectionLinks = Array.prototype.slice.call(
    document.querySelectorAll('[data-nav-section]')
  );
  if ('IntersectionObserver' in window && sectionLinks.length > 0) {
    var linkById = {};
    sectionLinks.forEach(function (link) {
      linkById[link.getAttribute('data-nav-section')] = link;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute('id');
          sectionLinks.forEach(function (link) {
            if (link === linkById[id]) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    Object.keys(linkById).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  // 5. One-click copy email with polite screen-reader announcement
  var copyButtons = document.querySelectorAll('[data-copy-email]');
  var copyStatus = document.querySelector('[data-copy-status]');

  copyButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-copy-email');
      if (!email || !navigator.clipboard) return;

      navigator.clipboard.writeText(email).then(function () {
        var original = btn.textContent;
        btn.textContent = 'Copied';
        if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard.';
        window.setTimeout(function () {
          btn.textContent = original;
          if (copyStatus) copyStatus.textContent = '';
        }, 2000);
      });
    });
  });
})();
