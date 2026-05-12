/* Write a TypeScript program to create a generic class Student<T> that:
stores student name and marks of any type includes a constructor to initialize values includes a method display() to print student details 
create two objects: 
one storing marks (number) 
one storing grade (string)
 */

class Student<T extends number | string> {
    name : string;
    marks : T;
    constructor(name : string,val : T){
        this.name = name;
        this.marks = val;
    }

    showMarks(): void{
        console.log("Student Name:", this.name);
        if(typeof this.marks === "string"){
            console.log(this.marks.toUpperCase());
        }else{
            console.log(this.marks.toFixed(2));
        }
    }
}

let student1 : Student<string> = new Student<string>("ayush",'a');
student1.showMarks();

let student2 : Student<number> = new Student<number>("ayush",90);
student2.showMarks();