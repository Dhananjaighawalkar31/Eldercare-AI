# AI Reasoning Layer

## 1. Purpose

The AI reasoning layer analyses multiple abnormalities detected by the Java rule engine along with the elder's recent behavioural history.

Its goal is to identify potentially concerning patterns and explain their significance in simple, understandable language for family members.

## 2. Responsibilities

- Analyse multiple triggered rules together.
- Consider the elder's recent behavioural history.
- Identify patterns across different abnormalities.
- Recommend an appropriate severity level.
- Generate a simple explanation for family members.
- Provide a confidence score.
- Identify the factors contributing to the concern.

## 3. Boundaries

- AI must not diagnose medical conditions.
- AI must not invent facts or information that is not provided.
- AI must base its reasoning only on the available data.
- AI must not reduce the severity assigned by the Java rule engine.
- The Java rule engine remains responsible for deterministic rule evaluation.
- AI provides supporting insights, not medical decisions.

## 4. Failure Handling

- If the AI request fails or times out, the application must continue working.
- The system must fall back to the Java rule engine's severity.
- A generic explanation must be provided when AI reasoning is unavailable.
- AI failures must never crash the entire alert-generation process.

## 5. Severity Handling

The AI can recommend one of the following severity levels:

- `NUDGE`
- `FAMILY_ALERT`
- `EMERGENCY`

The final severity must be the higher of the AI-recommended severity and the Java rule engine's severity.

AI can increase severity but must never decrease it.