package com.example.gestiontickets.repository;

import com.example.gestiontickets.entity.Categorie;
import com.example.gestiontickets.entity.Pieces_jointes;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;

public interface pieces_jointesRepository extends JpaRepository<Pieces_jointes, Long> {
    Optional<Categorie> findByNomFichier(String nomFichier);

    List<Pieces_jointes> findByTicketIdTicket(Long idTicket);
}
