import { Button } from '../../abstract';

export class WinButton implements Button {
  render(): void {
    console.log('Pintando boton Windows');
  }
}
