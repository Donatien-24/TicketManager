package com.example.gestiontickets.repository;

import com.example.gestiontickets.entity.Categorie;
import org.springframework.data.jpa.repository.JpaRepository;


import java.util.Optional;

public interface CategorieRepository extends JpaRepository<Categorie, Long> {

    Optional<Categorie> findByNomCategorie(String nom);
}
