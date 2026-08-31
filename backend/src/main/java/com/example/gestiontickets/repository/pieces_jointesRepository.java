package com.example.gestiontickets.repository;

import com.example.gestiontickets.entity.Categorie;
import com.example.gestiontickets.entity.Pieces_jointes;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface pieces_jointesRepository extends JpaRepository<Pieces_jointes, Integer> {
    Optional<Categorie> findByNomFichier(String nomFichier);
}
