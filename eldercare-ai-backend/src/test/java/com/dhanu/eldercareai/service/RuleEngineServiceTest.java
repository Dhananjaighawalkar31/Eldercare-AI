package com.dhanu.eldercareai.service;

import com.dhanu.eldercareai.Entity.DailyLog;
import com.dhanu.eldercareai.Entity.Elder;
import com.dhanu.eldercareai.Entity.MedicationLog;
import com.dhanu.eldercareai.Entity.Severity;
import com.dhanu.eldercareai.dto.RuleEvaluationResult;
import com.dhanu.eldercareai.repository.DailyLogRepository;
import com.dhanu.eldercareai.repository.MedicationLogRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class RuleEngineServiceTest {
    @Mock
    private DailyLogRepository dailyLogRepository;
    @Mock
    private MedicationLogRepository medicationLogRepository;
    @InjectMocks
    private RuleEngineService ruleEngineService;


    @Test
    void shouldReturnNudgeWhenNoActivityIsRecordedToday(){
        //arrange
        Elder elder = new Elder();
        Long elderId = 1L;
        elder.setId(elderId);

        DailyLog dailyLog = new DailyLog();
        dailyLog.setId(101L);
        dailyLog.setElder(elder);
        dailyLog.setActivityCount(0);
        dailyLog.setOutgoingCallsCount(5);

        MedicationLog medicationLog = new MedicationLog();
        medicationLog.setDailyLog(dailyLog);
        medicationLog.setWasTaken(true);

        when(dailyLogRepository.findByElderIdOrderByLogDateDesc(elderId)).thenReturn(List.of(dailyLog));

        when(medicationLogRepository.findByDailyLogId(dailyLog.getId())).thenReturn(List.of(medicationLog));

        //act
        RuleEvaluationResult result = ruleEngineService.evaluate(elderId,elder);

        //assert
        assertTrue(result.triggeredRules().contains("NO_ACTIVITY_TODAY"));
        assertEquals(Severity.NUDGE,result.maxSeverity());
        assertEquals(1, result.triggeredRules().size());
    }

    @Test
    void shouldReturnNudgeWhenMedicationIsMissedToday() {

        // Arrange
        Long elderId = 1L;

        Elder elder = new Elder();
        elder.setId(elderId);

        DailyLog dailyLog = new DailyLog();
        dailyLog.setId(101L);
        dailyLog.setElder(elder);
        dailyLog.setActivityCount(12);
        dailyLog.setOutgoingCallsCount(32);

        MedicationLog medicationLog = new MedicationLog();
        medicationLog.setDailyLog(dailyLog);
        medicationLog.setWasTaken(false);

        when(dailyLogRepository.findByElderIdOrderByLogDateDesc(elderId))
                .thenReturn(List.of(dailyLog));

        when(medicationLogRepository.findByDailyLogId(101L))
                .thenReturn(List.of(medicationLog));

        // Act
        RuleEvaluationResult result = ruleEngineService.evaluate(elderId, elder);

        // Assert
        assertTrue(result.triggeredRules().contains("MEDICATION_MISSED_TODAY"));
        assertEquals(Severity.NUDGE, result.maxSeverity());
    }
    @Test
    void shouldReturnFamilyAlertWhenMedicationIsMissedTwoConsecutiveDays(){
        //arrange
        Long elderId = 1L;
        Elder elder = new Elder();
        elder.setId(elderId);

        DailyLog dailyLog1 = new DailyLog();

        dailyLog1.setId(101L);
        dailyLog1.setElder(elder);
        dailyLog1.setLogDate(LocalDate.parse("2026-12-27"));
        dailyLog1.setActivityCount(12);
        dailyLog1.setOutgoingCallsCount(32);

        DailyLog dailyLog2 = new DailyLog();
        dailyLog2.setId(102L);
        dailyLog2.setElder(elder);
        dailyLog2.setLogDate(LocalDate.parse("2026-12-28"));
        dailyLog2.setActivityCount(12);
        dailyLog2.setOutgoingCallsCount(33);



        MedicationLog medicationLog1 = new MedicationLog();
        medicationLog1.setDailyLog(dailyLog1);
        medicationLog1.setWasTaken(false);


        MedicationLog medicationLog2 = new MedicationLog();
        medicationLog2.setDailyLog(dailyLog2);
        medicationLog2.setWasTaken(false);

        when(dailyLogRepository.findByElderIdOrderByLogDateDesc(elderId))
                .thenReturn(List.of(dailyLog2, dailyLog1));

        when(medicationLogRepository.findByDailyLogId(101L))
                .thenReturn(List.of(medicationLog1));

        when(medicationLogRepository.findByDailyLogId(102L))
                .thenReturn(List.of(medicationLog2));
        //act
        RuleEvaluationResult result = ruleEngineService.evaluate(elderId,elder);
        //assert
        assertTrue(result.triggeredRules().contains("MEDICATION_MISSED_2_DAYS"));
        assertEquals(Severity.FAMILY_ALERT,result.maxSeverity());
    }
    @Test
    void shouldReturnFamilyAlertWhenNoActivityIsRecordedForTwoConsecutiveDays(){
        Elder elder = new Elder();
        elder.setId(1L);


        DailyLog dailyLog1 = new DailyLog();
        dailyLog1.setId(101L);
        dailyLog1.setElder(elder);
        dailyLog1.setLogDate(LocalDate.parse("2026-12-27"));
        dailyLog1.setActivityCount(0);
        dailyLog1.setOutgoingCallsCount(33);

        DailyLog dailyLog2 = new DailyLog();
        dailyLog2.setId(102L);
        dailyLog2.setElder(elder);
        dailyLog2.setLogDate(LocalDate.parse("2026-12-28"));
        dailyLog2.setActivityCount(0);
        dailyLog2.setOutgoingCallsCount(33);

        MedicationLog medicationLog1 = new MedicationLog();
        medicationLog1.setDailyLog(dailyLog1);
        medicationLog1.setWasTaken(true);
        MedicationLog medicationLog2 = new MedicationLog();
        medicationLog2.setDailyLog(dailyLog2);
        medicationLog2.setWasTaken(true);

        when(dailyLogRepository.findByElderIdOrderByLogDateDesc(elder.getId())).thenReturn(List.of(dailyLog2, dailyLog1));

        RuleEvaluationResult result = ruleEngineService.evaluate(elder.getId(),elder);

        assertTrue(result.triggeredRules().contains("NO_ACTIVITY_2_DAYS"));
        assertEquals(Severity.FAMILY_ALERT,result.maxSeverity());
        assertEquals(2,result.triggeredRules().size());
    }
    @Test
    void shouldReturnNudgeWhenElderWakesUpMoreThanTwoHoursLate(){
        //arrange
        Elder elder = new Elder();
        elder.setId(101L);
        elder.setBaselineWakeTime(LocalTime.of(7, 0));

        DailyLog dailyLog = new DailyLog();
        dailyLog.setActivityCount(1);
        dailyLog.setElder(elder);
        dailyLog.setId(101L);
        dailyLog.setWakeTime(LocalTime.of(10,0));
        dailyLog.setOutgoingCallsCount(12);
        dailyLog.setLogDate(LocalDate.parse("2026-12-28"));

        MedicationLog medicationLog = new MedicationLog();
        medicationLog.setWasTaken(true);
        medicationLog.setDailyLog(dailyLog);

        when(dailyLogRepository.findByElderIdOrderByLogDateDesc(elder.getId())).thenReturn(List.of(dailyLog));
        when(medicationLogRepository.findByDailyLogId(dailyLog.getId())).thenReturn(List.of(medicationLog));

        //act
        RuleEvaluationResult result = ruleEngineService.evaluate(elder.getId(),elder);

        //assert
        assertEquals(Severity.NUDGE,result.maxSeverity());
        assertTrue(result.triggeredRules().contains("LATE_WAKE_TIME"));
        assertEquals(1,result.triggeredRules().size());


    }

    @Test
    void shouldReturnFamilyAlertWhenNoCallsAreMadeForThreeConsecutiveDays(){
        Elder elder = new Elder();
        elder.setId(10L);

        DailyLog dailyLog1 = new DailyLog();
        dailyLog1.setElder(elder);
        dailyLog1.setId(101L);
        dailyLog1.setActivityCount(22);
        dailyLog1.setWakeTime(LocalTime.of(7,0));
        dailyLog1.setLogDate(LocalDate.of(2026,12,27));
        dailyLog1.setOutgoingCallsCount(0);

        DailyLog dailyLog2 = new DailyLog();
        dailyLog2.setElder(elder);
        dailyLog2.setId(102L);
        dailyLog2.setActivityCount(22);
        dailyLog2.setWakeTime(LocalTime.of(7,0));
        dailyLog2.setLogDate(LocalDate.of(2026,12,28));
        dailyLog2.setOutgoingCallsCount(0);

        DailyLog dailyLog3 = new DailyLog();
        dailyLog3.setElder(elder);
        dailyLog3.setId(103L);
        dailyLog3.setActivityCount(22);
        dailyLog3.setWakeTime(LocalTime.of(7,0));
        dailyLog3.setLogDate(LocalDate.of(2026,12,29));
        dailyLog3.setOutgoingCallsCount(0);

        MedicationLog medicationLog1 = new MedicationLog();
        medicationLog1.setDailyLog(dailyLog1);
        medicationLog1.setWasTaken(true);

        MedicationLog medicationLog2 = new MedicationLog();
        medicationLog2.setDailyLog(dailyLog2);
        medicationLog2.setWasTaken(true);

        MedicationLog medicationLog3 = new MedicationLog();
        medicationLog3.setDailyLog(dailyLog3);
        medicationLog3.setWasTaken(true);

        when(dailyLogRepository.findByElderIdOrderByLogDateDesc(elder.getId())).thenReturn(List.of(dailyLog3,dailyLog2,dailyLog1));


        RuleEvaluationResult result = ruleEngineService.evaluate(elder.getId(),elder);

        assertTrue(result.triggeredRules().contains("NO_CALLS_3_DAYS"));
        assertEquals(Severity.FAMILY_ALERT,result.maxSeverity());
        assertEquals(1,result.triggeredRules().size());

    }
    @Test
    void shouldReturnNoAlertsWhenElderHasNormalDailyBehaviour(){
        Elder elder = new Elder();
        elder.setId(10L);
        elder.setBaselineWakeTime(LocalTime.of(7,0));

        DailyLog dailyLog = new DailyLog();
        dailyLog.setOutgoingCallsCount(2);
        dailyLog.setElder(elder);
        dailyLog.setId(101L);
        dailyLog.setLogDate(LocalDate.of(2026,12,29));
        dailyLog.setActivityCount(2);
        dailyLog.setWakeTime(LocalTime.of(7,30));

        MedicationLog medicationLog = new MedicationLog();
        medicationLog.setWasTaken(true);
        medicationLog.setDailyLog(dailyLog);

        when(dailyLogRepository.findByElderIdOrderByLogDateDesc(elder.getId())).thenReturn(List.of(dailyLog));
        when(medicationLogRepository.findByDailyLogId(dailyLog.getId())).thenReturn(List.of(medicationLog));

        RuleEvaluationResult result = ruleEngineService.evaluate(elder.getId(), elder);

        assertEquals(0,result.triggeredRules().size());
        assertEquals(Severity.NUDGE,result.maxSeverity());
        assertFalse(result.requiresAiReasoning());

    }

    @Test
    void shouldReturnEmergencyWhenThreeOrMoreRulesAreTriggered(){
        Elder elder = new Elder();
        elder.setId(10L);
        elder.setBaselineWakeTime(LocalTime.of(7,0));

        DailyLog dailyLog = new DailyLog();
        dailyLog.setElder(elder);
        dailyLog.setId(101L);
        dailyLog.setLogDate(LocalDate.of(2026,12,28));
        dailyLog.setWakeTime(LocalTime.of(12,0)); //woke up late
        dailyLog.setActivityCount(0); //no activity

        MedicationLog medicationLog = new MedicationLog();
        medicationLog.setDailyLog(dailyLog);
        medicationLog.setWasTaken(false); // not taken

        when(dailyLogRepository.findByElderIdOrderByLogDateDesc(elder.getId())).thenReturn(List.of(dailyLog));
        when(medicationLogRepository.findByDailyLogId(dailyLog.getId())).thenReturn(List.of(medicationLog));

        RuleEvaluationResult result = ruleEngineService.evaluate(elder.getId(), elder);

        assertTrue(result.triggeredRules().size()>=3);
        assertEquals(Severity.EMERGENCY,result.maxSeverity());
        assertTrue(result.requiresAiReasoning());

    }

    @Test
    void shouldNotTriggerConsecutiveDayRulesWhenHistoryIsInsufficient(){
        Elder elder = new Elder();
        elder.setId(101L);

        DailyLog dailyLog = new DailyLog();
        dailyLog.setActivityCount(0);
        dailyLog.setOutgoingCallsCount(0);
        dailyLog.setId(101L);
        dailyLog.setElder(elder);

        MedicationLog medicationLog = new MedicationLog();
        medicationLog.setWasTaken(false);
        medicationLog.setDailyLog(dailyLog);

        when(dailyLogRepository.findByElderIdOrderByLogDateDesc(elder.getId())).thenReturn(List.of(dailyLog));
        when(medicationLogRepository.findByDailyLogId(dailyLog.getId())).thenReturn(List.of(medicationLog));

        RuleEvaluationResult result = ruleEngineService.evaluate(elder.getId(), elder);

        assertTrue(result.triggeredRules().contains("MEDICATION_MISSED_TODAY"));
        assertTrue(result.triggeredRules().contains("NO_ACTIVITY_TODAY"));
        assertTrue(result.requiresAiReasoning());
        assertFalse(result.triggeredRules().contains("MEDICATION_MISSED_2_DAYS"));
        assertFalse(result.triggeredRules().contains("NO_ACTIVITY_2_DAYS"));
        assertFalse(result.triggeredRules().contains("NO_CALLS_3_DAYS"));
        assertEquals(Severity.NUDGE,result.maxSeverity());
        assertEquals(2,result.triggeredRules().size());

    }







}
