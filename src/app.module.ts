import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HousesController } from './houses/houses.controller';

@Module({
  imports: [],
  controllers: [AppController, HousesController],
  providers: [AppService],
})
export class AppModule {}
