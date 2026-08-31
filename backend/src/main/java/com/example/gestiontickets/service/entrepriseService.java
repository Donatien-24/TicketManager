package com.example.gestiontickets.service;

import com.example.gestiontickets.entity.Entreprise;
import com.example.gestiontickets.exception.DepartementExistanteException;
import com.example.gestiontickets.repository.entrepriseRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@Service
@AllArgsConstructor
public class entrepriseService {

    @Autowired
    private entrepriseRepository entrepriseRepository;

    public List<Entreprise> findAll() {

        return entrepriseRepository.findAll();
    }

    public Entreprise findById(Long id) {
        return entrepriseRepository.findById(Math.toIntExact(id)).orElseThrow(() -> new RuntimeException("Entreprise introuvable"));
    }

    public Entreprise createEntreprise(String nom, String tel, String adresse, String email, String type) {
        if (entrepriseRepository.findByNomEntreprise(nom).isPresent()) {
            throw new DepartementExistanteException("L'entreprise '" + nom + "' existe déjà !");
        }

        Entreprise entreprise = new Entreprise();
        entreprise.setNomEntreprise(nom);
        entreprise.setTelEntreprise(tel);
        entreprise.setAdresseEntreprise(adresse);
        entreprise.setEmailEntreprise(email);
        entreprise.setTypeEntreprise(type);
        return entrepriseRepository.save(entreprise);
    }

    public Entreprise updateEntreprise(String nouveauNom, Long id) {
        Entreprise entreprise = findById(id);

        entreprise.setNomEntreprise(nouveauNom);
        return entrepriseRepository.save(entreprise);
    }

    public void deleteEntreprise(int id) {
        if (!entrepriseRepository.existsById(id)) {
            throw new RuntimeException("Département introuvable");
        }
        entrepriseRepository.deleteById(id);
    }

    public Entreprise save(Entreprise entreprise) {
        return entrepriseRepository.save(entreprise);
    }

    public Entreprise update(Entreprise entreprise, Long id) {
        return entrepriseRepository.save(entreprise);
    }

    public void delete(Long id) {
        entrepriseRepository.delete(findById(id));
    }
}
