package com.example.gestiontickets.controller;

import com.example.gestiontickets.DTO.CreationTicketDTO;
import com.example.gestiontickets.DTO.TicketUpdateDTO;
import com.example.gestiontickets.DTO.TicketResponseDTO;
import com.example.gestiontickets.entity.Ticket;
import com.example.gestiontickets.service.TicketService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    @Autowired
    private TicketService ticketService;

    @GetMapping
    public List<TicketResponseDTO> getAll() {

        return ticketService.getAllTickets();
    }

    @GetMapping("/{id}")
    public TicketResponseDTO getById(@PathVariable Long id) {

        return ticketService.getTicketById(id);
    }

    @GetMapping("/non-assignes")
    public List<TicketResponseDTO> getNonAssignes() {
        return ticketService.getTicketsNonAssignes();
    }

    @GetMapping("/en-attente")
    public List<TicketResponseDTO> getEnAttente() {
        return ticketService.getTicketsEnAttenteCritique();
    }

    @PostMapping("/create")
    public TicketResponseDTO create(@Valid @RequestBody CreationTicketDTO dto) {
        Ticket ticket = ticketService.createTicket(dto);
        return ticketService.getTicketById((long) ticket.getIdTicket());
    }

    @PutMapping("/update/{id}")
    public TicketResponseDTO update(@PathVariable Long id, @RequestBody TicketUpdateDTO dto) {
        Ticket ticket = ticketService.updateTicket(id, dto);
        return ticketService.getTicketById((long) ticket.getIdTicket());
    }

    @PutMapping("/{id}/assigner/{idUtilisateur}")
    public TicketResponseDTO assigner(@PathVariable Long id, @PathVariable Long idUtilisateur) {
        Ticket ticket = ticketService.assignerTicket(id, idUtilisateur);
        return ticketService.getTicketById((long) ticket.getIdTicket());
    }

    @PutMapping("/{id}/desassigner")
    public TicketResponseDTO desassigner(@PathVariable Long id, @RequestParam Long idResponsable) {
        Ticket ticket = ticketService.desassignerTicket(id, idResponsable);
        return ticketService.getTicketById((long) ticket.getIdTicket());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        ticketService.deleteTicket(id);
        return ResponseEntity.noContent().build();
    }
}
