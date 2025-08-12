class Vehicle {
    protected name:string;
    protected speed :number;
    protected id:number;
    constructor (name:string,speed:number,id:number){
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    public slowDown (a:number):void{
        this.speed -= a;
        if(this.speed < 0){
            this.speed = 0;
        }
    }
    public speedUp (a:number):void{
        this.speed += a;
    }
    public showSpeed ():void{
        console.log(`Toc do hien tai:${this.speed}`);
    }
}
class Bicycle extends Vehicle {
    private gear:number;
    constructor (name:string,speed:number,id:number,gear:number){
        super(name,speed,id);
        this.gear = gear;
    }
    public printIn():void{
        console.log(`Id:${this.id},Ten:${this.name} ,Tốc độ:${this.speed},bánh răng:${this.gear}`);
    }
}
const v2 = new Bicycle("Xe đạp",10,2,5);
v2.slowDown(2);
v2.showSpeed();
v2.speedUp(3);
v2.showSpeed();
v2.printIn();