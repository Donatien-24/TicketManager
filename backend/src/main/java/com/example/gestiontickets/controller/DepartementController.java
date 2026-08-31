package com.example.gestiontickets.controller;

import com.example.gestiontickets.entity.Departement;
import com.example.gestiontickets.service.DepartementService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/api")
public class DepartementController {

    @Autowired
private DepartementService departementService;

    @GetMapping("/departements")
    public List<Departement> findAllDepartements() {

        return departementService.getAll();
    }

    @GetMapping("/{id}")
    public Departement findDepartementById(@PathVariable Long id){

        return departementService.getById(id);
    }

    @PostMapping("/create")
    public Departement createDepartement(@RequestBody Departement departement){
        return departementService.save(departement);
    }

    @PutMapping("/update/{id}")
    public Departement updateDepartement(@PathVariable Long id, @RequestBody Departement departement){
        return departementService.save(departement);
    }

    @DeleteMapping("{id}")
    public void deleteDepartement(@PathVariable Long id){

        departementService.delete(id);
    }
}
