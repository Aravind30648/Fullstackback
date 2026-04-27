package com.kluniversity.portfolio.dto;

import com.kluniversity.portfolio.entity.User;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank(message = "Name is required")
    @Size(min = 3, max = 60, message = "Name must be 3-60 characters")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    private String rollNumber;

    @NotNull(message = "Role is required")
    private User.Role role;
}
