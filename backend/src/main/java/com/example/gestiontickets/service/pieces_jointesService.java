package com.example.gestiontickets.service;

import com.example.gestiontickets.entity.Pieces_jointes;
import com.example.gestiontickets.exception.DepartementExistanteException;
import com.example.gestiontickets.repository.pieces_jointesRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@Service
@AllArgsConstructor
public class pieces_jointesService {

    @Autowired
    private pieces_jointesRepository pieces_jointesRepository;

    public List<Pieces_jointes> getAll() {
        return pieces_jointesRepository.findAll();
    }

    public Pieces_jointes findById(int id) {
        return pieces_jointesRepository.findById(id).orElseThrow(() -> new RuntimeException("Pièce jointe introuvable"));
    }

    public Pieces_jointes createPieces_jointes(String nomFichier, String cheminFichier, int taille) {
        if (pieces_jointesRepository.findByNomFichier(nomFichier).isPresent()) {
            throw new DepartementExistanteException("L'entreprise '" + nomFichier + "' existe déjà !");
        }

        Pieces_jointes pieces = new Pieces_jointes();

        pieces.setNomFichier(nomFichier);
        pieces.setCheminFichier(cheminFichier);
        pieces.setTailleFichier(taille);
        return pieces_jointesRepository.save(pieces);
    }

    public Pieces_jointes updatePieces_jointes(String nouveauNomFichier, int id) {
        Pieces_jointes pieces = this.findById(id);
        pieces.setNomFichier(nouveauNomFichier);
        return pieces_jointesRepository.save(pieces);
    }

    public void deletePieces_jointes(int id) {

        pieces_jointesRepository.deleteById(id);
    }

    public Pieces_jointes create(Pieces_jointes piecesJointes) {
        return pieces_jointesRepository.save(piecesJointes);
    }

    public Pieces_jointes update(Pieces_jointes piecesJointes, int id) {
        return pieces_jointesRepository.save(piecesJointes);
    }

    public void delete(int id) {
        pieces_jointesRepository.deleteById(id);
    }
}
