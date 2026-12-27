package com.rest.restpractice.Service;
import com.rest.restpractice.DTO.EmployeeResponse;
import com.rest.restpractice.Entity.EmployeeEntity;
import com.rest.restpractice.Exception.EmployeeNotFoundException;
import com.rest.restpractice.Mapper.EmployeeMapper;
import com.rest.restpractice.Repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class EmployeeService {
    private final EmployeeRepository employeeRepository;
    private final EmployeeMapper employeeMapper;

    public EmployeeService(EmployeeRepository employeeRepository, EmployeeMapper employeeMapper){
        this.employeeRepository = employeeRepository;
        this.employeeMapper = employeeMapper;
    }
    public EmployeeResponse getEmployeeById(Integer id){
        EmployeeEntity employeeEntity = employeeRepository.findById(id)
                .orElseThrow(() -> new EmployeeNotFoundException("Employee not found with id: "+ id));

        return employeeMapper.toEmployeeResponse(employeeEntity);
    }

}
