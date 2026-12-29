export const posts = [
  {
    "url": "/blogs/shift-handover",
    "addedAt": "2026-12-28T15:34:00+05:30",
    "related": [
      1,
      3
    ],
    "category": "Shift management",
    "title": "Write a handover the next shift can use",
    "photos": [
      3862618,
      1108101,
      3862627,
      4483613,
      3862628
    ],
    "intro": "A count of 480 means little if the next operator cannot tell how many pieces passed inspection. Give the incoming shift a starting point they can verify.",
    "sections": [
      [
        "Start with the last confirmed count",
        "A useful handover answers a specific question. If the next operator starts another batch right now, how many parts should they make? Begin with the work order, part number, machine and time of the last update. Then separate accepted pieces from those awaiting inspection and those already rejected.",
        "Imagine an order for 500 parts. The outgoing shift reports 468 accepted pieces and another 12 on hold. The confirmed gap is 32, but making all 32 immediately could leave the team with extra stock. If all 12 held pieces pass, only 20 remain."
      ],
      [
        "Give every open issue an owner",
        "“Inspection pending” tells the next operator very little. A more useful entry reads “Maya will check the 12 pieces in tray B by 15:30 and update the accepted count on order 417.” The incoming lead knows where to look and when to follow up.",
        "Keep completed work separate from open actions. When inspection finishes, record the result beside the original entry. If nine pieces pass, the accepted count rises to 477 and the remaining quantity becomes 23."
      ],
      [
        "Read the note back together",
        "Ask the incoming operator to describe the next action using only the handover note. A question about which tray, which revision or which count to trust points to a missing field. Add that detail while both people are available.",
        "After a week, look at the questions that still interrupt the first few minutes of each shift. Keep the fields that resolve those questions and remove duplicated entries."
      ],
      [
        "Write down what changed after the count",
        "A handover can go stale between the last count and the shift meeting. Put a time beside each figure and reserve a final line for late changes. If inspection releases a tray at 15:28, the person doing the handover can update a single entry without rewriting the whole report.",
        "Keep the earlier reading visible when it explains a decision. If the planner reduced the next run after inspection released nine pieces, the note should connect that decision to the revised quantity."
      ],
      [
        "Test the handover on the next shift",
        "Ask the next lead to find three things without calling the previous shift. How many parts still need to be made? Which tray is waiting for a decision? Who will update the order? A missing answer gives the team a specific field to improve.",
        "Try the revised format on five handovers. Count how often the incoming team has to call back for clarification. If the same question returns, replace a free-text note with a short prompt that names the missing detail."
      ]
    ],
    "checklist": [
      "Identify the job, machine and time of the count.",
      "Separate accepted, held and rejected quantities.",
      "Name the person responsible for each open item and the next check time."
    ]
  },
  {
    "url": "/blogs/cycle-counts",
    "addedAt": "2026-12-21T10:15:00+05:30",
    "related": [
      0,
      5
    ],
    "category": "Production",
    "title": "Why the cycle counter can mislead you",
    "photos": [
      256297,
      1108101,
      3846554,
      3862638,
      3862636
    ],
    "intro": "A counter can show 100 completed cycles while only 184 good pieces reach the next operation. Here is how to reconcile a two-part fixture with the inspection record.",
    "sections": [
      [
        "Work out what the counter measures",
        "Before using a counter for a shift report, observe one ordinary production cycle with the operator. Note when the value changes, how many positions are loaded and how many pieces leave the fixture. Check whether setup cycles appear in the same total.",
        "Write the starting and ending readings next to the job identifier. When the same machine runs several jobs, record a boundary at each changeover. One multiplier for the whole shift can distort the result when fixture capacity changes."
      ],
      [
        "Reconcile a two-part fixture",
        "Suppose the counter advances from 820 to 920. That gives 100 cycles. Five were empty trials, leaving 95 loaded cycles. With two occupied positions on every loaded cycle, the machine produced 190 pieces. Six failed inspection, so 184 pieces were accepted.",
        "Now suppose three of the loaded cycles ran with only one position occupied. Subtract those three empty positions from 190 before applying the inspection result. With the same six rejects, the accepted total falls to 181."
      ],
      [
        "Handle rework without double counting",
        "A rejected piece may return to the machine and trigger another cycle. Keep its original identity in the job record so a second pass does not appear as a new piece. Update its status when inspection releases it.",
        "Check the result against the physical transfer to the next operation. If the figures disagree, start with a short time window and look for trial runs, partial loads or parts still in inspection."
      ],
      [
        "Follow one tray through inspection",
        "Choose a tray that stays together from machining through inspection. Give it a temporary identifier in the shift log. Record the number of loaded positions, the number of parts unloaded and the number accepted. Leave pending pieces in their own column until someone confirms their status.",
        "For example, a tray containing 24 pieces might have 20 accepted, one rejected and three still waiting. All 24 pieces are accounted for, but only 20 belong in the released total. If the three pass tomorrow, update the tray record before adding them to a dispatch list."
      ],
      [
        "Set a rule for jobs across shifts",
        "Some teams measure activity by the shift in which the machine ran. Others report finished goods when inspection releases them. Both figures are useful, but they answer different questions. Give each report a name and record both timestamps.",
        "At the end of a pilot, ask production and quality to reconcile one order independently. If the totals differ, check the time window, fixture loading and treatment of held parts before changing the counter settings."
      ]
    ],
    "checklist": [
      "Confirm what advances the counter.",
      "Record empty cycles and partially loaded fixtures.",
      "Reconcile accepted pieces with the transfer record."
    ]
  },
  {
    "url": "/blogs/service-dates",
    "addedAt": "2026-12-14T14:40:00+05:30",
    "related": [
      4,
      0
    ],
    "category": "Service planning",
    "title": "Turn running hours into a service date",
    "photos": [
      1108101,
      2760243,
      3862618,
      3862628,
      3862638
    ],
    "intro": "The same 60 remaining machine hours can mean three days or more than a week. Translate the meter reading into a calendar window using the actual production plan.",
    "sections": [
      [
        "Find the remaining hours",
        "Start with the recorded meter reading at the last completed service. Check which hour counter the equipment documentation uses. A machine may report several types of time, and mixing readings makes the estimate unreliable.",
        "For this example, assume the documented interval is 500 running hours and the previous service took place at 1,200 hours. The next threshold is 1,700. A current reading of 1,640 leaves 60 running hours. Use the actual equipment requirements for your own schedule."
      ],
      [
        "Count forward through the job plan",
        "At eight running hours per working day, the threshold falls halfway through the eighth day. At 20 hours per day, it arrives at the end of day three. The difference matters when a second shift is added at short notice.",
        "For uneven schedules, subtract each planned day in turn. A Monday forecast of 12 hours, Tuesday of 16 and Wednesday of 10 uses 38 hours. That leaves 22 hours for Thursday onward. Account for days with no planned production."
      ],
      [
        "Keep the forecast current",
        "Record the forecast next to the meter reading and its timestamp. Share the expected window with the production planner and the person coordinating service so both are working from the same assumptions.",
        "When a rush order changes the loading plan, replace completed days with actual readings and recalculate the remaining time. After service, record the completion reading so the next forecast starts from a known point."
      ],
      [
        "Plan for a change in workload",
        "A service forecast is only as current as the job plan behind it. Suppose a machine has 36 operating hours remaining. At six hours a day it reaches the threshold after six working days. A new order that doubles daily use moves that point to the third day.",
        "For each planned service, keep a space for the next meter check. Agree who will review the reading when production adds overtime, moves a job or changes the shift pattern. Use the interval and conditions specified for the equipment."
      ],
      [
        "Close the service record",
        "After the work is complete, capture the date, meter reading, work order and any follow-up actions. If a counter changed during the work, make that change explicit so the next planner understands why the number differs from the previous reading.",
        "Review the last few forecasts against actual running hours. A repeated difference may come from counting an entire staffed shift as running time. Use the observed operating pattern to refine the next estimate."
      ]
    ],
    "checklist": [
      "Confirm the applicable service interval and counter.",
      "Subtract planned running hours day by day.",
      "Revisit the estimate whenever shift loading changes."
    ]
  },
  {
    "url": "/blogs/material-delays",
    "addedAt": "2026-12-07T09:20:00+05:30",
    "related": [
      4,
      1
    ],
    "category": "Materials",
    "title": "Look upstream when machines wait",
    "photos": [
      4483610,
      1267338,
      209251,
      4483775,
      4483609
    ],
    "intro": "A machine waiting for stock gives you one visible symptom. Four timestamps reveal whether to review replenishment, delivery or the return to production.",
    "sections": [
      [
        "Follow one order from request to restart",
        "Choose one material type and one work center. Record when the operator requested the next kit, when the current stock ran out, when the replacement arrived and when production resumed. Use the same clock for all four entries.",
        "The interval between request and delivery measures replenishment time. The interval between running out and restarting measures lost production. These periods can overlap, so adding them together inflates the loss."
      ],
      [
        "Separate delivery time from lost time",
        "Imagine a request at 09:40. The machine continues running until 10:00. The replacement kit arrives at 10:12 and production resumes at 10:18. The delivery took 32 minutes, but the machine lost 18 minutes.",
        "Of those 18 minutes, 12 were spent waiting for the kit and six elapsed after it arrived. Ask the operator what happened during those six minutes. A location mismatch or a missing document calls for a different response from a delayed delivery."
      ],
      [
        "Test a change on comparable jobs",
        "If several deliveries consistently take around half an hour, review whether the current request point gives the materials team enough notice. Try an earlier request on one product family and record the same timestamps again.",
        "Compare minutes lost per delivery before and after the trial. Check whether the earlier request also increased the number of kits waiting beside the line. Include both results in the review."
      ],
      [
        "Check where the queue builds up",
        "One request can pass through picking, staging and transport. For a short review, add the time the kit became ready for collection. If it was ready ten minutes before the machine stopped, a faster picking process would have little effect on that particular delay.",
        "Walk the route with the materials team. Look for places where a kit is physically available but its location or job number is unclear. Record the location where the receiving operator expects to find it."
      ],
      [
        "Compare like-for-like deliveries",
        "A week with more orders can produce more delay minutes even when each delivery improves. Divide the total minutes lost by the number of deliveries to make the comparison clearer. Include deliveries that arrived on time.",
        "For example, 60 lost minutes across 15 deliveries equals four minutes per delivery. The next week, 72 minutes across 24 deliveries equals three. The total rose, yet the average delay fell. Check both measures when deciding whether to extend the trial."
      ]
    ],
    "checklist": [
      "Capture request, stockout, arrival and restart times.",
      "Separate time without stock from time after delivery.",
      "Track waiting inventory alongside lost production minutes."
    ]
  },
  {
    "url": "/blogs/downtime-review",
    "addedAt": "2026-11-30T16:45:00+05:30",
    "related": [
      3,
      2
    ],
    "category": "Maintenance",
    "title": "Where to start with downtime",
    "photos": [
      2760243,
      256297,
      3862627,
      3862149,
      4483613
    ],
    "intro": "The longest breakdown can dominate a shift meeting. Adding up repeated short stops can reveal a larger opportunity hiding in the log.",
    "sections": [
      [
        "Agree on the production window",
        "Mark the periods when the line was scheduled to produce. Keep planned breaks and planned maintenance visible on the timeline so reviewers can explain gaps. For each unexpected stop, record a start time, end time and the best available reason.",
        "Use a short list of causes that operators can distinguish consistently. If a cause is unknown, flag it for review. A guessed reason can send the next investigation to the wrong team."
      ],
      [
        "Rank causes by total minutes",
        "Consider a shift with one 25-minute fault, seven five-minute material waits and three four-minute inspection holds. The total is 72 minutes. Material waits account for 35 minutes, nearly half of the recorded loss.",
        "Check for overlapping events before adding them. If a fault lasts from 11:00 to 11:15 and a material delay covers 11:10 to 11:20 on the same stopped machine, the combined interruption is 20 minutes. Keep both observations in the notes."
      ],
      [
        "Give the review a specific outcome",
        "Pick one recurring cause and ask the operator to walk through a recent example. In this case, compare material request times with the last available kit. Assign someone to test an earlier replenishment signal on the next comparable shift.",
        "At the follow-up, compare the number of waits and the minutes lost per scheduled production hour. Looking at both figures helps distinguish fewer interruptions from faster recovery."
      ],
      [
        "Separate the symptom from the cause",
        "A stopped line can carry several labels depending on who recorded the event. An operator may write “waiting,” while a planner records “tooling.” Preserve both notes and ask what was missing at the moment production could have resumed.",
        "Use the answer to agree on one reporting category and a separate observation. This keeps the minutes in one place without losing useful context. Revisit unknown causes at the end of the shift while the people involved are available."
      ],
      [
        "Check whether the change lasted",
        "Choose a comparable week and measure lost minutes per scheduled hour. A line with 90 minutes of stops over 30 scheduled hours lost three minutes per hour. A later week with 80 minutes over 20 hours lost four minutes per hour.",
        "The shorter week looks better in total minutes but worse once the schedule is considered. Put both the total and the rate in the review and note any change in product mix before assigning the next action."
      ]
    ],
    "checklist": [
      "Define when production was expected.",
      "Merge overlapping time intervals for the same machine.",
      "Choose one action, one owner and a date to compare results."
    ]
  },
  {
    "url": "/blogs/energy-per-part",
    "addedAt": "2026-11-23T11:30:00+05:30",
    "related": [
      1,
      4
    ],
    "category": "Energy",
    "title": "Compare energy per part",
    "photos": [
      236722,
      257736,
      257700,
      3862636,
      3862153
    ],
    "intro": "A batch can use less electricity overall and still consume more energy per accepted part. Compare two runs with a consistent meter boundary and production count.",
    "sections": [
      [
        "Match the meter to the job",
        "Identify the equipment included in the meter reading. A shared meter may include several machines, extraction equipment and lighting. Record that boundary with the job so the next comparison covers the same equipment.",
        "Take opening and closing readings in kilowatt-hours over the production period. Use accepted parts from that same window. If inspection is still open, mark the figure as provisional and update it when the final count is available."
      ],
      [
        "Compare two example batches",
        "Batch A starts at 12,400 kWh and ends at 12,760 kWh. It uses 360 kWh for 180 accepted parts, or 2.0 kWh per part. Batch B uses 330 kWh for 150 accepted parts, or 2.2 kWh per part.",
        "Batch B used 30 kWh less overall, yet its energy per accepted part was 10% higher. Before drawing conclusions, check whether the material, cycle settings, warm-up time and inspection criteria were comparable."
      ],
      [
        "Look for the source of the difference",
        "Place the job timeline next to the meter readings. Check for long gaps between batches, changes in rejected quantity or other equipment operating on the shared meter. Each can change the ratio without a change in the machine itself.",
        "If a period produced no accepted parts, record its consumption separately. Dividing by zero gives no useful per-part figure. Keep those periods visible so idle consumption remains part of the wider review."
      ],
      [
        "Account for the gaps between batches",
        "A meter can keep advancing while a machine waits for tools or inspection. Mark the start and end of the gap and record the energy used during it. Decide whether that interval belongs to a batch or to a separate idle period, then keep the same convention for future comparisons.",
        "For example, a 12 kWh gap between two orders should appear once in the shift total. If the energy is already included in the first order’s closing reading, adding it again as idle energy would overstate consumption."
      ],
      [
        "Build a weekly comparison",
        "Keep one row per run with the job ID, meter boundary, accepted count and total energy. To calculate a combined figure, add all the energy readings and divide by the total accepted pieces. A simple average of the individual ratios gives a small run the same weight as a large one.",
        "Using the two example batches, 690 kWh divided by 330 parts gives about 2.09 kWh per accepted part. Keep the individual jobs visible beside that figure so a change in batch size does not hide a process issue."
      ]
    ],
    "checklist": [
      "Use the same equipment boundary for both runs.",
      "Divide the change in kWh by accepted quantity.",
      "Review idle periods, batch size and rejects before acting."
    ]
  }
]
