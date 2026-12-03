

const projects = [
    {
        id: 'irrigation',
        title: 'Rainwater Irrigation Controller',
        problem: 'As a novice gardener with a busy schedule, I kept forgetting to water my backyard garden and never knew what to plant.',
        built: 'An automated rainwater harvesting irrigation controller with a full software stack. It waters six containers across two zones on a schedule, adjusting to outdoor weather. A pump delivers about one gallon per container on each scheduled day. I\'m now tuning its software and behavior for growing vegetables.',
        tech: ['ESP32', 'Raspberry Pi', 'MQTT', 'Node-RED', 'InfluxDB', 'Vue'],
        image: '/images/irrigation-system.webp',
        imageAlt: 'Rain barrel and weatherproof controller box feeding drip lines to six planting buckets on a rolling garden cart',
    },
    {
        id: 'mmwave-turret',
        title: 'mmWave Sentry Turret',
        problem: 'A competitive paintball course wanted a live-fire track themed on Medal of Honor missions, which needed a remotely operated target that reacts to people walking through it.',
        built: 'A two-unit control system. Two ESP32 microcontrollers work together: one reads a live data stream from a mmWave radar sensor to detect movement, and the other drives the solenoid trigger on the paintball gun. The two units talk over long range with ESP-NOW. The whole system runs on two 9V batteries.',
        result: 'The receiver only fires when the radar reports a target in range, so nothing happens when the course is empty. Each burst is capped at a configured shot count and paced at a configured rate of fire. After every burst, the controller enters a cooldown state before it will accept another trigger. Its trigger pulses are sized relative to the shot interval, and the relay starts in the off position at power-up. In live testing, with me walking in front of the radar, the system fired five shots within five seconds, then held a 10-second cooldown before it could fire again.',
        tech: ['ESP32 (x2)', 'mmWave radar', 'ESP-NOW', 'Solenoid actuator'],
        image: '/images/turret-receiver.webp',
        imageAlt: 'Handheld touchscreen controller with settings for sleep time, shot count and rate of fire',
    },
    {
        id: 'senior-project',
        title: 'Multi-Agent Research Verification Framework',
        problem: 'Students who use AI research tools can receive unverified claims. We needed a framework where agents check information before it reaches the user, and cross-reference it against trusted sources.',
        role: "I designed the multi-agent architecture in Google's Agent Development Kit (ADK), working out how the agents coordinate tasks and pass data between one another. A teammate and I shared this design, and two teammates built the database backend and frontend.",
        builtLabel: 'What the team built',
        built: "Agents that query APIs for information from trusted, relevant sources, and a responsive web app that shows each agent's result through the pipeline. The app checks user claims against those sources and against the initial AI model response to detect hallucinations.",
        tech: ['Google ADK', 'TypeScript','Google Search API'],
    },
];

export default projects;