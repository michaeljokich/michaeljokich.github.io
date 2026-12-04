const experience = [
  {
    id: 'producefactory',
    role: 'IoT Automation Intern',
    company: 'ProduceFactory',
    location: 'Taylorsville, GA',
    dates: 'May 2025 – Dec 2025',
    points: [
      "Built a dual-ESP32 sensing and actuation system for a veterans' charity event, reading 24GHz mmWave radar over UART and sending low-latency trigger packets over ESP-NOW, with range gating and a cooldown safety state.",
      'Researched system requirements and planned automated indoor microgreens shelving units.',
    ],
  },
  {
    id: 'mycologic',
    role: 'Software Engineering Intern',
    company: 'MycoLogic',
    location: 'Kennesaw, GA',
    dates: 'Nov 2024 – Apr 2025',
    points: [
      'Wrote a multi-tier sensor-failure fallback routine in C++ on a ProductivityOpen P1AM-200 PLC testbed to protect mushroom humidity control against hardware faults.',
      'Programmed automatic failover from closed-loop PID control to an open-loop estimate from outdoor humidity and exhaust fan speed, falling back to a fixed timer if both sensors fail.',
      'Validated fault transitions in code reviews and debugging sessions with the lead developer.',
    ],
  },
  {
    id: 'magmutual',
    role: 'Software Development Intern',
    company: 'MagMutual',
    location: 'Atlanta, GA',
    dates: 'May 2023 – Aug 2023',
    points: [
      'Built the web interface and API integration for a proof-of-concept AI application on an agile intern team.',
    ],
  },
];

export default experience;