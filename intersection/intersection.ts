// An intersection type combines multiple types into one type.
// type NewType = Type1 & Type2;

type Person = {
    name: string;
};

type Employee = {
    salary: number;
};

type Staff = Person & Employee;