# Elder Care AI – Wellbeing Monitor

An AI-powered elderly wellbeing monitoring system built with Java, Spring Boot, Spring AI, and PostgreSQL.

Elder Care AI monitors an elderly person's daily routine, including medication adherence, wake-up times, physical activity, and outgoing calls. It identifies unusual behavioural patterns, generates alerts, and notifies registered caregivers when attention is required.

## Why More Than Just ChatGPT?

ChatGPT can analyse information, but it does not independently maintain a structured database of an individual's daily activities, enforce safety-critical rules, or guarantee that caregivers are notified when specific conditions occur.

Elder Care AI combines deterministic Java-based rules with AI reasoning to provide a more reliable monitoring system.

Key features:

- **Deterministic Rule Engine:** Six predefined Java rules identify concerning behavioural patterns.
- **AI Reasoning:** Spring AI with a locally running Mistral model analyses behavioural context and generates human-readable explanations.
- **Safety First:** AI can recommend a higher severity but can never downgrade the severity determined by the rule engine.
- **Caregiver Management:** Stores elder and caregiver information, including caregiver escalation priorities.
- **Alert History:** Maintains an explainable record of generated alerts, their severity, source, and resolution status.
- **Automatic Escalation:** Unacknowledged FAMILY_ALERT notifications are escalated to EMERGENCY after 12 hours.
- **Notification System:** Simulates caregiver notifications through a logging implementation.

## Architecture

```text
Daily Log Submitted
        |
        v
   PostgreSQL
        |
        v
  Rule Engine (Java)
        |
        v
  Are rules triggered?
        |
        +------ No ------> No Alert
        |
       Yes
        |
        v
  Is AI reasoning required?
        |
        +------ No ------> Rule-Based Severity
        |
       Yes
        |
        v
 AI Reasoning (Spring AI + Mistral)
        |
        v
 Final Severity Determination
 (AI cannot downgrade rule severity)
        |
        v
     Alert Saved
        |
        v
  Escalation Job
 (Every hour; checks 12-hour threshold)
        |
        v
 Notification Service
        |
        v
 Caregivers Notified
```

## Technology Stack

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot | Application framework |
| Spring Data JPA | Database interaction |
| Hibernate | ORM |
| PostgreSQL | Relational database |
| Spring AI | AI integration |
| Ollama | Local AI model execution |
| Mistral | AI language model |
| Maven | Dependency management |
| JUnit 5 | Unit testing |
| Mockito | Mocking dependencies |
| Postman | API testing |

## How to Run Locally

### Prerequisites

- Java 21
- PostgreSQL
- Maven (or the included Maven Wrapper)
- Ollama

### 1. Clone the repository

```bash
git clone https://github.com/Dhananjaighawalkar31/Eldercare-AI.git
cd Eldercare-AI
```

### 2. Configure PostgreSQL

Create a PostgreSQL database named:

```sql
CREATE DATABASE eldercare_db;
```

Configure your database credentials using environment variables:

```text
DB_USERNAME=your_postgres_username
DB_PASSWORD=your_postgres_password
```

The application uses these variables in `application.properties`.

### 3. Set up Ollama

Install Ollama and download the Mistral model:

```bash
ollama pull mistral:latest
```

Make sure Ollama is running locally at:

```text
http://localhost:11434
```

### 4. Start the Spring Boot application

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

On Linux/macOS:

```bash
./mvnw spring-boot:run
```

The application will start with the configured PostgreSQL database and local Ollama model.

## Future Improvements

With more development time, the following improvements could be introduced:

- Integrate real SMS and email notifications using Twilio or SendGrid.
- Develop a frontend dashboard for caregivers.
- Implement authentication and role-based access control.
- Add more advanced behavioural pattern detection.
- Improve AI response validation and error handling.
- Introduce integration tests for the complete alert and notification workflow.
- Deploy the application to a cloud platform.
- Add monitoring and application health checks.

## Design Pattern

The notification component follows the **Strategy Pattern**.

The application depends on the `NotificationService` interface rather than a specific notification implementation.

Currently, `LoggingNotificationServiceImpl` simulates notifications through application logs. A real SMS or email implementation can replace it without changing the alert-creation logic in `DailyLogService`.