// Type narrowing means reducing a variable’s possible types to a more specific type using conditions.
/*
Example Without Narrowing
function print(value: string | number) {
    console.log(value.length);
}

❌ Error because:
number has no length
TypeScript does not know whether value is:
string
or number

*/

// Type narrowing --
//Example - 1

function printId(id: number | string) {
  if (typeof id === "string") {
    console.log(id.length); // string
  } else {
    console.log(id.toFixed(2));    // number
  }
}

//Example - 2
class Dog {
    bark() {
        console.log("Bark");
    }
}

class Cat {
    meow() {
        console.log("Meow");
    }
}

function animalSound(animal: Dog | Cat) {

    if (animal instanceof Dog) {
        animal.bark();
    }

    else {
        animal.meow();
    }
}


// Example - 3

type Car = {
    drive: () => void;
};

type Boat = {
    sail: () => void;
};

function move(vehicle: Car | Boat) {

    if ("drive" in vehicle) {
        vehicle.drive();
    }

    else {
        vehicle.sail();
    }
}

// Example - 4

function printName(name: string | null) {

    if (name) {
        console.log(name.toUpperCase());
    }
}