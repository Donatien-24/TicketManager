package com.example.gestiontickets.DTO;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class FicheProcedureCreateDTO {

    @NotBlank(message = "Le titre est obligatoire")
    private String titre;

    @NotBlank(message = "Le contenu est obligatoire")
    private String contenu;

    private String motsCles;

    @NotNull(message = "La catégorie est obligatoire")
    private Long idCategorie;

    @NotNull(message = "L'auteur est obligatoire")
    private Long idAuteur;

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

    public Long getIdCategorie() { 
        return idCategorie; 
    }
    public void setIdCategorie(Long idCategorie) { 
        this.idCategorie = idCategorie; 
    }

    public Long getIdAuteur() { 
        return idAuteur; 
    }
    public void setIdAuteur(Long idAuteur) { 
        this.idAuteur = idAuteur; 
    }
}