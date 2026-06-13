export interface Event {
  id: string;
  title: string;
  date: string; // ISO date (YYYY-MM-DD)
  time?: string;
  location: string;
  image: string; // path under public/images, e.g. /images/event.jpg
  tags: string;
  description: string;
}

export const events: Event[] = [
  {
    id: 'react-summit-2026',
    title: 'React Summit 2026',
    date: '2026-09-15',
    time: '11:00 AM',
    location: 'Amsterdam, Netherlands / Online',
    image: '/images/event1.png',
    tags: "react, frontend, javascript",
    description: 'A large community-run conference covering React, performance, and modern frontend architecture.'
  },
  {
    id: 'nodeconf-eu-2026',
    title: 'NodeConf EU 2026',
    date: '2026-11-03',
    time: '09:30 AM',
    location: 'Dublin, Ireland',
    image: '/images/event2.png',
    tags: "nodejs, backend, javascript",
    description: 'Focused on Node.js, server-side tooling, observability, and ecosystem best practices.'
  },
  {
    id: 'ethglobal-amsterdam-2026',
    title: 'ETHGlobal Amsterdam 2026',
    date: '2026-10-12',
    time: '12:00 PM',
    location: 'Amsterdam, Netherlands',
    image: '/images/event3.png',
    tags: "ethereum, web3, blockchain, hackathon",
    description: 'Multi-day hackathon and workshops for builders in crypto, Web3, and decentralized applications.'
  },
  {
    id: 'hackmit-2026',
    title: 'HackMIT 2026',
    date: '2026-11-20',
    time: '03:00 PM',
    location: 'Cambridge, MA, USA',
    image: '/images/event4.png',
    tags: "hackathon, students, projects",
    description: 'One of the largest student hackathons in the US, welcoming teams to build anything from prototypes to full-stack projects.'
  },
  {
    id: 'nextjs-conf-2026',
    title: 'Next.js Conf 2026',
    date: '2026-10-05',
    time: '05:00 PM',
    location: 'Online',
    image: '/images/event5.png',
    tags: "nextjs, react, ssr",
    description: 'Official Next.js conference with talks and workshops on server rendering, performance, and new features.'
  },
  {
    id: 'devopsdays-nyc-2026',
    title: 'DevOpsDays NYC 2026',
    date: '2026-09-28',
    time: '12:30 PM',
    location: 'New York, NY, USA',
    image: '/images/event6.png',
    tags: "devops, sre, cloud",
    description: 'Regional DevOpsDays event covering SRE, CI/CD, cloud-native tooling, and team culture.'
  }
];

export default events;
