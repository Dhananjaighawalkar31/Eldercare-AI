package com.dhanu.eldercareai.seeder;

import com.dhanu.eldercareai.Entity.MedicationSchedule;
import com.dhanu.eldercareai.dto.CreateDailyLogRequest;
import com.dhanu.eldercareai.repository.DailyLogRepository;
import com.dhanu.eldercareai.repository.MedicationScheduleRepository;
import com.dhanu.eldercareai.service.DailyLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

//@Component
@RequiredArgsConstructor

public class DataSeeder implements CommandLineRunner {
    private final MedicationScheduleRepository medicationScheduleRepository;
    private final DailyLogService dailyLogService;
    private final DailyLogRepository dailyLogRepository;
    @Override
    public void run(String... args) throws Exception{
        Long elderId = 1L;
        List<MedicationSchedule> list =
                medicationScheduleRepository.findByElderId(elderId);
        if(list.isEmpty()){
            return;
        }


        Random random = new Random();
        for (int days = 0; days < 30; days++) {
            int dayNumber = days+1;
            LocalDate logDate = LocalDate.now().minusDays(days);

            if (dailyLogRepository.findByElderIdAndLogDate(elderId, logDate).isPresent()) {
                continue;
            }
            boolean medicationMissed = dayNumber == 10 || dayNumber == 15 || dayNumber == 16;
            List<CreateDailyLogRequest.MedicationTakenEntry> medicationTakenEntries = new ArrayList<>();
            for(MedicationSchedule schedule : list){
                CreateDailyLogRequest.MedicationTakenEntry medicationTakenEntry = new CreateDailyLogRequest.MedicationTakenEntry(schedule.getId(), !medicationMissed);
                medicationTakenEntries.add(medicationTakenEntry);
            }
            int outgoingCalls = (dayNumber >= 20 && dayNumber <= 22)
                    ? 0
                    : random.nextInt(3)+1;
            LocalTime wakeTime = dayNumber == 25 ? LocalTime.of(10, 0) : LocalTime.of(7, 0);
            int activityCount = random.nextInt(5) + 4;
            CreateDailyLogRequest request = new CreateDailyLogRequest(
                    logDate,
                    wakeTime,
                    LocalTime.of(22, 0),
                    activityCount,
                    outgoingCalls,
                    medicationTakenEntries
            );

            dailyLogService.createLog(elderId, request);
        }

    }
}
