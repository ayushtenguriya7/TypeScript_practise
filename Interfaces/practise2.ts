/*
A vehicle management system needs reusable functions to store and display vehicle records. Write a TypeScript program using generics and define 
a Vehicle interface (Vehicle ID, Model, Price, Type). Demonstrate type inference when adding vehicle objects.
*/


interface Vehicle {
    vehicleId: number;
    model: string;
    price: number;
    type: string;
}

let vehicles: Vehicle[] = [];

// Generic Function to Add Vehicle
function addVehicle<T>(vehicle: T): void {
    vehicles.push(vehicle);
}

// Generic Function to Display Data
function showVehicle<T>(data: T): void {
    console.log(data);
}


// Type Inference
// TypeScript automatically understands
// that these objects are Vehicle objects

addVehicle({
    vehicleId: 101,
    model: "Honda City",
    price: 1200000,
    type: "Car"
});

addVehicle({
    vehicleId: 102,
    model: "Royal Enfield",
    price: 250000,
    type: "Bike"
});


// Display Vehicles
vehicles.forEach((v) => {
    showVehicle(v);
});