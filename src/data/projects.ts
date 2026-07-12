export interface Project {
  id: string;
  title: string;
  subtitle: string;
  genres: string[];
  focus: string[];
  logline: string;
  description: string;
  image: string;
  accolades?: string[];
  credits?: Record<string, string>;
  links?: { label: string; url: string }[];
  phaseDetails?: string[];
}

export interface Commercial {
  id: string;
  title: string;
  description?: string;
  embedUrl?: string; // YouTube or other
}

export interface SpecScript {
  id: string;
  title: string;
  show: string;
  description: string;
  pdfUrl: string;
}

export interface PressItem {
  id: string;
  title: string;
  publication: string;
  link?: string;
  description?: string;
}

export const SELECTED_PROJECTS: Project[] = [
  {
    id: "catharsis",
    title: "Catharsis",
    subtitle: "Featurette Film",
    genres: ["Afrosurrealism", "Psychological", "Fantasy", "Drama"],
    focus: ["Black Women", "Black Community", "Mental Health"],
    logline: "Once Trinity is accepted into her first prestigious art exhibit, she must decide whether to pay the participation fee or her light bill. After Trinity pays the fee and loses her power, she is forced into her mental space to confront her uncomfortable personified emotions. In order to regain her power, Trinity must learn to put down the 'Strong Black Woman Kool-Aid' and heal through a Catharsis.",
    description: "Catharsis began as Victoria Renee's Autobiographical Character Sketch essay for her M.F.A. application to USC's School of Cinematic Arts. It not only gained her admission but also won the hearts of many as she shared it with other USC hopefuls to serve as an example for their own applications. Victoria Renee dove into the psychological fantasy genre and wrote a tense discourse between her Id, Ego, and Superego. Catharsis serves as her way to demonstrate how she felt torn between pursuing her psychology endeavors and her desire to tell stories as a filmmaker. After numerous people of various backgrounds found it relatable, Victoria Renee adapted it into a screenplay. She leans into her psychology background to create Catharsis, which highlights the importance of truly processing one's uncomfortable emotions in order to heal.",
    image: "https://static.wixstatic.com/media/2a8015_0823df6074354a4bb7da60397110ba18~mv2_d_3520_1980_s_2.jpg/v1/fill/w_823,h_462,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_2077%202_JPG.jpg",
    links: [
      { label: "Support via GoFundMe", url: "https://www.gofundme.com/f/catharsis-film" }
    ]
  },
  {
    id: "purity",
    title: "Purity",
    subtitle: "Short, Novel & Feature Film",
    genres: ["Afrosurrealism", "Drama", "Sci-Fi"],
    focus: ["Coming-of-Age", "Female Lead", "Black Lead", "Science (Crispr)", "Futuristic", "Friendship"],
    logline: "As best friends Iyanna and Alyssa strive to pursue careers in science and entertainment, Iyanna's job releases a new CRISPR treatment called Purity. Purity replaces one's ethnic appearance with Eurocentric features. After Iyanna concedes to help Alyssa gain access to the clinical trial, she must save Alyssa and everyone else from the treatment's lethal side effects.",
    description: "Centering around two young Black women navigating futuristic bio-technology and Eurocentric beauty standards, Purity is a gripping Afrosurrealist sci-fi drama. It critiques structural racism, colorism, and the ethical lines of gene-editing, capturing both cultural relevance and emotional depth.",
    image: "https://static.wixstatic.com/media/2a8015_11539a7bed2b4aef989ab54185854257~mv2.jpg/v1/fill/w_402,h_597,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/PURITY%20Poster%202.jpg",
    accolades: [
      "Winner of the National Black Arts Festival Artist Grant (2026)",
      "Sundance Feature Film Development Lab (Second Round Selection)",
      "Black List Evaluation Score: '8'"
    ]
  },
  {
    id: "erasure",
    title: "Erasure",
    subtitle: "Short Film & Feature Film",
    genres: ["Dystopian", "Sci-Fi (A.I.)", "Drama"],
    focus: ["Black Male Lead", "A.I. Surveillance", "Rebellion", "Haitian Heritage"],
    logline: "After his parents are killed in a failed uprising against a book-banning, tech-controlled government, Jeremie, a cautious young man, keeps his head down to protect himself and his seven-year-old sister. When he discovers family ties in Haiti, he escapes the U.S., uncovers his revolutionary lineage, and returns home ready to reignite the resistance.",
    description: "Erasure deals with censorship, AI control, and cultural reclamation. It explores the tension between self-preservation and the lineage of resistance, centering a Black male protagonist discovering revolutionary roots in Haitian history.",
    image: "https://static.wixstatic.com/media/2a8015_7f394e65905f44ad8f2fdeb8b5951ded~mv2.png/v1/fill/w_379,h_317,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Erasure%20Poster.png",
    links: [
      { label: "Watch Table Read", url: "https://www.youtube.com/watch?v=fABZduPRA6M" }
    ]
  },
  {
    id: "sext",
    title: "Sext",
    subtitle: "Short Film",
    genres: ["Romantic Dramedy"],
    focus: ["Female Lead", "Self-Discovery", "Modern Intimacy", "Humor"],
    logline: "After being asked for a late-night photo, Zayna, a playful yet sensitive young woman, goes on a journey to capture who she is.",
    description: "Sext explores modern dating, body image, and self-acceptance with charm, wit, and emotional vulnerability. The film tracks Zayna's evening as she navigates virtual expectations and inner reality.",
    image: "https://static.wixstatic.com/media/2a8015_253d12fb691742a9a95ea04dd9d0d5cf~mv2.jpg/v1/fill/w_388,h_497,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screenshot%202025-03-27%20at%204_33_edited.jpg",
    credits: {
      "Writer": "Kierstyn Stevens",
      "Director & Producer": "Victoria Renee",
      "Producer": "Jovan Williams"
    },
    accolades: [
      "Winner of Atlanta Women’s Comedy Festival - Best Romantic Comedy & Best Actor (2026)",
      "Winner of Broad Humor Festival - Audience Award (2025)",
      "Official Selection - Believe Psychology Film Festival (2026)",
      "Official Selection - Oscar Micheaux Film Festival (2025)",
      "Premiered at Debbie Allen Dance Academy's Writing HERstory Program (2025)"
    ]
  },
  {
    id: "everlasting-purpose",
    title: "Everlasting Purpose",
    subtitle: "Short Story Ebook & Audio Narrative",
    genres: ["Dystopian", "Sci-Fi", "Drama"],
    focus: ["Female Lead", "Black Lead", "Gene Editing", "Athletics"],
    logline: "When a career-threatening medical emergency sends 'aging' Olympic gymnast Evelyn into the care of the mysterious Genesis Hospital, she agrees to an experimental procedure that propels her to historic success. Years later, when she uncovers a hidden world of genetically engineered children created for exploitation, Evelyn must set them free without being killed by the lab's creator, Lilith.",
    description: "Everlasting Purpose is a dark look at bio-enhancement, bodily agency, and institutional corruption. It follows a strong female protagonist fighting for the freedom of the next generation.",
    image: "https://static.wixstatic.com/media/2a8015_97f1c2b172814431b33d0c824ea2efc5~mv2.png/v1/fill/w_409,h_317,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Everlasting%20Purpose%20Cover.png",
    links: [
      { label: "Purchase Ebook", url: "https://www.amazon.com/Everlasting-Purpose-Victoria-Renee-ebook/dp/B0GDYZ9FW4" }
    ]
  },
  {
    id: "a-is-for-atlanta",
    title: "A is for Atlanta",
    subtitle: "Children's Multimedia Project",
    genres: ["Children's Narrative", "Adventure", "Educational"],
    focus: ["Atlanta History", "Local Businesses", "Inclusivity", "Diverse Abilities"],
    logline: "A is for Atlanta follows Azaria and Zachary, two adventurous children exploring the city from A to Z in search of their missing dogs before sunset.",
    description: "Along the way, they discover Atlanta's rich history, iconic landmarks, interact with local businesses, and meet children of diverse backgrounds. This multi-platform project inspires curiosity, creativity, and local pride in young readers.",
    image: "https://static.wixstatic.com/media/2a8015_3d5df0d8b0574be484e88cfffcc2cc42~mv2_d_1280_1280_s_2.jpeg/v1/crop/x_66,y_0,w_1152,h_1280/fill/w_372,h_414,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2a8015_3d5df0d8b0574be484e88cfffcc2cc42~mv2_d_1280_1280_s_2.jpeg",
    accolades: [
      "Winner of Atlanta Mayor's Office of Cultural Affairs Artist Grant (2026)"
    ],
    phaseDetails: [
      "Children's picture book containing discounts for Atlanta attractions",
      "Immersive Audio Narrative",
      "Original 'A-town Slide' Song and Dance",
      "Animated Series development",
      "Interactive mobile mini-game",
      "Custom interactive playground slides installed across Metro Atlanta locations"
    ]
  },
  {
    id: "hear-my-pain",
    title: "Hear My Pain",
    subtitle: "Short Film",
    genres: ["Drama", "Sports", "Mental Health"],
    focus: ["Mother-Daughter Relationship", "Championship Athletics", "Trauma", "Resilience"],
    logline: "As Michelle trains to keep her championship track title, she unknowingly runs straight into trouble. Her mother, Vanessa, struggles to deal with the aftermath.",
    description: "An emotionally heavy, psychological look at parent-child expectations, the cost of competition, and recovering from tragedy.",
    image: "https://static.wixstatic.com/media/2a8015_8d2b0aad2fc64410b5e747b40728847b~mv2_d_1944_2880_s_2.jpg/v1/fill/w_402,h_589,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/HMPlaurel.jpg",
    accolades: [
      "Official Selection - Georgia Shorts Film Festival (2019)",
      "Official Selection - Women of the Lens Film Festival (2019)",
      "Official Selection - Columbus Black International Film Festival (2020)"
    ]
  }
];

