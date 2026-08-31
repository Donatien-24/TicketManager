package com.example.gestiontickets.DTO;

public class UtilisateurCreationResultDTO {

    private UtilisateurResponseDTO utilisateur;
    private String motDePasseTemporaire;

    public UtilisateurResponseDTO getUtilisateur() { return utilisateur; }
    public void setUtilisateur(UtilisateurResponseDTO utilisateur) { this.utilisateur = utilisateur; }

    public String getMotDePasseTemporaire() { return motDePasseTemporaire; }
    public void setMotDePasseTemporaire(String motDePasseTemporaire) { this.motDePasseTemporaire = motDePasseTemporaire; }
}