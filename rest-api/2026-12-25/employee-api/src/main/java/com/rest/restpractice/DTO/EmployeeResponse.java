package com.rest.restpractice.DTO;

import java.math.BigDecimal;

public record EmployeeResponse(
    Integer id,
    String name,
    BigDecimal salary
) {}
