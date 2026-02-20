import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../services/task';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';   

@Component({
  selector: 'app-task-list',
  standalone: true,           
  imports: [CommonModule, FormsModule], 
  templateUrl: './task-list.html'
})
export class TaskList implements OnInit {

  tareas: any[] = [];
  filtroEstado: string = 'Todas'; 

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.tareas = this.taskService.getTasks();
  }

  get tareasFiltradas() {
    if (this.filtroEstado === 'Todas') return this.tareas;
    return this.tareas.filter(t => t.estado === this.filtroEstado);
  }

  cambiarEstado(id: number, evento: any) {
    this.taskService.updateStatus(id, evento.target.value);
  }
}