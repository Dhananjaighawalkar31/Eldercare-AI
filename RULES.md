# Elder Care AI – Rule Engine

## Behavioural Rules

1. If medication was missed today → NUDGE.

2. If medication was missed 2 days in a row → FAMILY_ALERT.

3. If no activity was logged today (`activity_count = 0`) → NUDGE.

4. If no activity for 2 days in a row → FAMILY_ALERT.

5. If wake time is more than 2 hours later than baseline → NUDGE.

6. If outgoing calls = 0 for 3 days in a row → FAMILY_ALERT.

7. If 3 or more of the above rules trigger on the same day → EMERGENCY (this always wins, no matter what).