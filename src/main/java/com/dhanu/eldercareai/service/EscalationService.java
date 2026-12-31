package com.dhanu.eldercareai.service;

import com.dhanu.eldercareai.Entity.AlertHistory;
import com.dhanu.eldercareai.Entity.Severity;
import com.dhanu.eldercareai.repository.AlertHistoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EscalationService {
    private final AlertHistoryRepository alertHistoryRepository;
    @Scheduled(fixedRate = 3600000)
    public void checkForStaleAlerts(){
        List<AlertHistory> unresolved = alertHistoryRepository.findByResolvedFalse();
        LocalDateTime threshold = LocalDateTime.now().minusHours(12);
        for (AlertHistory alert : unresolved){
            if(alert.getSeverity() == Severity.FAMILY_ALERT && alert.getTriggeredAt().isBefore(threshold)) {
                alert.setSeverity(Severity.EMERGENCY);
                alert.setExplanation(alert.getExplanation() + "  [Auto-escalated: no response after 12 hours]");
                alertHistoryRepository.save(alert);
            }
        }
    }
}
