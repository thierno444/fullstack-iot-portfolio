
import { Project, SkillGroup, Experience, Education, Certificate } from './types';


export const PERSONAL_INFO = {
  name: "Thierno Ngom",
  first_name: "Thierno",
  last_name: "Ngom",
  title: "Architecte Full Stack & Expert IoT",
  email: "tngom1010@gmail.com",
  github: "https://github.com/thierno444",
  linkedin: "https://linkedin.com/in/thierno-ngom",
  summary: "Développeur Web Full Stack & IoT spécialisé dans la conception de solutions numériques intelligentes combinant applications web modernes et systèmes embarqués."
};

export const PROJECTS: Project[] = [
  {
    id: "health-monitor",
    title: "Health Monitor",
    description: "Plateforme IoT de surveillance médicale. Système temps réel capturant les données biométriques pour une analyse instantanée.",
    githubUrl: "https://github.com/thierno444/health-monitor",
    tags: ["Node.js 18+", "Express", "MongoDB", "Socket.IO", "Angular 17", "ESP32", "MAX30102"],
    image: "/projects/health-monitor.png",
  },
  {
    id: "sunu-pointage",
    title: "SunuPointage RFID",
    description: "Système intelligent de pointage. Automatisation de la gestion des présences via lecteurs RFID et interface d'administration temps réel.",
    githubUrl: "https://github.com/thierno444/Sunu_Pointage",
    tags: ["Angular", "Laravel", "MongoDB", "Arduino Uno", "RFID", "Figma", "Trello"],
    image: "/projects/sunu-pointage.png",
  },
  {
    id: "minibank",
    title: "MiniBank Platform",
    description: "Plateforme web sécurisée de gestion de transactions financières. Permet aux clients, distributeurs et agents de gérer leurs comptes et transferts en toute transparence.",
    githubUrl: "https://github.com/thierno444/MiniBank",
    tags: ["Laravel", "PHP", "MySQL", "Livewire", "Tailwind CSS"],
    image: "/projects/minibank.png",
  },
  {
    id: "projet-yakar",
    title: "Projet YAKAR Industrial",
    description: "Surveillance industrielle intelligente. Monitoring de température et humidité avec alertes automatiques et WebSocket.",
    githubUrl: "https://github.com/thierno444/Projet-YAKAR",
    tags: ["Node.js", "Express", "WebSocket", "MongoDB", "Microcontrôleur"],
    image: "/projects/yakar.png",
  },
  {
    id: "ecole-reussite",
    title: "École de la Réussite",
    description: "ERP Scolaire complet. Architecture client-serveur pour la gestion des inscriptions, paiements et notifications mail.",
    githubUrl: "https://github.com/thierno444/Ecole-de-la-reussite",
    tags: ["PHP", "SQL", "JavaScript", "Architecture Client-Serveur"],
    image: "/projects/ecole-reussite.png",
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Software Engineering",
    skills: ["Angular 17 / React", "Laravel / PHP", "Node.js (Express)", "MySQL / MongoDB", "TypeScript"],
    icon: "code"
  },
  {
    category: "Hardware & IoT",
    skills: ["ESP32 / Arduino", "C++ Embedded", "RFID / Sensors", "MQTT / Socket.IO", "Electronic Design"],
    icon: "iot"
  },
  {
    category: "Architecture & Tools",
    skills: ["REST / WebSockets", "JWT Security", "Git / GitHub", "Figma / Trello", "Tailwind CSS"],
    icon: "terminal"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Maître Formateur – Excel Avancé",
    company: "IBMS",
    location: "Thiès",
    period: "2024",
    description: "Animation de formations en Excel avancé, accompagnement des apprenants et transmission de compétences pratiques orientées analyse et productivité."
  },
  {
    role: "Formateur Développement Web",
    company: "EDEP / Renforcement",
    location: "Thiès",
    period: "2023",
    description: "Cours de renforcement intensif de trois mois en développement Web Full-Stack (JS/PHP/SQL)."
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "Développement Web & IoT Industriel",
    school: "Simplon Sénégal",
    location: "Dakar",
    period: "2023 - 2024"
  },
  {
    degree: "Licence Informatique - Réseaux & Télécoms",
    school: "Université Iba Der Thiam",
    location: "Thiès",
    period: "2020 - 2023"
  }
];

export const CERTIFICATES: Certificate[] = [
  { name: "Angular Advanced", issuer: "SoloLearn" },
  { name: "Introduction to IoT", issuer: "Cisco Academy" }
];
