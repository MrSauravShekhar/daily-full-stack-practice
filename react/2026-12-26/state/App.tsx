// Reconstructed from practice notes.
import Counter from "./Counter";
import EmployeeSalaryManagement from "./EmployeeSalaryManagement";
import EmployeeManagement from "./EmployeeManagement";

export default function App() {
    return (
        <main>
            <Counter />
            <EmployeeSalaryManagement name="Saurav" salary={1000} />
            <EmployeeManagement />
        </main>
    );
}
