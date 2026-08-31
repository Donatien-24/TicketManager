package com.example.gestiontickets.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "departement")
public class Departement {

    //** déclaration des atttributs */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idDepartement;

    private String nomDepartement;
    private String description;

    @ManyToOne
    @JoinColumn(name = "id_entreprise", nullable = false)
    private Entreprise entreprise;

    //** constructeur */
    public Departement() {

    }

    //** getters et setters */
    public int getIdDepartement() {

        return idDepartement;
    }

    public void setIdDepartement(int idDepartement) {

        this.idDepartement = idDepartement;
    }

    public String getNomDepartement() {

        return nomDepartement;
    }

    public void setNomDepartement(String nomDepartement) {

        this.nomDepartement = nomDepartement;
    }

    public String getDescription() {

        return description;
    }

    public void setDescription(String description) {

        this.description = description;
    }
}
