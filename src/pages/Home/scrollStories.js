export const quality = {
  id: 'quality',
  label: 'Production quality',
  frames: [
    {
      photo: 3862632, metric: '500', unit: 'completed parts',
      title: 'Start with the batch count',
      text: 'A CNC cell finishes 500 parts. Before reporting output, check how many passed inspection without extra work.',
    },
    {
      photo: 2760241, metric: '15', unit: 'parts held for rework',
      title: 'Separate rework from scrap',
      text: 'Inspection flags 15 parts for rework and rejects 5 as scrap. Keep the two counts separate so the next shift knows what can still be recovered.',
    },
    {
      photo: 3862636, metric: '96%', unit: 'first-pass yield',
      title: 'Count what passed first time',
      text: '480 of 500 parts passed on the first attempt. Group the other 20 by defect and check which issue affected the most parts.',
    },
  ],
}

export const energy = {
  id: 'energy',
  label: 'Energy efficiency',
  frames: [
    {
      photo: 257736, metric: '240', unit: 'kWh consumed',
      title: 'Measure one production run',
      text: 'The machine meter rises from 8,120 to 8,360 kWh during a job. Use the same start and end times for the production count.',
    },
    {
      photo: 236722, metric: '36', unit: 'kWh during idle time',
      title: 'Find the gaps between cycles',
      text: 'The machine used 15% of the run’s energy while idle. Compare those intervals with setup notes and material delays.',
    },
    {
      photo: 3862132, metric: '0.50', unit: 'kWh per accepted part',
      title: 'Compare the next batch',
      text: 'Divide 240 kWh by 480 accepted parts. Use that baseline to check whether shorter waits reduce energy per part on the next run of the same job.',
    },
  ],
}
