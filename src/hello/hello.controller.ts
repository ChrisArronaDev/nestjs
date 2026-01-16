import {
  Controller,
  Get,
  HttpCode,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { HelloPipe } from './pipes/validateuser/hello.pipe';
import { AuthGuard } from './guards/auth/auth.guard';

@Controller()
export class HelloController {
  @Get('/hello')
  index(@Req() request: Request) {
    console.log(request.url);
    return { message: 'Hello World!' };
  }

  @Get('not-found')
  @HttpCode(404)
  notFound() {
    return { message: 'paaaagina no encontrada' };
  }

  @Get('new')
  @HttpCode(201)
  newRoute() {
    return { message: 'nueva ruta' };
  }

  @Get('greet')
  @UseGuards(AuthGuard)
  greet(@Query(HelloPipe) query: { name: string; age: number }) {
    console.log(typeof query.age);
    console.log(typeof query.name);
    return 'Hello ' + query.name + ', you are ' + query.age + ' years old!';
  }
}
