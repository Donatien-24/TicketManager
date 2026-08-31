package com.example.gestiontickets.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "entreprise")
public class Entreprise {

    //** déclaration des atttributs */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idEntreprise;

    private String nomEntreprise;
    private String adresseEntreprise;
    private String telEntreprise;
    private String typeEntreprise;
    private String emailEntreprise;

    //** constructeur */
    public Entreprise() {

    }

    //** getters et setters */
    public int getIdEntreprise() {

        return idEntreprise;
    }

    public void setIdEntreprise(int idEntreprise) {

        this.idEntreprise = idEntreprise;
    }

    public String getNomEntreprise() {

        return nomEntreprise;
    }

    public void setNomEntreprise(String nomEntreprise) {

        this.nomEntreprise = nomEntreprise;
    }

    public String getAdresseEntreprise() {

        return adresseEntreprise;
    }

    public void setAdresseEntreprise(String adresseEntreprise) {


        this.adresseEntreprise = adresseEntreprise;
    }

    public String getTelEntreprise() {

        return telEntreprise;
    }

    public void setTelEntreprise(String telEntreprise) {

        this.telEntreprise = telEntreprise;
    }

    public String getTypeEntreprise() {

        return typeEntreprise;
    }

    public void setTypeEntreprise(String typeEntreprise) {

        this.typeEntreprise = typeEntreprise;
    }

    public String getEmailEntreprise() {

        return emailEntreprise;
    }

    public void setEmailEntreprise(String emailEntreprise) {

        this.emailEntreprise = emailEntreprise;
    }
}
