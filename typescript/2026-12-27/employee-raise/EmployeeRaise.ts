interface Employee {
    id: number;
    name: string;
    salary: number;
    active: boolean;
}

const employees: Employee[] = [
    { id: 1, name: "Amit", salary: 40000, active: true },
    { id: 2, name: "Rahul", salary: 60000, active: false },
    { id: 3, name: "Saurav", salary: 80000, active: true }
];

const activeEmployees: Employee[] = employees.filter(emp => emp.active === true);
const incEmployees: Employee[] = activeEmployees.map(emp => ({
    ...emp, salary: emp.salary + emp.salary * 0.1
}));

console.log(activeEmployees);
console.log(incEmployees);
