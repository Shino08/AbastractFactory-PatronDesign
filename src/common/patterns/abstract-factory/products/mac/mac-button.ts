import { Button } from '../../abstract';

export class MacButton implements Button {
  render(): void {
    console.log('Pintando boton Mac');
  }
}
