import { GUIFactory, Button, Checkbox } from '../abstract';

export class Application {
  private factory: GUIFactory;
  private button: Button;
  private checkbox: Checkbox;

  constructor(factory: GUIFactory) {
    this.factory = factory;
  }

  createUI(): void {
    // Usamos la fábrica para crear la familia de productos correcta
    this.button = this.factory.createButton();
    this.checkbox = this.factory.createCheckbox();
  }

  paint(): void {
    if (!this.button || !this.checkbox) {
      throw new Error('Primero debes crear la UI con createUI()');
    }
    this.button.render();
    this.checkbox.render();
  }
}
