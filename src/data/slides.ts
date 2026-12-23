export interface SlideMeta {
  id: number;
  kicker: string;
  title: string;
}

export const SLIDE_META: SlideMeta[] = [
  { id: 1, kicker: 'WIRELESS COMMUNICATION TECHNOLOGY', title: 'Li-Fi Internet Technology' },
  { id: 2, kicker: 'INTRODUCTION', title: 'What is Li-Fi?' },
  { id: 3, kicker: 'BACKGROUND', title: 'History of Li-Fi' },
  { id: 4, kicker: 'WORKING PRINCIPLE', title: 'How Li-Fi Works' },
  { id: 5, kicker: 'SYSTEM PARTS', title: 'Main Components of Li-Fi' },
  { id: 6, kicker: 'COMPARISON', title: 'Li-Fi vs Wi-Fi' },
  { id: 7, kicker: 'BENEFITS', title: 'Advantages of Li-Fi' },
  { id: 8, kicker: 'LIMITATIONS', title: 'Disadvantages of Li-Fi' },
  { id: 9, kicker: 'REAL-WORLD USE', title: 'Applications of Li-Fi' },
  { id: 10, kicker: 'PERFORMANCE', title: 'Li-Fi Speed and Security' },
  { id: 11, kicker: "WHAT'S NEXT", title: 'Future of Li-Fi' },
  { id: 12, kicker: 'KEY TAKEAWAYS', title: 'Conclusion' },
];

export const SLIDE_1 = {
  kicker: 'WIRELESS COMMUNICATION TECHNOLOGY',
  titleLine1: 'Li-Fi Internet',
  titleLine2: 'Technology',
  subtitle: 'Light Fidelity: Wireless Internet Through Light',
  groupMembersTitle: 'GROUP MEMBERS',
  groupMembers: [
    'Muhammad Qais',
    'Muhammad Haseeb',
    'Abdul Rehman',
    'Shahzain',
  ],
  meta: 'ICT LAB / SAI  |  2026',
};

export const SLIDE_2 = {
  kicker: 'INTRODUCTION',
  title: 'What is Li-Fi?',
  definitionTitle: 'Li-Fi = Light Fidelity',
  definitionBody: 'A wireless technology that sends internet data using light instead of radio waves.',
  subHeading: 'Why is it important?',
  points: [
    {
      id: 'radio',
      title: 'Radio waves are crowded',
      description: 'Billions of devices compete for Wi-Fi and mobile signals.',
    },
    {
      id: 'spectrum',
      title: 'Light offers huge free space',
      description: 'The light spectrum is about 10,000 times larger than radio.',
    },
    {
      id: 'hotspot',
      title: 'Every lamp can be a hotspot',
      description: 'LED bulbs we already use can also deliver internet.',
    },
  ],
  binaryString: ['1', '0', '1', '1', '0', '1'],
  diagramCaption: 'Data travels inside the light beam',
};

export const SLIDE_3 = {
  kicker: 'BACKGROUND',
  title: 'History of Li-Fi',
  pioneer: {
    label: 'FATHER OF LI-FI',
    name: 'Prof. Harald Haas',
    affiliation: 'University of Edinburgh',
    bio: 'Coined the word “Li-Fi” in his 2011 TED talk, where he streamed a video using light from a desk lamp.',
  },
  milestones: [
    {
      year: '1880',
      text: "Bell's photophone sends voice using sunlight",
      position: 'top' as const,
    },
    {
      year: '2011',
      text: 'Harald Haas introduces “Li-Fi” at TEDGlobal',
      position: 'bottom' as const,
    },
    {
      year: '2012',
      text: 'pureLiFi company is founded in Edinburgh',
      position: 'top' as const,
    },
    {
      year: '2016',
      text: 'First Li-Fi USB dongle (LiFi-X) launched',
      position: 'bottom' as const,
    },
    {
      year: '2019',
      text: 'ITU-T G.9991 light network standard',
      position: 'top' as const,
    },
    {
      year: '2023',
      text: 'IEEE 802.11bb: official Li-Fi standard',
      position: 'bottom' as const,
      highlight: true,
    },
  ],
};

