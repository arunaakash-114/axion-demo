export const guides = {
  "Maintenance Monitoring": {
    "title": "When should the next service happen?",
    "steps": [
      [
        "Set a baseline",
        "Record the last service date, the hour meter reading and the interval in the equipment manual."
      ],
      [
        "Forecast the due date",
        "Use recent daily running hours to estimate when the machine will reach its next service interval."
      ],
      [
        "Reserve a window",
        "Compare the forecast with the production schedule. Assign an owner and confirm parts availability."
      ]
    ],
    "example": "A mill was serviced at 2,000 hours and has a 500-hour interval. At 2,420 hours it has 80 hours left. If it runs 16 hours per day, the team has five working days to plan the service.",
    "faq": [
      "What if a meter resets?",
      "Keep the reading before the reset and document the replacement date. Reconcile accumulated hours before updating the service schedule."
    ],
    "next": "downtime"
  },
  "Production Monitoring": {
    "title": "Where is the shift losing output?",
    "steps": [
      [
        "Set a realistic target",
        "Split the job into planned production periods. Allow for changeovers, breaks and different cycle times."
      ],
      [
        "Check good parts",
        "Keep accepted parts, rejects and rework separate. A completed cycle may produce several parts or none."
      ],
      [
        "Review the gap",
        "Compare planned and accepted quantities at the same time each shift. Pair each shortfall with the corresponding stop log."
      ]
    ],
    "example": "At noon the plan calls for 240 accepted parts. The machine completed 232 parts and eight failed inspection. The team has 224 good parts, leaving a gap of 16 to investigate.",
    "faq": [
      "How should reworked parts count?",
      "Count each accepted unit once. Track rework time separately so a recovered part does not hide the extra effort."
    ],
    "next": "smart-operator-dashboard"
  },
  "Program Transfer": {
    "title": "Which revision belongs on this machine?",
    "steps": [
      [
        "Identify the job",
        "Match the work order to its part number, drawing revision and approved program name."
      ],
      [
        "Check the destination",
        "Confirm the machine identifier, controller model and transfer method with the person responsible for the equipment."
      ],
      [
        "Document the handoff",
        "Record the file revision, destination and receipt time. Follow the site’s approval process before releasing the job."
      ]
    ],
    "example": "Two lathes run similar parts, but only one is assigned the latest drawing revision. A transfer record that includes the work order and machine ID lets the next shift check which file belongs where.",
    "faq": [
      "What if two files share a name?",
      "Pause the transfer and ask the program owner to identify the approved revision. A recent timestamp alone cannot establish approval."
    ],
    "next": "production-monitoring"
  },
  "Energy Monitoring": {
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
  },
  "Downtime": {
    "title": "Which interruptions deserve attention first?",
    "steps": [
      [
        "Mark the production window",
        "Agree when the machine was expected to run. Separate planned breaks and scheduled service from unexpected stops."
      ],
      [
        "Capture the cause",
        "Log start and end times alongside a short reason such as material wait, inspection hold or equipment fault."
      ],
      [
        "Rank lost minutes",
        "Total minutes by cause and review recurring events with the people on shift. Assign one action and a review date."
      ]
    ],
    "example": "A line experiences one 25-minute fault and seven five-minute material delays. The material waits account for 35 minutes, making replenishment the larger opportunity for this shift.",
    "faq": [
      "How do we handle overlapping stops?",
      "Count each lost minute once for the affected machine. Choose one primary cause and record other contributing factors in the notes."
    ],
    "next": "roi-calculator"
  },
  "Smart Operator Dashboard": {
    "title": "What does the next operator need to know?",
    "steps": [
      [
        "Show the active order",
        "Place the part number, current revision and target quantity together so the operator can confirm the job at a glance."
      ],
      [
        "Explain the current state",
        "Pair the machine state with the time it changed. Show the last data update so a stale reading is easy to spot."
      ],
      [
        "Leave a clear handover",
        "Record open issues, who owns each one and what the next shift should check first."
      ]
    ],
    "example": "The display shows 460 accepted parts against a target of 500. A handover note explains that 20 more are awaiting inspection. The next operator can check their status before deciding how many remain to produce.",
    "faq": [
      "What belongs on the main screen?",
      "Prioritize the current job, accepted count, next action and urgent exceptions. Keep historical comparisons in a separate review."
    ],
    "next": "mobile-applications"
  },
  "Mobile Applications": {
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
  },
  "Home": {
    "title": "A shift from start to finish",
    "steps": [
      [
        "Before production",
        "Review open maintenance tasks and check the scheduled job against the machine and program revision."
      ],
      [
        "During the run",
        "Compare accepted parts with the shift target. When output slips, check the machine timeline and ask the operator about the gap."
      ],
      [
        "At handover",
        "Pass on unfinished orders, unresolved stops and the person responsible for each follow-up."
      ]
    ],
    "example": "A line is 30 parts behind by lunch. The timeline shows three waits for inspection. The shift lead can review inspection coverage before changing the production target.",
    "faq": [
      "Where should a small team begin?",
      "Choose one machine and one recurring problem. Track a week of comparable shifts before deciding what to expand."
    ],
    "next": "production-monitoring"
  },
  "About Us": {
    "title": "Who we design for",
    "steps": [
      [
        "Operators",
        "A clear view of the current job, remaining quantity and open issues helps the next person start with the right information."
      ],
      [
        "Maintenance teams",
        "Running hours and a history of interruptions help technicians plan service around actual machine use."
      ],
      [
        "Plant managers",
        "Comparable shift records help managers decide where to focus improvement efforts and how to measure the outcome."
      ]
    ],
    "example": "An operator records a recurring wait for tooling. Maintenance checks tool availability, and the shift lead compares the next week of delays with the original log. Each team uses the same record to answer a different question.",
    "faq": [
      "What does a first project look like?",
      "Choose one production cell, agree on a metric and compare the machine readings with operator records. Expand once the team can explain any differences."
    ],
    "next": "maintenance-monitoring"
  },
  "Solutions": {
    "title": "Choose a starting point",
    "steps": [
      [
        "Missed production targets",
        "Start with production monitoring and downtime. Compare the output gap with stops recorded during that job."
      ],
      [
        "Recurring equipment issues",
        "Pair maintenance monitoring with an operator dashboard to bring service deadlines and shift notes together."
      ],
      [
        "Rising operating costs",
        "Track energy per accepted part across similar jobs. Use the ROI calculator to explore the value of recovering lost hours."
      ]
    ],
    "example": "For a mixed production line, start with one product family. Compare shift targets, accepted counts and lost minutes for that family before combining results across jobs with different cycle times.",
    "faq": [
      "Do all machines need to be included at once?",
      "A pilot can focus on one representative machine. Document its controller, available signals and reporting needs before planning the next group."
    ],
    "next": "roi-calculator"
  },
  "Contact Us": {
    "title": "What to include in your enquiry",
    "steps": [
      [
        "Equipment details",
        "List the machine types, quantities and controller models. Mention whether the machines are at one site or several."
      ],
      [
        "Current workflow",
        "Describe how operators record counts and stops today. Include the shift pattern and who reviews the results."
      ],
      [
        "Desired outcome",
        "Pick a question the project should answer and explain how your team would use the answer."
      ]
    ],
    "example": "“We run six CNC lathes over two shifts. Our operators log production on paper. We want to compare accepted parts with targets every two hours and understand why the night shift loses time.”",
    "faq": [
      "What if I do not know the controller model?",
      "Start with the machine make and any available model information. Leave out passwords, proprietary programs and confidential job details."
    ],
    "next": "production-monitoring"
  }
}
