package com.example.gestiontickets.DTO;

import jakarta.validation.constraints.NotBlank;

public class LoginDTO {

    @NotBlank(message = "L'email est obligatoire")
    private String emailUtilisateur;

    @NotBlank(message = "Le mot de passe est obligatoire")
    private String motDePasse;

    public String getEmailUtilisateur() { return emailUtilisateur; }
    public void setEmailUtilisateur(String emailUtilisateur) { this.emailUtilisateur = emailUtilisateur; }

    public String getMotDePasse() { return motDePasse; }
    public void setMotDePasse(String motDePasse) { this.motDePasse = motDePasse; }
}