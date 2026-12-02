//* This function enable or disable body scroll on requirement
export const toggleBodyScroll = (isDisabled) => {
  if (isDisabled) {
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


const activateElementOnClick = () => {
  const elements = document.querySelectorAll(".activateElementOnClick");
  if(!elements.length) return;

  elements.forEach(targetEl => {
    const selectorEl = document.querySelector(`.${targetEl.getAttribute("data-open")}`);
    const bodyScroll = targetEl.getAttribute("data-bodyScroll") === "true";
    if(!selectorEl) return;
    targetEl.addEventListener("click", () => {
      selectorEl.classList.add("active");
      if(bodyScroll) {
        toggleBodyScroll(true);
      }
    });
  });
}; activateElementOnClick();

const deactivateElementOnClick = () => {
  const elements = document.querySelectorAll(".deactivateElementOnClick");
  if(!elements.length) return;

  elements.forEach(targetEl => {
    const selectorEl = document.querySelector(`.${targetEl.getAttribute("data-close")}`);
    if(!selectorEl) return;
    targetEl.addEventListener("click", () => {
      selectorEl.classList.remove("active");
      toggleBodyScroll(false);
    });
  });
}; deactivateElementOnClick();

const stopEventPropagation = () => {
  const elements = document.querySelectorAll(".stopPropagation");
  if(!elements.length) return;

  elements.forEach(elem => {
    elem.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
    });
  })
}; stopEventPropagation();

const toggleElementWithIconChange = () => {
  const elements = document.querySelectorAll(".toggleElementWithIconChange");
  if(!elements.length) return
  
  elements.forEach(targetEl => {
    const selectorEl = document.querySelector(`.${targetEl.getAttribute("data-selector")}`);
    const iconEl = targetEl.querySelector("i");
    const iconDefaultClass = targetEl.getAttribute("data-iconDefaultClass");
    if(!selectorEl || !iconEl || !iconDefaultClass) return;

    targetEl.addEventListener("click", () => {
      if(!selectorEl.classList.contains("active")) {
        iconEl.className = "ti ti-x";
        selectorEl.classList.add("active");
      } else {
        iconEl.className = iconDefaultClass;
        selectorEl.classList.remove("active");
      }
    });
  });
}; toggleElementWithIconChange();


const closeDropdownOnBodyClick = () => {
  const elements = document.querySelectorAll(".closeDropdownOnBodyClick");
  if(!elements.length) return;

  document.addEventListener("click", (e) => {
    elements.forEach(targetEl => {
      const selectorEl = document.querySelector(`.${targetEl.getAttribute("data-selector")}`);
      const iconEl = targetEl.querySelector("i");
      const iconDefaultClass = targetEl.getAttribute("data-iconDefaultClass") || false;
      if(!selectorEl || !iconEl) return;

      if(!targetEl.contains(e.target) && !selectorEl.contains(e.target)) {
        selectorEl.classList.remove("active");
        if(iconDefaultClass) {
          iconEl.classList = iconDefaultClass;
        }
      }
    });
  }, true);
}; closeDropdownOnBodyClick();

export const toggleToast = (message) => {
  const toastEl = document.querySelector(".popup-toast");
  if(!toastEl) return;
  toastEl.textContent = message;
  if(!toastEl.classList.contains("active")) {
    setTimeout(() => {
      toastEl.classList.remove("active")
    }, 4000);
    toastEl.classList.add("active");
  }

};