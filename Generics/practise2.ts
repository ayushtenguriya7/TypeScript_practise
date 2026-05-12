/*
Write a TypeScript program to create a generic class Account<T> that stores account holder name and account details of any type with a 
constructor and a display() method, and a generic function processTransaction<U> that accepts and prints any type of transaction data, 
then create two objects (one with balance as number and one with account status as string) and call both the class method and the function. */


class Account<T extends number | string> {

    holderName: string;
    details: T;

    constructor(name: string, details: T) {
        this.holderName = name;
        this.details = details;
    }

    display(): void {

        console.log("Account Holder:", this.holderName);

        if (typeof this.details === "number") {
            console.log("Balance:", this.details.toFixed(2));
        }

        else {
            console.log("Account Status:", this.details.toUpperCase());
        }
    }
}


// Generic Function
function processTransaction<U>(transaction: U): void {
    console.log("Transaction Data:", transaction);
}


// Object with balance as number
let acc1: Account<number> =
    new Account<number>("Ayush", 50000);

acc1.display();

processTransaction<number>(2500);


// Object with account status as string
let acc2: Account<string> =
    new Account<string>("Rahul", "Active");

acc2.display();

processTransaction<string>("Transaction Successful");

//output

// Account Holder: Ayush
// Balance: 50000.00
// Transaction Data: 2500

// Account Holder: Rahul
// Account Status: ACTIVE
// Transaction Data: Transaction Successful