/* Generics allow us to create reusable components like(functions,classes, and interfaces) using type parameter that works 
 with different data types while maintaining type safety.  */

function display<T>(value: T): T {
    return value;
}

console.log(display<string>("Ayush"));
console.log(display<number>(100));
console.log(display<boolean>(true));


function getItems<T>(items: T[]): T[] {
    return items;
}

console.log(getItems<number>([1, 2, 3]));
console.log(getItems<string>(["a", "b"]));


interface Box<T> {
    value: T;
}

let numBox: Box<number> = {
    value: 100
};

let strBox: Box<string> = {
    value: "Hello"
};


// class with generics
class Data<T> {

    data: T;

    constructor(value: T) {
        this.data = value;
    }

    show(): void {
        console.log(this.data);
    }
}

let d1 = new Data<number>(10);

d1.show();

/* Advantages of Generics
- Code reusability
- Type safety
- Reduces duplicate code
- Flexible functions/classes/interfaces 

A generic constraint in TypeScript means restricting the type that a generic can accept. Instead of allowing any type, you tell it: 
“only types with certain properties are allowed.”
Syntax:

function functionName<T extends SomeType>(param: T): T { // code }



| any                          | Generics            |
| ---------------------------- | ------------------- |
| No type safety               | Type safe           |
| Accepts everything           | Keeps original type |
| Compiler cannot predict type | Compiler knows type |

*/