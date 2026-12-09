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
        title: 'Rainwater Harvesting Smart Irrigation Controller',
        problem: 'I wanted my own garden watered from a rainwater barrel without doing it by hand. A simple pump timer is risky, though: it can run the pump dry, water during a storm, or freeze the lines in winter.',
        build: "An ESP32 controller drives a pump and two solenoid valves, with a Hall-effect flow sensor and a float switch watching the tank and the lines. It's protected by relays, inline fuses and flyback diodes. A Raspberry Pi runs Dockerized Mosquitto MQTT, Node-RED, InfluxDB and a Vue.js web app for weekly schedules, weather and garden zones.",
        safety: [
        'The firmware opens the solenoid valves before the pump starts in every watering event',
        'A 70-minute maximum pump runtime, worked out from the emitter flow rates so plants are never overwatered',
        'A hardware watchdog timer, plus MQTT Last Will and Testament messages, shuts the system down safely if the controller hangs or drops off the network',
        'Skips watering when the forecast chance of rain is over a threshold I set, for example 70% rain against a 50% limit',
        'Freeze protection: the pump is blocked in freezing temperatures',
        ],
        result: "I built it over the summer of 2026, and it has watered my garden on its own schedule since October, skipping days when rain is likely. It's a work in progress. Next, I'm improving the web app, refining the weather logic and tracking gallons per planting cycle, and then adding a cloud side to make it an edge-to-cloud system.",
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
        tech: ['C++', 'ESP32', 'Raspberry Pi', 'Docker', 'MQTT (Mosquitto)', 'Node-RED', 'InfluxDB', 'Vue.js', 'Watchdog timers', 'Fail-safe interlocks', 'Relays, solenoids and pumps'],
        image: '/images/irrigation-system.webp',
        imageAlt: 'Rain barrel and weatherproof controller box feeding drip lines to six planting buckets on a rolling garden cart',
    },
    {
        id: 'mmwave-turret',
        title: 'Remote Operated Paintball Sentry',
        problem: 'An automated paintball sentry for a charity event had to fire only at people inside a safe, known range. The trigger also had to stay reliable without a wire between the sensor and the launcher.',
        build: 'Two ESP32 nodes. The sensor node reads distance data from a 24 GHz mmWave radar over UART. It sends only verified trigger packets to the actuator node at the launcher over ESP-NOW, a low-latency peer-to-peer link, so no long cable has to run down the course. A handheld touchscreen sets the shot count, rate of fire and sleep time.',
        safety: [
        'Fires only while the radar reports a target in range',
        'Each burst is capped at a set shot count and paced at a set rate',
        'A cooldown state after every burst blocks new triggers',
        'The relay starts in the off position at power-up',
        'The radar\'s 6 m detection limit keeps the launcher from firing at close range',
        'A target must stay in range for several readings in a row, and the noisy bytes right after power-up are ignored, before a fire message is sent',
        ],
        gallery: [
            { src: '/images/turret-controller.webp', alt: 'Handheld touchscreen controller showing sleep time, shot count and rate of fire settings' },
            { src: '/images/esp32-mmwave-node.webp', alt: 'ESP32 sensor node wired to an mmWave radar module' },
        ],
        videos: [{ src: '/videos/turret-field-test.mp4', poster: '/images/turret-field-test-poster.webp', hasAudio: true }],
        built: 'A two-unit control system. Two ESP32 microcontrollers work together: one reads a live data stream from a mmWave radar sensor to detect movement, and the other drives the solenoid trigger on the paintball gun. The two units talk over long range with ESP-NOW. The whole system runs on two 9V batteries.',
        result: 'The receiver only fires when the radar reports a target in range, so nothing happens when the course is empty. Each burst is capped at a configured shot count and paced at a configured rate of fire. After every burst, the controller enters a cooldown state before it will accept another trigger. Its trigger pulses are sized relative to the shot interval, and the relay starts in the off position at power-up. In live testing, with me walking in front of the radar, the system fired five shots within five seconds, then held a 10-second cooldown before it could fire again. It was used at a live charity event, where the wireless link between the two boards held up reliably. At first the radar\'s byte stream didn\'t match the spec sheet. Distance readings counted down from 3 m to 0 and then restarted. My mentor and I worked through the documentation and the byte-stream math, and found the sensor reads in two 3 m distance gates by design. Since then, I check my assumptions against the documentation before I start changing code.',
        tech: ['C++', 'ESP32', 'ESP-NOW', 'UART', 'mmWave radar', 'Relays, solenoids and pumps', 'Fail-safe interlocks'],
        image: '/images/turret-receiver.webp',
        imageAlt: 'Handheld touchscreen controller with settings for sleep time, shot count and rate of fire',
        
    },
    {
        id: 'senior-project',
        title: 'Multi-Agent Research Verification Framework',
        problem: 'For our senior project, we needed a way to check whether answers to user questions were backed by real sources, instead of trusting a single AI response.',
        role: 'I co-designed the agent architecture with one teammate. We each built our own design on a separate Git branch, and in weekly meetings our 4-person team reviewed each other\'s branches before merging. On my branch I prototyped the full agent set in TypeScript, including a Citer agent that turned sources into formal citations.',
        builtLabel: 'What the team built',
        built: "Agents that query APIs for information from trusted, relevant sources, and a responsive web app that shows each agent's result through the pipeline. The app checks user claims against those sources and against the initial AI model response to detect hallucinations.",
        tech: ['TypeScript', 'React', 'Google ADK', 'Gemini', 'Supabase', 'Git and GitHub'],
        build: "A user's question first gets a plain Gemini answer as a baseline. A Google ADK pipeline then splits the question into 3 sub-questions, and 3 search agents research them in parallel. A Drafter agent writes a structured report, and a Validator agent fact-checks both the report and the baseline answer. Users sign in, and their past questions are saved per session in Supabase.",
        result: "Veritas passed 7 of the 10 requirements in our final test report, including parallel search, the Drafter-to-Validator handoff, session history, and fact-checking that caught injected hallucinations. Hosting, follow-up questions and APA/MLA formatting didn't pass, so it runs locally. The code is public on GitHub.",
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