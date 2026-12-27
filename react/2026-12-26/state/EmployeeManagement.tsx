// Reconstructed from practice notes.
import { useState } from "react";

interface Employee {
    readonly id: number;
    name: string;
    salary: number;
    active: boolean;
}

const initialEmployees: Employee[] = [
    { id: 1, name: "Saurav", salary: 80000, active: true },
    { id: 2, name: "Rahul", salary: 60000, active: false },
    { id: 3, name: "Amit", salary: 40000, active: true }
];

export default function EmployeeManagement() {
    const [employees, setEmployees] = useState(initialEmployees);
    const active = employees.filter(employee => employee.active);
    const payroll = active.reduce((total, employee) => total + employee.salary, 0);

    function update(id: number, change: (employee: Employee) => Employee) {
        setEmployees(prev => prev.map(employee =>
            employee.id === id ? change(employee) : employee
        ));
    }

    return (
        <section>
            <h2>Employees</h2>
            <p>Active: {active.length} | Active payroll: ₹{payroll}</p>
            <table>
                <thead>
                    <tr><th>Name</th><th>Salary</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                    {employees.map(employee => (
                        <tr key={employee.id}>
                            <td>{employee.name}</td>
                            <td>₹{employee.salary}</td>
                            <td>{employee.active ? "Active" : "Inactive"}</td>
                            <td>
                                <button onClick={() => update(employee.id, e =>
                                    ({ ...e, salary: e.salary + 1000 }))}>Raise ₹1000</button>
                                <button onClick={() => update(employee.id, e =>
                                    ({ ...e, active: !e.active }))}>
                                    {employee.active ? "Deactivate" : "Activate"}
                                </button>
                                <button onClick={() => setEmployees(prev =>
                                    prev.filter(e => e.id !== employee.id))}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {employees.length === 0 && <p>No employees remaining.</p>}
        </section>
    );
}
