package com.kia.backend.service.impl;

import java.util.List;
import org.springframework.stereotype.Service;
import com.kia.backend.dto.EmployeeDto;
import com.kia.backend.entity.Employee;
import com.kia.backend.exception.ResourceNotFoundException;
import com.kia.backend.mapper.EmployeeMapper;
import com.kia.backend.repository.EmployeeRepository;
import com.kia.backend.service.EmployeeService;

import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {
    private EmployeeRepository employeeRepository;

    @Override
    public EmployeeDto createEmployee(EmployeeDto employeeDto) {
        Employee employee = EmployeeMapper.mapToEmployee(employeeDto);
        Employee savedEmployee = employeeRepository.save(employee);
        return EmployeeMapper.mapToEmployeeDto(savedEmployee);
    }

    @Override
    public EmployeeDto getEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee doesn't exist with the given id:" + id));
        return EmployeeMapper.mapToEmployeeDto(employee);
    }

    @Override
    public List<EmployeeDto> getAllEmployee() {

        return employeeRepository.findAll().stream().map(e -> EmployeeMapper.mapToEmployeeDto(e)).toList();
    }

@Override
@Transactional
public void deleteEmployee(Long id) {

    if (!employeeRepository.existsById(id)) {
        throw new ResourceNotFoundException(
            "Employee not found with id: " + id
        );
    }

    employeeRepository.deleteById(id);
}



    @Override
    @Transactional
    public EmployeeDto updateEmployee(Long id, EmployeeDto updatedEmployeeDto) {
        Employee employee = employeeRepository.findById(id)
        .orElseThrow(()-> new ResourceNotFoundException("Employee with given id:"+id+" doesn't exist."));
        employee.setFirstName(updatedEmployeeDto.getFirstName());
        employee.setEmail(updatedEmployeeDto.getEmail());
        employee.setLastName(updatedEmployeeDto.getLastName());
        return EmployeeMapper.mapToEmployeeDto(employee);
    }

}
