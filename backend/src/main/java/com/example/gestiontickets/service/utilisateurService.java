package com.example.gestiontickets.service;

import com.example.gestiontickets.DTO.UtilisateurCreateDTO;
import com.example.gestiontickets.DTO.UtilisateurResponseDTO;
import com.example.gestiontickets.DTO.UtilisateurUpdateDTO;
import com.example.gestiontickets.entity.Departement;
import com.example.gestiontickets.entity.Utilisateur;
import com.example.gestiontickets.repository.DepartementRepository;
import com.example.gestiontickets.repository.utilisateurRepository;

import jakarta.transaction.Transactional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import com.example.gestiontickets.DTO.UtilisateurCreationResultDTO;

import java.util.List;
import java.util.stream.Collectors;
import java.security.SecureRandom;

@Service
public class utilisateurService {

    @Autowired
    private utilisateurRepository utilisateurRepository;

    @Autowired
    private DepartementRepository departementRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private static final String CARACTERES = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";

    @Autowired
    private EmailService emailService;

    public List<UtilisateurResponseDTO> getAllUtilisateurs() {
        return utilisateurRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public UtilisateurResponseDTO getUtilisateurById(Long id) {
        Utilisateur utilisateur = utilisateurRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
        return toDTO(utilisateur);
    }

    private UtilisateurResponseDTO toDTO(Utilisateur utilisateur) {
        UtilisateurResponseDTO dto = new UtilisateurResponseDTO();
        dto.setIdUtlisateur(utilisateur.getIdUtilisateur());
        dto.setRole(utilisateur.getRole());
        dto.setNomUtlisateur(utilisateur.getNomUtilisateur());
        dto.setPrenomUtilisateur(utilisateur.getPrenomUtilisateur());
        dto.setEmailUtilisateur(utilisateur.getEmailUtilisateur());
        dto.setTelUtilisateur(utilisateur.getTelUtilisateur());

        if (utilisateur.getDepartement() != null) {
            dto.setNomDepartement(utilisateur.getDepartement().getNomDepartement());
        }

        return dto;
    }

    private String genererMotDePasseTemporaire() {
        SecureRandom random = new SecureRandom();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 10; i++) {
            sb.append(CARACTERES.charAt(random.nextInt(CARACTERES.length())));
        }
        return sb.toString();
    }

    @Transactional
    public UtilisateurCreationResultDTO createUtilisateur(UtilisateurCreateDTO dto) {

        Departement departement = departementRepository.findById(dto.getIdDepartement())
                .orElseThrow(() -> new RuntimeException("Département introuvable"));

        String motDePasseTemporaire = genererMotDePasseTemporaire();

        Utilisateur utilisateur = new Utilisateur();
        utilisateur.setRole(dto.getRole());
        utilisateur.setNomUtilisateur(dto.getNomUtlisateur());
        utilisateur.setPrenomUtilisateur(dto.getPrenomUtilisateur());
        utilisateur.setEmailUtilisateur(dto.getEmailUtilisateur());
        utilisateur.setTelUtilisateur(dto.getTelUtilisateur());
        utilisateur.setDepartement(departement);
        utilisateur.setDoitChangerMotDePasse(true);

        String motDePasseHashe = passwordEncoder.encode(motDePasseTemporaire);
        utilisateur.setMotDePasse(motDePasseHashe);

        Utilisateur saved = utilisateurRepository.save(utilisateur);

        try {
            emailService.envoyerMotDePasseTemporaire(
                    saved.getEmailUtilisateur(),
                    saved.getPrenomUtilisateur(),
                    motDePasseTemporaire);
        } catch (Exception e) {
            System.err.println("Erreur lors de l'envoi de l'email :");
            e.printStackTrace();
        }

        UtilisateurCreationResultDTO result = new UtilisateurCreationResultDTO();
        result.setUtilisateur(toDTO(saved));
        result.setMotDePasseTemporaire(motDePasseTemporaire);
        return result;
    }

    public Utilisateur updateUtilisateur(Long id, UtilisateurUpdateDTO dto) {

        Utilisateur utilisateur = utilisateurRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        if (dto.getRole() != null) {
            utilisateur.setRole(dto.getRole());
        }

        if (dto.getNomUtlisateur() != null) {
            utilisateur.setNomUtilisateur(dto.getNomUtlisateur());
        }

        if (dto.getPrenomUtilisateur() != null) {
            utilisateur.setPrenomUtilisateur(dto.getPrenomUtilisateur());
        }

        if (dto.getEmailUtilisateur() != null) {
            utilisateur.setEmailUtilisateur(dto.getEmailUtilisateur());
        }

        if (dto.getTelUtilisateur() != null) {
            utilisateur.setTelUtilisateur(dto.getTelUtilisateur());
        }

        if (dto.getMotDePasse() != null) {
            String motDePasseHashe = passwordEncoder.encode(dto.getMotDePasse());
            utilisateur.setMotDePasse(motDePasseHashe);
        }

        return utilisateurRepository.save(utilisateur);
    }

    public void changerMotDePasse(Long idUtilisateur, String ancienMotDePasse, String nouveauMotDePasse) {

        Utilisateur utilisateur = utilisateurRepository.findById(idUtilisateur)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        if (!passwordEncoder.matches(ancienMotDePasse, utilisateur.getMotDePasse())) {
            throw new RuntimeException("Mot de passe actuel incorrect");
        }

        utilisateur.setMotDePasse(passwordEncoder.encode(nouveauMotDePasse));
        utilisateur.setDoitChangerMotDePasse(false);
        utilisateurRepository.save(utilisateur);
    }

    public void deleteUtilisateur(Long id) {
        Utilisateur utilisateur = utilisateurRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        utilisateurRepository.delete(utilisateur);
    }
}
