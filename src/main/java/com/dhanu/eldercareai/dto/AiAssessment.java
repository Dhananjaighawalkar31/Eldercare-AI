package com.dhanu.eldercareai.dto;

import com.dhanu.eldercareai.Entity.Severity;

import java.util.List;

public record AiAssessment(
        Severity recommendedSeverity,
        String explanation,
        Double confidence,
        List<String> contributingFactors
) {
}
