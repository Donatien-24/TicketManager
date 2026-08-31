package com.example.gestiontickets.DTO;

public class TicketUpdateDTO {

    private String descriptionTicket;
    private String priorite;
    private String statut;

    private Long idCategorie;
    private Long idDepartement;
    private Long idUtilisateurAssigne;

    // getters et setters
    public String getDescriptionTicket() {
        return descriptionTicket;
    }
    public void setDescriptionTicket(String descriptionTicket) {
        this.descriptionTicket = descriptionTicket;
    }

    public String getPriorite() {
        return priorite;
    }
    public void setPriorite(String priorite) {
        this.priorite = priorite;
    }

    public String getStatut() {
        return statut;
    }
    public void setStatut(String statut) {
        this.statut = statut;
    }

    public Long getIdCategorie() {
        return idCategorie;
    }
    public void setIdCategorie(Long idCategorie) {
        this.idCategorie = idCategorie;
    }

    public Long getIdDepartement() {
        return idDepartement;
    }
    public void setIdDepartement(Long idDepartement) {
        this.idDepartement = idDepartement;
    }

    public Long getIdUtilisateurAssigne() {
        return idUtilisateurAssigne;
    }
    public void setIdUtilisateurAssigne(Long idUtilisateurAssigne) {
        this.idUtilisateurAssigne = idUtilisateurAssigne;
    }
}
