package com.kluniversity.portfolio.service;

import com.kluniversity.portfolio.dto.*;
import com.kluniversity.portfolio.entity.User;
import com.kluniversity.portfolio.repository.UserRepository;
import com.kluniversity.portfolio.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private JwtUtil jwtUtil;
    @Autowired private AuthenticationManager authenticationManager;

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );
        User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new RuntimeException("User not found"));
        String token = jwtUtil.generateToken(user);
        return AuthResponse.builder()
            .token(token)
            .email(user.getEmail())
            .name(user.getName())
            .role(user.getRole().name())
            .userId(user.getId())
            .rollNumber(user.getRollNumber())
            .message("Login successful")
            .build();
    }

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        if (request.getRollNumber() != null && !request.getRollNumber().isBlank()
                && userRepository.existsByRollNumber(request.getRollNumber())) {
            throw new RuntimeException("Roll number already registered");
        }
        User user = User.builder()
            .name(request.getName())
            .email(request.getEmail())
            .password(passwordEncoder.encode(request.getPassword()))
            .rollNumber(request.getRollNumber())
            .role(request.getRole())
            .build();
        userRepository.save(user);
        String token = jwtUtil.generateToken(user);
        return AuthResponse.builder()
            .token(token)
            .email(user.getEmail())
            .name(user.getName())
            .role(user.getRole().name())
            .userId(user.getId())
            .rollNumber(user.getRollNumber())
            .message("Registration successful")
            .build();
    }
}
