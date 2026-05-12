/* A vehicle management system needs reusable functions to store and display vehicle records. Write a TypeScript program using generics 
and define a Vehicle interface (Vehicle ID, Model, Price, Type). Demonstrate type inference when adding vehicle objects.  */



interface Product {
    id: number;
    name: string;
    price: number;
}

// Shopping Cart Array
let cart: Product[] = [];


// Generic Function to Add Items
function addItem<T extends Product>(item: T): void {
    cart.push(item);
}


// Generic Function to Combine Data
function combineDetails<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}


// Adding Products
addItem({
    id: 1,
    name: "Laptop",
    price: 55000
});

addItem({
    id: 2,
    name: "Phone",
    price: 25000
});


// Type Inference
// TypeScript automatically infers the types

const productInfo = combineDetails(
    { brand: "Dell" },
    { warranty: "2 Years" }
);

console.log(productInfo);


// Type Narrowing
function display(value: string | number): void {

    if (typeof value === "string") {
        console.log("Product Name:", value.toUpperCase());
    }

    else {
        console.log("Price:", value.toFixed(2));
    }
}


// Display Product Details
cart.forEach((p) => {

    display(p.name);

    display(p.price);

});