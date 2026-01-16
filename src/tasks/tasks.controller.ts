import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  Put,
  Query,
  Param,
  UsePipes,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from 'src/dto/create-task.dto';
import { UpdateTaskDto } from 'src/dto/update-task.dto';

@Controller('/tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}
  @Get()
  getAllTasks(@Query() query: any) {
    console.log(query); // para ver los query params
    return this.tasksService.getAllTasks();
  }
  @Get('/:id')
  getTaskById(@Param('id') id: string) {
    console.log(id);
    return this.tasksService.getTaskById(parseInt(id));
  }

  @Post()
  createTask(@Body() task: CreateTaskDto) {
    return this.tasksService.postTask(task);
  }

  @Put() // actualizar toda la tarea
  updateTask(@Body() task: UpdateTaskDto) {
    return this.tasksService.putTask(task);
  }
  @Delete()
  deleteTask() {
    return this.tasksService.deleteTask();
  }

  @Patch() // actualizar parcialmente la tarea
  patchTask() {
    return this.tasksService.patchTask();
  }
}
