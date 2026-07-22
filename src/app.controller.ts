import { Body, Controller, Get, Post } from '@nestjs/common';
import { PushNotificationsService } from './push-notifications/push-notifications.service.js';

@Controller()
export class AppController {
  constructor(private readonly pushNotificationsService: PushNotificationsService) {}

  // @Get()
  // getHello(): string {
  //   return this..getHello();
  // }

  @Post('send-notification')
  sendNotification( @Body() body: { to: string[]}){
    return this.pushNotificationsService.sendNotification(body.to);
  }
}
