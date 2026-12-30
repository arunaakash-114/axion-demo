export const topicIcons={
  'Getting started':'rocket-takeoff',
  'Understanding reports':'bar-chart-line',
  'Troubleshooting':'tools'
}

export const groups=[
  ['Getting started',[
    ['What information should I collect first?', 'List each machine, controller model, shift pattern and job identifier. Start with machine state, accepted part count and timestamps for stops.'],
    ['Can I include older machines?', 'Check the model, available interfaces and documentation with your equipment supplier. If automatic readings are unavailable, manual shift records can still provide a starting point.'],
    ['How do I check the first report?', 'Compare one complete job with the operator log. Check start time, accepted parts and breaks. Resolve differences before combining shifts.']
  ]],
  ['Understanding reports',[
    ['How do I measure downtime?', 'Add up the minutes when a machine was scheduled to produce but could not run. Count overlapping events only once per machine.'],
    ['Why do cycle counts and part counts differ?', 'A fixture may hold more than one part. Trial cycles, rejected parts and rework also affect totals. Check the job setup before changing the count.'],
    ['How should we report a shift crossing midnight?', 'Agree on a shift identifier and a reporting date. Use the full start and end timestamps to include events after midnight.'],
    ['How do I estimate savings?', 'Multiply recoverable hours by the value of each extra productive hour. Include the costs of implementing and running the project.']
  ]],
  ['Troubleshooting',[
    ['Why does the dashboard show an old reading?', 'Check the last update time and compare it with another machine on the same line. Report the affected machine IDs and timestamps to your site support team.'],
    ['What if a stop has no reason?', 'Leave the cause unclassified until the shift lead can review the event with the operator. Keep the duration in the total.'],
    ['What should I include in a support request?', 'Share the machine identifier, time zone, approximate event time and the expected and observed readings. Remove confidential details from screenshots.']
  ]]
]

export const copy = {
  "title": "Help Center",
  "intro": "Find answers about setup, shift reports and missing readings."
}
