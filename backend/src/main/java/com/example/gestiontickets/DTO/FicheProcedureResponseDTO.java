package com.example.gestiontickets.DTO;

import java.time.LocalDate;

public class FicheProcedureResponseDTO {

    private Long idFiche;
    private String titre;
    private String contenu;
    private String motsCles;
    private String nomCategorie;
    private String nomAuteur;
    private LocalDate dateCreation;

    public Long getIdFiche() { 
        return idFiche; 
    }
    public void setIdFiche(Long idFiche) { 
        this.idFiche = idFiche; 
    }

    public String getTitre() { 
        return titre; 
    }
    public void setTitre(String titre) { 
        this.titre = titre; 
    }

    public String getContenu() { 
        return contenu; 
    }
    public void setContenu(String contenu) { 
        this.contenu = contenu; 
    }

    public String getMotsCles() { 
        return motsCles; 
    }
    public void setMotsCles(String motsCles) { 
        this.motsCles = motsCles; 
    }

    public String getNomCategorie() { 
        return nomCategorie; 
    }
    public void setNomCategorie(String nomCategorie) { 
        this.nomCategorie = nomCategorie; 
    }

    public String getNomAuteur() { 
        return nomAuteur; 
    }
    public void setNomAuteur(String nomAuteur) { 
        this.nomAuteur = nomAuteur; 
    }

    public LocalDate getDateCreation() { 
        return dateCreation; 
    }
    public void setDateCreation(LocalDate dateCreation) { 
        this.dateCreation = dateCreation; 
    }
}