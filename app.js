// A tiny History API router. Every path is served index.html by vercel.json, and this script
// decides what to show, so a refresh on a deep link like /projects/tidepool works.
(function () {
  "use strict";

  var SITE = "Alex Rivera";

  var PROJECTS = [
    {
      slug: "tidepool",
      title: "Tidepool",
      summary: "A calm budgeting app that turns monthly spending into a single, readable tide chart.",
      role: "Product design, front-end",
      year: "2026",
      stack: ["Vue", "TypeScript", "D3"],
      colors: ["#0e7490", "#67e8f9"],
      body: [
        "Most budgeting tools show twelve charts at once. Tidepool shows one: a tide line that rises with income and falls with spending, so you can tell at a glance whether the month is on track.",
        "I led the research, designed the chart and built the web client. Weekly check-ins went from one in five users to one in two during the beta.",
      ],
    },
    {
      slug: "fieldnotes",
      title: "Fieldnotes",
      summary: "A note-taking tool for botanists that works offline in the field and syncs back at camp.",
      role: "Design systems, front-end",
      year: "2025",
      stack: ["Svelte", "IndexedDB", "PWA"],
      colors: ["#15803d", "#bbf7d0"],
      body: [
        "Researchers lose notes when the signal drops. Fieldnotes stores everything on the device first and syncs quietly when a connection returns.",
        "I built the component library, the offline storage layer and a large-type mode for bright sunlight.",
      ],
    },
    {
      slug: "lumen-type",
      title: "Lumen Type",
      summary: "A variable-font playground that lets type designers test weight and width live in the browser.",
      role: "Concept, design, code",
      year: "2024",
      stack: ["Vanilla JS", "CSS", "Canvas"],
      colors: ["#7c2d12", "#fdba74"],
      body: [
        "Lumen Type started as a weekend experiment: drop in a variable font, drag the axes and see every glyph update at once.",
        "It grew into a small community tool with shareable presets, all in a single static page with no build step.",
      ],
    },
  ];

  var main = document.getElementById("main");

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function coverSvg(project) {
    var dark = project.colors[0];
    var light = project.colors[1];
    return (
      '<svg class="cover" viewBox="0 0 320 180" role="img" aria-label="' +
      escapeHtml("Abstract cover art for " + project.title) +
      '"><rect width="320" height="180" fill="' + dark + '"/>' +
      '<circle cx="250" cy="40" r="70" fill="' + light + '" opacity="0.35"/>' +
      '<circle cx="60" cy="170" r="90" fill="' + light + '" opacity="0.25"/>' +
      '<rect x="32" y="56" width="150" height="14" rx="7" fill="#fff" opacity="0.9"/>' +
      '<rect x="32" y="82" width="104" height="10" rx="5" fill="#fff" opacity="0.6"/>' +
      '<rect x="32" y="112" width="64" height="24" rx="12" fill="' + light + '"/></svg>'
    );
  }

  function tags(list) {
    return '<ul class="tags">' + list.map(function (tag) {
      return "<li>" + escapeHtml(tag) + "</li>";
    }).join("") + "</ul>";
  }

  function projectCards(level) {
    return '<ul class="grid">' + PROJECTS.map(function (project) {
      return (
        '<li><article class="card">' + coverSvg(project) +
        '<div class="card-body"><' + level + '><a href="/projects/' + project.slug + '">' +
        escapeHtml(project.title) + "</a></" + level + "><p>" + escapeHtml(project.summary) + "</p>" +
        tags(project.stack) + "</div></article></li>"
      );
    }).join("") + "</ul>";
  }

  function homePage() {
    return {
      title: SITE + " — Portfolio",
      html:
        '<p class="eyebrow">Product designer &amp; front-end developer</p>' +
        "<h1>I design and build calm, useful software.</h1>" +
        '<p class="lead">I\'m Alex Rivera, a fictional designer-developer. I turn messy problems into interfaces people enjoy using, from the first sketch to the shipped code.</p>' +
        '<div class="actions"><a class="button" href="/projects">See my work</a><a class="button secondary" href="/contact">Get in touch</a></div>' +
        "<h2>Selected work</h2>" + projectCards("h3"),
    };
  }

  function projectsPage() {
    return {
      title: "Work · " + SITE,
      html:
        '<p class="eyebrow">Work</p><h1>Projects</h1>' +
        '<p class="lead">Three projects, each one designed and built end to end.</p>' +
        '<div style="margin-top:32px">' + projectCards("h2") + "</div>",
    };
  }

  function projectPage(project) {
    return {
      title: project.title + " · " + SITE,
      html:
        '<p class="eyebrow"><a href="/projects">← All projects</a></p>' +
        "<h1>" + escapeHtml(project.title) + "</h1>" +
        '<p class="lead">' + escapeHtml(project.summary) + "</p>" +
        '<div class="detail-cover">' + coverSvg(project) + "</div>" +
        '<dl class="facts"><div><dt>Role</dt><dd>' + escapeHtml(project.role) + "</dd></div>" +
        "<div><dt>Year</dt><dd>" + escapeHtml(project.year) + "</dd></div>" +
        "<div><dt>Stack</dt><dd>" + escapeHtml(project.stack.join(", ")) + "</dd></div></dl>" +
        '<h2>The story</h2><div class="prose">' + project.body.map(function (paragraph) {
          return "<p>" + escapeHtml(paragraph) + "</p>";
        }).join("") + "</div>",
    };
  }

  function aboutPage() {
    return {
      title: "About · " + SITE,
      html:
        '<p class="eyebrow">About</p><h1>Hi, I\'m Alex.</h1>' +
        '<div class="prose"><p class="lead">I\'m a made-up product designer who also writes front-end code. This page exists so PageDeployment has a realistic site to deploy.</p>' +
        "<p>I care about plain language, fast pages and interfaces that work for everyone, including keyboard and screen-reader users.</p></div>" +
        "<h2>Skills</h2>" + tags(["Product design", "Design systems", "Accessibility", "Vue", "TypeScript", "CSS"]) +
        '<h2>Experience</h2><ol class="timeline">' +
        "<li><strong>Independent designer-developer</strong><span>2024 – now</span></li>" +
        "<li><strong>Senior product designer, Northwind Studio</strong><span>2020 – 2024</span></li>" +
        "<li><strong>Front-end developer, Paper Lantern</strong><span>2017 – 2020</span></li></ol>",
    };
  }

  function contactPage() {
    return {
      title: "Contact · " + SITE,
      html:
        '<p class="eyebrow">Contact</p><h1>Let\'s talk</h1>' +
        '<p class="lead">This form is a demo: nothing is sent anywhere.</p>' +
        '<form class="form" id="contact-form" novalidate>' +
        '<div class="field"><label for="name">Name</label><input id="name" name="name" autocomplete="name" required /></div>' +
        '<div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required /></div>' +
        '<div class="field"><label for="message">Message</label><textarea id="message" name="message" required></textarea></div>' +
        '<p class="notice" id="form-status" role="status"></p>' +
        '<div><button class="button" type="submit">Send message</button></div></form>',
    };
  }

  function notFoundPage(path) {
    return {
      title: "Page not found · " + SITE,
      html:
        '<p class="eyebrow">404</p><h1>Page not found</h1>' +
        '<p class="lead">There\'s nothing at <code>' + escapeHtml(path) + "</code>.</p>" +
        '<div class="actions"><a class="button" href="/">Go home</a><a class="button secondary" href="/projects">See projects</a></div>',
    };
  }

  function pageFor(path) {
    if (path === "/") return homePage();
    if (path === "/projects") return projectsPage();
    if (path === "/about") return aboutPage();
    if (path === "/contact") return contactPage();
    var match = /^\/projects\/([a-z0-9-]+)$/.exec(path);
    var project = match && PROJECTS.find(function (item) { return item.slug === match[1]; });
    return project ? projectPage(project) : notFoundPage(path);
  }

  function normalize(pathname) {
    var path = pathname.replace(/\/index\.html$/, "/").replace(/\/+$/, "");
    return path === "" ? "/" : path;
  }

  function markCurrentNav(path) {
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      var section = link.getAttribute("data-nav");
      var current = path === section || path.indexOf(section + "/") === 0;
      if (current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function bindContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = document.getElementById("form-status");
      status.textContent = form.checkValidity()
        ? "Thanks! This is a demo, so your message wasn't sent anywhere."
        : "Please fill in your name, a valid email and a message.";
    });
  }

  function render(moveFocus) {
    var path = normalize(window.location.pathname);
    var page = pageFor(path);
    document.title = page.title;
    main.innerHTML = page.html;
    markCurrentNav(path);
    bindContactForm();
    if (moveFocus) {
      window.scrollTo(0, 0);
      var heading = main.querySelector("h1");
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }

  function isInternalLink(link, event) {
    return (
      link &&
      link.origin === window.location.origin &&
      !link.hasAttribute("download") &&
      link.target !== "_blank" &&
      event.button === 0 &&
      !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) &&
      link.getAttribute("href").charAt(0) === "/"
    );
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest("a[href]");
    if (!isInternalLink(link, event)) return;
    event.preventDefault();
    if (link.pathname !== window.location.pathname) {
      window.history.pushState(null, "", link.pathname);
    }
    render(true);
  });

  window.addEventListener("popstate", function () {
    render(true);
  });

  document.getElementById("year").textContent = String(new Date().getFullYear());
  render(false);
})();
