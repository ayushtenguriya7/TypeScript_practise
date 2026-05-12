//Interface defines structure or shape of an object

interface person {
    name : String,
    age : Number,
    work : String,
    getDetails() : void;
}

const p1 : person = {
    name : "Ayush",
    age : 19,
    work : "Sde",
    getDetails() {
        console.log(this.name,this.age,this.work);
    }
} 

