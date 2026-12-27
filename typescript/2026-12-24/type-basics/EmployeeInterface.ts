// Reconstructed from practice notes.
interface Employee {
    readonly id: number;
    name: string;
    email?: string;
    status: "ACTIVE" | "INACTIVE";
    skills: string[];
    address: { city: string };
    getName(): string;
    greet(message: string): void;
}

const employee: Employee = {
    id: 1,
    name: "Saurav",
    status: "ACTIVE",
    skills: ["Java", "TypeScript"],
    address: { city: "Hyderabad" },
    getName() { return this.name; },
    greet(message) { console.log(message + " " + this.getName()); }
};

employee.greet("Hello");
export { employee, type Employee };
