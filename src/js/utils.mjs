/*
 * MovieScope - Shared Utilities
 *
 * I use this module for features shared across MovieScope's pages,
 * including the header, footer, mobile menu, and loading indicators.
 */

// Load the same header and footer across all three MovieScope pages.
export async function loadHeaderFooter() {
  const header = document.querySelector("#main-header");
  const footer = document.querySelector("#main-footer");

  if (header) {
    const headerResponse = await fetch("/partials/header.html");
    header.innerHTML = await headerResponse.text();

    // Initialize the hamburger menu only after the header is loaded.
    setupMobileMenu();
  }

  if (footer) {
    const footerResponse = await fetch("/partials/footer.html");
    footer.innerHTML = await footerResponse.text();
  }

  // Keep the copyright year current without updating the HTML manually.
  const year = document.querySelector("#current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

/*
 * Mobile Navigation
 *
 * I added this to make MovieScope's navigation work on smaller screens
 * while keeping the regular navigation visible on desktop.
 */
function setupMobileMenu() {
  const menuButton = document.querySelector("#menu-toggle");
  const navigation = document.querySelector("#main-nav");

  if (!menuButton || !navigation) return;

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    // Update accessibility information as the menu opens or closes.
    menuButton.setAttribute("aria-expanded", isOpen);

    if (isOpen) {
      menuButton.textContent = "✕";
      menuButton.setAttribute("aria-label", "Close navigation menu");
    } else {
      menuButton.textContent = "☰";
      menuButton.setAttribute("aria-label", "Open navigation menu");
    }
  });
}

/*
 * Loading Indicators
 *
 * I use these helpers to give users feedback while MovieScope
 * waits for movie data instead of leaving the page looking empty.
 */
export function showLoading(containerId, message = "Loading...") {
  const container = document.querySelector(containerId);

  if (!container) return;

  container.replaceChildren();

  const spinner = document.createElement("div");
  spinner.className = "loading-spinner";
  spinner.setAttribute("aria-hidden", "true");

  const text = document.createElement("p");
  text.className = "loading-message";
  text.textContent = message;
  text.setAttribute("role", "status");

  container.append(spinner, text);
}

export function hideLoading(containerId) {
  const container = document.querySelector(containerId);

  if (!container) return;

  container.replaceChildren();
}