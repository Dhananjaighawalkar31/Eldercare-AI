package com.dhanu.eldercareai;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class EldercareAiApplication {

	public static void main(String[] args) {
		SpringApplication.run(EldercareAiApplication.class, args);
	}

}
