package com.example.gestiontickets.service;

import com.example.gestiontickets.DTO.PieceJointeResponseDTO;
import com.example.gestiontickets.entity.Pieces_jointes;
import com.example.gestiontickets.entity.Ticket;
import com.example.gestiontickets.repository.pieces_jointesRepository;
import com.example.gestiontickets.repository.TicketRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class Pieces_jointeService {

    @Autowired
    private pieces_jointesRepository piecesJointesRepository;

    @Autowired
    private TicketRepository ticketRepository;

    private final String DOSSIER_UPLOAD = "uploads/tickets/";

    public PieceJointeResponseDTO upload(Long idTicket, MultipartFile fichier) throws IOException {

        Ticket ticket = ticketRepository.findById(idTicket)
                .orElseThrow(() -> new RuntimeException("Ticket introuvable"));

        Path dossier = Paths.get(DOSSIER_UPLOAD);
        if (!Files.exists(dossier)) {
            Files.createDirectories(dossier);
        }

        String nomOriginal = fichier.getOriginalFilename();
        String nomStocke = UUID.randomUUID() + "_" + nomOriginal;
        Path cheminComplet = dossier.resolve(nomStocke);

        Files.copy(fichier.getInputStream(), cheminComplet, StandardCopyOption.REPLACE_EXISTING);

        Pieces_jointes piece = new Pieces_jointes();
        piece.setNomFichier(nomOriginal);
        piece.setCheminFichier(cheminComplet.toString());
        piece.setTailleFichier((int) fichier.getSize());
        piece.setTicket(ticket);

        Pieces_jointes saved = piecesJointesRepository.save(piece);
        return toDTO(saved);
    }

    public List<PieceJointeResponseDTO> getParTicket(Long idTicket) {
        return piecesJointesRepository.findByTicketIdTicket(idTicket)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public Pieces_jointes getById(Long idPiece) {
        return piecesJointesRepository.findById(idPiece)
                .orElseThrow(() -> new RuntimeException("Fichier introuvable"));
    }

    public void delete(Long idPiece) throws IOException {
        Pieces_jointes piece = getById(idPiece);
        Files.deleteIfExists(Paths.get(piece.getCheminFichier()));
        piecesJointesRepository.delete(piece);
    }

    private PieceJointeResponseDTO toDTO(Pieces_jointes piece) {
        PieceJointeResponseDTO dto = new PieceJointeResponseDTO();
        dto.setIdPiece(piece.getIdPiece());
        dto.setNomFichier(piece.getNomFichier());
        dto.setTailleFichier(piece.getTailleFichier());
        return dto;
    }
}