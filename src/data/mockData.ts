import type { 
  Screening, 
  FilmOriginal, 
  FMCEvent, 
  GalleryItem, 
  NewsArticle, 
  TeamMember, 
  DigitalPassData,
  AdminStats,
  AboutDocumentaryData 
} from '../types';



export const INITIAL_SCREENINGS: Screening[] = [
  {
    id: 'businessman-4k',
    title: 'BUSINESSMAN 4K RE-RELEASE',
    tagline: 'Target: Unlimited. The Cult Phenomenon Returns in Native 4K Dolby Atmos.',
    synopsis: 'Experience Puri Jagannadh’s iconic masterpiece redefined for a modern cinematic audience. Remastered directly from the original 35mm film negatives with enhanced 4K HDR color grading, uncompressed DTS-HD Master Audio, and high-bitrate projection. NRCM-FMC presents this legendary theatrical re-release exclusively for NRCM students and cinema purists.',
    bannerUrl: '/hero_cover.jpg',
    posterUrl: '/hero_cover.jpg',

    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Embed preview

    date: 'Friday, August 15, 2026',
    time: '04:30 PM IST',
    venue: 'NRCM Central Seminar Hall (Block A, 3rd Floor)',
    organizer: 'NRCM Filmmaking Club (NRCM-FMC) Screening Division',
    status: 'featured',
    format: '4K IMAX Remaster',
    totalPasses: 450,

    passesBooked: 312,
    faqs: [
      {
        question: 'Are seats assigned or open seating?',
        answer: 'This screening features open seating in the Seminar Hall. Passes guarantee admission, and seating is allocated on a first-come, first-served basis. Doors open at 04:00 PM.'
      },
      {
        question: 'How do I enter the venue?',
        answer: 'Present your digital Apple Wallet-style QR pass on your smartphone at the entrance. Our admin check-in crew will scan your QR code for instant entry.'
      },
      {
        question: 'Can non-NRCM students attend?',
        answer: 'Currently, screening passes are reserved exclusively for NRCM college students with valid student roll numbers.'
      },
      {
        question: 'Is there any entry fee?',
        answer: 'Entry for this premiere screening is free for registered NRCM students with a valid Digital Pass.'
      }
    ],
    announcements: [
      '🔥 High Demand: Over 300 passes reserved within the first 2 hours!',
      '🎬 Exclusive Director Retrospective panel discussion immediately following the credits.'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1200&auto=format&fit=crop'
    ]
  },
  {
    id: 'oppenheimer-sound',
    title: 'OPPENHEIMER: SOUND & ANAMORPHIC DISCOVERY',
    tagline: 'An immersive breakdown of Ludwig Göransson’s score and Hoyte van Hoytema’s 70mm IMAX cinematography.',
    synopsis: 'A specialized technical screening and masterclass dissecting Christopher Nolan’s soundscapes, IMAX composition rules, and non-linear narrative editing structures.',
    bannerUrl: 'https://images.unsplash.com/photo-1518676599625-583ad8c65315?q=80&w=1920&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=800&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/uYPbbksJxIg',
    date: 'Saturday, September 5, 2026',
    time: '02:00 PM IST',
    venue: 'NRCM Media Lab Studio',
    organizer: 'NRCM-FMC Sound & Cinematography Dept',
    status: 'upcoming',
    format: 'Directing Cut',
    totalPasses: 120,
    passesBooked: 84,
    faqs: [
      {
        question: 'Will there be a live Q&A?',
        answer: 'Yes! NRCM-FMC lead editors will conduct an open floor audio stems analysis.'
      }
    ],
    announcements: [
      'Passes opening next week for registered FMC student members.'
    ],
    gallery: []
  },
  {
    id: 'interstellar-70mm',
    title: 'INTERSTELLAR: 10TH ANNIVERSARY RETROSPECTIVE',
    tagline: 'Mankind was born on Earth. It was never meant to die here.',
    synopsis: 'A retrospective screening celebrating the timeless beauty of wormhole visual effects, practical models, and Hans Zimmer’s organ score.',
    bannerUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    date: 'Saturday, November 20, 2025',
    time: '05:00 PM IST',
    venue: 'NRCM Main Auditorium',
    organizer: 'NRCM-FMC Archive Team',
    status: 'past',
    format: '4K IMAX Remaster',
    totalPasses: 500,
    passesBooked: 500,
    faqs: [],
    announcements: ['Sold out in record 15 minutes.'],
    gallery: []
  }
];

