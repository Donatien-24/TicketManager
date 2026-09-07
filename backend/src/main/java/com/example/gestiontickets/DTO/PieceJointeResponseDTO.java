package com.example.gestiontickets.DTO;

public class PieceJointeResponseDTO {

    private Long idPiece;
    private String nomFichier;
    private Integer tailleFichier;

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

    public Integer getTailleFichier() { 
        return tailleFichier; 
    }
    public void setTailleFichier(Integer tailleFichier) { 
        this.tailleFichier = tailleFichier; 
    }
}