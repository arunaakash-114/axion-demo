export const cases = {
  "Maintenance Monitoring": [
    3862638,
    "A technician checking a production station",
    "Can the service wait until Friday?",
    "A planner has booked a service for Friday morning. On Monday the machine has 42 hours left before its next documented service threshold. The original plan used eight hours a day, but two longer shifts have just been added.",
    [
      [
        "Monday and Tuesday",
        "Two 12-hour days use 24 hours of the available 42."
      ],
      [
        "Wednesday and Thursday",
        "Two 10-hour days would bring the total to 44 hours."
      ],
      [
        "Planning decision",
        "Flag the two-hour overrun and review an earlier service window with the maintenance lead."
      ]
    ],
    "Which reading should the next shift inherit?",
    "Record the actual meter value, the time it was checked and who will confirm the revised service booking. Keep the forecast separate from completed work."
  ],
  "Production Monitoring": [
    3862636,
    "Team reviewing production charts",
    "Which job missed its target?",
    "A cell makes two different parts in one shift. A single combined count suggests production is on schedule, but the dispatch team needs a specific quantity of each part.",
    [
      [
        "Job A",
        "The plan calls for 120 pieces. Inspection accepts 108, leaving 12 outstanding."
      ],
      [
        "Job B",
        "The plan calls for 80 pieces. Inspection accepts 92, putting this job 12 ahead."
      ],
      [
        "Shift total",
        "The count reaches 200, yet the extra pieces from B cannot fill the shortage on A."
      ]
    ],
    "What should the shift lead review?",
    "Compare each order with its own target. Before planning another run, check whether any pieces for A are still waiting for inspection and confirm the remaining quantity with dispatch."
  ],
  "Program Transfer": [
    3862628,
    "Work documents being checked against a chart",
    "Follow a revision through a handover",
    "A drawing changes after the first batch has been completed. The second shift needs to know which revision is approved for the next batch and where the earlier parts went.",
    [
      [
        "Work order",
        "Record the part, batch and drawing revision together. Note which batch closes the previous revision."
      ],
      [
        "Destination",
        "Match the approved program reference to the machine ID and controller named on the order."
      ],
      [
        "Receipt",
        "Record who confirmed receipt, when it arrived and which revision was received."
      ]
    ],
    "What if the receiving record is incomplete?",
    "Leave the transfer open for review by the program owner. Distinguish a file that has arrived from a job that has completed the site’s release process."
  ],
  "Energy Monitoring": [
    3862153,
    "An analyst working with written records",
    "Why can a shorter run cost more per part?",
    "Two runs share a common warm-up load. Their meters cover the same equipment, and both batches make the same part. Compare the fixed energy at the start with the energy used during production.",
    [
      [
        "Long run",
        "A 20 kWh warm-up plus 180 kWh of production gives 200 kWh for 100 parts."
      ],
      [
        "Short run",
        "The same 20 kWh warm-up plus 90 kWh of production gives 110 kWh for 50 parts."
      ],
      [
        "Comparison",
        "The shorter run uses 2.2 kWh per part against 2.0 for the longer run."
      ]
    ],
    "What explains the difference?",
    "Production used 1.8 kWh per piece in both runs. The fixed warm-up energy was shared across fewer pieces in the second batch. Keep batch size in the report when reviewing efficiency."
  ],
  "Downtime": [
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
  ],
  "Smart Operator Dashboard": [
    3862149,
    "Two people checking a bank of screens",
    "Design the first screen of a shift",
    "A new operator takes over midway through an order. The screen needs enough context to identify the job, understand its status and see what needs attention before the next count.",
    [
      [
        "Active job",
        "Show order 417, the current revision and the machine ID beside the last update time."
      ],
      [
        "Quantity",
        "Of 300 requested pieces, 262 are accepted and 18 await inspection. The confirmed gap is 38."
      ],
      [
        "Next decision",
        "The quality lead will review the held tray at 14:30. If all 18 pass, 20 pieces remain."
      ]
    ],
    "How can a team test the layout?",
    "Ask an incoming operator to explain the order, remaining quantity and next check without opening another report. Note any ambiguity and revise the labels before adding more indicators."
  ],
  "Mobile Applications": [
    4483613,
    "Workers comparing notes away from the line",
    "Keep an alert useful after it is opened",
    "A supervisor is covering two production areas. A material request from one line needs a response, but sending the same message repeatedly makes it harder to spot a change in status.",
    [
      [
        "09:10 · Open",
        "The operator records the affected cell, missing material and expected time until stock runs out."
      ],
      [
        "09:14 · Acknowledged",
        "The shift lead accepts the request and names the person coordinating delivery."
      ],
      [
        "09:26 · Resolved",
        "The receiving operator confirms that the kit arrived and records whether production stopped."
      ]
    ],
    "Which time belongs in the downtime report?",
    "The 16-minute alert history measures the time taken to resolve the request. Count only minutes when the material shortage actually prevented planned production."
  ]
}