export const INITIAL_ORIGINALS: FilmOriginal[] = [
  {
    id: 'silence-between-frames',
    title: 'The Silence Between Frames',
    genre: 'Psychological Thriller / Noir',
    duration: '24 mins',
    releaseYear: 2026,
    director: 'Aarav Sharma (NRCM CSE Class of 26)',
    synopsis: 'When an obsessive film projectionist discovers hidden single-frame messages embedded inside vintage 35mm prints, he uncovers a conspiracy that stretches back to his own forgotten past.',
    posterUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1920&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    productionStatus: 'festival',
    cast: [
      { name: 'Karthik Varma', role: 'Kabir (The Projectionist)', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
      { name: 'Sneha Reddy', role: 'Maya (Film Archivist)', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop' },
      { name: 'Vikram Raju', role: 'The Projection Master', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' }
    ],
    crew: [
      { name: 'Aarav Sharma', job: 'Writer & Director' },
      { name: 'Rohan Mehta', job: 'Director of Photography' },
      { name: 'Ananya Rao', job: 'Sound Designer & Composer' },
      { name: 'Priya Nambiar', job: 'Lead Editor & Colorist' }
    ],
    awards: [
      '🏆 Best Short Film - Telangana Student Film Festival 2026',
      '🎬 Best Cinematography - National Youth Cine Awards',
      '🎵 Official Selection - South Asian Independent Film Gala'
    ],
    behindTheScenes: [
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=1200&auto=format&fit=crop'
    ],
    productionNotes: 'Shot entirely on anamorphic lenses over a grueling 12-day night schedule inside NRCM campus and vintage Hyderabad single screens.'
  },
  {
    id: 'chai-and-charcoal',
    title: 'Chai & Charcoal',
    genre: 'Drama / Coming of Age',
    duration: '18 mins',
    releaseYear: 2025,
    director: 'Neha Kulkarni (NRCM ECE Class of 25)',
    synopsis: 'An intimate portrait of two street portrait artists operating near Charminar whose rival studio booths ignite a lifelong artistic rivalry and secret affection.',
    posterUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1920&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    productionStatus: 'released',
    cast: [
      { name: 'Rahul Bose', role: 'Sameer' },
      { name: 'Divya Teja', role: 'Zoya' }
    ],
    crew: [
      { name: 'Neha Kulkarni', job: 'Director' },
      { name: 'Sai Krishna', job: 'Cinematographer' }
    ],
    awards: ['🏆 Audience Choice Award - Hyderabad Indie Cinema Meet'],
    behindTheScenes: [],
    productionNotes: 'Filmed utilizing natural golden hour light and acoustic ambient audio recorded on location.'
  },
  {
    id: 'project-404',
    title: 'Project 404: The Lost Server',
    genre: 'Sci-Fi / Cyberpunk',
    duration: '32 mins',
    releaseYear: 2025,
    director: 'Varun Teja (NRCM IT Class of 26)',
    synopsis: 'In a dystopian near-future Hyderabad, a rogue student hacker discovers a ghost server running inside an abandoned server farm containing digitized human memories.',
    posterUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1920&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    productionStatus: 'post_production',

    cast: [
      { name: 'Aditya Roy', role: 'Neo-Siddharth' }
    ],
    crew: [
      { name: 'Varun Teja', job: 'Director & VFX Lead' }
    ],
    awards: ['🏆 Best Visual Effects - Inter-College Cine Fest'],
    behindTheScenes: [],
    productionNotes: 'Featured over 150 complex CGI renders created in Blender by NRCM VFX student team.'
  }

];


export const INITIAL_EVENTS: FMCEvent[] = [
  {
    id: 'cinema-masterclass',
    title: 'Cinematography Masterclass: Anamorphic Framing & Dynamic Lighting',
    category: 'Workshops',
    date: 'August 22, 2026',
    time: '10:00 AM - 04:00 PM',
    venue: 'NRCM Film & Media Studio Studio 1',
    description: 'Learn the principles of anamorphic lens distortion, aspect ratios, high-contrast chiaroscuro lighting, and camera movement techniques directly from industry Directors of Photography.',
    heroBanner: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1920&auto=format&fit=crop',
    registrationOpen: true,
    maxSlots: 60,
    registeredCount: 42,
    price: 'Free',
    schedule: [
      { time: '10:00 AM', title: 'Understanding Lens Geometry', description: 'Spherical vs Anamorphic optics breakdown.' },
      { time: '11:30 AM', title: 'Hands-on Lighting Rigging', description: 'Setting up 3-point key, fill, and rim lights with ARRI fixtures.' },
      { time: '02:00 PM', title: 'Practical Camera Operating', description: 'Steadicam and gimbal motion dynamics.' }
    ],
    highlights: [
      'Hands-on session with RED & Blackmagic Cinema cameras',
      'Certificate of Completion issued by NRCM-FMC',
      'Networking session with senior alumni cinematographers'
    ],
    gallery: []
  },
  {
    id: '24hr-film-challenge',
    title: '24-Hour Short Film Challenge 2026',
    category: 'Competitions',
    date: 'September 12-13, 2026',
    time: '09:00 AM Kickoff',
    venue: 'Campus Wide / NRCM Auditorium',
    description: 'Write, shoot, edit, and score an original short film in exactly 24 hours based on a secret prop and line of dialogue revealed at kickoff!',
    heroBanner: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=1920&auto=format&fit=crop',
    registrationOpen: true,
    maxSlots: 30,
    registeredCount: 19,
    price: '₹200 per Team',
    schedule: [
      { time: '09:00 AM (Sat)', title: 'Prompt Reveal & Scriptwriting', description: 'Theme & mandatory prop announced.' },
      { time: '09:00 AM (Sun)', title: 'Final Export Submission', description: 'Deadlines strictly enforced.' },
      { time: '04:00 PM (Sun)', title: 'Grand Jury Screening', description: 'Public screening in Auditorium with live awards.' }
    ],
    highlights: [
      '₹25,000 Cash Prize pool for Top 3 Winners',
      'Jury panel featuring acclaimed Telugu Cinema directors',
      'Winning film guaranteed screening in FMC Originals Showcase'
    ],
    gallery: []
  },
  {
    id: 'color-grading-davinci',
    title: 'DaVinci Resolve Pro Color Grading & ACES Workflow',
    category: 'Workshops',
    date: 'October 3, 2026',
    time: '01:00 PM - 05:00 PM',
    venue: 'Computer Center Lab 4',
    description: 'Master color node structures, skin tone correction, LUT creation, and film emulation looks using Blackmagic DaVinci Resolve Studio.',
    heroBanner: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=1920&auto=format&fit=crop',
    registrationOpen: true,
    maxSlots: 40,
    registeredCount: 38,
    price: 'Free',
    schedule: [],
    highlights: [
      'Official DaVinci Resolve exercise files provided',
      'Creation of custom cinematic node templates'
    ],
    gallery: []
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Anamorphic Rig Setup',
    category: 'On Set',
    imageUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1200&auto=format&fit=crop',
    caption: 'FMC DOP preparing the RED Komodo rig during night shoot for "The Silence Between Frames".',
    photographer: 'Siddharth V.',
    date: 'Jan 2026'
  },
  {
    id: 'g2',
    title: 'Auditorium Premiere Crowd',
    category: 'Screenings',
    imageUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1200&auto=format&fit=crop',
    caption: 'Packed seminar hall during the 4K screening of Interstellar.',
    photographer: 'NRCM Media Team',
    date: 'Nov 2025'
  },
  {
    id: 'g3',
    title: 'Editing Suite Session',
    category: 'Behind The Scenes',
    imageUrl: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=1200&auto=format&fit=crop',
    caption: 'Color grading battle session in the NRCM Post Production Studio.',
    photographer: 'Priya N.',
    date: 'Feb 2026'
  },
  {
    id: 'g4',
    title: 'Best Director Trophy',
    category: 'Awards',
    imageUrl: 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?q=80&w=1200&auto=format&fit=crop',
    caption: 'Aarav Sharma receiving the Best Student Director trophy at Telangana Cine Fest.',
    photographer: 'Press Guild',
    date: 'Mar 2026'
  },
  {
    id: 'g5',
    title: 'Sound Design Field Recording',
    category: 'Workshops',
    imageUrl: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=1200&auto=format&fit=crop',
    caption: 'Foley recording session using shotgun microphones inside acoustic chamber.',
    photographer: 'Ananya R.',
    date: 'Apr 2026'
  }
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'n1',
    title: 'NRCM-FMC Announces 4K Remaster Screening of BUSINESSMAN with Exclusive Q&A',
    category: 'Screening Update',
    publishDate: 'August 1, 2026',
    author: 'Editorial Board',
    summary: 'The club is thrilled to launch its 2026 Screening Series with Puri Jagannadh’s cult blockbuster in uncompressed 4K resolution and surround audio.',
    content: `NRCM Filmmaking Club (NRCM-FMC) officially opens reservations for its premiere 2026 event: BUSINESSMAN 4K RE-RELEASE on August 15, 2026. 

    The film has been meticulously restored from high-bitrate masters, featuring recalibrated color palettes and immersive audio mix fine-tuned for NRCM Central Seminar Hall.

    Passes are available exclusively on this digital platform. Students must generate their digital QR pass and present it at the door. Open seating applies.`,
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop',
    readTime: '3 min read'
  },
  {
    id: 'n2',
    title: 'Original Film "The Silence Between Frames" Wins Top Honors at State Youth Fest',
    category: 'Achievement',
    publishDate: 'July 18, 2026',
    author: 'Aarav Sharma',
    summary: 'The 24-minute psychological thriller written and directed by NRCM students won Best Film, Best Cinematography, and Best Sound Design.',
    content: `NRCM-FMC’s flagship production for 2026 has swept three major awards at the Telangana Youth Film Festival. The jury praised the film’s exceptional visual storytelling and uncompromising technical standards.`,
    imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop',
    readTime: '4 min read'
  },
  {
    id: 'n3',
    title: 'Upgrading the Arsenal: NRCM-FMC Acquires Cinema Rig and Wireless Monitoring',
    category: 'Announcement',
    publishDate: 'June 25, 2026',
    author: 'Executive Committee',
    summary: 'NRCM Management approves new capital equipment funding including Teradek wireless video links, wireless follow focus, and carbon fiber gimbals.',
    content: `To ensure student film productions achieve professional film studio standards, NRCM College Management has backed NRCM-FMC with state-of-the-art camera auxiliary gear now available for all registered club project shoots.`,
    imageUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1200&auto=format&fit=crop',
    readTime: '2 min read'
  }
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 't1',
    name: 'Aarav Sharma',
    role: 'President & Creative Director',
    department: 'Direction',
    portraitUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    bio: 'Film enthusiast and writer-director behind "The Silence Between Frames". Obsessed with 35mm film grain, visual symmetry, and non-linear storytelling.',
    projects: ['The Silence Between Frames', 'Businessman 4K Remastering'],
    achievements: ['Best Student Director 2026', 'National Screenwriting Finalist'],
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      email: 'aarav@nrcm-fmc.org'
    },
    memberSince: '2023'
  },
  {
    id: 't2',
    name: 'Rohan Mehta',
    role: 'Head of Cinematography',
    department: 'Cinematography',
    portraitUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
    bio: 'Specialist in anamorphic glass and low-light camera operating. Leads camera technical workshops and equipment maintenance.',
    projects: ['The Silence Between Frames', 'Project 404'],
    achievements: ['Best Cinematography Award 2026'],
    socials: {
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
      email: 'rohan@nrcm-fmc.org'
    },
    memberSince: '2023'
  },
  {
    id: 't3',
    name: 'Priya Nambiar',
    role: 'Lead Post-Production & Colorist',
    department: 'Post Production',
    portraitUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop',
    bio: 'Certified DaVinci Resolve colorist with a passion for film stocks emulation and tight rhythmic editing.',
    projects: ['Chai & Charcoal', 'The Silence Between Frames'],
    achievements: ['DaVinci Resolve Certified Trainer'],
    socials: {
      linkedin: 'https://linkedin.com',
      email: 'priya@nrcm-fmc.org'
    },
    memberSince: '2024'
  },
  {
    id: 't4',
    name: 'Ananya Rao',
    role: 'Head of Audio & Scoring',
    department: 'Post Production',
    portraitUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop',
    bio: 'Sound designer crafting immersive surround audio stems and acoustic soundscapes.',
    projects: ['Oppenheimer Sound Breakdown', 'The Silence Between Frames'],
    achievements: ['Best Sound Design 2026'],
    socials: {
      email: 'ananya@nrcm-fmc.org'
    },
    memberSince: '2024'
  },
  {
    id: 't5',
    name: 'Karthik Varma',
    role: 'Vice President & Operations Head',
    department: 'Executive Board',
    portraitUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop',
    bio: 'Manages screening logistics, venue permissions, ticket verification systems, and event coordination.',
    projects: ['Businessman 4K Screening', '24-Hour Film Challenge'],
    achievements: ['Excellence in Leadership Award'],
    socials: {
      linkedin: 'https://linkedin.com',
      email: 'karthik@nrcm-fmc.org'
    },
    memberSince: '2023'
  }
];

