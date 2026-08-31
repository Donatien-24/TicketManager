package com.example.gestiontickets.service;

import com.example.gestiontickets.DTO.FicheProcedureCreateDTO;
import com.example.gestiontickets.DTO.FicheProcedureResponseDTO;
import com.example.gestiontickets.entity.Categorie;
import com.example.gestiontickets.entity.FicheProcedure;
import com.example.gestiontickets.entity.Utilisateur;
import com.example.gestiontickets.repository.CategorieRepository;
import com.example.gestiontickets.repository.FicheProcedureRepository;
import com.example.gestiontickets.repository.utilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FicheProcedureService {

    @Autowired
    private FicheProcedureRepository ficheProcedureRepository;

    @Autowired
    private CategorieRepository categorieRepository;

    @Autowired
    private utilisateurRepository utilisateurRepository;

    public List<FicheProcedureResponseDTO> getAll() {
        return ficheProcedureRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public FicheProcedureResponseDTO getById(Long id) {
        FicheProcedure fiche = ficheProcedureRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Fiche introuvable"));
        return toDTO(fiche);
    }

    public List<FicheProcedureResponseDTO> rechercher(String mot) {
        return ficheProcedureRepository.findByMotsClesContainingIgnoreCase(mot)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public FicheProcedure create(FicheProcedureCreateDTO dto) {

        Categorie categorie = categorieRepository.findById(dto.getIdCategorie())
                .orElseThrow(() -> new RuntimeException("Catégorie introuvable"));

        Utilisateur auteur = utilisateurRepository.findById(dto.getIdAuteur())
                .orElseThrow(() -> new RuntimeException("Auteur introuvable"));

        FicheProcedure fiche = new FicheProcedure();
        fiche.setTitre(dto.getTitre());
        fiche.setContenu(dto.getContenu());
        fiche.setMotsCles(dto.getMotsCles());
        fiche.setCategorie(categorie);
        fiche.setAuteur(auteur);
        fiche.setDateCreation(LocalDate.now());

        return ficheProcedureRepository.save(fiche);
    }

    public void delete(Long id) {
        FicheProcedure fiche = ficheProcedureRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Fiche introuvable"));
        ficheProcedureRepository.delete(fiche);
    }

    private FicheProcedureResponseDTO toDTO(FicheProcedure fiche) {
        FicheProcedureResponseDTO dto = new FicheProcedureResponseDTO();
        dto.setIdFiche(fiche.getIdFiche());
        dto.setTitre(fiche.getTitre());
        dto.setContenu(fiche.getContenu());
        dto.setMotsCles(fiche.getMotsCles());
        dto.setDateCreation(fiche.getDateCreation());
        dto.setNomCategorie(fiche.getCategorie().getNomCategorie());
        dto.setNomAuteur(fiche.getAuteur().getNomUtilisateur());
        return dto;
    }
}