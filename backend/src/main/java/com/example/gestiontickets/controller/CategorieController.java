package com.example.gestiontickets.controller;

import com.example.gestiontickets.entity.Categorie;
import com.example.gestiontickets.service.CategorieService;
import lombok.AllArgsConstructor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/api/categorie")
public class CategorieController {

    @Autowired
    private CategorieService categorieService;

    @GetMapping
    public List<Categorie> getAllCategories() {

        return categorieService.getAll();
    }

    @GetMapping("/{id}")
    public Categorie getCategorie(@PathVariable Long id) {

        return categorieService.getById(id);
    }

    @PostMapping("/create")
    public Categorie createCategorie(@RequestBody Categorie categorie) {

        return categorieService.save(categorie);
    }

    @PutMapping("/update/{id}")
    public Categorie updateCategorie(@PathVariable Long id, @RequestBody Categorie categorie) {
        return categorieService.update(categorie, id);
    }

    @DeleteMapping("/{id}")
    public void deleteCategorie(@PathVariable Long id) {

        categorieService.delete(id);
    }
}
