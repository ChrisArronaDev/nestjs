import { Controller, Post, Get, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import {} from '@nestjs/common';
import { createUserDto } from './dto/create-user-dto';
import { ApiTags } from '@nestjs/swagger';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @ApiTags('users')
  getUserInfo() {
    return this.usersService.getUserInfo();
  }

  @Post()
  @ApiTags('users')
  createUser(@Body() user: createUserDto) {
    return this.usersService.createUser(user);
  }
}
