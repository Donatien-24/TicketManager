package com.example.gestiontickets.controller;

import com.example.gestiontickets.entity.Entreprise;
import com.example.gestiontickets.service.entrepriseService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/api/entreprise")
public class EntrepriseController {

    @Autowired
    private entrepriseService entrepriseService;

    @GetMapping
    public List<Entreprise> findAll() {

        return entrepriseService.findAll();
    }

    @GetMapping("/{id}")
    public Entreprise findById(@PathVariable Long id) {

        return entrepriseService.findById(id);
    }

    @PostMapping("/create")
    public Entreprise create(@RequestBody Entreprise entreprise) {

        return entrepriseService.save(entreprise);
    }

    @PutMapping("/update/{id}")
    public Entreprise update(@RequestBody Entreprise entreprise, @PathVariable Long id) {
        return entrepriseService.update(entreprise, id);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {

        entrepriseService.delete(id);
    }
}
