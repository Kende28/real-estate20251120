import { Body, Controller, Get, Post, Redirect, Render } from '@nestjs/common';
import { AppService } from './app.service';
import { createHouseDto } from './houses/dto/create-house.dto';
import { title } from 'process';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/houses')
  @Render('houses/index')
  async getHouses() {
    const houses = await this.appService.getHouses();
    return {
      title: 'Házak',
      houses: houses,
    };
  }

  @Get('/houses/create')
  @Render('houses/create')
  async getCreateHouse() {
    return {
      title: 'Új ház hozzáadása',
    };
  }

  @Post('/houses/create')
  @Redirect("/houses")
  async createHouses(@Body() dto: createHouseDto) {
    try {
      if () {
        
      }
      const newHouse: createHouseDto = {
        title: dto.title,
        description: dto.description,
        price: dto.price,
        location: dto.location,
      };
      await this.appService.createHouse(newHouse);
    } catch (error) {
      return {
        errors: error.response?.message || ['Unknown error'],
      };
    }
  }
}
