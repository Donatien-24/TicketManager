package com.example.gestiontickets.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "pieces_jointes")
public class Pieces_jointes {

    // ** déclaration des atttributs */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idPiece;

    private String nomFichier;
    private String cheminFichier;
    private int tailleFichier;

    @ManyToOne
    @JoinColumn(name = "id_ticket", nullable = false)
    private Ticket ticket;

    // ** constructeur */
    public Pieces_jointes() {

    }

    // ** getters et setters */
    public Long getIdPiece() {

        return idPiece;
    }

    public void setIdPiece(Long idPiece) {

        this.idPiece = idPiece;
    }

    public String getNomFichier() {

        return nomFichier;
    }

    public void setNomFichier(String nomFichier) {

        this.nomFichier = nomFichier;
    }

    public String getCheminFichier() {

        return cheminFichier;
    }

    public void setCheminFichier(String cheminFichier) {

        this.cheminFichier = cheminFichier;
    }

    public int getTailleFichier() {

        return tailleFichier;
    }

    public void setTailleFichier(int tailleFichier) {

        this.tailleFichier = tailleFichier;
    }

    public void setTicket(Ticket ticket) {

    }
}
