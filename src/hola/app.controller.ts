import { Controller, Get, Headers, UnauthorizedException } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // @Get()
  // getHello(): string {
  //   return this.appService.getHello();
  // }

  @Get("profile")
  getProfile(@Headers("authorization") auth: string) {
    if (auth !== "Bearer abc123") {
      throw new UnauthorizedException("Token inválido");
    }

    return { email: "test@example.com", role: "admin" };
  }
}

