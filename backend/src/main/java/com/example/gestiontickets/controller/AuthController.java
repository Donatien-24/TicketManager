package com.example.gestiontickets.controller;

import com.example.gestiontickets.DTO.LoginDTO;
import com.example.gestiontickets.DTO.LoginResponseDTO;
import com.example.gestiontickets.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public LoginResponseDTO login(@Valid @RequestBody LoginDTO dto) {
        return authService.login(dto);
    }
}
