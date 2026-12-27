import { useState } from "react";

interface Employee {
  id: number;
  name: string;
  department: string;
}

interface EmployeeList {
  employees: Employee[];
}

function EmployeeSearch({ employees }: EmployeeList) {
  const [search, setSearch] = useState<string>("");
  const filteredEmployee = employees.filter((emp) =>
    emp.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()),
  );
  return (
    <>
      <input
        placeholder="Enter Employee Name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      ></input>
      <ul>
        {filteredEmployee.length === 0 ? (
          <li key={-1}>No Item Found</li>
        ) : (
          filteredEmployee.map((emp) => (
            <li key={emp.id}>
              Id: {emp.id} | Name: {emp.name} | Department: {emp.department}
            </li>
          ))
        )}
      </ul>
    </>
  );
}

export default EmployeeSearch;
