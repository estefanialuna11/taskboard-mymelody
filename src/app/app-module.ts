import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';


import { TaskFormComponent } from './components/task-form/task-form';
import { TaskList } from './components/task-list/task-list';

@NgModule({
  declarations: [
    App
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    FormsModule,
    TaskFormComponent, 
    TaskList          
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }