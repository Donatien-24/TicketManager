package com.example.gestiontickets.repository;

import com.example.gestiontickets.entity.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface utilisateurRepository extends JpaRepository<Utilisateur, Long> {
    Optional<Utilisateur> findByNomUtilisateur(String nomUtilisateur);
    Optional<Utilisateur> findByEmailUtilisateur(String emailUtilisateur);

    List<Utilisateur> findByRole(String responsableIt);

}
