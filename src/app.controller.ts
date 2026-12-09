import { Body, Controller, Get, Param, Post, Render } from '@nestjs/common';
import { AppService } from './app.service.js';
import { SendMessageDto } from './dtos/SendMessageDto.dto.js';
import { LikeDto } from './dtos/likedto.dto.js';
import { channel } from 'diagnostics_channel';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App'
    }
  }


  @Post('/channel/:id/send')
  sendMessageToChannel(
    @Param('id') channelId: string, 
    @Body() body: SendMessageDto){
        

     return this.appService.sendMessageToChannel(body.senderId, Number(channelId), body.content)
  }

  @Post('/message/:id/like')
  likeMessage(
    @Param('id') messageId: string,
    @Body() body: LikeDto
  ){
    return this.appService.likeMessage(
      Number(messageId),
      body.userId
    )
  }


  @Get('/channel/:id')
  getChannel(
    @Param('id') channelId: string,
  ){
    return this.appService.getChannel(
      Number(channelId)
    )
  }

  @Post('/message/:id/unlike')
  unlikeMessage(
    @Param('id') messageId: String,
    @Body() body: LikeDto
  ){
    return this.appService.unLikeMessage(
      Number(messageId),
      body.userId
    )
  }

}
