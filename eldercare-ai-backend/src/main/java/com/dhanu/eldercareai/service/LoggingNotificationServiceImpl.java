package com.dhanu.eldercareai.service;

import com.dhanu.eldercareai.Entity.AlertHistory;
import com.dhanu.eldercareai.Entity.Caregiver;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;


@Service
public class LoggingNotificationServiceImpl implements NotificationService{
    private static final Logger log = LoggerFactory.getLogger(LoggingNotificationServiceImpl.class);
    @Override
    public void notifyCaregiver(Caregiver caregiver, AlertHistory alert){
        log.info("[SIMULATED NOTIFICATION] To: {} ({}) | Severity: {} | Message: {}",
                caregiver.getName(), caregiver.getPhone(), alert.getSeverity(), alert.getExplanation());
    }
}
