// Project pages. Each entry becomes /projects/<slug>.
//
// Hero:     headline (one short claim), sub (one line), stats (joined with middle dots), cta (main button).
// figures:  large-number stat cards. Only figures that appear in the repo, its README or Notion. No guesses.
// sections: { id, label, title, text (2-3 sentences), figure? }.
//           figure: { type: 'steps', steps } or { type: 'video' | 'image', src, poster?, alt, caption, ratio? ('w / h') }.
// year:     leave out when it isn't on record.
//
// Media hook: put files in public/media/<slug>/ and set
//   hero: { type: 'video', src, poster, alt } | { type: 'image', src, alt } | { type: 'youtube', id, poster, title }
//   card: the same shape, for the project card on the home and work pages.
// Without hero or card, the page uses a compact title band and the card is text only.

export const projects = [
  {
    slug: 'omnivision',
    name: 'OmniVision',
    context: 'WayneHacks 3',
    year: '2025',
    summary: 'A 360° camera and a 3D LiDAR, fused into textured point clouds and played back in VR.',
    tags: ['ROS 2', 'CUDA', 'OpenCV', 'Unity'],
    card: {
      type: 'video',
      src: '/media/omnivision/cloud.mp4',
      poster: '/media/omnivision/cloud.jpg',
      alt: 'RViz showing a 360° camera frame beside the fused LiDAR point cloud',
    },
    headline: 'Full surround depth from two sensors.',
    sub: 'A ROS 2 package that fuses a 360° camera with a 3D LiDAR.',
    stats: ['1 camera', '1 LiDAR', '360° coverage', '20x faster with CUDA'],
    cta: { label: 'View the code', href: 'https://github.com/BlaineKTMO/omnivision' },
    hero: {
      type: 'youtube',
      id: '8Lp-LuREHg8',
      poster: '/media/omnivision/video.jpg',
      title: 'OmniVision demo video',
    },
    figures: [
      { value: '20x', caption: 'Faster processing with CUDA acceleration.' },
      { value: '32', caption: 'LiDAR layers after median interpolation, up from 16.' },
      { value: '2', caption: 'Sensors for full surround depth.' },
      { value: '4', caption: 'Engineering students on the team.' },
    ],
    sections: [
      {
        id: 'problem',
        label: 'Problem',
        title: 'Lane detection needs depth on every side.',
        text: 'OmniVision started as full-coverage lane detection. Surround vision usually takes several cameras, and they still give no depth. We wanted both from as few sensors as possible.',
      },
      {
        id: 'fusion',
        label: 'Fusion',
        title: 'Every LiDAR point takes its color from the camera.',
        text: 'Each point from the Velodyne VLP-16 is projected into the Insta360 X4’s equirectangular frame. The result is a textured point cloud and a depth map.',
        figure: {
          type: 'video',
          src: '/media/omnivision/overlay.mp4',
          poster: '/media/omnivision/overlay.jpg',
          ratio: '480 / 234',
          alt: 'LiDAR points overlaid on a 360° camera frame as the robot moves through a lab',
          caption: 'LiDAR returns projected onto the 360° frame while the robot moves.',
        },
      },
      {
        id: 'pipeline',
        label: 'Pipeline',
        title: 'Five steps from sensors to headset.',
        text: 'Point clouds and depth maps are only computed when a topic has subscribers. The robot does the work only when someone is watching.',
        figure: {
          type: 'steps',
          steps: [
            { name: 'Capture', text: 'The Insta360 X4 and Velodyne VLP-16 record together.' },
            { name: 'Stream', text: 'Both feeds stream over the LAN to the GPU machine.' },
            { name: 'Fuse', text: 'OpenCV projection, accelerated with CUDA and CuPy.' },
            { name: 'Enhance', text: 'Median interpolation raises the LiDAR to 32 layers.' },
            { name: 'View', text: 'A Unity skybox puts you in the robot’s seat on a Meta Quest.' },
          ],
        },
      },
      {
        id: 'lanes',
        label: 'Depth in use',
        title: 'Lanes, placed in three dimensions.',
        text: 'An HSV filter finds the lane lines in the 360° image. The fused depth places them in the world around the robot.',
        figure: {
          type: 'image',
          src: '/media/omnivision/lanes.jpg',
          ratio: '1600 / 816',
          alt: 'RViz with the 360° image, the segmented lane lines, and the LiDAR cloud with the lanes plotted',
          caption: 'Left: the 360° frame and the segmented lanes. Right: the lanes in the LiDAR cloud.',
        },
      },
    ],
    specs: [
      ['Sensors', 'Insta360 X4 360° camera, Velodyne VLP-16 LiDAR'],
      ['Software', 'ROS 2 Humble, OpenCV, PCL, CUDA 11.5, CuPy'],
      ['Visualization', 'Unity 2022, Meta Quest'],
      ['Languages', 'Python, C++, C#'],
      ['Team', 'Four engineering students, Wayne State University'],
      ['Built at', 'WayneHacks 3, 2025'],
    ],
    install: [
      'git clone https://github.com/BlaineKTMO/omnivision.git ~/ros2_ws/src/omnivision',
      'cd ~/ros2_ws && colcon build --symlink-install',
      'source install/setup.bash',
      'ros2 launch omnivision bringup.launch.py',
    ],
    links: [
      { label: 'Code', href: 'https://github.com/BlaineKTMO/omnivision' },
      { label: 'Hackathon repo', href: 'https://github.com/BlaineKTMO/WayneHacks3' },
      { label: 'Devpost', href: 'https://devpost.com/software/immersive-visual-fusion' },
      { label: 'Video', href: 'https://www.youtube.com/watch?v=8Lp-LuREHg8' },
    ],
  },
  {
    slug: 'g1-teleop',
    name: 'Humanoid teleoperation',
    context: 'DexterisAI',
    summary: 'Unitree G1 teleoperation from VR or a browser, plus an RL pipeline checked on the real robot.',
    tags: ['Unitree G1', 'Meta Quest', 'Reinforcement learning', 'Sim-to-real'],
    headline: 'A humanoid, ready for the stage.',
    sub: 'Teleoperation and a learning pipeline for a Unitree G1, built for a Detroit venture studio.',
    stats: ['Unitree G1', 'VR and browser control', '3 months to the first demo'],
    cta: { label: 'Visit DexterisAI', href: 'https://dexterisai.com' },
    figures: [{ value: '3', unit: 'months', caption: 'From kickoff to the first production demo.' }],
    sections: [
      {
        id: 'problem',
        label: 'Problem',
        title: 'Out of the box, it couldn’t perform.',
        text: 'The studio bought a G1 to show at demos and conferences. It couldn’t be controlled reliably enough to put in front of an audience.',
      },
      {
        id: 'built',
        label: 'What we built',
        title: 'Three pieces, one robot.',
        text: 'Teleoperation runs the robot live today. The learning pipeline lets it pick up manipulation skills.',
        figure: {
          type: 'steps',
          steps: [
            { name: 'Teleoperation', text: 'Real-time control from a Meta Quest headset or a web browser.' },
            { name: 'RL pipeline', text: 'Manipulation skills trained with reinforcement learning in simulation.' },
            { name: 'Sim-to-real', text: 'Policies checked on the physical robot, not only in simulation.' },
          ],
        },
      },
      {
        id: 'result',
        label: 'Result',
        title: 'On stage three months after kickoff.',
        text: 'The first production demo ran three months after kickoff. The robot is now operable for the studio’s demos and conferences.',
      },
    ],
    specs: [
      ['Platform', 'Unitree G1 humanoid'],
      ['Control', 'Meta Quest headset, web browser'],
      ['Learning', 'Reinforcement learning in simulation, sim-to-real transfer'],
      ['Client', 'A Detroit venture studio'],
      ['Timeline', 'Three months to the first production demo'],
    ],
    links: [{ label: 'DexterisAI', href: 'https://dexterisai.com' }],
  },
  {
    slug: 'swarmsense',
    name: 'SwarmSense',
    context: 'HackDearborn 3',
    year: '2024',
    summary: 'Connected robots that pool LiDAR, stereo depth and audio so none of them drives blind.',
    tags: ['ROS 2', 'Jetson Nano', 'LiDAR', 'RealSense'],
    headline: 'Robots that share what they sense.',
    sub: 'Multi-modal sensor fusion and distributed control for a swarm of connected vehicles.',
    stats: ['LiDAR', 'Stereo depth', 'Audio', 'ROS 2'],
    cta: {
      label: 'Read the Devpost',
      href: 'https://devpost.com/software/swarmsense-connected-intelligence-for-connected-vehicles',
    },
    sections: [
      {
        id: 'idea',
        label: 'Idea',
        title: 'One robot sees the corner. The swarm knows.',
        text: 'The idea comes from natural swarms. Each vehicle shares what it perceives, so the group sees past obstacles that block any single vehicle.',
      },
      {
        id: 'pipeline',
        label: 'Pipeline',
        title: 'Sense, share, then act.',
        text: 'Each robot runs its own perception. It then publishes what it finds to the rest of the fleet.',
        figure: {
          type: 'steps',
          steps: [
            { name: 'Sense', text: 'LiDAR, RealSense stereo cameras and microphones on each robot.' },
            { name: 'Listen', text: 'Audio processing detects emergency vehicles and locates them.' },
            { name: 'Share', text: 'Detections move between robots over ROS 2.' },
            { name: 'Act', text: 'Distributed control adjusts every robot’s path.' },
          ],
        },
      },
      {
        id: 'event',
        label: 'At the event',
        title: 'Ported and shipped during the hackathon.',
        text: 'We moved the software to ROS 2 during the event. When data transfer failed, we found other ways to move it. The models ended up running on a Jetson Nano.',
      },
    ],
    specs: [
      ['Robots', 'Raspberry Pi and OpenCR mobile robots'],
      ['Sensors', 'LiDAR, Intel RealSense stereo cameras, microphones'],
      ['Compute', 'Jetson Nano'],
      ['Software', 'ROS 2, OpenCV, Edge Impulse, MATLAB'],
      ['Languages', 'Python, C++'],
      ['Built at', 'HackDearborn 3, University of Michigan-Dearborn, 2024'],
    ],
    links: [
      { label: 'Devpost', href: 'https://devpost.com/software/swarmsense-connected-intelligence-for-connected-vehicles' },
      { label: 'Code', href: 'https://github.com/BlaineKTMO/HackDearborn24' },
    ],
  },
  {
    slug: 'icare',
    name: 'iCare Central',
    context: 'GrizzHacks 7',
    year: '2025',
    summary: 'A wheelchair steered by eye tracking, with camera-based vitals and a caregiver dashboard.',
    tags: ['Eye tracking', 'OpenCV', 'C++', 'React'],
    headline: 'A wheelchair you steer with your eyes.',
    sub: 'Eye-tracking navigation and health monitoring, with a dashboard for caregivers.',
    stats: ['Eye tracking', 'Camera heart-rate variability', 'IMU stability monitoring'],
    cta: { label: 'View the code', href: 'https://github.com/BlaineKTMO/icare-central' },
    figures: [{ value: '7', caption: 'Components in one system, from eye tracking to the caregiver app.' }],
    sections: [
      {
        id: 'why',
        label: 'Why',
        title: 'Independence for the rider, peace of mind for the caregiver.',
        text: 'For some people with limited mobility, a joystick isn’t an option. iCare puts navigation and health monitoring in one system.',
      },
      {
        id: 'system',
        label: 'System',
        title: 'Small services, one dashboard.',
        text: 'Each component runs on its own and reports to a shared backend. A caregiver can follow along from anywhere.',
        figure: {
          type: 'steps',
          steps: [
            { name: 'Gaze', text: 'AI eye tracking turns where the rider looks into drive commands.' },
            { name: 'Navigate', text: 'A C++ navigation service drives the chair.' },
            { name: 'Monitor', text: 'Camera-based heart-rate variability and IMU data run alongside.' },
            { name: 'Report', text: 'MongoDB and a caregiver app show status and raise alerts.' },
          ],
        },
      },
    ],
    specs: [
      ['Input', 'AI eye tracking'],
      ['Monitoring', 'Camera-based heart-rate variability, IMU'],
      ['Software', 'C++, Python, OpenCV, TensorFlow.js'],
      ['Apps', 'React caregiver app, patient health system, Node.js, MongoDB'],
      ['Built at', 'GrizzHacks 7, Oakland University, 2025'],
    ],
    links: [
      { label: 'Code', href: 'https://github.com/BlaineKTMO/icare-central' },
      { label: 'Navigation', href: 'https://github.com/BlaineKTMO/icare-nav' },
      { label: 'Gaze detection', href: 'https://github.com/BlaineKTMO/gaze-detection' },
    ],
  },
  {
    slug: 'karina',
    name: 'Karina navigation',
    context: 'Wayne State Robotics Club',
    summary: 'A reactive navigation stack for an autonomous lane-following, obstacle-avoiding robot.',
    tags: ['ROS', 'C++', 'DWA', 'Costmaps'],
    headline: 'Stay in the lane. Avoid the obstacles.',
    sub: 'A reactive navigation stack for the Wayne State Robotics Club’s Karina robot.',
    stats: ['ROS', 'C++', 'PID and DWA control'],
    cta: { label: 'View the code', href: 'https://github.com/BlaineKTMO/Karina-Navigation' },
    figures: [
      { value: '2', caption: 'Controllers: PID when a path exists, DWA when it doesn’t.' },
      { value: '2', caption: 'Stages in the Wayfinder trajectory controller.' },
    ],
    sections: [
      {
        id: 'design',
        label: 'Design',
        title: 'Two jobs, kept apart.',
        text: 'Earlier versions were too rigid, so this stack is built bottom-up to react. Navigation splits into trajectory control and velocity control, and each can change without touching the other.',
        figure: {
          type: 'steps',
          steps: [
            { name: 'Waypoints', text: 'Vector Field Histogram and lane following each propose a local waypoint.' },
            { name: 'Wayfinder', text: 'Builds a path if it can. If not, the lane-following waypoint wins.' },
            { name: 'Control', text: 'PID follows a good path closely. DWA takes over when there isn’t one.' },
            { name: 'Agent', text: 'Watches the costmap and sensors, and reverses away from a collision.' },
          ],
        },
      },
      {
        id: 'parts',
        label: 'Parts',
        title: 'Built as small packages.',
        text: 'The costmap, DWA planner, PID controller and simulator each live in their own repository. Karina_sim connects the stack to simulation.',
      },
    ],
    specs: [
      ['Robot', 'Karina, Wayne State Robotics Club'],
      ['Software', 'ROS, costmap_2d, C++'],
      ['Planning', 'Vector Field Histogram, lane following, PID, Dynamic Window Approach'],
      ['Packages', 'composite-costmap, modified-dwa, ros-pid-controller, Karina_sim'],
    ],
    links: [
      { label: 'Code', href: 'https://github.com/BlaineKTMO/Karina-Navigation' },
      { label: 'Simulator', href: 'https://github.com/BlaineKTMO/Karina_sim' },
      { label: 'Composite costmap', href: 'https://github.com/BlaineKTMO/composite-costmap' },
      { label: 'PID controller', href: 'https://github.com/BlaineKTMO/ros-pid-controller' },
    ],
  },
  {
    slug: 'tic-tac-toe',
    name: 'Tic-tac-toe robot',
    context: 'Custom robot arm',
    summary: 'A custom robot arm that plays tic-tac-toe, with a web game server and ROS 2 in between.',
    tags: ['ROS 2', 'MATLAB', 'Flask', 'Kinematics'],
    headline: 'A robot arm you can’t beat at tic-tac-toe.',
    sub: 'Board detection, kinematics and a web game server, tied together with ROS 2.',
    stats: ['Flask', 'SQLite', 'ROS 2', 'MATLAB'],
    cta: { label: 'View the code', href: 'https://github.com/BlaineKTMO/web-tic-tac-toe' },
    sections: [
      {
        id: 'move',
        label: 'How a move happens',
        title: 'From a click to a mark on the board.',
        text: 'The game lives in a small web server. ROS 2 carries each move to the arm.',
        figure: {
          type: 'steps',
          steps: [
            { name: 'Play', text: 'You move in the browser. Flask stores the game in SQLite.' },
            { name: 'Decide', text: 'The server picks a reply with unbeatable game logic.' },
            { name: 'Send', text: 'ROS 2 nodes pass the move to the arm.' },
            { name: 'Draw', text: 'MATLAB control moves the custom arm to the square.' },
          ],
        },
      },
    ],
    specs: [
      ['Robot', 'Custom-built arm, controlled from MATLAB'],
      ['Server', 'Python, Flask, SQLite, Poetry'],
      ['Middleware', 'ROS 2'],
    ],
    links: [{ label: 'Code', href: 'https://github.com/BlaineKTMO/web-tic-tac-toe' }],
  },
  {
    slug: 'fednet',
    name: 'FedNET.ai',
    context: 'SpartaHacks X',
    year: '2025',
    summary: 'Federated learning so teams can train a shared model without pooling their data.',
    tags: ['PyTorch', 'MobileNet', 'Flask', 'Next.js'],
    headline: 'Train a shared model without sharing data.',
    sub: 'A federated learning platform, shown on fire detection and faulty-component models.',
    stats: ['Federated learning', 'Fire detection', 'Fault analysis'],
    cta: { label: 'View the code', href: 'https://github.com/BlaineKTMO/SpartaHacksX' },
    sections: [
      {
        id: 'why',
        label: 'Why',
        title: 'Useful models need data people won’t hand over.',
        text: 'The project came out of a run of natural disasters and infrastructure failures. We built a way for anyone to train a model for their own problem while keeping their data private.',
      },
      {
        id: 'how',
        label: 'How it works',
        title: 'Data stays put. Only updates travel.',
        text: 'Each client trains on its own data. The server combines the updates into one shared model.',
        figure: {
          type: 'steps',
          steps: [
            { name: 'Choose', text: 'Pick a task in the web app.' },
            { name: 'Train', text: 'Each client trains on its own data, which never leaves.' },
            { name: 'Combine', text: 'The server merges the updates into one shared model.' },
            { name: 'Use', text: 'The shared model goes back out, ready to run.' },
          ],
        },
      },
    ],
    specs: [
      ['Models', 'MobileNet, PyTorch'],
      ['Backend', 'Python, Flask, MongoDB'],
      ['Frontend', 'React, Next.js'],
      ['Edge', 'Edge Impulse'],
      ['Built at', 'SpartaHacks X, Michigan State University, 2025'],
    ],
    links: [
      { label: 'Code', href: 'https://github.com/BlaineKTMO/SpartaHacksX' },
      { label: 'Backend', href: 'https://github.com/BlaineKTMO/SHX-BE' },
    ],
  },
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}

export function hasMedia(project) {
  return Boolean(project.card || project.hero);
}
