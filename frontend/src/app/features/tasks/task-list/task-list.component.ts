import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../../core/models/task.model';
import { TaskItemComponent } from '../task-item/task-item.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskItemComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent {
  @Input({ required: true }) tasks: Task[] = [];
  @Input() isRemoving: (taskId: number) => boolean = () => false;
  @Input() isToggling: (taskId: number) => boolean = () => false;
  @Output() remove = new EventEmitter<Task>();
  @Output() toggle = new EventEmitter<{ id: number; completed: boolean }>();

  trackByTaskId(_index: number, task: Task): number {
    return task.id;
  }
}
