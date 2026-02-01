import Widget from "./Widget";

document.addEventListener("DOMContentLoaded", () => {
  const formContainer = document.createElement("div");
  formContainer.id = "formContainer";
  formContainer.classList.add("container");

  const body = document.body;
  body.append(formContainer);

  new Widget(formContainer.id);
});
