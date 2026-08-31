package com.example.gestiontickets.service;

import com.example.gestiontickets.DTO.CreationTicketDTO;
import com.example.gestiontickets.DTO.TicketResponseDTO;
import com.example.gestiontickets.DTO.TicketUpdateDTO;
import com.example.gestiontickets.entity.Categorie;
import com.example.gestiontickets.entity.Departement;
import com.example.gestiontickets.entity.Ticket;
import com.example.gestiontickets.entity.Utilisateur;
import com.example.gestiontickets.entity.Notification;
import com.example.gestiontickets.exception.TicketNotFoundException;
import com.example.gestiontickets.repository.*;
import org.jspecify.annotations.NonNull;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import java.time.LocalDateTime;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TicketService {

    @Autowired
    private TicketRepository ticketRepository;

    @Autowired
    private CategorieRepository categorieRepository;

    @Autowired
    private DepartementRepository departementRepository;

    @Autowired
    private utilisateurRepository utilisateurRepository;

    @Autowired
    private notificationRepository notificationRepository;

    private static final List<String> STATUTS_CLOS = List.of("RESOLU", "FERME");

    public List<TicketResponseDTO> getAllTickets() {
        return ticketRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public TicketResponseDTO getTicketById(Long id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket introuvable"));
        return toDTO(ticket);
    }

    public List<Ticket> findByCategorie(String categorie) {
        List<Ticket> Tickets = ticketRepository.findByCategorieNomCategorie(categorie);

        if(Tickets.isEmpty()){
            throw new TicketNotFoundException("Aucun ticket trouver pour la categorie " + categorie);
        }

        return Tickets;
    }

    public Ticket createTicket(@NonNull CreationTicketDTO dto) {

        if (dto.getIdUtilisateurDeclarant().equals(dto.getIdUtilisateurAssigne())) {
            throw new RuntimeException("Le déclarant et l'utilisateur assigné ne peuvent pas être la même personne");
        }

        Integer dernierNumero = ticketRepository.findMaxNumeroTicket().orElse(0);
        Integer nouveauNumero = dernierNumero + 1;

        Categorie categorie = categorieRepository.findById(dto.getIdCategorie())
                .orElseThrow(() -> new RuntimeException("Catégorie introuvable"));

        Utilisateur declarant = utilisateurRepository.findById(dto.getIdUtilisateurDeclarant())
                .orElseThrow(() -> new RuntimeException("Utilisateur déclarant introuvable"));

        Ticket ticket = new Ticket();
        ticket.setNumeroTicket(nouveauNumero);
        ticket.setDescriptionTicket(dto.getDescriptionTicket());
        ticket.setPriorite(dto.getPriorite());
        ticket.setStatut("OUVERT");
        ticket.setDateCreation(LocalDate.now());
        ticket.setCategorie(categorie);
        ticket.setDeclarant(declarant);

        return ticketRepository.save(ticket);
    }

    private TicketResponseDTO toDTO(Ticket ticket) {
        TicketResponseDTO dto = new TicketResponseDTO();
        dto.setIdTicket(ticket.getIdTicket());
        dto.setNumeroTicket(ticket.getNumeroTicket());
        dto.setDescriptionTicket(ticket.getDescriptionTicket());
        dto.setPriorite(ticket.getPriorite());
        dto.setStatut(ticket.getStatut());
        dto.setDateCreation(ticket.getDateCreation());
        dto.setDateMiseAJour(ticket.getDateMiseAJour());
        dto.setDateResolution(ticket.getDateResolution());
        dto.setDateFermeture(ticket.getDateFermeture());

        dto.setNomCategorie(ticket.getCategorie().getNomCategorie());
        dto.setNomDeclarant(ticket.getDeclarant().getNomUtilisateur());

        // Vérifie avant d'appeler .getNomUtilisateur()
        if (ticket.getAssigne() != null) {
            dto.setNomAssigne(ticket.getAssigne().getNomUtilisateur());
        } else {
            dto.setNomAssigne("Non assigné");
        }

        return dto;
    }

    public Ticket updateTicket(Long id, TicketUpdateDTO dto) {

        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket introuvable"));

        if (dto.getDescriptionTicket() != null) {
            ticket.setDescriptionTicket(dto.getDescriptionTicket());
        }

        if (dto.getPriorite() != null) {
            ticket.setPriorite(dto.getPriorite());
        }

        if (dto.getStatut() != null) {
            ticket.setStatut(dto.getStatut());

            // si on ferme le ticket, on fixe la date automatiquement
            if (dto.getStatut().equals("FERME")) {
                ticket.setDateFermeture(LocalDate.now());
            }
            if (dto.getStatut().equals("RESOLU")) {
                ticket.setDateResolution(LocalDate.now());

                // Notification pour le déclarant
                Notification notif = new Notification();
                notif.setMessage("Votre ticket #" + ticket.getNumeroTicket() + " a été résolu.");
                notif.setDateEnvoi(LocalDateTime.now());
                notif.setType("RESOLUTION");
                notif.setTicket(ticket);
                notif.setDestinataire(ticket.getDeclarant());
                notificationRepository.save(notif);
            }
        }

        if (dto.getIdCategorie() != null) {
            Categorie categorie = categorieRepository.findById(dto.getIdCategorie())
                    .orElseThrow(() -> new RuntimeException("Catégorie introuvable"));
            ticket.setCategorie(categorie);
        }

        if (dto.getIdDepartement() != null) {
            Departement departement = departementRepository.findById(dto.getIdDepartement())
                    .orElseThrow(() -> new RuntimeException("Département introuvable"));
            ticket.setDepartement(departement);
        }

        if (dto.getIdUtilisateurAssigne() != null) {
            Utilisateur assigne = utilisateurRepository.findById(dto.getIdUtilisateurAssigne())
                    .orElseThrow(() -> new RuntimeException("Utilisateur assigné introuvable"));
            ticket.setAssigne(assigne);
        }

        ticket.setDateMiseAJour(LocalDate.now());

        return ticketRepository.save(ticket);
    }

    public Ticket assignerTicket(Long idTicket, Long idUtilisateur) {

        Ticket ticket = ticketRepository.findById(idTicket)
                .orElseThrow(() -> new RuntimeException("Ticket introuvable"));

        if (ticket.getDeclarant().getIdUtilisateur().equals(idUtilisateur)) {
            throw new RuntimeException("Le déclarant ne peut pas être assigné à son propre ticket");
        }

        Utilisateur assigne = utilisateurRepository.findById(idUtilisateur)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        ticket.setAssigne(assigne);
        ticket.setStatut("EN_COURS");
        ticket.setDateMiseAJour(LocalDate.now());

        Ticket saved = ticketRepository.save(ticket);

        Notification notif = new Notification();
        notif.setMessage("Le ticket #" + saved.getNumeroTicket() + " vous a été assigné : " + saved.getDescriptionTicket());
        notif.setDateEnvoi(LocalDateTime.now());
        notif.setType("ASSIGNATION");
        notif.setTicket(saved);
        notif.setDestinataire(assigne);
        notificationRepository.save(notif);

        return saved;
    }

    public Ticket desassignerTicket(Long idTicket, Long idUtilisateurConnecte) {

        Utilisateur responsable = utilisateurRepository.findById(idUtilisateurConnecte)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        if (!"RESPONSABLE_IT".equals(responsable.getRole())) {
            throw new RuntimeException("Seul un responsable IT peut retirer une assignation");
        }

        Ticket ticket = ticketRepository.findById(idTicket)
                .orElseThrow(() -> new RuntimeException("Ticket introuvable"));

        ticket.setAssigne(null);
        ticket.setStatut("OUVERT");
        ticket.setDateMiseAJour(LocalDate.now());

        return ticketRepository.save(ticket);
    }

    public List<TicketResponseDTO> getTicketsNonAssignes() {
        return ticketRepository.findByAssigneIsNull()
            .stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }

    public List<TicketResponseDTO> getTicketsEnAttenteCritique() {
        return ticketRepository.findByEscaladeEnvoyeeTrueAndStatutNotIn(STATUTS_CLOS)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public void deleteTicket(Long id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket introuvable"));

        ticketRepository.delete(ticket);
    }
}
