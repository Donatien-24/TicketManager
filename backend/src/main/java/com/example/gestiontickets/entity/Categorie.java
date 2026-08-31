package com.example.gestiontickets.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "categorie")
public class Categorie {

    //** déclaration des atttributs */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idCategorie;

    private String nomCategorie;

    //** constructeur */
    public Categorie() {

    }

    //** getters et setters */
    public int getIdCategorie() {

        return idCategorie;
    }

    public void setIdCategorie(int idCategorie) {

        this.idCategorie = idCategorie;
    }

    public String getNomCategorie() {

        return nomCategorie;
    }

    public void setNomCategorie(String nomCategorie) {

        this.nomCategorie = nomCategorie;
    }
}
