# Employee lookup

The endpoint returns an employee by ID or HTTP 404 with a JSON error message. Run the following SQL in a fresh PostgreSQL database.

```sql
CREATE TABLE employee (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(20) NOT NULL,
    salary DECIMAL(12,2)
);
INSERT INTO employee(name, salary) VALUES ('Amit', 50000);
```

Set DB_URL to the JDBC URL, for example `jdbc:postgresql://localhost:5432/mydb`. Supply DB_USERNAME and DB_PASSWORD through your environment. Run `mvn spring-boot:run` with Java 21, then try both requests in another terminal.

```bash
curl -i http://localhost:8080/api/v1/employees/1
curl -i http://localhost:8080/api/v1/employees/999
```
