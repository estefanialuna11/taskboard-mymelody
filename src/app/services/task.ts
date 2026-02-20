import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  titulo: string;
  descripcion: string;
  estado: 'Pendiente' | 'En progreso' | 'Completada';
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks: Task[] = []; 

  getTasks(): Task[] { return this.tasks; } 

  addTask(task: Task) { this.tasks.push(task); } 

  updateStatus(id: number, nuevoEstado: any) { 
    const task = this.tasks.find(t => t.id === id);
    if (task) task.estado = nuevoEstado;
  }
}
