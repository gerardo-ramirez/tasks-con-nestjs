import { Injectable } from '@nestjs/common';
import { Task, TaskStatus } from './tasks.entity'; 
import {v4}  from 'uuid'; 
import { UpdateTaskDto } from './task.dto';
@Injectable()
export class TasksService {
    private tasks:Task[]=[{id:'1', title:"Primera tarea", description:" some task", status: TaskStatus.PENDING}]

getAllTasks(){

 return this.tasks
}

createTasks(title: string, description: string){
 const task = {
    id: v4(),
    title,
    description,
    status: TaskStatus.PENDING
 }
        this.tasks.push(task);
        return this.tasks
}


deleteTasks(id:string) {
 return this.tasks= this.tasks.filter(task=> task.id != id);

}

getTaskById(id:string):Task | undefined {
 return this.tasks.find(task=> task.id === id);
}

updateTask(id:string, updateField: UpdateTaskDto) {
    const task = this.getTaskById(id);
    const newTask = task ?  Object.assign(task, updateField) : {}
    this.tasks = this.tasks.map(task => task.id === id ? newTask: task)
    return newTask
}

}
