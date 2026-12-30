export default {
  "title": "Which jobs use the most energy per part?",
  "steps": [
    [
      "Define the boundary",
      "Identify which machines and auxiliary equipment share the meter. Keep that boundary consistent across runs."
    ],
    [
      "Match the time window",
      "Record opening and closing readings in kilowatt-hours. Count accepted parts produced over the same period."
    ],
    [
      "Compare similar runs",
      "Group batches by material, part number and process. Review idle periods when energy per part rises."
    ]
  ],
  "example": "A batch uses 360 kWh to produce 180 accepted parts, or 2 kWh per part. A comparable batch uses 330 kWh for 150 parts. Its total consumption is lower, but each good part takes 2.2 kWh.",
  "faq": [
    "Can a shared meter measure a single machine?",
    "A shared reading describes the whole group. Use a dedicated reading for machine-level comparisons or label any allocation as an estimate."
  ],
  "next": "production-monitoring"
}
