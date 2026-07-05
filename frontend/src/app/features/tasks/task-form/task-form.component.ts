import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent {
  @Input() isSubmitting = false;
  @Output() submitted = new EventEmitter<string>();

  readonly maxTitleLength = 255;
  readonly form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(this.maxTitleLength)]
    })
  });

  get title(): FormControl<string> {
    return this.form.controls.title;
  }

  submit(): void {
    const title = this.title.value.trim();
    this.title.setValue(title);

    if (this.form.invalid || this.isSubmitting) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitted.emit(title);
    this.form.reset();
  }
}
