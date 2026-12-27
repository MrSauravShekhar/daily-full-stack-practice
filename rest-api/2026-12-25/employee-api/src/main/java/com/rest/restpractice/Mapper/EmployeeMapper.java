package com.rest.restpractice.Mapper;

import com.rest.restpractice.DTO.EmployeeResponse;
import com.rest.restpractice.Entity.EmployeeEntity;
import org.springframework.stereotype.Component;

@Component
public class EmployeeMapper {
    public EmployeeResponse toEmployeeResponse(EmployeeEntity employeeEntity){
        return new EmployeeResponse(employeeEntity.getId(), employeeEntity.getName(), employeeEntity.getEmployeeSalary());
    }
}
