package com.dhanu.eldercareai.service;

import com.dhanu.eldercareai.Entity.AlertHistory;
import com.dhanu.eldercareai.Entity.Caregiver;

public interface NotificationService {
    void notifyCaregiver(Caregiver caregiver, AlertHistory alert);
}
