export default [
  4483775,
  "A worker moving through a storage aisle",
  "When two causes share the same minutes",
  "A machine waits for a kit from 10:00 to 10:20. An inspection hold also applies from 10:12 to 10:30. Both teams need the history, but the machine stopped for a single continuous period.",
  [
    [
      "10:00–10:12",
      "Only the missing kit prevents production."
    ],
    [
      "10:12–10:20",
      "Both issues are open for eight minutes. Mark that overlap in the log."
    ],
    [
      "10:20–10:30",
      "The kit is available. Inspection remains the last outstanding issue."
    ]
  ],
  "How much production time was lost?",
  "The machine lost 30 minutes. Adding the two event durations would give 38 minutes. Keep each team’s event record, and use the combined interval for the machine total."
]