export const INITIAL_BOOKINGS: DigitalPassData[] = [
  {
    bookingId: 'FMC-2026-8841',
    screeningId: 'businessman-4k',
    movieTitle: 'BUSINESSMAN 4K RE-RELEASE',
    posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop',
    studentName: 'Vikram Singh',
    rollNumber: '22C91A05H2',
    branch: 'CSE',
    year: '3rd Year',
    mobileNumber: '+91 98765 43210',
    email: 'vikram.22cse@nrcm.ac.in',
    passesCount: 2,
    venue: 'NRCM Central Seminar Hall (Block A, 3rd Floor)',
    date: 'Friday, August 15, 2026',
    time: '04:30 PM IST',
    bookingTimestamp: '2026-08-04T14:22:10Z',
    checkedIn: false
  },
  {
    bookingId: 'FMC-2026-9104',
    screeningId: 'businessman-4k',
    movieTitle: 'BUSINESSMAN 4K RE-RELEASE',
    posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop',
    studentName: 'Anusha Reddy',
    rollNumber: '23C91A04A8',
    branch: 'ECE',
    year: '2nd Year',
    mobileNumber: '+91 91234 56789',
    email: 'anusha.23ece@nrcm.ac.in',
    passesCount: 1,
    venue: 'NRCM Central Seminar Hall (Block A, 3rd Floor)',
    date: 'Friday, August 15, 2026',
    time: '04:30 PM IST',
    bookingTimestamp: '2026-08-05T09:15:00Z',
    checkedIn: true,
    checkedInTimestamp: '2026-08-06T11:30:00Z'
  }
];

