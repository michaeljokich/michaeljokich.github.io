export type Project = {
  id: string;
  title: string;
  problem: string;
  tech: string[];
  summary?: string;
  build?: string;
  safety?: string[];
  result?: string;
  image?: string;
  imageAlt?: string;
  gallery?: { src: string; alt: string }[];
  builtLabel?: string;
  built?: string;
  role?: string;
  links?: { label: string; href: string }[];
videos?: { src: string; poster: string; hasAudio?: boolean; caption?: string }[];
};

const projects: Project[] = [
    {
        id: 'irrigation',
        title: 'Rainwater Harvesting Irrigation System',
        problem: 'As a novice gardener with a busy schedule, I kept forgetting to water my backyard garden and never knew what to plant.',
        build: 'An ESP32 controller drives a pump and two solenoid valves, with a Hall-effect flow sensor and a float switch. A Raspberry Pi runs Mosquitto MQTT, Node-RED, InfluxDB and a Vue.js dashboard in Docker for weekly scheduling, weather telemetry and garden zone management.',
        safety: [
        'Relays, inline fuses and flyback diodes protect the low-voltage logic from voltage spikes',
        '70-minute maximum pump runtime cutoff and a hardware watchdog timer',
        'MQTT Last Will and Testament monitoring for a safe shutdown if the network drops',
        'Live weather thresholds block watering during rain or freezing temperatures',
        ],
        result: 'Waters six containers across two zones on a schedule. The pump delivers about one gallon per container on each scheduled day.',
        gallery: [
            { src: '/images/irrigation-build.webp', alt: 'Early build: rain barrel with a controller box and pump hose running to a bucket' },
              { src: '/images/garden-cart-frame.webp', alt: 'Wooden cart frame under construction next to five-gallon buckets' },
              { src: '/images/garden-cart-finished.webp', alt: 'Finished garden cart holding planter buckets in the backyard' },
              { src: '/images/controller-enclosure-pump.webp', alt: 'Controller enclosure and pump on the workbench during development' },
        ],
        videos: [
            { src: '/videos/irrigation-watering-demo.mp4', poster: '/images/irrigation-watering-poster.webp', caption: 'The system watering the garden' },
            { src: '/videos/irrigation-software-demo.mp4', poster: '/images/irrigation-software-poster.webp', caption: 'Software demo: creating a schedule, a planting and a task (2× speed)' },
        ],
        built: 'An automated rainwater harvesting irrigation controller with a full software stack. It waters six containers across two zones on a schedule, adjusting to outdoor weather. A pump delivers about one gallon per container on each scheduled day. I\'m now tuning its software and behavior for growing vegetables.',
        tech: ['ESP32', 'Raspberry Pi', 'MQTT', 'Node-RED', 'InfluxDB', 'Vue'],
        image: '/images/irrigation-system.webp',
        imageAlt: 'Rain barrel and weatherproof controller box feeding drip lines to six planting buckets on a rolling garden cart',
    },
    {
        id: 'mmwave-turret',
        title: 'Remote Operated Paintball Sentry',
        problem: 'A competitive paintball course wanted a live-fire track themed on Medal of Honor missions, which needed a remotely operated target that reacts to people walking through it.',
        build: 'Two ESP32 nodes. One reads 24GHz mmWave radar over UART and sends trigger packets over ESP-NOW; the other drives a relay-controlled solenoid. A handheld touchscreen sets sleep time, shot count and rate of fire.',
        safety: [
        'Fires only while the radar reports a target in range',
        'Each burst is capped at a set shot count and paced at a set rate',
        'A cooldown state after every burst blocks new triggers',
        'The relay starts in the off position at power-up',
        ],
        gallery: [
            { src: '/images/turret-controller.webp', alt: 'Handheld touchscreen controller showing sleep time, shot count and rate of fire settings' },
            { src: '/images/esp32-mmwave-node.webp', alt: 'ESP32 sensor node wired to an mmWave radar module' },
        ],
        videos: [{ src: '/videos/turret-field-test.mp4', poster: '/images/turret-field-test-poster.webp', hasAudio: true }],
        built: 'A two-unit control system. Two ESP32 microcontrollers work together: one reads a live data stream from a mmWave radar sensor to detect movement, and the other drives the solenoid trigger on the paintball gun. The two units talk over long range with ESP-NOW. The whole system runs on two 9V batteries.',
        result: 'The receiver only fires when the radar reports a target in range, so nothing happens when the course is empty. Each burst is capped at a configured shot count and paced at a configured rate of fire. After every burst, the controller enters a cooldown state before it will accept another trigger. Its trigger pulses are sized relative to the shot interval, and the relay starts in the off position at power-up. In live testing, with me walking in front of the radar, the system fired five shots within five seconds, then held a 10-second cooldown before it could fire again.',
        tech: ['ESP32', 'mmWave radar', 'ESP-NOW', 'Solenoid actuator'],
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
        build: 'I designed the multi-agent architecture in Google ADK with one teammate: how the agents coordinate and pass data. Two teammates built the database backend and frontend.',
        result: 'The app checks user claims against trusted sources and against the initial AI response to flag hallucinations.',
        links: [
            { label: 'Code on GitHub', href: 'https://github.com/SP-201-AgenticMA-Green/veritas' },
            { label: 'Watch presentation', href: 'https://www.youtube.com/watch?v=ZQDd689Z5dQ' },
        ],
          image: '/images/veritas-poster.webp',
          imageAlt: 'Veritas web app showing a claim being checked against sources',
          videos: [{ src: '/videos/veritas-demo.mp4', poster: '/images/veritas-poster.webp' }],
    },
];

export default projects;