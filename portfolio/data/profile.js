// Everything about Blaine that is not a project page. Edit here, not in the pages.

export const profile = {
  name: 'Blaine Oania',
  role: 'Robotics engineer',
  location: 'Detroit, Michigan',
  email: 'blaineoania@gmail.com',
  github: 'https://github.com/BlaineKTMO',
  linkedin: 'https://www.linkedin.com/in/blaine-oania',
  dexteris: 'https://dexterisai.com',
  site: 'https://blainektmo.github.io',
};

// One line under the home headline.
export const focus = ['Perception', 'Autonomy', 'Teleoperation'];

export const now = [
  {
    org: 'DexterisAI',
    role: 'Founder',
    text: 'Applied AI and robotics. We add AI to the robots, arms and cameras teams already own.',
    href: 'https://dexterisai.com',
  },
  {
    org: 'Ford Motor Company',
    role: 'Software Research Engineer',
    text: 'Modernizing manufacturing software. Established Ford’s first dedicated manufacturing software engineering team.',
  },
  {
    org: 'Wayne State University',
    role: 'M.S. Robotics, Research Assistant',
    text: 'Robotics and Intelligent Control. Research on AI for surgical assistance with the da Vinci robot at the CARES lab.',
  },
];

export const leadership = [
  { role: 'President', org: 'Warrior Robotics, Wayne State' },
  { role: 'Vice President', org: 'AI/ML Club, Wayne State' },
  { role: 'CTO', org: 'AWS Cloud Club, Wayne State' },
  { role: 'Managing Director', org: 'Rover’s Club, Wayne State' },
];

// slug links to a project page when there is one.
export const hackathons = [
  { year: '2025', event: 'GrizzHacks 7', host: 'Oakland University', project: 'iCare Central', slug: 'icare' },
  { year: '2025', event: 'SpartaHacks X', host: 'Michigan State University', project: 'FedNET.ai', slug: 'fednet' },
  { year: '2025', event: 'WayneHacks 3', host: 'Wayne State University', project: 'OmniVision', slug: 'omnivision' },
  { year: '2024', event: 'HackDearborn 3', host: 'University of Michigan-Dearborn', project: 'SwarmSense', slug: 'swarmsense' },
  {
    year: '2023',
    event: 'HackDearborn 1',
    host: 'University of Michigan-Dearborn',
    project: 'Plan Up.',
  },
];

export const stack = [
  { group: 'Robotics', items: ['ROS 2', 'ROS Noetic', 'Nav stack', 'RViz', 'Unitree G1', 'MATLAB'] },
  { group: 'Perception and AI', items: ['OpenCV', 'PCL', 'PyTorch', 'CUDA', 'CuPy', 'Edge Impulse'] },
  { group: 'Languages', items: ['C++', 'Python', 'TypeScript', 'C#', 'Java', 'C'] },
  { group: 'Platforms', items: ['Linux', 'Docker', 'Jetson', 'AWS', 'GCP', 'Unity'] },
];

// Smaller work: one line each, linked to the code. No years: the repos only record when they were last pushed.
export const archive = [
  { name: 'Tagtronics', text: 'Laser-tag RC cars. An international project between Wayne State and HRW.', lang: 'C++', repo: 'tagtronics' },
  { name: 'Multi-map navigation', text: 'Navigating across several maps with ROS Noetic.', lang: 'C++', repo: 'multi-map-navigation' },
  { name: 'RoboClaw for ROS 2', text: 'ROS 2 driver for RoboClaw motor controllers.', lang: 'Python', repo: 'roboclaw-ros2' },
  { name: 'C++ guide', text: 'A peer-requested guide to learning C++.', lang: 'Guide', repo: 'How-To-Not-Be-Shit-At-CPP' },
  { name: 'Mission client and server', text: 'A REST API that sends goals to a ROS 2 action client.', lang: 'Python', repo: 'mission-client' },
  { name: 'Workshop container', text: 'A Dockerized ROS 2 workspace for club workshops.', lang: 'Docker', repo: 'workshop-container' },
  { name: 'Projects in Python', text: 'Materials for the Projects in Python workshop.', lang: 'Python', repo: 'projects-in-python' },
  { name: 'py-auto-drive', text: 'A policy-gradient network that drives to a goal from laser scans and heading.', lang: 'Python', repo: 'py-auto-drive' },
  { name: 'pybotsim', text: 'A differential-drive robot and LiDAR simulator in pygame.', lang: 'Python', repo: 'pybotsim' },
  { name: 'Wayfinders', text: 'Three takes on reactive movement: subsumption, behavior trees and callbacks.', lang: 'C++', repo: 'subsumption-wayfinder' },
  { name: 'BDI automata', text: 'Robot behavior from the belief-desire-intention model.', lang: 'Python', repo: 'bdi-automata' },
];
