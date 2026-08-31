package com.example.gestiontickets.DTO;

public class UtilisateurResponseDTO {

    private Long idUtlisateur;
    private String role;
    private String nomUtlisateur;
    private String prenomUtilisateur;
    private String emailUtilisateur;
    private String telUtilisateur;
    private String nomDepartement;

    // getters et setters
    public Long getIdUtlisateur() {

        return idUtlisateur;
    }
    public void setIdUtlisateur(Long idUtlisateur) {

        this.idUtlisateur = idUtlisateur;
    }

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

    public String getNomDepartement() {
        return nomDepartement;
    }
    public void setNomDepartement(String nomDepartement) {
        this.nomDepartement = nomDepartement;
    }
}