export const COMMERCIAL_WORKS: Commercial[] = [
  { id: "girls-night", title: "Girls' Night" },
  { id: "real-talk", title: "Real Talk" },
  { id: "the-couple", title: "The Couple" },
  { id: "grandmas-wish", title: "Grandma's Wish" },
  { id: "prep-jingle", title: "PrEP Jingle" },
  { id: "mcpc-bts", title: "MCPC Behind the Scenes" },
  { id: "athos", title: "Yeah, We Cover That! (Athos Commercial)" }
];

export const SPEC_SCRIPTS: SpecScript[] = [
  {
    id: "secure-the-bag",
    title: "Secure the Bag",
    show: "Atlanta (FX)",
    description: "A dark comedy spec script exploring hustle culture, art commodification, and absurd social interactions in the city of Atlanta.",
    pdfUrl: "https://www.victoriarenee.net/_files/ugd/2a8015_243f9579bc4c44c8be538aa0b595e725.pdf"
  },
  {
    id: "gossip-folks",
    title: "Gossip Folks",
    show: "Euphoria (HBO)",
    description: "An award-winning, high-intensity spec script examining rumors, reputation, mental health, and high school power dynamics.",
    pdfUrl: "https://www.victoriarenee.net/_files/ugd/2a8015_983cf02c8581417c89708932ae460113.pdf"
  }
];

export const PRESS_ITEMS: PressItem[] = [
  {
    id: "canvas-rebel",
    title: "Empowering Underrepresented Stories through Afrosurrealism",
    publication: "Canvas Rebel",
    link: "https://canvasrebel.com"
  },
  {
    id: "blacklist-feature",
    title: "Purity secures top list placement and score of '8'",
    publication: "The Black List"
  },
  {
    id: "usc-spotlight",
    title: "SCA Student Spotlight: Reclaiming Space and History",
    publication: "USC School of Cinematic Arts"
  },
  {
    id: "cbs-fellowship",
    title: "ViacomCBS / NAACP Fellowship Award recipient announced",
    publication: "ViacomCBS / NAACP"
  },
  {
    id: "podcast-hidden",
    title: "Feature conversation on creative entrepreneurship and psychology",
    publication: "Hidden Know-Hows Podcast"
  },
  {
    id: "voyage-atl",
    title: "Meet Victoria Renee of Victoria Renee Productions in Southwest Atlanta",
    publication: "Voyage ATL"
  },
  {
    id: "black-talent-tv",
    title: "Review of Victoria Renee's poignant short 'Hear My Pain'",
    publication: "Black Talent TV"
  }
];
