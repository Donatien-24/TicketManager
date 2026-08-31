package com.example.gestiontickets.DTO;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CreationTicketDTO {

    @NotBlank(message = "La description est obligatoire")
    private String descriptionTicket;
    private String priorite;

    @NotNull(message = "La catégorie est obligatoire")
    private Long idCategorie;
    private Long idDepartement;

    @NotNull(message = "Le déclarant est obligatoire")
    private Long idUtilisateur;

    private Long idUtilisateur_1;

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

    public Long getIdUtilisateurDeclarant() {

        return idUtilisateur;
    }
    public void setIdUtilisateurDeclarant(Long idUtilisateur) {

        this.idUtilisateur = idUtilisateur;
    }

    public Long getIdUtilisateurAssigne() {

        return idUtilisateur_1;
    }
    public void setIdUtilisateurAssigne(Long idUtilisateur) {

        this.idUtilisateur_1 = idUtilisateur;
    }
}
