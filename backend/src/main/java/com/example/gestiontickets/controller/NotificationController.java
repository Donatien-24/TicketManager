package com.example.gestiontickets.controller;

import com.example.gestiontickets.entity.Notification;
import com.example.gestiontickets.exception.ResourceNotFoundException;
import com.example.gestiontickets.repository.notificationRepository;
import com.example.gestiontickets.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    @Autowired
    private NotificationService NotificationService;
    @Autowired
    private notificationRepository notificationRepository;

    @GetMapping("/utilisateur/{id}")
    public List<Notification> getMesNotifications(@PathVariable Long id) {
        return notificationRepository.findByDestinataireIdUtilisateurOrderByDateEnvoiDesc(id);
    }

    @PutMapping("/{id}/marquer-lu")
    public void marquerCommeLu(@PathVariable Long id) {
        Notification notif = (Notification) notificationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notification introuvable"));
        notif.setLu(true);
        notificationRepository.save(notif);
    }
}
