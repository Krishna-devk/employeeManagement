package com.kia.backend.service;
import java.util.List;

import com.kia.backend.dto.EmployeeDto;

public interface EmployeeService {
    EmployeeDto createEmployee(EmployeeDto employeeDto);
    EmployeeDto getEmployeeById(Long id);
    List<EmployeeDto> getAllEmployee();
    EmployeeDto updateEmployee(Long id,EmployeeDto updatedEmployeeDto);
    void deleteEmployee(Long id);


}
