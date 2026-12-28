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
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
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












}
