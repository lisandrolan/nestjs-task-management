import { Controller, Get, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task, TaskStatus } from './task.model';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  getAllTasks(): Task[] {
    return this.tasksService.getAllTasks();
  }

  @Post()
  createTask() {
    this.tasksService.createTask({
      id: '1',
      title: 'Sample Task',
      description: 'This is a sample task',
      status: TaskStatus.OPEN,
    });
  }
}
