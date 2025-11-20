import { Injectable } from '@nestjs/common';
import mysql from 'mysql2/promise';
import { House } from './house';

@Injectable()
export class AppService {
  db = mysql.createPool({
    host: process.env.DB_HOST ?? 'localhost',
    user: process.env.DB_USER ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_DATABASE ?? '13de_weboldal',
  });

  async getHouses(): Promise<House[]> {
    const [result] = await this.db.query(`SELECT id, title, description, price, location, imageUrl FROM houses WHERE 1`) 
    return result as House[]
  }

  async createHouse(house: House): Promise<void> {
    const query = `INSERT INTO houses ( title, description, price, location) VALUES (?, ?, ?, ?)`
    const param = [house.title, house.description, house.price, house.location]
    await this.db.query(query, param)
  }
}
