import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { BirthdayService } from './birthday.service';

@Controller()
export class BirthdayController {
  constructor(private readonly birthdayService: BirthdayService) {}

  @Get('hero')
  getHero() {
    return this.birthdayService.getHero();
  }

  @Get('episodes')
  getEpisodes() {
    return this.birthdayService.getEpisodes();
  }

  @Get('episodes/:id')
  getEpisode(@Param('id') id: string) {
    return this.birthdayService.getEpisode(Number(id));
  }

  @Get('photos')
  getPhotos() {
    return this.birthdayService.getPhotos();
  }

  @Get('quotes')
  getQuotes() {
    return this.birthdayService.getQuotes();
  }

  @Get('wishes')
  getWishes() {
    return this.birthdayService.getWishes();
  }

  @Post('wishes')
  addWish(@Body() body: { senderName: string; relation: string; message: string }) {
    return this.birthdayService.addWish(body);
  }
}
