export interface Project {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  codeUrl?: string;
}

export interface Skill {
  name: string;
  level: 'Expert' | 'Intermediate' | 'Beginner';
  color: string;
}

export interface Accomplishment {
  category:
    | 'Hackathon'
    | 'Certification'
    | 'Course'
    | 'Project'
    | 'SIH'
    | 'Open Source'
    | 'Competitive Programming'
    | 'Leadership'
    | 'Award';
  title: string;
  description: string;
  date: string;
  url?: string;
  imageUrl?: string; // Optional photo or certificate image in /public/achievements/
}
