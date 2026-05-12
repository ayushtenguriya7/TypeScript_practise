// A type alias in TypeScript is a way to give a custom name to any type. It is created using the type keyword.

type id = number;   // id is now an alias another name for number
let userId : id = 101;

type Employee = {
    id : number,
    name : string,
    salary : number
}

let emp1 : Employee = {
    id : 101,
    name : "Ayush",
    salary : 100000
}


type Add = (a: number, b: number) => number;   // type alias with functions

let sum: Add = (x, y) => x + y;


type Data = string | number;            // type alias with unions
let value: Data;
value = "hello";
value = 100;