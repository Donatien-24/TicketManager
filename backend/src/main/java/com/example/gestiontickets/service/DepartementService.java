package com.example.gestiontickets.service;

import com.example.gestiontickets.entity.Departement;
import com.example.gestiontickets.exception.DepartementExistanteException;
import com.example.gestiontickets.repository.DepartementRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@Service
@AllArgsConstructor
public class DepartementService {

    @Autowired
    private DepartementRepository departementRepository;

    public List<Departement> getAll(){
        return departementRepository.findAll();
    }

    public Departement getById(Long id){
        return departementRepository.findById(id).orElseThrow(() -> new RuntimeException("Département introuvable"));
    }

    public Departement createDepartement(String nom, String description){
        if (departementRepository.findByNomDepartement(nom).isPresent()) {
            throw new DepartementExistanteException("Le département '" + nom + "' existe déjà !");
        }

        Departement departement = new Departement();
        departement.setNomDepartement(nom);
        departement.setDescription(description);
        departementRepository.save(departement);
        return departement;
    }

    public Departement updateDepartement(Long id, String nouveauNom) {
        Departement departement = getById(id);

        departement.setNomDepartement(nouveauNom);
        return departementRepository.save(departement);
    }

    public void deleteDepartement(Long id) {
        if (!departementRepository.existsById(id)) {
            throw new RuntimeException("Département introuvable");
        }
        departementRepository.deleteById(id);
    }

    public Departement save(Departement departement) {
        return departementRepository.save(departement);
    }

    public void delete(Long id) {
        departementRepository.deleteById(id);
    }
}
