package com.example.gestiontickets.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "fiche_procedure")
public class FicheProcedure {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idFiche;

    private String titre;

    @Column(columnDefinition = "TEXT")
    private String contenu;

    private String motsCles;

    @ManyToOne
    @JoinColumn(name = "id_categorie", nullable = false)
    private Categorie categorie;

    @ManyToOne
    @JoinColumn(name = "id_auteur", nullable = false)
    private Utilisateur auteur;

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

    public Categorie getCategorie() { 
        return categorie; 
    }
    public void setCategorie(Categorie categorie) { 
        this.categorie = categorie; 
    }

    public Utilisateur getAuteur() { 
        return auteur; 
    }
    public void setAuteur(Utilisateur auteur) { 
        this.auteur = auteur; 
    }

    public LocalDate getDateCreation() { 
        return dateCreation; 
    }
    public void setDateCreation(LocalDate dateCreation) { 
        this.dateCreation = dateCreation; 
    }
}