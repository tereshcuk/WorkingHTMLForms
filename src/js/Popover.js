export default class Popover {
  constructor(Btn, popover) {
    this.Btn = document.getElementById(Btn);
    this.popover = document.getElementById(popover);
    this.isShown = false;
    this.Btn.addEventListener("click", this.toggle.bind(this));
  }

  toggle() {
    if (this.isShown) {
      this.hide();
    } else {
      this.show();
    }
  }

  show() {
    this.popover.style.display = "block";
    const rect = this.Btn.getBoundingClientRect();

    const topPosition = Math.round(rect.top - this.popover.offsetHeight) - 15;
    const leftPosition =
      Math.round(rect.left + rect.width / 2 - this.popover.offsetWidth / 2) - 8;

    this.popover.style.top = `${topPosition}px`;
    this.popover.style.left = `${leftPosition}px`;
    this.isShown = true;
  }

  hide() {
    this.popover.style.display = "none";
    this.isShown = false;
  }
}
