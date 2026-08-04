package com.resume.backend.service;

import com.resume.backend.dto.LoginRequest;
import com.resume.backend.dto.RegisterRequest;
import com.resume.backend.entity.User;

public interface UserService {

    User register(RegisterRequest request);

    String login(LoginRequest request);
}