import {IsIn, IsISIN, IsNotEmpty, IsOptional, IsString} from 'class-validator'; 
import { TaskStatus } from "./tasks.entity";

export class CreateTaskDto {
    @IsString()
    @IsNotEmpty()
    title: string
    description: string
}

export class UpdateTaskDto {
    @IsOptional()
    title?: string;
    description?: string;
    @IsIn([TaskStatus.DONE,TaskStatus.IN_PROGRESS,TaskStatus.PENDING])
    status: TaskStatus
}