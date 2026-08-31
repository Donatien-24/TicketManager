package com.example.gestiontickets.repository;

import com.example.gestiontickets.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface notificationRepository extends JpaRepository<Notification, Long> {
    Optional<Notification> findByMessage(String nom);

    List<Notification> findByDestinataireIdUtilisateurOrderByDateEnvoiDesc(Long id);

}
