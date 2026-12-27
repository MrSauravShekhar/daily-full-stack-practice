export {};
interface Employee {
    readonly id: number;
    name: string;
    salary: number;
    email?: string;
    status: "ACTIVE" | "INACTIVE";
}

const employees: Employee[] = [
    {id: 1, name: "saurav", salary: 5000000, email: "saurav@example.com", status: "ACTIVE"},
    {id: 2, name: "shekhar", salary: 2000000, status: "INACTIVE"},
    {id: 3, name: "sagar", salary: 100000, status: "ACTIVE"}
];

function totalBalance(employees: Employee[]): number {
    return employees.reduce((sum, value) => sum + value.salary, 0);
}
console.log(totalBalance(employees));

const activeEmployees = employees.filter(obj => obj.status === "ACTIVE");
console.log(activeEmployees);
