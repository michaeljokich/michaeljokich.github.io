

const projects = [
    {
        id: 'irrigation',
        title: 'Rainwater Irrigation Controller',
        problem: 'As a novice gardener with a busy schedule, I kept forgetting to water my backyard garden and never knew what to plant.',
        built: 'An automated rainwater harvesting irrigation controller with a full software stack. It waters six containers across two zones on a schedule, adjusting to outdoor weather. A pump delivers about one gallon per container on each scheduled day. I\'m now tuning its software and behavior for growing vegetables.',
        tech: ['ESP32', 'Raspberry Pi', 'MQTT', 'Node-RED', 'InfluxDB', 'Vue'],
    },
    {
        id: 'mmwave-turret',
        title: 'mmWave Sentry Turret',
        summary: 'A two-unit control system where ESP32 microcontrollers read a mmWave radar sensor and drive a solenoid trigger, with safety interlocks on every burst.',
        problem: 'A competitive paintball course wanted a live-fire track themed on Medal of Honor missions, which needed a remotely operated target that reacts to people walking through it.',
        tech: ['ESP32 (x2)', 'mmWave radar', 'ESP-NOW', 'Solenoid actuator'],
    },
];

export default projects;