export const SLIDE_4 = {
  kicker: 'WORKING PRINCIPLE',
  title: 'How Li-Fi Works',
  steps: [
    {
      number: '1',
      title: 'Data Source',
      description: 'Internet data comes from a server or modem.',
    },
    {
      number: '2',
      title: 'Encoding',
      description: 'A driver turns the data into a fast on/off signal.',
    },
    {
      number: '3',
      title: 'LED Sends Light',
      description: 'The LED flickers millions of times every second.',
    },
    {
      number: '4',
      title: 'Light Received',
      description: 'A photodetector on the device catches the light.',
    },
    {
      number: '5',
      title: 'Data Decoded',
      description: 'Light pulses become data again on your device.',
    },
  ],
  binaryLabelPrefix: 'How',
  binaryLabelRest: ' light carries data (simplified)',
  bits: [1, 0, 1, 1, 0, 1, 0, 0, 1, 1],
  calloutBold: 'LED on = 1, LED off = 0.',
  calloutRest: ' The flicker is too fast for our eyes, so the room simply looks lit.',
};

export const SLIDE_5 = {
  kicker: 'SYSTEM PARTS',
  title: 'Main Components of Li-Fi',
  signalPathTitle: 'Signal path',
  signalNodes: ['Transmitter', 'LED Light', 'Photodetector', 'Receiver'],
  signalLinkLabel: 'light signal',
  components: [
    {
      id: 'led',
      title: 'LED Light',
      description: 'The light source. It switches on and off very fast to carry data while still lighting the room.',
    },
    {
      id: 'transmitter',
      title: 'Transmitter',
      description: 'Also called the LED driver. It turns internet data into electrical signals that control the LED.',
    },
    {
      id: 'photodetector',
      title: 'Photodetector',
      description: 'A light sensor (photodiode) on the device. It detects the tiny, fast changes in light.',
    },
    {
      id: 'receiver',
      title: 'Receiver',
      description: 'Amplifies and decodes the signal from the photodetector back into usable data.',
    },
  ],
};

export const SLIDE_6 = {
  kicker: 'COMPARISON',
  title: 'Li-Fi vs Wi-Fi',
  headers: ['Feature', 'Li-Fi', 'Wi-Fi'],
  rows: [
    {
      feature: 'Uses',
      lifi: 'Visible and infrared light',
      wifi: 'Radio waves',
    },
    {
      feature: 'Standard',
      lifi: 'IEEE 802.11bb (2023)',
      wifi: 'IEEE 802.11 (Wi-Fi 6, Wi-Fi 7)',
    },
    {
      feature: 'Top speed',
      lifi: '9.6 Gbps (standard), 224 Gbps (lab)',
      wifi: 'About 46 Gbps (Wi-Fi 7, theoretical)',
    },
    {
      feature: 'Range',
      lifi: 'About 10 m, inside one room',
      wifi: 'About 30–50 m indoors',
    },
    {
      feature: 'Through walls',
      lifi: 'No',
      wifi: 'Yes',
    },
    {
      feature: 'Radio interference',
      lifi: 'None',
      wifi: 'Can clash with other radio devices',
    },
    {
      feature: 'Security',
      lifi: 'Very high: signal stays in the room',
      wifi: 'Good, but signal leaks outside',
    },
    {
      feature: 'Availability',
      lifi: 'New, few devices so far',
      wifi: 'Everywhere',
    },
  ],
  footnote: 'Speeds are maximum values. Real-world speeds are lower for both technologies.',
};

export const SLIDE_7 = {
  kicker: 'BENEFITS',
  title: 'Advantages of Li-Fi',
  cards: [
    {
      id: 'speed',
      title: 'Speed',
      highlight: 'Gbps-level data',
      description: 'Light can carry much more data than radio, giving very fast connections.',
    },
    {
      id: 'security',
      title: 'Security',
      highlight: 'Signal stays in the room',
      description: 'Light cannot pass through walls, so outsiders cannot catch the signal.',
    },
    {
      id: 'efficiency',
      title: 'Efficiency',
      highlight: 'Light + internet together',
      description: 'Uses LED lights that are already on, so one system does two jobs.',
    },
    {
      id: 'interference',
      title: 'Less Interference',
      highlight: 'No radio noise',
      description: 'Safe near sensitive machines and does not clash with Wi-Fi or mobile signals.',
    },
  ],
};

