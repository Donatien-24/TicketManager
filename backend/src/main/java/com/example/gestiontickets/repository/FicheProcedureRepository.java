package com.example.gestiontickets.repository;

import com.example.gestiontickets.entity.FicheProcedure;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FicheProcedureRepository extends JpaRepository<FicheProcedure, Long> {

    List<FicheProcedure> findByCategorieIdCategorie(Long idCategorie);

    List<FicheProcedure> findByMotsClesContainingIgnoreCase(String motCle);

    List<FicheProcedure> findByTitreContainingIgnoreCase(String titre);
}