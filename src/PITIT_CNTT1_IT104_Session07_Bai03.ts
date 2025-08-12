abstract class Animal{
    private name:string;
    constructor(name:string){
        this.name = name;
    }
    public pintName():void{
        console.log(`Ten : ${this.name}`);
    }
    abstract makeNoise():void;
}
class Cat extends Animal {
    constructor(name:string){
        super(name);
    }
    public makeNoise():void {
        console.log("Meo meo");
    }
}
class Dog extends Animal {
    constructor(name:string){
        super(name);
    }
    public makeNoise():void {
        console.log("Gau gau");
    }
}
const dog = new Dog("dog");
dog.pintName();
dog.makeNoise();
const cat = new Cat("cat");
cat.pintName();
cat.makeNoise();