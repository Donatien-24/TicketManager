package com.example.gestiontickets.service;

import com.example.gestiontickets.DTO.LoginDTO;
import com.example.gestiontickets.DTO.LoginResponseDTO;
import com.example.gestiontickets.entity.Utilisateur;
import com.example.gestiontickets.exception.ResourceNotFoundException;
import com.example.gestiontickets.repository.utilisateurRepository;
import com.example.gestiontickets.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private utilisateurRepository utilisateurRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JwtUtil jwtUtil;

    public LoginResponseDTO login(LoginDTO dto) {

        Utilisateur utilisateur = utilisateurRepository.findByEmailUtilisateur(dto.getEmailUtilisateur())
                .orElseThrow(() -> new ResourceNotFoundException("Email ou mot de passe incorrect"));

        boolean motDePasseValide = passwordEncoder.matches(dto.getMotDePasse(), utilisateur.getMotDePasse());

        if (!motDePasseValide) {
            throw new ResourceNotFoundException("Email ou mot de passe incorrect");
        }

        String token = jwtUtil.generateToken(utilisateur.getEmailUtilisateur());

        LoginResponseDTO response = new LoginResponseDTO();
        response.setToken(token);
        response.setIdUtilisateur((long) utilisateur.getIdUtlisateur());
        response.setNomUtlisateur(utilisateur.getNomUtlisateur());
        response.setRole(utilisateur.getRole());
        response.setDoitChangerMotDePasse(utilisateur.isDoitChangerMotDePasse());

        return response;
    }
}