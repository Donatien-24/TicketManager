package com.example.gestiontickets.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "utilisateur")
public class Utilisateur {

    //** déclaration des atttributs */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idUtilisateur;

    private String role;
    private String nomUtilisateur;
    private String emailUtilisateur;
    private boolean doitChangerMotDePasse = true;

    @Column(name = "mot_de_passe")
    private String motDePasse;

    private String prenomUtilisateur;
    private String telUtilisateur;

    @ManyToOne
    @JoinColumn(name = "id_departement", nullable = false)
    private Departement departement;

    //** constructeur */
    public Utilisateur() {

    }

    //** getters et setters */
    public Long getIdUtilisateur() {

        return idUtilisateur;
    }

    public void setIdUtilisateur(Long idUtilisateur) {

        this.idUtilisateur = idUtilisateur;
    }

    public String getRole() {

        return role;
    }

    public void setRole(String role) {

        this.role = role;
    }

    public String getNomUtilisateur() {

        return nomUtilisateur;
    }

    public void setNomUtilisateur(String nomUtilisateur) {

        this.nomUtilisateur = nomUtilisateur;
    }

    public String getEmailUtilisateur() {

        return emailUtilisateur;
    }

    public void setEmailUtilisateur(String emailUtilisateur) {

        this.emailUtilisateur = emailUtilisateur;
    }

    public String getMotDePasse() {

        return motDePasse;
    }

    public void setMotDePasse(String motDePasse) {

        this.motDePasse = motDePasse;
    }

    public String getPrenomUtilisateur() {

        return prenomUtilisateur;
    }

    public void setPrenomUtilisateur(String prenomUtilisateur) {

        this.prenomUtilisateur = prenomUtilisateur;
    }

    public String getTelUtilisateur() {

        return telUtilisateur;
    }

    public void setTelUtilisateur(String telUtilisateur) {

        this.telUtilisateur = telUtilisateur;
    }

    public void setDepartement(Departement departement) {
        this.departement = departement;
    }

    public Long getIdUtlisateur() {
        return idUtilisateur;
    }

    public String getNomUtlisateur() {
        return nomUtilisateur;
    }

    public Departement getDepartement() {
        return departement;
    }

    public boolean isDoitChangerMotDePasse() { 
        return doitChangerMotDePasse; 
    }
    public void setDoitChangerMotDePasse(boolean doitChangerMotDePasse) { 
        this.doitChangerMotDePasse = doitChangerMotDePasse; 
    }
}
