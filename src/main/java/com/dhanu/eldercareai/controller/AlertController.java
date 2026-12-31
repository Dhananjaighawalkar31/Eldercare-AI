package com.dhanu.eldercareai.controller;

import com.dhanu.eldercareai.Entity.AlertHistory;
import com.dhanu.eldercareai.exception.NotFoundException;
import com.dhanu.eldercareai.repository.AlertHistoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/alerts")
@RequiredArgsConstructor
public class AlertController {
    private final AlertHistoryRepository alertHistoryRepository;
    @PatchMapping("/{id}/acknowledge")
    public AlertHistory acknowledge(@PathVariable Long id){
        AlertHistory alert = alertHistoryRepository.findById(id).orElseThrow(() -> new NotFoundException("Alert not found"));
        alert.setResolved(true);
        alert.setResolvedAt(LocalDateTime.now());
        return alertHistoryRepository.save(alert);
    }
}