export const features = {
  "Home": [
    3862638,
    "A technician checking a machine station",
    "First shift",
    "What can you learn from one machine?",
    "Choose a recurring job and follow one batch from the first cycle to inspection. Record the accepted quantity, the minutes spent waiting and the reason for the longest interruption.",
    "At handover, compare the machine timeline with the operator’s account. A difference between the two often points to a useful question for the next shift.",
    "Build a pilot checklist",
    "/getting-started"
  ],
  "About Us": [
    3862149,
    "Colleagues comparing a set of screens",
    "Working together",
    "How a production question becomes a report",
    "Start by asking the operator what happened during one specific job. Then ask the supervisor which decision the shift report needs to support. Those two answers help determine which readings matter.",
    "For example, dispatch may need the number of accepted parts by noon, while maintenance needs a record of repeated short stops. Both can use the same job timeline, with a different view for each team.",
    "Explore shift handovers",
    "/blogs/shift-handover"
  ],
  "Solutions": [
    3862636,
    "A team reviewing production figures",
    "Choosing a solution",
    "Start with the decision you need to make",
    "If dispatch keeps changing the schedule, begin with accepted counts by work order. If service visits interrupt production, begin with running hours and the maintenance calendar.",
    "Choose a second measure that helps explain the first. Pair a production gap with the stop timeline, or compare energy per piece with the quantity of accepted parts in that batch.",
    "Prepare a first shift",
    "/getting-started"
  ],
  "Help Center": [
    3862149,
    "Operators comparing computer displays",
    "Report troubleshooting",
    "Two screens show different counts. What next?",
    "Check that both screens refer to the same machine, work order and shift. Compare the update times. A display refreshed at 14:00 cannot include an inspection decision recorded at 14:05.",
    "If the times agree, check whether one display counts completed cycles while the other counts accepted parts. Save one concrete example, including the time zone and both values, for the support team.",
    "Read the counting guide",
    "/blogs/cycle-counts"
  ],
  "Blogs": [
    2577000,
    "A group reviewing a projected presentation",
    "Reading guide",
    "Bring one question to the next shift meeting",
    "Choose a recent order that finished late. Start with the downtime guide to total minutes lost, then use the material delays article to separate delivery time from the time the machine actually waited.",
    "Finish with the handover checklist. Write down one change to try, who will check the result and which shift will review it.",
    "Start with downtime",
    "/blogs/downtime-review"
  ],
  "Contact Us": [
    2577000,
    "A presentation during a group discussion",
    "Meeting preparation",
    "A focused agenda for your first demo",
    "Pick a job your team knows well. Describe when it starts, what counts as a finished piece and how operators report interruptions. A simplified example is enough.",
    "Ask to follow that job from the operator’s view to the shift summary. Leave time to review how held parts, changeovers and incomplete records should appear in your reports.",
    "Open the enquiry form",
    "#enquiry"
  ],
  "Getting Started": [
    3862636,
    "Shift figures being compared on paper",
    "Pilot review",
    "When should you add another machine?",
    "Repeat the pilot across two comparable shifts. For each one, check that the opening count, accepted quantity and lost minutes can be reconciled with the operator’s log.",
    "If a difference remains unexplained, write down the exact interval and investigate it first. Once the team agrees on the figures, use the same definitions on a second machine and record any differences in its counters.",
    "Review common questions",
    "/help-center"
  ],
  "Site Map": [
    4483609,
    "An open aisle between warehouse shelves",
    "Suggested route",
    "New to machine monitoring?",
    "Start with the pilot checklist to choose a machine. Open the gallery for examples of how operators, planners and maintenance teams use different records.",
    "If you already have a month of downtime figures, go straight to the ROI calculator to compare three recovery scenarios.",
    "Try the calculator",
    "/solutions/roi-calculator"
  ],
  "ROI Calculator": [
    3862628,
    "Team reviewing printed calculations",
    "Worked example",
    "From recovered time to a first-year estimate",
    "Suppose a machine loses 20 hours a month to material delays. Your team estimates that earlier replenishment could recover half of those hours. At ₹2,500 of additional value per hour, that is ₹25,000 per month.",
    "Over twelve months, the recovered value totals ₹3,00,000. With a first-year cost of ₹1,25,000, that leaves ₹1,75,000 in net benefit and a 140% return. This example uses the original INR inputs, independently of any changes above.",
    "Review material delays",
    "/blogs/material-delays"
  ],
  "Privacy Policy": [
    3862153,
    "Laptop and documents arranged on a desk",
    "Before sending",
    "Review the information in your draft",
    "The Contact Us page prepares a message in your email app. Review the destination, remove any details you do not need to share and check attachments before sending.",
    "If you use Copy enquiry or Copy address, the copied text can remain on your device’s clipboard. On a shared device, clear the clipboard and check for saved drafts after use.",
    "View the contact form",
    "/contact-us#enquiry"
  ],
  "Terms & Conditions": [
    443383,
    "Exterior of a glass office building",
    "Using the examples",
    "Reading an illustrative report",
    "The example machine IDs, alert times and order quantities on these pages describe sample workflows. They do not represent live readings from a customer’s factory.",
    "When sharing a calculator report with your team, include the assumptions behind the hours, hourly value and project cost. The scenario comparison changes the recovered hours while keeping the other two inputs fixed.",
    "Explore the calculation",
    "/solutions/roi-calculator"
  ]
}

