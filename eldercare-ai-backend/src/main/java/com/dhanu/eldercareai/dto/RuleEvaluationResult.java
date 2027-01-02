package com.dhanu.eldercareai.dto;

import com.dhanu.eldercareai.Entity.Severity;

import java.util.List;

public record RuleEvaluationResult(
        List<String> triggeredRules,
        Severity maxSeverity,
        boolean requiresAiReasoning
) {
}
