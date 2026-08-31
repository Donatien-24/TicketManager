package com.example.gestiontickets.repository;

import com.example.gestiontickets.entity.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TicketRepository extends JpaRepository<Ticket, Long> {

    List<Ticket> findByDateMiseAJourBeforeAndStatutNotInAndRappelEnvoyeFalse(
            LocalDate seuil, List<String> statutsExclus);

    List<Ticket> findByDateMiseAJourBeforeAndStatutNotInAndEscaladeEnvoyeeFalse(
            LocalDate seuil, List<String> statutsExclus);

    List<Ticket> findByCategorieNomCategorie(String categorie);

    List<Ticket> findByEscaladeEnvoyeeTrueAndStatutNotIn(List<String> statuts);

    @Query("SELECT MAX(t.numeroTicket) FROM Ticket t")
    Optional<Integer> findMaxNumeroTicket();

    List<Ticket> findByAssigneIsNull();
}
