//* This function enable or disable body scroll on requirement
export const toggleBodyScroll = (isEnabled) => {
  if (isEnabled) {
    document.body.classList.add("disable-scroll");
  } else {
    document.body.classList.remove("disable-scroll");
  }
};

//* This function active Elements on mouseenter and deactivate on mouseout
export const activateElementOnMouseover = () => {
  const elements = document.querySelectorAll(".activeOnMouseover");
  if (!elements.length) return;

  elements.forEach((targetEl) => {
    const selectorEl = document.querySelector(
      `.${targetEl.getAttribute("data-selector")}`,
    );
    if (!selectorEl) return;

    targetEl.addEventListener("mouseover", () =>
      selectorEl.classList.add("active"),
    );
    targetEl.addEventListener("mouseout", () =>
      selectorEl.classList.remove("active"),
    );
  });
};

//* This function activate Element on Scroll
const activateElementOnScroll = () => {
  const elements = document.querySelectorAll(".activeOnScroll");
  if (!elements.length) return;

  elements.forEach((selector) => {
    const SCROLL_THRESHOLD =
      Math.ceil(parseInt(selector.getAttribute("data-scroll"))) || 10;
    window.addEventListener("scroll", () =>
      window.scrollY >= SCROLL_THRESHOLD
        ? selector.classList.add("active")
        : selector.classList.remove("active"),
    );
  });
};
activateElementOnScroll();

const showPasswordActivation = () => {
  const elements = document.querySelectorAll(".activateShowPassword");
  if (!elements.length) return;

  elements.forEach((currentElement) => {
    const inputEl = currentElement.querySelector("input");
    const iconEl = currentElement.querySelector("i");
    if (!inputEl || !iconEl) return;

    iconEl.addEventListener("click", () => {
      if (iconEl.classList.contains("ti-eye")) {
        iconEl.className = "ti ti-eye-off";
        iconEl.title = "Show Password";
        inputEl.type = "password";
      } else {
        iconEl.className = "ti ti-eye";
        iconEl.title = "Hide Password";
        inputEl.type = "text";
      }
    });
  });
};
showPasswordActivation();
