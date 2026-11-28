const changeElementText = (elemClass, changeText) => {
  const element = document.querySelector(elemClass)
  if(!element) return;
  element.textContent = changeText;
};

const activateElement = (elementClass, isActive) => {
  const element = document.querySelector(elementClass);
  if(!element) return;
  isActive ? element.classList.add("active") : element.classList.remove("active");
};

const changeInputPlaceHolder = (inputClass, placeText) => {
  const element = document.querySelector(inputClass);
  if(!element) return;
  element.placeholder = placeText;
};

const changeForm = (isLogin) => {
  if(isLogin) {
    changeElementText(".userCredential-main__heading", "Welcome Back In Circle")
    changeElementText(".userCredential-bottom__headingtext", "Don't have an account?");
    changeElementText(".bottom_change__formBtn", "Sign up");
    activateElement(".username-input__container", true);
    activateElement(".bottom_change__formBtn", true);
    changeInputPlaceHolder(".passwordUserInput", "Enter Password");

  } else {
    changeElementText(".bottom_change__formBtn", "Log in");
    changeElementText(".userCredential-main__heading", "Join the Inner Circle");
    changeElementText(".userCredential-bottom__headingtext", "Already have an account?");
    activateElement(".username-input__container", false);
    activateElement(".bottom_change__formBtn", false);
    changeInputPlaceHolder(".passwordUserInput", "Create a new password");
  }
};

const toggleUerCredentialForm = () => {
  const buttonEl = document.querySelector(".bottom_change__formBtn");
  if(!buttonEl) return;
  changeForm(true);

  buttonEl.addEventListener("click", () => {
    if(buttonEl.classList.contains("active")) {
      changeForm(false);
    } else {
      changeForm(true);
    }
  })
};


export const userCredentialManager = () => {
  toggleUerCredentialForm();
}