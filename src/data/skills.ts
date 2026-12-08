// Edit these lists to match your resume exactly.
export type SkillGroup = {
  title: string;
  skills: string[];
};

const skillGroups: SkillGroup[] = [
  { title: 'Embedded', skills: ['C++', 'ESP32', 'Raspberry Pi', 'ProductivityOpen P1AM-200 PLC', 'UART', 'mmWave radar', 'Relays, solenoids and pumps'] },
  { title: 'IoT and data', skills: ['MQTT (Mosquitto)', 'ESP-NOW', 'Node-RED', 'InfluxDB', 'Docker'] },
  { title: 'Control and safety', skills: ['Watchdog timers', 'Fail-safe interlocks', 'Sensor-fallback control', 'PID control'] },
  { title: 'Software', skills: ['TypeScript', 'JavaScript', 'React', 'Vue.js'] },
  { title: 'AI and cloud', skills: ['Google ADK', 'Gemini', 'Supabase'] },
  { title: 'Tools', skills: ['Git and GitHub', 'GitHub Actions', 'Vite', 'Vitest', 'ESLint'] },
];

export default skillGroups;
