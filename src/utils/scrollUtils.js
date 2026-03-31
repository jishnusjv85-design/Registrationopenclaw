/**
 * Scroll utility functions
 */

/**
 * Scroll to top of the page smoothly
 */
export const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'smooth'
  });
};

/**
 * Scroll to a specific element by ID
 * @param {string} elementId - The ID of the element to scroll to
 * @param {number} offset - Optional offset from the top (default: 80)
 */
export const scrollToElement = (elementId, offset = 80) => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      left: 0,
      behavior: 'smooth'
    });
  }
};

/**
 * Scroll to a specific section smoothly
 * @param {string} selector - CSS selector of the element to scroll to
 * @param {number} offset - Optional offset from the top (default: 80)
 */
export const scrollToSection = (selector, offset = 80) => {
  const element = document.querySelector(selector);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      left: 0,
      behavior: 'smooth'
    });
  }
};
