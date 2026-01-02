import { Github, Linkedin, Mail } from 'lucide-react';

export const METADATA = {
  name: "John Doe",
  role: "Mobile Developer",
  tagline: "Crafting seamless mobile experiences, one pixel at a time.",
  email: "john.doe@example.com",
};

export const ROLES = ["Android Developer", "Flutter Developer", "React Native Developer"];

export const SOCIAL_LINKS = [
  { name: "GitHub", url: "https://github.com", icon: Github },
  { name: "LinkedIn", url: "https://linkedin.com", icon: Linkedin },
  { name: "Email", url: `mailto:${METADATA.email}`, icon: Mail },
];

export const SKILLS = {
  languages: ["Kotlin", "Swift", "Dart", "JavaScript", "TypeScript"],
  frameworks: ["Android SDK", "Jetpack Compose", "Flutter", "React Native", "SwiftUI"],
  tools: ["Android Studio", "Xcode", "VS Code", "Git", "Firebase", "Bitrise"],
  architecture: ["MVVM", "MVI", "Clean Architecture", "BLoC"],
};

export const PROJECTS = [
  {
    id: "proj1",
    title: "E-commerce App",
    description: "A feature-rich mobile shopping application built with Flutter, offering a smooth and intuitive user experience.",
    technologies: ["Flutter", "Dart", "Firebase", "BLoC"],
    link: "#",
    image: "proj1"
  },
  {
    id: "proj2",
    title: "Fitness Tracker",
    description: "A native Android app using Kotlin and Jetpack Compose to help users track their workouts and fitness goals.",
    technologies: ["Kotlin", "Jetpack Compose", "MVVM", "RoomDB"],
    link: "#",
    image: "proj2"
  },
  {
    id: "proj3",
    title: "Social Media Platform",
    description: "A cross-platform social app developed with React Native, connecting users through shared interests and posts.",
    technologies: ["React Native", "TypeScript", "Redux", "Node.js"],
    link: "#",
    image: "proj3"
  },
  {
    id: "proj4",
    title: "Smart Home Controller",
    description: "An iOS app built with SwiftUI for controlling smart home devices, featuring a clean and modern interface.",
    technologies: ["Swift", "SwiftUI", "Combine", "HomeKit"],
    link: "#",
    image: "proj4"
  },
];

export const EXPERIENCE = [
  {
    company: "Tech Solutions Inc.",
    role: "Senior Mobile Developer",
    period: "2021 - Present",
    description: "Leading development of flagship Android and iOS applications. Mentoring junior developers and improving code quality and CI/CD pipelines.",
  },
  {
    company: "Mobile Innovations Co.",
    role: "Flutter Developer",
    period: "2019 - 2021",
    description: "Developed and maintained several cross-platform applications using Flutter, focusing on performance and UI/UX.",
  },
  {
    company: "Startup Hub",
    role: "Android Developer",
    period: "2017 - 2019",
    description: "Worked on the initial version of a successful social networking app, implementing core features and architecture from scratch.",
  },
];
