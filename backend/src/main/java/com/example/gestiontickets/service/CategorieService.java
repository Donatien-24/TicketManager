package com.example.gestiontickets.service;

import com.example.gestiontickets.entity.Categorie;
import com.example.gestiontickets.exception.CategorieExistanteException;
import com.example.gestiontickets.repository.CategorieRepository;
import lombok.AllArgsConstructor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class CategorieService {

    @Autowired
    private CategorieRepository categorieRepository;

    public List<Categorie> getAll(){

        return categorieRepository.findAll();
    }

    public Categorie getById(Long id){
        return categorieRepository.findById(id).orElseThrow(() -> new RuntimeException("Catégorie introuvable"));
    }

    public Categorie createCategorie(String nom){
        if (categorieRepository.findByNomCategorie(nom).isPresent()) {
            throw new CategorieExistanteException("La catégorie '" + nom + "' existe déjà !");
        }
        
        Categorie categorie= new Categorie();
        categorie.setNomCategorie(nom);
        return categorieRepository.save(categorie);
    }

    public Categorie updateCategorie(Long id, String nouveauNom){
        Categorie categorie = getById(id);

        categorie.setNomCategorie(nouveauNom);
        return categorieRepository.save(categorie);
    }

    public void deleteCategorie(Long id) {
        if (!categorieRepository.existsById(id)) {
            throw new RuntimeException("Département introuvable");
        }
        categorieRepository.deleteById(id);
    }

    public Categorie save(Categorie categorie) {

        return categorie;
    }

    public Categorie update(Categorie categorie, Long id) {

        return categorie;
    }

    public void delete(Long id) {
        categorieRepository.deleteById(id);
    }
}
