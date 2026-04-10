import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('factory')// Ruta principal
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get(':os')// Ruta dinamica
  getFactoryData(@Param('os')os: string)  {
    return this.appService.factoryOs(os);
  }
}
