import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { Task } from '../../../core/models/task.model';
import { TaskService } from '../../../core/services/task.service';
import { TaskPageComponent } from './task-page.component';

describe('TaskPageComponent', () => {
  let fixture: ComponentFixture<TaskPageComponent>;
  let taskService: jasmine.SpyObj<TaskService>;

  const tasks: Task[] = [
    { id: 1, title: 'Tarefa carregada', completed: false, createdAt: null, updatedAt: null }
  ];

  beforeEach(async () => {
    taskService = jasmine.createSpyObj<TaskService>('TaskService', ['list', 'create', 'setCompleted', 'delete']);
    taskService.list.and.returnValue(of(tasks));
    taskService.create.and.returnValue(of({
      id: 2,
      title: 'Nova tarefa',
      completed: false,
      createdAt: null,
      updatedAt: null
    }));
    taskService.setCompleted.and.returnValue(of({ ...tasks[0], completed: true }));
    taskService.delete.and.returnValue(of(void 0));

    await TestBed.configureTestingModule({
      imports: [TaskPageComponent],
      providers: [
        { provide: TaskService, useValue: taskService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskPageComponent);
    fixture.detectChanges();
  });

  it('loads and renders tasks', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(taskService.list).toHaveBeenCalled();
    expect(element.textContent).toContain('Tarefa carregada');
  });

  it('adds a task through the service', () => {
    fixture.componentInstance.createTask('Nova tarefa');
    fixture.detectChanges();

    expect(taskService.create).toHaveBeenCalledWith({ title: 'Nova tarefa' });
    expect(fixture.componentInstance.tasks.at(-1)?.title).toBe('Nova tarefa');
  });

  it('marks a task as completed through the service', () => {
    fixture.componentInstance.toggleTask({ id: 1, completed: true });
    fixture.detectChanges();

    expect(taskService.setCompleted).toHaveBeenCalledWith(1, true);
    expect(fixture.componentInstance.tasks[0].completed).toBe(true);
  });

  it('shows an error message when loading fails', () => {
    taskService.list.and.returnValue(throwError(() => ({ status: 0 })));

    const errorFixture = TestBed.createComponent(TaskPageComponent);
    errorFixture.detectChanges();

    expect(errorFixture.nativeElement.textContent).toContain('Não foi possível conectar à API.');
  });
});
