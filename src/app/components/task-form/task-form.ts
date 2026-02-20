import { Component } from '@angular/core';
import { TaskService } from '../../services/task';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-task-form',
  standalone: true, 
  imports: [FormsModule, CommonModule], 
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskFormComponent {
 
  newTask = { titulo: '', descripcion: '', estado: 'Pendiente' };

  constructor(private taskService: TaskService) {}

  registrar() {
    if (this.newTask.titulo.trim()) {
      this.taskService.addTask({ 
        ...this.newTask, 
        id: Date.now() 
      } as any);
      
      this.newTask = { titulo: '', descripcion: '', estado: 'Pendiente' };
    }
  }
}