package com.example.gestiontickets.controller;

import com.example.gestiontickets.entity.Pieces_jointes;
import com.example.gestiontickets.service.pieces_jointesService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/api/pieces_jointes")
public class Pieces_jointesController {

    @Autowired
    private pieces_jointesService pieces_jointesService;

    @GetMapping
    public List<Pieces_jointes> findAllPieces_jointes() {

        return pieces_jointesService.getAll();
    }

    @GetMapping("/{id}")
    public Pieces_jointes findPieces_jointes(@PathVariable int id) {

        return pieces_jointesService.findById(id);
    }

    @PostMapping("/create")
    public Pieces_jointes createPieces_jointes(@RequestBody Pieces_jointes pieces_jointes) {
        return pieces_jointesService.create(pieces_jointes);
    }

    @PutMapping("/update/{id}")
    public Pieces_jointes updatePieces_jointes(@PathVariable int id, @RequestBody Pieces_jointes pieces_jointes) {
        return pieces_jointesService.update(pieces_jointes, id);
    }

    @DeleteMapping("/{id}")
    public void deletePieces_jointes(@PathVariable int id) {

        pieces_jointesService.delete(id);
    }
}
