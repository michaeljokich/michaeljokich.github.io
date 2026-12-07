// Edit these lists to match your resume exactly.
export type SkillGroup = {
  title: string;
  skills: string[];
};

const skillGroups: SkillGroup[] = [
  { title: 'Embedded', skills: ['ESP32', 'Raspberry Pi', 'C/C++', 'mmWave radar', 'ESP-NOW', 'Relays and actuators'] },
  { title: 'IoT and data', skills: ['MQTT', 'Node-RED', 'InfluxDB'] },
  { title: 'Software', skills: ['TypeScript', 'JavaScript', 'React', 'Vue', 'Python'] },
  { title: 'AI and cloud', skills: ['Google ADK', 'Gemini API', 'Google Search API'] },
  { title: 'Tools', skills: ['Git and GitHub', 'GitHub Actions', 'Vite', 'Vitest', 'ESLint'] },
];

export default skillGroups;
