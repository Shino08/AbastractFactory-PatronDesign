import { GUIFactory, Button, Checkbox } from '../abstract';
import { MacButton, MacCheckbox } from '../products';

export class MacFactory implements GUIFactory {
  createButton(): Button {
    return new MacButton();
  }
  
  createCheckbox(): Checkbox {
    return new MacCheckbox();
  }
}
