package com.example.gestiontickets.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String expediteur;

    public void envoyerMotDePasseTemporaire(String destinataire, String prenom, String motDePasseTemporaire) {

        System.out.println("===== EMAIL SERVICE APPELE =====");
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(expediteur);
        message.setTo(destinataire);
        message.setSubject("Bienvenue sur TicketManager — Vos identifiants de connexion");
        message.setText(
                "Bonjour " + prenom + ",\n\n" +
                        "Un compte a été créé pour vous sur TicketManager.\n\n" +
                        "Voici votre mot de passe temporaire : " + motDePasseTemporaire + "\n\n" +
                        "Pour des raisons de sécurité, vous devrez le modifier dès votre première connexion.\n\n" +
                        "Cordialement,\nL'équipe TicketManager");

        System.out.println("Tentative d'envoi d'email à : " + destinataire);
        mailSender.send(message);
        System.out.println("Email envoyé avec succès à : " + destinataire);
    }
}