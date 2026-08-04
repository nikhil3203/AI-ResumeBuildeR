package com.resume.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.resume.backend.dto.AuthResponse;
import com.resume.backend.dto.LoginRequest;
import com.resume.backend.dto.RegisterRequest;
import com.resume.backend.entity.User;
import com.resume.backend.service.UserService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private UserService service;

    // Register API
    @PostMapping("/register")
    public User register(@RequestBody RegisterRequest request) {
        return service.register(request);
    }

    // Login API
    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {

        String token = service.login(request);

        return new AuthResponse(token, "Login Successful");
    }
}