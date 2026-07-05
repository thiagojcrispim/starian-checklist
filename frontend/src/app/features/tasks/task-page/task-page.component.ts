import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { finalize } from 'rxjs';
import { Task } from '../../../core/models/task.model';
import { TaskService } from '../../../core/services/task.service';
import { TaskFormComponent } from '../task-form/task-form.component';
import { TaskListComponent } from '../task-list/task-list.component';

@Component({
  selector: 'app-task-page',
  standalone: true,
  imports: [CommonModule, TaskFormComponent, TaskListComponent],
  templateUrl: './task-page.component.html',
  styleUrl: './task-page.component.scss'
})
export class TaskPageComponent implements OnInit {
  tasks: Task[] = [];
  errorMessage = '';
  isLoading = true;
  isCreating = false;
  removingTaskIds = new Set<number>();
  togglingTaskIds = new Set<number>();

  constructor(private readonly taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.taskService.list()
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (tasks) => this.tasks = tasks,
        error: (error: HttpErrorResponse) => {
          this.tasks = [];
          this.errorMessage = this.getErrorMessage(error);
        }
      });
  }

  createTask(title: string): void {
    this.isCreating = true;
    this.errorMessage = '';

    this.taskService.create({ title })
      .pipe(finalize(() => this.isCreating = false))
      .subscribe({
        next: (task) => this.tasks = [...this.tasks, task],
        error: (error: HttpErrorResponse) => this.errorMessage = this.getErrorMessage(error)
      });
  }

  deleteTask(task: Task): void {
    this.removingTaskIds.add(task.id);
    this.errorMessage = '';

    this.taskService.delete(task.id)
      .pipe(finalize(() => this.removingTaskIds.delete(task.id)))
      .subscribe({
        next: () => this.tasks = this.tasks.filter((item) => item.id !== task.id),
        error: (error: HttpErrorResponse) => this.errorMessage = this.getErrorMessage(error)
      });
  }

  toggleTask(event: { id: number; completed: boolean }): void {
    this.togglingTaskIds.add(event.id);
    this.errorMessage = '';

    this.taskService.setCompleted(event.id, event.completed)
      .pipe(finalize(() => this.togglingTaskIds.delete(event.id)))
      .subscribe({
        next: (updated) => this.tasks = this.tasks.map((item) => item.id === updated.id ? updated : item),
        error: (error: HttpErrorResponse) => this.errorMessage = this.getErrorMessage(error)
      });
  }

  isRemoving(taskId: number): boolean {
    return this.removingTaskIds.has(taskId);
  }

  isToggling(taskId: number): boolean {
    return this.togglingTaskIds.has(taskId);
  }

  private getErrorMessage(error: HttpErrorResponse): string {
    if (error.status === 0) {
      return 'Não foi possível conectar à API.';
    }

    if (error.error?.message) {
      return error.error.message;
    }

    return 'Não foi possível concluir a operação.';
  }
}
