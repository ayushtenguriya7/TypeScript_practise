"use strict";
function checkstatus() {
    let rand = Math.random();
    if (rand > 0.05)
        return 1;
    return false;
}
for (let i = 0; i < 100; i++) {
    let res = checkstatus();
    console.log(res);
}






// Union in TypeScript
// A Union Type allows a variable to store more than one type of value.
// It is represented using the | operator.