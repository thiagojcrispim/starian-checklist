import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../../core/models/task.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-item.component.html',
  styleUrl: './task-item.component.scss'
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;
  @Input() isRemoving = false;
  @Input() isToggling = false;
  @Output() remove = new EventEmitter<number>();
  @Output() toggle = new EventEmitter<{ id: number; completed: boolean }>();

  onToggle(completed: boolean): void {
    this.toggle.emit({ id: this.task.id, completed });
  }
}
