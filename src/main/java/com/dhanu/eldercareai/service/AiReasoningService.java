package com.dhanu.eldercareai.service;

import com.dhanu.eldercareai.Entity.DailyLog;
import com.dhanu.eldercareai.Entity.Elder;
import com.dhanu.eldercareai.dto.AiAssessment;
import com.dhanu.eldercareai.dto.RuleEvaluationResult;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AiReasoningService {

    private final ChatClient chatClient;

    public AiReasoningService(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    private String buildContextSummary(
            Elder elder,
            List<DailyLog> recentLogs,
            RuleEvaluationResult ruleResult
    ) {
        StringBuilder sb = new StringBuilder();

        sb.append("Elder name: ")
                .append(elder.getName())
                .append("\n");

        sb.append("Baseline wake time: ")
                .append(elder.getBaselineWakeTime())
                .append("\n");

        sb.append("Rules triggered today: ")
                .append(String.join(", ", ruleResult.triggeredRules()))
                .append("\n");

        sb.append("Last 7 days summary:\n");

        for (DailyLog log : recentLogs.stream().limit(7).toList()) {
            sb.append("- ")
                    .append(log.getLogDate())
                    .append(": wake=")
                    .append(log.getWakeTime())
                    .append(", activity=")
                    .append(log.getActivityCount())
                    .append(", calls=")
                    .append(log.getOutgoingCallsCount())
                    .append("\n");
        }

        return sb.toString();
    }
    public AiAssessment assess(
            Elder elder,
            List<DailyLog> recentLogs,
            RuleEvaluationResult ruleResult
    ) {
        String context = buildContextSummary(elder, recentLogs, ruleResult);
        String instructions = """
        You are reasoning over ALREADY VERIFIED rule violations for an elderly person's daily routine.
        Do not invent facts that are not present in the data below.
        If you are uncertain, say so clearly in your explanation and lower your confidence score.
        Respond with a recommended severity (NUDGE, FAMILY_ALERT, or EMERGENCY),
        a short plain-language explanation suitable for a family member,
        a confidence score between 0 and 1,
        and a list of the contributing factors.
        """;
        try{
            return chatClient.prompt()
                    .system(instructions)
                    .user(context)
                    .call()
                    .entity(AiAssessment.class);
        }catch (Exception e) {
            return new AiAssessment(
                    ruleResult.maxSeverity(),
                    "AI reasoning was unavailable, using rule-based assessment only.",
                    0.5,
                    ruleResult.triggeredRules()
            );
        }

    }
}