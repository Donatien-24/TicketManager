package com.example.gestiontickets.service;

import com.example.gestiontickets.entity.Notification;
import com.example.gestiontickets.entity.Ticket;
import com.example.gestiontickets.entity.Utilisateur;
import com.example.gestiontickets.repository.notificationRepository;
import com.example.gestiontickets.repository.TicketRepository;
import com.example.gestiontickets.repository.utilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private TicketRepository ticketRepository;
    @Autowired
    private notificationRepository notificationRepository;
    @Autowired
    private utilisateurRepository utilisateurRepository;

    private static final List<String> STATUTS_EXCLUS = List.of("FERME", "RESOLU");

    // Vérifie toutes les heures (à ajuster selon ton besoin)
    @Scheduled(fixedRate = 3600000)
    public void verifierTicketsInactifs() {
        envoyerRappels();
        envoyerEscalades();
    }

    private void envoyerRappels() {
        LocalDate seuil48h = LocalDate.now().minusDays(2);

        List<Ticket> ticketsARappeler = ticketRepository
                .findByDateMiseAJourBeforeAndStatutNotInAndRappelEnvoyeFalse(seuil48h, STATUTS_EXCLUS);

        for (Ticket ticket : ticketsARappeler) {
            if (ticket.getAssigne() == null) {
                continue;
            }
            
            Notification notif = new Notification();
            notif.setMessage("Le ticket #" + ticket.getNumeroTicket() + " n'a pas été mis à jour depuis 48h.");
            notif.setDateEnvoi(LocalDateTime.now());
            notif.setType("RAPPEL");
            notif.setTicket(ticket);
            notif.setDestinataire(ticket.getAssigne());

            notificationRepository.save(notif);

            ticket.setRappelEnvoye(true);
            ticketRepository.save(ticket);
        }
    }

    private void envoyerEscalades() {
        LocalDate seuil96h = LocalDate.now().minusDays(2);

        List<Ticket> ticketsAEscalader = ticketRepository
                .findByDateMiseAJourBeforeAndStatutNotInAndEscaladeEnvoyeeFalse(seuil96h, STATUTS_EXCLUS);

        // On récupère le(s) responsable(s) IT — par exemple via un rôle spécifique
        List<Utilisateur> responsables = utilisateurRepository.findByRole("RESPONSABLE_IT");

        for (Ticket ticket : ticketsAEscalader) {
            for (Utilisateur responsable : responsables) {
                Notification notif = new Notification();
                notif.setMessage("ALERTE : le ticket #" + ticket.getNumeroTicket()
                        + " est bloqué depuis plus de 96h sans mise à jour.");
                notif.setDateEnvoi(LocalDateTime.now());
                notif.setType("ESCALADE");
                notif.setTicket(ticket);
                notif.setDestinataire(responsable);

                notificationRepository.save(notif);
            }

            ticket.setEscaladeEnvoyee(true);
            ticketRepository.save(ticket);
        }
    }
}
