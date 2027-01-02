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
        You are an AI assistant analysing behavioural patterns
        in an elderly person's daily routine.

        Analyse the provided data and recommend an appropriate severity.

        Do not invent facts that are not present in the data.
        If uncertain, explain the uncertainty and lower your confidence.

        Return ONLY a valid JSON object.
        Do not use Markdown.
        Do not include ```json or ``` around the response.
        Do not include any text before or after the JSON object.

        The JSON must contain exactly these fields:
        - recommendedSeverity: NUDGE, FAMILY_ALERT, or EMERGENCY
        - explanation: a short plain-language explanation
        - confidence: a number between 0 and 1
        - contributingFactors: an array of strings
        """;
        try{
            return chatClient.prompt()
                    .system(instructions)
                    .user(context)
                    .call()
                    .entity(AiAssessment.class);
        }catch (Exception e) {
            e.printStackTrace();
            return new AiAssessment(
                    ruleResult.maxSeverity(),
                    "AI reasoning was unavailable, using rule-based assessment only.",
                    0.5,
                    ruleResult.triggeredRules()
            );
        }

    }
}