export const INITIAL_ADMIN_STATS: AdminStats = {
  totalBookings: 312,
  passesIssued: 428,
  activeScreenings: 2,
  totalEvents: 3,
  checkedInPasses: 142,
  registeredStudentsCount: 389
};

export const INITIAL_ABOUT_DOCUMENTARY: AboutDocumentaryData = {
  heroTagline: 'OFFICIAL STUDIO DOCUMENTARY',
  heroHeading: 'WHERE CREATIVITY MEETS CINEMATIC PURPOSE',
  heroSubtitle: 'The authentic documentary origin story of Narsimha Reddy Engineering College Filmmaking Club (NRCM-FMC).',

  chapters: [
    {
      chapterNumber: 'CHAPTER 01',
      heading: 'The Story Behind NRCM-FMC',
      paragraphs: [
        'Within the academic corridors of Narsimha Reddy Engineering College (NRCM), a small group of students realized something fundamental: while their technical coursework sharpened analytical logic and problem solving, their deepest creative fulfillment lay in visual storytelling, screenplay writing, and cinema.',
        'NRCM-FMC was not born from institutional mandates, corporate sponsorships, or external incentives. It emerged out of an organic, unyielding desire to build an authentic student filmmaking culture from scratch—a dedicated space where camera lenses, lighting setups, sound design, and narrative screenplays could be explored with serious discipline.',
        'Rather than focusing on superficial popularity or quick achievements, the emphasis was placed on purpose, genuine artistic collaboration, and creative freedom. The vision was simple yet radical: to provide an inclusive studio environment where every student cinephile could find their creative voice.',
        'What began as modest conversations between passionate students soon transformed into a structured collective, laying the foundation for a permanent filmmaking movement at NRCM that continues to empower aspiring storytellers.'
      ]
    },
    {
      chapterNumber: 'CHAPTER 02',
      heading: 'Vision Unites',
      subtitle: 'Where Every Story Began',
      paragraphs: [
        'Before the founders ever met or exchanged a single word, both were independently carrying the exact same dream. Walking through the same campus corridors and studying under different engineering departments, each felt a quiet urgency to establish a filmmaking community at NRCM.',
        'Mojesh, driven by natural initiative and a strong sense of purpose, had already begun taking active steps. He reached out to faculty advisors and college administration, pitching the concept of an official student filmmaking club and navigating the administrative groundwork.',
        'Nani, an introvert by nature, was pursuing the identical goal through a different lens. He spent his free hours writing scripts, analyzing film technique, and working independently on creative concepts without a formal team, wondering if he would ever find collaborators who shared his depth of passion.',
        'Though operating in isolation with contrasting personalities, their individual efforts were not competing desires—they were complementary halves of a shared ambition waiting to align.'
      ]
    },
    {
      chapterNumber: 'CHAPTER 03',
      heading: 'When Two Visions Met',
      paragraphs: [
        'The turning point occurred unexpectedly during the production of an independent student short film. While working on set, Nani crossed paths with senior student Snehira, who noticed his dedication to storytelling and visual direction.',
        'Recognizing that Nani’s creative passion matched Mojesh’s ongoing efforts to establish a club, Snehira introduced the two. What followed was an instant, deep creative alignment that bridged their separate efforts.',
        'Long late-night phone calls and endless WhatsApp exchanges quickly revealed that both students had envisioned virtually identical blueprints for NRCM-FMC. Mojesh brought organizational drive and administrative leadership, while Nani brought creative direction and narrative focus.',
        'Realizing that working independently would only limit their potential, they chose to combine their strengths. Two separate paths converged into one united movement.'
      ]
    },
    {
      chapterNumber: 'CHAPTER 04',
      heading: 'Why NRCM-FMC?',
      paragraphs: [
        'The founders recognized a crucial gap within the student ecosystem: while the college possessed abundant talent across acting, writing, editing, cinematography, and photography, there was no centralized platform to bring these diverse creative disciplines together.',
        'Rather than waiting for external opportunities or post-graduation doors to open, NRCM-FMC was created to build those opportunities directly on campus—enabling students to collaborate on real production sets, critique screenplays, and learn by doing.',
        'The goal was to foster an environment where introverted writers, passionate actors, and technical camera operators could find one another, share ideas without judgment, and turn abstract concepts into completed visual films.'
      ]
    },
    {
      chapterNumber: 'CHAPTER 05',
      heading: 'The First Test',
      paragraphs: [
        'When Mojesh and Nani formally presented their proposal for the filmmaking club to the college management, they were met with a reasonable demand: before granting official institutional approval, the administration asked them to demonstrate their technical and storytelling capabilities through an actual film project.',
        'This requirement became a decisive turning point. It was no longer enough to present ideas or pitch manifesto documents; the founders had to prove their vision through tangible, high-quality execution under real constraints.'
      ]
    },
    {
      chapterNumber: 'CHAPTER 06',
      heading: 'Vision Unites (The Philosophy & Demonstration Short Film)',
      subtitle: 'The Meta Storytelling Breakthrough',
      paragraphs: [
        'To meet the college’s challenge, Nani wrote the screenplay for a demonstration short film titled "Vision Unites." Using a meta-storytelling approach, the script was directly inspired by the founders\' own journey—reflecting the struggles, doubts, and ultimate convergence of student creators coming together.',
        'The production of "Vision Unites" served as definitive proof that the team possessed the discipline and creative talent to execute a complete film. The successful completion of the project convinced the management, securing official institutional approval for NRCM-FMC.',
        'Beyond the short film itself, "Vision Unites" became the permanent core philosophy of the club: Every individual possesses a distinct creative vision. But when those individual visions unite with trust, mutual respect, and shared purpose, they create something far greater than any individual could ever accomplish alone.'
      ]
    }
  ],

  foundersSectionLabel: 'FOUNDERS',
  foundersHeading: 'The Minds Behind NRCM-FMC',
  founders: [
    {
      id: 'founder_nani',
      name: 'Nani',
      role: 'Founder & Creative Director',
      portraitUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
      areasOfInterest: 'Creative Direction • Storytelling • Filmmaking • Design',

      bioParagraphs: [
        'Driven by an unyielding passion for cinema and visual arts, Nani has always viewed filmmaking as a powerful medium for authentic expression, emotional connection, and meaningful storytelling.',
        'As Founder and Creative Director of NRCM-FMC, Nani shapes the club\'s narrative identity, screenplay development, visual branding, and artistic direction. He wrote the original screenplay for "Vision Unites" and continues to mentor student writers and directors across campus productions.',
        'He firmly believes that genuine cinema comes from honest observation and dedicated teamwork, constantly encouraging every member to tell stories that resonate with truth and human experience.'
      ],
      layoutOrientation: 'left'
    },
    {
      id: 'founder_mojesh',
      name: 'Mojesh',
      role: 'Founder & President',
      portraitUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
      areasOfInterest: 'Leadership • Operations • Community Building • Management',
      bioParagraphs: [
        'Possessing natural initiative and executive vision, Mojesh was instrumental in taking the first crucial steps to turn an ambitious student idea into an officially sanctioned college institution.',
        'As Founder and President of NRCM-FMC, Mojesh spearheaded early outreach with faculty advisors, navigated administrative approvals, assembled the initial core team, and built the club\'s organizational infrastructure.',
        'His leadership is dedicated to creating opportunities for aspiring student filmmakers, ensuring that every writer, actor, director, and technician has the resources, environment, and community needed to bring their vision to life.'
      ],
      layoutOrientation: 'right'
    }
  ],

  journeyHeading: 'The Journey Continues',
  journeyQuote: 'This is not the end of our story. It\'s only the first frame.',
  journeyParagraphs: [
    'NRCM-FMC remains at the very beginning of its journey. Every new student who joins, every script written, every camera roll executed, and every campus screening adds another frame to our ongoing legacy.',
    'We invite every passionate storyteller, actor, cinematographer, editor, and cinephile at NRCM to become part of the next chapter and build something meaningful together.'
  ],
  ctaButtonText: 'Become Part of The Next Chapter →'
};


