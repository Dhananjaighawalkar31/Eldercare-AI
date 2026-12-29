package com.dhanu.eldercareai.controller;
import com.dhanu.eldercareai.Entity.AlertHistory;
import com.dhanu.eldercareai.repository.AlertHistoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class AlertHistoryController {

     private final AlertHistoryRepository alertHistoryRepository;


    @GetMapping ("/api/elders/{elderId}/alerts")
    public List<AlertHistory> findByElderIdOrderByTriggeredAtDesc(@PathVariable Long elderId){
        return alertHistoryRepository.findByElderIdOrderByTriggeredAtDesc(elderId);
    }
}
