"use strict";
//Interface defines structure or shape of an object
const p1 = {
    name: "Ayush",
    age: 19,
    work: "Sde",
    getDetails() {
        console.log(this.name, this.age, this.work);
    }
};

p1.getDetails();
