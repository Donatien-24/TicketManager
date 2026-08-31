package com.example.gestiontickets;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class GestionTicketsApplication {

	public static void main(String[] args) {

		SpringApplication.run(GestionTicketsApplication.class, args);
	}

}
