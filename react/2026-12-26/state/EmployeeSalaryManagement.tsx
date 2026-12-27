// Reconstructed from practice notes.
import { useState } from "react";

interface Props {
    name: string;
    salary: number;
}

export default function EmployeeSalaryManagement({ name, salary }: Props) {
    const [currentSalary, setCurrentSalary] = useState(salary);
    const step = 100;
    return (
        <section>
            <h2>{name}: ₹{currentSalary}</h2>
            <button onClick={() => setCurrentSalary(prev => prev + step)}>Increase</button>
            <button disabled={currentSalary < step}
                    onClick={() => setCurrentSalary(prev => prev - step)}>Decrease</button>
            <button onClick={() => setCurrentSalary(salary)}>Reset</button>
        </section>
    );
}
