interface employee {
    employeeId : number,
    name : string,
    salary : number,
    department : string
}


let arr : employee[] = [];

function addEmployee(employeeId : number, name : string, salary : number, department : string) : void {
    let emp : employee = {
        employeeId : employeeId,
        name : name,
        salary : salary,
        department : department
    }
    arr.push(emp);
    console.log("employee added");
}

function updateEmployee(id : number,department : string) : void {
    arr.forEach((e)=>{
        if(e.employeeId===id){
            e.department = department;
            console.log("Department changed");
            return;
        }
    })
}

addEmployee(1,"ayush",1500000,"sde");
updateEmployee(1,"manager");
updateEmployee(2,"manager");

console.log(arr[0]);
