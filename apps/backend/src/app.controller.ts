import { Controller, Get } from '@nestjs/common';
import type { Request } from 'express';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getApiStatus() {
    return {
      name: 'Novice Ink Writers Club API',
      status: 'operational',
      message: 'Welcome to the Novice Ink Writers Club API.',
      timestamp: new Date().toISOString(),
    };
  }
}
