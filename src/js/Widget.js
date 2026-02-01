import Popover from "./Popover";

export default class Widget {
  constructor(id) {
    this.formContainer = document.getElementById(id);
    this.popover = document.createElement("div");
    this.Btn = document.createElement("button");
    this.title = document.createElement("div");
    this.p = document.createElement("div");
    this.initUI();
  }

  initUI() {
    this.Btn.id = "trigger";
    this.Btn.textContent = "Нажми на меня!";
    this.formContainer.append(this.Btn);

    this.popover.id = "popover";
    this.popover.classList.add("popover");
    this.formContainer.append(this.popover);

    this.title.textContent = "Название всплывающего окна";
    this.title.id = "title";
    this.popover.append(this.title);

    this.p.textContent = "Это некоторый контент для всплывающего окна.";
    this.popover.append(this.p);

    new Popover(this.Btn.id, this.popover.id);
  }
}
