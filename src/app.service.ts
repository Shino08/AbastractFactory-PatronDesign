import { Injectable } from '@nestjs/common';
import { Application, ApplicationConfigurator } from './common/patterns/abstract-factory';

@Injectable()
export class AppService {

  factoryOs(osType: string){
   
    try{
      const app: Application = ApplicationConfigurator.main(osType as 'Windows' | 'Mac');

      app.createUI();
      app.paint();

      return `Aplicacion configurada correctamente ${osType}`;

    }catch(error){

      throw new Error(error);

    }
  }
}
