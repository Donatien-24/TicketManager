package com.example.gestiontickets.controller;

import com.example.gestiontickets.DTO.FicheProcedureCreateDTO;
import com.example.gestiontickets.DTO.FicheProcedureResponseDTO;
import com.example.gestiontickets.entity.FicheProcedure;
import com.example.gestiontickets.service.FicheProcedureService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fiches")
public class FicheProcedureController {

    @Autowired
    private FicheProcedureService ficheProcedureService;

    @GetMapping
    public List<FicheProcedureResponseDTO> getAll() {
        return ficheProcedureService.getAll();
    }

    @GetMapping("/{id}")
    public FicheProcedureResponseDTO getById(@PathVariable Long id) {
        return ficheProcedureService.getById(id);
    }

    @GetMapping("/recherche")
    public List<FicheProcedureResponseDTO> rechercher(@RequestParam String mot) {
        return ficheProcedureService.rechercher(mot);
    }

    @PostMapping("/create")
    public FicheProcedureResponseDTO create(@Valid @RequestBody FicheProcedureCreateDTO dto) {
        FicheProcedure fiche = ficheProcedureService.create(dto);
        return ficheProcedureService.getById(fiche.getIdFiche());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        ficheProcedureService.delete(id);
        return ResponseEntity.noContent().build();
    }
}