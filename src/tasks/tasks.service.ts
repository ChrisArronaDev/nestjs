import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from 'src/dto/create-task.dto';
import { UpdateTaskDto } from 'src/dto/update-task.dto';
export interface User {
  id: number;
  title: string;
  description: string;
}

@Injectable()
export class TasksService {
  private tasks: any[] = [];

  getAllTasks(): any[] {
    return this.tasks;
  }

  getTaskById(id: number) {
    const result = this.tasks.find((task) => task.id === id);
    if (!result) {
      return new NotFoundException(`Task with ID ${id} not found`);
    }
    return result;
  }

  postTask(task: CreateTaskDto) {
    this.tasks.push({
      ...task,
      id: this.tasks.length + 1,
    });
    return task;
  }

  putTask(task: UpdateTaskDto) {
    console.log(task);
    return 'tarea actualizada completamente';
  }

  deleteTask() {
    return 'tarea eliminada';
  }

  patchTask() {
    return 'tarea actualizada parcialmente';
  }
}
