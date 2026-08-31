package com.example.gestiontickets.repository;

import com.example.gestiontickets.entity.Categorie;
import com.example.gestiontickets.entity.Entreprise;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface entrepriseRepository extends JpaRepository<Entreprise, Integer> {
    Optional<Categorie> findByNomEntreprise(String nom);
}
