export enum TaskStatus{
    PENDING = 'PENDING',
    IN_PROGRESS = 'IN:PROGRESS',
    DONE='DONE'
}

export class Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;

}
//definimos datos y lo podemos usar para la tabla
//ORM leen los entitiess y crean la base de datos . son  modelos  mysql para tablas y grafql para schemas
