export default {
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
}
