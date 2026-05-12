
type accountType = "savings" | "current" | "loan";

type Account = {
    accNo : number,
    name : string,
    type : accountType
}

let acc1 : Account = {
    accNo : 1234,
    name : "Ayush",
    type : "savings"
}

function displayAcc(acc : Account) : void {
    if(acc.type==="savings"){
        console.log("Your account type is savings.");
    }else if(acc.type==="current"){
        console.log("Your account type is current.");
    }else{
        console.log("Your account type is loan.");
    }
}

displayAcc(acc1);







// In a banking application, use union types to represent account types (savings | current | loan). 
// Create an Account object (account number, holder name, type) and write a function to display account features based on the type.

