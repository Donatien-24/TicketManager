package com.example.gestiontickets.DTO;

public class UtilisateurUpdateDTO {

    private String role;
    private String nomUtlisateur;
    private String prenomUtilisateur;
    private String emailUtilisateur;
    private String telUtilisateur;
    private String motDePasse;
    private Long idDepartement;

    // getters et setters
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

    public String getMotDePasse() {

        return motDePasse;
    }
    public void setMotDePasse(String motDePasse) {
        this.motDePasse = motDePasse;
    }

    public Long getIdDepartement() {
        return idDepartement;
    }
    public void setIdDepartement(Long idDepartement) {
        this.idDepartement = idDepartement;
    }
}
