import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TaskService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('lists tasks from the API resource response', () => {
    const expectedTasks = [
      { id: 1, title: 'Tarefa 1', completed: false, createdAt: null, updatedAt: null }
    ];

    service.list().subscribe((tasks) => {
      expect(tasks).toEqual(expectedTasks);
    });

    const request = httpMock.expectOne('http://localhost:8000/api/tarefas');
    expect(request.request.method).toBe('GET');
    request.flush({ data: expectedTasks });
  });

  it('creates a task', () => {
    const createdTask = {
      id: 2,
      title: 'Nova tarefa',
      completed: false,
      createdAt: null,
      updatedAt: null
    };

    service.create({ title: 'Nova tarefa' }).subscribe((task) => {
      expect(task).toEqual(createdTask);
    });

    const request = httpMock.expectOne('http://localhost:8000/api/tarefas');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ title: 'Nova tarefa' });
    request.flush({ data: createdTask });
  });

  it('marks a task as completed', () => {
    const updatedTask = {
      id: 1,
      title: 'Tarefa 1',
      completed: true,
      createdAt: null,
      updatedAt: null
    };

    service.setCompleted(1, true).subscribe((task) => {
      expect(task).toEqual(updatedTask);
    });

    const request = httpMock.expectOne('http://localhost:8000/api/tarefas/1');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({ completed: true });
    request.flush({ data: updatedTask });
  });

  it('deletes a task', () => {
    service.delete(1).subscribe((response) => {
      expect(response).toBeNull();
    });

    const request = httpMock.expectOne('http://localhost:8000/api/tarefas/1');
    expect(request.request.method).toBe('DELETE');
    request.flush(null);
  });
});
