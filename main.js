const backToTopBtn = document.querySelector(".back");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTopBtn.style.visibility = "visible";
    backToTopBtn.style.opacity = "1";
  } else {
    backToTopBtn.style.visibility = "hidden";
    backToTopBtn.style.opacity = "0";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("successMessage").style.display = "block";

  setTimeout(function () {
    document.getElementById("successMessage").style.display = "none";
  }, 5000);

  this.reset();
});

//
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".nav-link");
  const sidebarLinks = document.querySelectorAll(".sidebar-link");
  const pages = document.querySelectorAll(".page");

  function showPage(pageId) {
    pages.forEach((page) => {
      page.style.display = "none";
    });

    const targetPage = document.getElementById(pageId + "-page");
    if (targetPage) {
      targetPage.style.display = "block";
    }

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("data-page") === pageId) {
        link.classList.add("active");
      }
    });

    sidebarLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("data-page") === pageId) {
        link.classList.add("active");
      }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const pageId = this.getAttribute("data-page");
      showPage(pageId);
      updateURL(pageId);
    });
  });

  sidebarLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const pageId = this.getAttribute("data-page");
      const sectionId = this.getAttribute("data-section");

      if (pageId) {
        showPage(pageId);
        updateURL(pageId);
      }

      if (sectionId) {
        const currentPage = document.querySelector(
          '.page[style*="display: block"]'
        ).id;
        if (currentPage === "privacy-page" || currentPage === "terms-page") {
          const page = currentPage.replace("-page", "");
          showPage(page);
          updateURL(page, sectionId);

          setTimeout(() => {
            const section = document.getElementById(sectionId);
            if (section) {
              section.scrollIntoView({ behavior: "smooth" });
            }
          }, 100);
        }
      }
    });
  });

  function checkInitialPage() {
    const hash = window.location.hash.substring(1);
    if (hash === "terms") {
      showPage("terms");
    } else {
      showPage("privacy");
    }
  }

  function updateURL(pageId, sectionId = "") {
    let hash = pageId;
    if (sectionId) {
      hash += "#" + sectionId;
    }
    window.history.pushState(null, null, "#" + hash);
  }



  checkInitialPage();

  const allLinks = document.querySelectorAll("a");
  allLinks.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      this.style.transition = "all 0.3s ease";
    });
  });

  const tableRows = document.querySelectorAll(".data-table tr");
  tableRows.forEach((row) => {
    row.addEventListener("mouseenter", function () {
      this.style.transition = "background-color 0.3s ease";
    });
  });

  document.querySelectorAll('a[href^="http"]').forEach((link) => {
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });
});

window.addEventListener("load", function () {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});
