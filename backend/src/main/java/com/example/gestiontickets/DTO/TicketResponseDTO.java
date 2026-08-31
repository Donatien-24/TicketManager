package com.example.gestiontickets.DTO;

import java.time.LocalDate;
import com.example.gestiontickets.entity.Ticket;

public class TicketResponseDTO {

    private int idTicket;
    private int numeroTicket;
    private String descriptionTicket;
    private String priorite;
    private String statut;
    private LocalDate dateCreation;
    private LocalDate dateMiseAJour;
    private LocalDate dateResolution;
    private LocalDate dateFermeture;

    private String nomCategorie;
    private String nomDepartement;
    private String nomDeclarant;
    private String nomAssigne;

    // getters et setters
    public int getIdTicket() {
        return idTicket;
    }
    public void setIdTicket(int idTicket) {
        this.idTicket = idTicket;
    }

    public int getNumeroTicket() {
        return numeroTicket;
    }
    public void setNumeroTicket(int numeroTicket) {
        this.numeroTicket = numeroTicket;
    }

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

    public LocalDate getDateCreation() {
        return dateCreation;
    }
    public void setDateCreation(LocalDate dateCreation) {
        this.dateCreation = dateCreation;
    }

    public LocalDate getDateMiseAJour() {
        return dateMiseAJour;
    }
    public void setDateMiseAJour(LocalDate dateMiseAJour) {
        this.dateMiseAJour = dateMiseAJour;
    }

    public LocalDate getDateResolution() {
        return dateResolution;
    }
    public void setDateResolution(LocalDate dateResolution) {
        this.dateResolution = dateResolution;
    }

    public LocalDate getDateFermeture() {
        return dateFermeture;
    }
    public void setDateFermeture(LocalDate dateFermeture) {
        this.dateFermeture = dateFermeture;
    }

    public String getNomCategorie() {
        return nomCategorie;
    }
    public void setNomCategorie(String nomCategorie) {
        this.nomCategorie = nomCategorie;
    }

    public String getNomDepartement() {
        return nomDepartement;
    }
    public void setNomDepartement(String nomDepartement) {
        this.nomDepartement = nomDepartement;
    }

    public String getNomDeclarant() {
        return nomDeclarant;
    }
    public void setNomDeclarant(String nomDeclarant) {
        this.nomDeclarant = nomDeclarant;
    }

    public String getNomAssigne() {
        return nomAssigne;
    }
    public void setNomAssigne(String nomAssigne) {
        this.nomAssigne = nomAssigne;
    }

    private TicketResponseDTO toDTO(Ticket ticket) {
        TicketResponseDTO dto = new TicketResponseDTO();

        if (ticket.getAssigne() != null) {
            dto.setNomAssigne(ticket.getAssigne().getNomUtilisateur());
        } else {
            dto.setNomAssigne("Non assigné");
        }

        return dto;
    }
}
