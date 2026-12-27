// Reconstructed from practice notes.
export class Employee {
    constructor(
        public readonly id: number,
        private name: string,
        private salary: number
    ) {}

    getName(): string {
        return this.name;
    }

    giveRaise(amount: number): number {
        if (amount < 0) throw new Error("Raise must be non-negative");
        this.salary += amount;
        return this.salary;
    }
}

const employee = new Employee(1, "Saurav", 50000);
console.log(employee.getName(), employee.giveRaise(1000));
