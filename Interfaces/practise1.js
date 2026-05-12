"use strict";
let arr = [];
function addEmployee(employeeId, name, salary, department) {
    let emp = {
        employeeId: employeeId,
        name: name,
        salary: salary,
        department: department
    };
    arr.push(emp);
    console.log("employee added");
}
function updateEmployee(id, department) {
    arr.forEach((e) => {
        if (e.employeeId === id) {
            e.department = department;
            console.log("Department changed");
            return;
        }
    });
}
addEmployee(1, "ayush", 1500000, "sde");
updateEmployee(1, "manager");
updateEmployee(2, "manager");
console.log(arr[0]);
