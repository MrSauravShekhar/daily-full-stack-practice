import EmployeeSearch from "./EmployeeSearch";

const employees = [
  { id: 1, name: "Amit", department: "IT" },
  { id: 2, name: "Rahul", department: "HR" },
  { id: 3, name: "Saurav", department: "IT" },
  { id: 4, name: "Priya", department: "Finance" },
];

export default function App() {
  return <EmployeeSearch employees={employees} />;
}
