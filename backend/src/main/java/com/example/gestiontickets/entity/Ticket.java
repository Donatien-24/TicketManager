package com.example.gestiontickets.entity;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "ticket")
public class Ticket {

    //** déclaration des atttributs */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idTicket;

    private Integer numeroTicket;
    private String descriptionTicket;
    private String priorite;
    private String statut;
    private LocalDate dateCreation;

    @Column(name = "date_mise_a_jour")
    private LocalDate dateMiseAJour;

    private LocalDate dateResolution;
    private LocalDate dateFermeture;

    // éviter que la tâche planifiée envoie une notification à chaque exécution tans que le ticket reste bloqué
    private boolean rappelEnvoye = false;
    private boolean escaladeEnvoyee = false;

    //** accès aux clés étrangères */
    @ManyToOne
    @JoinColumn(name = "id_departement")
    private Departement departement;

    @ManyToOne
    @JoinColumn(name = "id_utilisateur")
    private Utilisateur declarant;

    @ManyToOne
    @JoinColumn(name = "id_utilisateur_1")
    private Utilisateur assigne;

    @ManyToOne
    @JoinColumn(name = "id_categorie")
    private Categorie categorie;

    //** constructeur */
    public Ticket() {

    }

    // Getters et setters
    public String getDescriptionTicket() {

        return descriptionTicket;
    }

    public void setDescriptionTicket(String descriptionTicket) {

        this.descriptionTicket = descriptionTicket;
    }

    public int getIdTicket() {

        return idTicket;
    }

    public void setIdTicket(int idTicket) {

        this.idTicket = idTicket;
    }

    public Integer getNumeroTicket() {

        return numeroTicket;
    }

    public void setNumeroTicket(Integer numeroTicket) {

        this.numeroTicket = numeroTicket;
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

    public Categorie getCategorie() {
        return categorie;
    }
    public void setCategorie(Categorie categorie) {

        this.categorie = categorie;
    }

    public Utilisateur getDeclarant() {

        return declarant;
    }
    public void setDeclarant(Utilisateur declarant) {

        this.declarant = declarant;
    }

    public Utilisateur getAssigne() {

        return assigne;
    }
    public void setAssigne(Utilisateur assigne) {

        this.assigne = assigne;
    }

    public void setDepartement(Departement departement) {

    }

    public void setEscaladeEnvoyee(boolean b) {
        this.escaladeEnvoyee = b;
    }

    public void setRappelEnvoye(boolean b) {
        this.rappelEnvoye = b;
    }
}
