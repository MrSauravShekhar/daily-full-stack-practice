// Reconstructed from practice notes.
type Person = { name: string };
type Job = { department: string };
type Status = "ACTIVE" | "INACTIVE";
type Employee = Person & Job & { status: Status };

const employee: Employee = {
    name: "Amit",
    department: "IT",
    status: "ACTIVE"
};

function changeStatus(employee: Employee, status: Status): Employee {
    return { ...employee, status };
}

console.log(changeStatus(employee, "INACTIVE"));
export { changeStatus, type Employee };
