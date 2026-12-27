package com.dhanu.eldercareai.service;

import com.dhanu.eldercareai.Entity.DailyLog;
import com.dhanu.eldercareai.Entity.Elder;
import com.dhanu.eldercareai.Entity.MedicationLog;
import com.dhanu.eldercareai.Entity.Severity;
import com.dhanu.eldercareai.dto.RuleEvaluationResult;
import com.dhanu.eldercareai.repository.DailyLogRepository;
import com.dhanu.eldercareai.repository.MedicationLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalTime;
import java.util.ArrayList;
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
    public RuleEvaluationResult evaluate(Long elderId, Elder elder){
        List<DailyLog> recentLogs = dailyLogRepository.findByElderIdOrderByLogDateDesc(elderId);
        if(recentLogs.isEmpty()){
            return new RuleEvaluationResult(List.of(), Severity.NUDGE,false);
        }
        DailyLog today = recentLogs.get(0);
        List<String> triggered = new ArrayList<>();
        if(medicationMissedToday(today)){
            triggered.add("MEDICATION_MISSED_TODAY");
        }
        if(medicationMissedTwoDaysInARow(recentLogs)){
            triggered.add("MEDICATION_MISSED_2_DAYS");
        }
        if(noActivityToday(today)){
            triggered.add("NO_ACTIVITY_TODAY");
        }
        if(noActivityTwoDaysInARow(recentLogs)){
            triggered.add("NO_ACTIVITY_2_DAYS");
        }
        if(wakeTimeMuchLaterThanBaseline(today,elder)){
            triggered.add("LATE_WAKE_TIME");
        }
        if(noCallsThreeDaysInARow(recentLogs)){
            triggered.add("NO_CALLS_3_DAYS");
        }
        Severity maxSeverity = Severity.NUDGE;
        for(String str : triggered){
            if(str.contains("2_DAYS") || str.contains("3_DAYS")){
                maxSeverity = Severity.FAMILY_ALERT;
            }
        }
        if(triggered.size()>=3){
            maxSeverity = Severity.EMERGENCY;
        }
        boolean requiresAi = triggered.size()>=2 || maxSeverity != Severity.NUDGE;
        return new RuleEvaluationResult(triggered,maxSeverity,requiresAi);
    }
}
