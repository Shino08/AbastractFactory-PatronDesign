import { GUIFactory, Button, Checkbox } from '../abstract';
import { WinButton, WinCheckbox } from '../products';

export class WinFactory implements GUIFactory {
  createButton(): Button {
    return new WinButton();
  }
  
  createCheckbox(): Checkbox {
    return new WinCheckbox();
  }
}