export const SLIDE_8 = {
  kicker: 'LIMITATIONS',
  title: 'Disadvantages of Li-Fi',
  items: [
    {
      id: 'los',
      title: 'Needs line of sight',
      description: 'The device must be in the light; blocking it can drop the signal.',
    },
    {
      id: 'walls',
      title: 'Cannot pass through walls',
      description: 'Every room needs its own Li-Fi light.',
    },
    {
      id: 'range',
      title: 'Short range',
      description: 'Works best within about 10 metres of the light.',
    },
    {
      id: 'sunlight',
      title: 'Sunlight can interfere',
      description: 'Strong outdoor light adds noise to the signal.',
    },
    {
      id: 'power',
      title: 'Light must stay on',
      description: 'LEDs can be dimmed very low, but not fully switched off.',
    },
    {
      id: 'cost',
      title: 'High cost, few devices',
      description: 'New hardware is needed, and few phones or laptops support it.',
    },
  ],
  keyPointLabel: 'Key point:',
  keyPointBody: 'Li-Fi works best alongside Wi-Fi, not as a full replacement for it.',
};

export const SLIDE_9 = {
  kicker: 'REAL-WORLD USE',
  title: 'Applications of Li-Fi',
  cards: [
    {
      id: 'hospitals',
      title: 'Hospitals',
      description: 'No radio interference with medical machines.',
    },
    {
      id: 'schools',
      title: 'Schools',
      description: 'Fast, safe internet in every classroom.',
    },
    {
      id: 'offices',
      title: 'Offices',
      description: 'Secure data that stays inside meeting rooms.',
    },
    {
      id: 'aircraft',
      title: 'Aircraft',
      description: 'Cabin internet without affecting plane systems.',
    },
    {
      id: 'homes',
      title: 'Smart Homes',
      description: 'Ceiling lights that also connect home devices.',
    },
  ],
  alsoLabel: 'Also used in:',
  alsoItems: ['Underwater', 'Factories', 'Military sites', 'Nuclear plants'],
};

export const SLIDE_10 = {
  kicker: 'PERFORMANCE',
  title: 'Li-Fi Speed and Security',
  speedTitle: 'Speed',
  stats: [
    {
      id: 'lab',
      prefix: '',
      value: 224,
      decimals: 0,
      unit: 'Gbps',
      description: 'Lab record reached by researchers',
      barPercent: 100,
    },
    {
      id: 'standard',
      prefix: '',
      value: 9.6,
      decimals: 1,
      unit: 'Gbps',
      description: 'Maximum speed in the IEEE 802.11bb standard',
      barPercent: 48,
    },
    {
      id: 'mobile',
      prefix: '~',
      value: 1,
      decimals: 0,
      unit: 'Gbps',
      description: 'Download speed of a tiny Li-Fi module made for phones',
      barPercent: 22,
    },
  ],
  speedNote: 'At 9.6 Gbps, a 4.5 GB HD movie downloads in about 4 seconds.',
  securityTitle: 'Security',
  securityPoints: [
    'Light stays inside the room because walls block it',
    'Very hard to spy on or jam from outside',
    'Coverage area is exact and easy to control',
    'Normal network encryption can be added on top',
  ],
  securityFooter: 'Ideal for banks, offices and defence sites',
};

export const SLIDE_11 = {
  kicker: "WHAT'S NEXT",
  title: 'Future of Li-Fi',
  points: [
    {
      id: 'phones',
      title: 'Li-Fi inside smartphones',
      description: 'Tiny Li-Fi chips are being designed for future phones and laptops.',
    },
    {
      id: 'cities',
      title: 'Smart cities',
      description: 'Streetlights could share internet and connect city sensors.',
    },
    {
      id: 'cars',
      title: 'Connected cars',
      description: 'Headlights and traffic lights could exchange safety data.',
    },
    {
      id: '6g',
      title: 'Part of 6G networks',
      description: 'Light is seen as a key extra layer in future 6G systems.',
    },
  ],
  diagramLabels: {
    top: 'Li-Fi',
    left: 'Wi-Fi',
    right: '5G / 6G',
  },
  diagramCaption: 'Hybrid network: Li-Fi, Wi-Fi and 5G/6G working together',
};

export const SLIDE_12 = {
  kicker: 'KEY TAKEAWAYS',
  title: 'Conclusion',
  takeaways: [
    'Li-Fi sends internet data using light',
    'Introduced by Prof. Harald Haas in 2011',
    'Very fast and highly secure',
    'Limited by line of sight and short range',
    'Will work with Wi-Fi and 6G in the future',
  ],
  thankYou: 'Thank You',
  questions: 'Any Questions?',
};
