package com.example.gestiontickets.DTO;

public class LoginResponseDTO {

    private String token;
    private Long idUtilisateur;
    private String nomUtlisateur;
    private String role;
    private boolean doitChangerMotDePasse;


    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public Long getIdUtilisateur() { return idUtilisateur; }
    public void setIdUtilisateur(Long idUtilisateur) { this.idUtilisateur = idUtilisateur; }

    public String getNomUtlisateur() { return nomUtlisateur; }
    public void setNomUtlisateur(String nomUtlisateur) { this.nomUtlisateur = nomUtlisateur; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public boolean isDoitChangerMotDePasse() { return doitChangerMotDePasse; }
public void setDoitChangerMotDePasse(boolean v) { this.doitChangerMotDePasse = v; }
}
