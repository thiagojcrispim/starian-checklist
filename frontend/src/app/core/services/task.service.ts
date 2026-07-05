import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CreateTaskPayload, Task } from '../models/task.model';

interface ApiResource<T> {
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly apiUrl = `${environment.apiBaseUrl}/tarefas`;

  constructor(private readonly http: HttpClient) {}

  list(): Observable<Task[]> {
    return this.http
      .get<ApiResource<Task[]> | Task[]>(this.apiUrl)
      .pipe(map((response) => Array.isArray(response) ? response : response.data));
  }

  create(payload: CreateTaskPayload): Observable<Task> {
    return this.http
      .post<ApiResource<Task> | Task>(this.apiUrl, payload)
      .pipe(map((response) => 'data' in response ? response.data : response));
  }

  setCompleted(id: number, completed: boolean): Observable<Task> {
    return this.http
      .patch<ApiResource<Task> | Task>(`${this.apiUrl}/${id}`, { completed })
      .pipe(map((response) => 'data' in response ? response.data : response));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
