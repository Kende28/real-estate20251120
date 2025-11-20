import { IsNotEmpty, IsNumber, IsPositive, MinLength } from "class-validator";
import { Type } from 'class-transformer';

export class createHouseDto {

    @MinLength(3)
    title: string

    @MinLength(10)
    description: string

    @Type(() => Number)
    @IsNumber()
    @IsPositive()
    price: number

    @IsNotEmpty()
    location: string

}