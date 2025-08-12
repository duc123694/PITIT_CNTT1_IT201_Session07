abstract class Person {
    protected name:string;
    constructor(name:string){
        this.name = name;
    }
    abstract displayInfo ():void;
}
class Student extends Person {
    private id:number;
    constructor(name:string,id:number){
        super(name);
        this.id = id;
    }
    public displayInfo(): void {
        console.log(`Id:${this.id},Tên:${this.name}`);
    }
}
class Teacher extends Person{
    private subject:string;
    constructor(name:string,subject:string){
        super(name);
        this.subject = subject;
    }
    public displayInfo(): void {
        console.log(`Ten giáo viên:${this.name},tên môn học:${this.subject}`);
    }
}
const std1 = new Student ("long",1);
std1.displayInfo();
const teacher = new Teacher("Hương","Toán");
teacher.displayInfo();