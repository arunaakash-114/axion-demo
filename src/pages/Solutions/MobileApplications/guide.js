export default {
  "title": "Which updates need attention away from the line?",
  "steps": [
    [
      "Choose who receives alerts",
      "Match each event type to the person covering that shift. Identify a backup for unacknowledged issues."
    ],
    [
      "Include useful context",
      "Show the machine, event time and most recent reading. Include the operator’s notes when available."
    ],
    [
      "Close the loop",
      "Distinguish an acknowledged alert from a resolved issue. Record the outcome for the next handover."
    ]
  ],
  "example": "A supervisor covering two cells receives a material delay from Cell B. The shift lead acknowledges it and assigns a replenishment task. The team closes the event when production resumes.",
  "faq": [
    "How can we reduce repeated notifications?",
    "Group updates for the same open event. Agree which changes warrant another alert and review notification frequency after the first week."
  ],
  "next": "downtime"
}
