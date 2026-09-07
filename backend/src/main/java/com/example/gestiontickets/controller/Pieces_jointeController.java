package com.example.gestiontickets.controller;

import com.example.gestiontickets.DTO.PieceJointeResponseDTO;
import com.example.gestiontickets.entity.Pieces_jointes;
import com.example.gestiontickets.service.Pieces_jointeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/pieces-jointes")
public class Pieces_jointeController {

    @Autowired
    private Pieces_jointeService pieces_jointeService;

    @PostMapping("/upload/{idTicket}")
    public PieceJointeResponseDTO upload(
            @PathVariable Long idTicket,
            @RequestParam("fichier") MultipartFile fichier) throws IOException {
        return pieces_jointeService.upload(idTicket, fichier);
    }

    @GetMapping("/ticket/{idTicket}")
    public List<PieceJointeResponseDTO> getParTicket(@PathVariable Long idTicket) {
        return pieces_jointeService.getParTicket(idTicket);
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> download(@PathVariable Long id) {
        Pieces_jointes piece = pieces_jointeService.getById(id);
        Resource resource = new FileSystemResource(piece.getCheminFichier());

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + piece.getNomFichier() + "\"")
                .body(resource);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) throws IOException {
        pieces_jointeService.delete(id);
        return ResponseEntity.noContent().build();
    }
}