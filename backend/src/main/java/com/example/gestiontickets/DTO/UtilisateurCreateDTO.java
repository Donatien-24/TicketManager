package com.example.gestiontickets.DTO;

import jakarta.validation.constraints.*;

public class UtilisateurCreateDTO {

    @NotBlank(message = "Le rôle est obligatoire")
    private String role;

    @NotBlank(message = "Le nom est obligatoire")
    @Size(max = 50, message = "Le nom ne doit pas dépasser 50 caractères")
    private String nomUtlisateur;

    @NotBlank(message = "Le prénom est obligatoire")
    private String prenomUtilisateur;

    @NotBlank(message = "L'email est obligatoire")
    @Email(message = "Format d'email invalide")
    private String emailUtilisateur;

    @Positive(message = "Le numéro de téléphone doit être positif")
    private String telUtilisateur;

    @NotNull(message = "Le département est obligatoire")
    private Long idDepartement;

    // Getters et setters
    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getNomUtlisateur() {
        return nomUtlisateur;
    }

    public void setNomUtlisateur(String nomUtlisateur) {
        this.nomUtlisateur = nomUtlisateur;
    }

    public String getPrenomUtilisateur() {
        return prenomUtilisateur;
    }

    public void setPrenomUtilisateur(String prenomUtilisateur) {
        this.prenomUtilisateur = prenomUtilisateur;
    }

    public String getEmailUtilisateur() {
        return emailUtilisateur;
    }

    public void setEmailUtilisateur(String emailUtilisateur) {
        this.emailUtilisateur = emailUtilisateur;
    }

    public String getTelUtilisateur() {
        return telUtilisateur;
    }

    public void setTelUtilisateur(String telUtilisateur) {
        this.telUtilisateur = telUtilisateur;
    }

    public Long getIdDepartement() {
        return idDepartement;
    }

    public void setIdDepartement(Long idDepartement) {
        this.idDepartement = idDepartement;
    }
}