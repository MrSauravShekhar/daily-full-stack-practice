import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class Question1 {
    record Employee(int id, String name, String department, double salary) {}

    public static void main(String[] args) {
        question1();
    }

    public static void question1() {
        List<Employee> employees = List.of(
            new Employee(1, "Amit", "IT", 50000),
            new Employee(2, "Rahul", "HR", 40000),
            new Employee(3, "Saurav", "IT", 70000),
            new Employee(4, "Ravi", "HR", 60000)
        );

        Map<String, List<Employee>> employeesGroup = employees.stream()
            .collect(Collectors.groupingBy(Employee::department));
        System.out.println(employeesGroup);

        Map<String, Double> employeesGroupWithAvgSalary = employees.stream()
            .collect(Collectors.groupingBy(Employee::department,
                Collectors.averagingDouble(Employee::salary)));
        System.out.println(employeesGroupWithAvgSalary);
    }
}
