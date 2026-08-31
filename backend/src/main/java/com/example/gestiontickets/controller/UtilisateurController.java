package com.example.gestiontickets.controller;

import com.example.gestiontickets.DTO.UtilisateurCreateDTO;
import com.example.gestiontickets.DTO.UtilisateurUpdateDTO;
import com.example.gestiontickets.DTO.UtilisateurResponseDTO;
import com.example.gestiontickets.entity.Utilisateur;
import com.example.gestiontickets.service.utilisateurService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.gestiontickets.DTO.UtilisateurCreationResultDTO;
import com.example.gestiontickets.DTO.ChangerMotDePasseDTO;

import java.util.List;

@RestController
@RequestMapping("/api/utilisateurs")
public class UtilisateurController {

    @Autowired
    private utilisateurService utilisateurService;

    @GetMapping
    public List<UtilisateurResponseDTO> getAll() {

        return utilisateurService.getAllUtilisateurs();
    }

    @GetMapping("/{id}")
    public UtilisateurResponseDTO getById(@PathVariable Long id) {

        return utilisateurService.getUtilisateurById(id);
    }

    @PostMapping("/create")
    public UtilisateurCreationResultDTO create(@Valid @RequestBody UtilisateurCreateDTO dto) {
        return utilisateurService.createUtilisateur(dto);
    }

    @PutMapping("/update/{id}")
    public UtilisateurResponseDTO update(@PathVariable Long id, @RequestBody UtilisateurUpdateDTO dto) {
        Utilisateur utilisateur = utilisateurService.updateUtilisateur(id, dto);
        return utilisateurService.getUtilisateurById((long) utilisateur.getIdUtlisateur());
    }

    @PutMapping("/{id}/changer-mot-de-passe")
    public ResponseEntity<Void> changerMotDePasse(@PathVariable Long id, @RequestBody ChangerMotDePasseDTO dto) {
        utilisateurService.changerMotDePasse(id, dto.getAncienMotDePasse(), dto.getNouveauMotDePasse());
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        utilisateurService.deleteUtilisateur(id);
        return ResponseEntity.noContent().build();
    }
}
