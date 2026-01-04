package com.kia.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kia.backend.entity.Employee;


public interface EmployeeRepository extends JpaRepository<Employee,Long>{

}
