import {
    git,
    github,
    javascript,
    react,
    threejs,
    blender,
    python,
    contact,      // ✅ Добавлен
    linkedin      // ✅ Добавлен
} from "../assets/icons";

export const skills = [
    {
        imageUrl: python,
        name: "Python",
        type: "Programming",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Programming",
    },
    {
        imageUrl: threejs,
        name: "Three.js",
        type: "3D Graphics",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: blender,
        name: "Blender",
        type: "3D Modeling",
    }
];

// constants.js
export const experiences = [
    {
        id: 1,
        title: "3D Modeling & Animation",
        company_name: "Self-Taught Artist",
        icon: blender,
        iconBg: "#a2d2ff",
        date: "2023 - 2024",
        description: "Focus on 3D modeling and animation techniques using Blender.",
        points: [
            "3D modeling and animation using Blender",
            "Creating 3D assets and environments",
            "Exploring principles of lighting, shading, and rendering",
        ],
    },
    {
        id: 2,
        title: "Scientific Computing & Python",
        company_name: "Moscow",
        icon: python,
        iconBg: "#4dabf7",
        date: "2025",
        description: "Started programming journey focusing on mathematical computations.",
        points: [
            "Started programming in Python in 2025",
            "Focused on mathematical computations and scientific data processing",
            "Began exploring libraries for numerical analysis and data visualization",
        ],
    },
    {
        id: 3,
        title: "Web Development & Interactive Tech",
        company_name: "Moscow",
        icon: threejs,
        iconBg: "#5c6bc0",
        date: "2026 - Present",
        description: "Learning modern web technologies and interactive control systems.",
        points: [
            "Also diving deep into 3D Blender and Python for scientific computing",
            "Started learning new programming languages like JavaScript and its libraries (React, Three.js)",
            "Focusing on computer vision and virtual reality technologies",
            "Exploring the intersection of digital worlds and human interaction",
            "Building immersive experiences with WebXR and real-time 3D visualizations",
        ],
    }
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/ponphoenix',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,    // ✅ Теперь определён
        link: 'https://www.linkedin.com/in/yourprofile', // Замените на реальный профиль
    }
];

export const projects = [
    {
        iconUrl: threejs,
        theme: 'btn-back-blue',
        name: '3D Scientific Visualization',
        description: 'Real-time 3D data viz engine leveraging Three.js & React for immersive scientific modeling & simulation environments.',
        link: 'https://github.com/ponphoenix',
    },
    {
        iconUrl: blender,
        theme: 'btn-back-green',
        name: '3D Asset Pipeline',
        description: 'End-to-end 3D asset pipeline optimizing Blender models for WebXR & interactive web-based experiences.',
        link: 'https://github.com/ponphoenix',
    },
    {
        iconUrl: python,
        theme: 'btn-back-grey',
        name: 'Data Processing Tools',
        description: 'SciPy-powered data processing toolkit with HYSPLIT integration for meteorological modeling & analysis.',
        link: 'https://github.com/ponphoenix',
    }
];
