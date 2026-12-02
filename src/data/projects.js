

const projects = [
    {
        id: 'irrigation',
        title: 'Rainwater Irrigation Controller',
        problem: 'As a novice gardener with a busy schedule, I kept forgetting to water my backyard garden and never knew what to plant.',
        built: 'An automated rainwater harvesting irrigation controller with a full software stack. It waters six containers across two zones on a schedule, adjusting to outdoor weather. A pump delivers about one gallon per container on each scheduled day. I\'m now tuning its software and behavior for growing vegetables.',
        tech: ['ESP32', 'Raspberry Pi', 'MQTT', 'Node-RED', 'InfluxDB', 'Vue'],
    },
    {
        id: 'paintball',
        title: 'Automated Paintball Sentry',
        summary: 'I built an automated sentry from a mmWave sensor and a paintball gun connected to a relay.  ',
        tech: ['ESP32','mmWave radar sensor','ESP-NOW','Relay'],
    },
];

export default projects;