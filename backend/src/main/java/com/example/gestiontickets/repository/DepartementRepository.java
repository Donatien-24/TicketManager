package com.example.gestiontickets.repository;

import com.example.gestiontickets.entity.Departement;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface DepartementRepository extends JpaRepository<Departement, Long> {
    Optional<Departement> findByNomDepartement(String nom);
}
