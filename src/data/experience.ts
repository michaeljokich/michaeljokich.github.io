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
    role: 'Embedded Software Mentee (informal)',
    company: 'MycoLogic',
    location: 'Kennesaw, GA',
    dates: 'Nov 2024 – Apr 2025',
    points: [
      'Contributed C++ fixes to a multi-tier sensor-failure fallback routine on a ProductivityOpen P1AM-200 PLC test-bench prototype for mushroom humidity control.',
      'Studied failover from closed-loop PID/threshold control to an open-loop humidity estimate (outdoor humidity and exhaust fan speed), with a fixed timer if both sensors fail.',
      'Took part in code reviews and debugging sessions with the lead developer on fault transitions.',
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