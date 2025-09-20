import { PlaceHolderImages } from '@/lib/placeholder-images';

export type Lecture = {
  id: string;
  title: string;
  description: string;
  date: string;
  duration: string;
  isLive: boolean;
  videoUrl?: string;
  materialsUrl?: string;
  lectureContent: string;
  qaTranscript: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  lecturer: string;
  imageId: string;
  lectures: Lecture[];
};

export const COURSES: Course[] = [
  {
    id: 'ai-fundamentals',
    title: 'AI Fundamentals',
    description: 'Explore the core concepts of artificial intelligence and machine learning.',
    lecturer: 'Dr. Anika Sharma',
    imageId: 'ai-course',
    lectures: [
      {
        id: 'ai-1',
        title: 'Introduction to AI',
        description: 'A brief history of AI and its modern applications.',
        date: '2024-09-01',
        duration: '45 mins',
        isLive: true,
        lectureContent: 'This is the transcript for the introduction to AI lecture. We covered the history of artificial intelligence, from early concepts to modern day deep learning. Key topics included the Turing test, expert systems, and the AI winter.',
        qaTranscript: 'Q: What is the Turing test? A: It is a test of a machine\'s ability to exhibit intelligent behavior equivalent to, or indistinguishable from, that of a human. Q: When was the term "Artificial Intelligence" coined? A: John McCarthy coined the term in 1956.',
      },
      {
        id: 'ai-2',
        title: 'Machine Learning Basics',
        description: 'Understanding supervised, unsupervised, and reinforcement learning.',
        date: '2024-09-08',
        duration: '60 mins',
        isLive: false,
        videoUrl: '#',
        materialsUrl: '#',
        lectureContent: 'This lecture covers the basics of machine learning. We discussed the three main types: supervised, unsupervised, and reinforcement learning. We also looked at simple algorithms like linear regression.',
        qaTranscript: 'Q: What is the difference between supervised and unsupervised learning? A: Supervised learning uses labeled data, while unsupervised learning works with unlabeled data to find patterns.',
      },
    ],
  },
  {
    id: 'vlsi-design',
    title: 'VLSI Design',
    description: 'Learn about Very Large Scale Integration circuit design and fabrication.',
    lecturer: 'Prof. Rajeev Kumar',
    imageId: 'vlsi-course',
    lectures: [
      {
        id: 'vlsi-1',
        title: 'Intro to CMOS Technology',
        description: 'Fundamentals of CMOS transistors and logic gates.',
        date: '2024-09-03',
        duration: '55 mins',
        isLive: false,
        videoUrl: '#',
        materialsUrl: '#',
        lectureContent: 'This is the transcript for the intro to CMOS technology lecture. We discussed the physics of MOSFETs and how they are used to build basic logic gates like inverters, NAND, and NOR gates.',
        qaTranscript: 'Q: What does CMOS stand for? A: Complementary Metal-Oxide-Semiconductor.',
      },
    ],
  },
  {
    id: 'renewable-energy',
    title: 'Renewable Energy Systems',
    description: 'An overview of solar, wind, and hydro power technologies.',
    lecturer: 'Ms. Priya Singh',
    imageId: 'renewable-course',
    lectures: [
      {
        id: 're-1',
        title: 'Solar Power Fundamentals',
        description: 'How photovoltaic cells work and system design.',
        date: '2024-09-05',
        duration: '50 mins',
        isLive: false,
        videoUrl: '#',
        materialsUrl: '#',
        lectureContent: 'This lecture introduced solar power. We talked about the photovoltaic effect, the construction of solar panels, and the components of a solar power system, including inverters and batteries.',
        qaTranscript: 'Q: Is solar power efficient in cloudy weather? A: Efficiency drops, but panels can still generate some power from diffuse daylight.',
      },
    ],
  },
  {
    id: 'data-structures',
    title: 'Data Structures & Algorithms',
    description: 'Master essential data structures and algorithms for efficient problem-solving.',
    lecturer: 'Dr. Ben Carter',
    imageId: 'data-structures-course',
    lectures: [
      {
        id: 'ds-1',
        title: 'Arrays and Linked Lists',
        description: 'Understanding the fundamentals of basic data structures.',
        date: '2024-09-02',
        duration: '45 mins',
        isLive: false,
        videoUrl: '#',
        materialsUrl: '#',
        lectureContent: 'We started with the most fundamental data structures: arrays and linked lists. We compared their performance for various operations like insertion, deletion, and access.',
        qaTranscript: 'Q: When would you use a linked list over an array? A: When you need efficient insertions and deletions in the middle of the list and don\'t require constant-time access to elements.',
      },
    ],
  },
];

export const ALL_LECTURES: Lecture[] = COURSES.flatMap(course => course.lectures.map(lecture => ({...lecture, courseTitle: course.title, courseId: course.id})));
