import { Application } from './application';
import { WinFactory, MacFactory } from '../factories';
import { GUIFactory } from '../abstract';

export class ApplicationConfigurator {

  static main(os: 'Windows' | 'Mac'): Application {
    let factory: GUIFactory;

    if (os === 'Windows') {
      factory = new WinFactory();
    } else if (os === 'Mac') {
      factory = new MacFactory();
    } else {
      throw new Error(`Error: El sistema operativo ${os} no es valido`);
    }

    const app = new Application(factory);
    return app;
  }
}
