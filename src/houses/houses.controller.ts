import { Body, Controller, Get, Post } from "@nestjs/common";
import { AppService } from "src/app.service";
import { createHouseDto } from "./dto/create-house.dto";

@Controller('api/houses')
export class HousesController {
    constructor(private readonly appService: AppService) {}

    @Get()
    async getAll() {
        const houses = await this.appService.getHouses()
        return houses 
    }

    @Post()
    async create(@Body() dto: createHouseDto) {
        return this.appService.createHouse(dto)
    }
}