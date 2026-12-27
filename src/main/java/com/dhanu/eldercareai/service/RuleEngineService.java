package com.dhanu.eldercareai.service;

import com.dhanu.eldercareai.Entity.DailyLog;
import com.dhanu.eldercareai.Entity.Elder;
import com.dhanu.eldercareai.Entity.MedicationLog;
import com.dhanu.eldercareai.repository.DailyLogRepository;
import com.dhanu.eldercareai.repository.MedicationLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RuleEngineService {
    private final DailyLogRepository dailyLogRepository;
    private final MedicationLogRepository medicationLogRepository;
    private boolean medicationMissedToday(DailyLog todayLog){
        List<MedicationLog> medicationLogList = medicationLogRepository.findByDailyLogId(todayLog.getId());
        for(MedicationLog med : medicationLogList){
            if(!med.getWasTaken()){
                return true;
            }
        }

        return false;
    }
    private boolean medicationMissedTwoDaysInARow(List<DailyLog> recentLogs){
        if(recentLogs.size() <2){
            return false;
        }


        if(medicationMissedToday(recentLogs.get(0)) && medicationMissedToday(recentLogs.get(1))){
            return true;
        }

        return false;
    }
    private boolean noActivityToday(DailyLog todayLog){
        if(todayLog.getActivityCount() == 0){
            return true;
        }
        return false;
    }
    private boolean noActivityTwoDaysInARow(List<DailyLog> recentLogs){
        if(recentLogs.size() <2){
            return false;
        }
        if(noActivityToday(recentLogs.get(0)) && noActivityToday(recentLogs.get(1))){
            return true;
        }
        return false;
    }
    private boolean wakeTimeMuchLaterThanBaseline(DailyLog todayLog, Elder elder){
        LocalTime todayLogWakeTime = todayLog.getWakeTime();
        LocalTime elderBaselineWakeTime = elder.getBaselineWakeTime();
        if(todayLogWakeTime == null || elderBaselineWakeTime == null){
            return false;
        }
        if(elderBaselineWakeTime != null &&  todayLogWakeTime != null && Duration.between(elderBaselineWakeTime,todayLogWakeTime).toMinutes() >120){
            return true;
        }
        return false;
    }
    private boolean noCallsThreeDaysInARow(List<DailyLog> recentLogs){
        if(recentLogs.size()<3){
            return false;
        }
        int firstCount = recentLogs.get(0).getOutgoingCallsCount();
        int secCount = recentLogs.get(1).getOutgoingCallsCount();
        int thirdCount = recentLogs.get(2).getOutgoingCallsCount();
        if(firstCount == 0 && secCount == 0 &&  thirdCount == 0){
            return true;
        }
        return false;
    }
}
