import { Module } from '@nestjs/common';
import { BirthdayModule } from './birthday/birthday.module';

@Module({
  imports: [BirthdayModule],
})
export class AppModule {}
