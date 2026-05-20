"use client"

import React from "react"

import { useEffect, useState } from "react"

export default function Portfolio() {
  const [formData, setFormData] = useState({
    title: "",
    email: "",
    description: "",
  })
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [activeFilter, setActiveFilter] = useState("all")




  useEffect(() => {
    // Smooth scrolling for navigation links
    const handleNavClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement
      if (target.hash) {
        e.preventDefault()
        const element = document.querySelector(target.hash)
        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
        }
      }
    }

    const navLinks = document.querySelectorAll('a[href^="#"]')
    navLinks.forEach((link) => link.addEventListener("click", handleNavClick))

    // Navbar background on scroll
    const handleScroll = () => {
      const navbar = document.querySelector(".navbar") as HTMLElement
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add("scrolled")
        } else {
          navbar.classList.remove("scrolled")
        }
      }
    }

    window.addEventListener("scroll", handleScroll)

    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in")
        }
      })
    }, observerOptions)

    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el))

    return () => {
      navLinks.forEach((link) => link.removeEventListener("click", handleNavClick))
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [])

  const skills = {
    "Backend (.NET)": ["ASP.NET Core (.NET 8/9)", "REST APIs", "WebSocket APIs", "JWT Auth & Identity", "Entity Framework Core", "Swagger"],
    "Web Frontend": ["React", "Redux Toolkit", "React Router", "TailwindCSS", "Bootstrap", "Vite", "Axios", "HTML5/CSS3/JS"],
    "Mobile (Flutter)": ["Flutter (Dart)", "GetX", "Riverpod", "Provider", "Hive", "Dio", "Google Maps", "Firebase"],
    Databases: ["PostgreSQL", "SQL Server", "Cloud Firestore", "Hive"],
    "Cloud & DevOps": ["AWS S3", "Firebase Admin SDK", "Git/GitHub", "Docker (Basic)"],
    "AI & Tools": ["Prompt Engineering (Very Good)", "AI Integration", "Postman", "Swagger", "Visual Studio", "Android Studio", "VS Code"],
  }

  const projects = [
    // ── Massar Platform ──────────────────────────────────────────────────
    {
      group: "massar",
      title: "Massar Web Frontend",
      subtitle: "React / Vite — Marketplace Web Interface",
      description: [
        "Developed a responsive, high-performance web interface for a marketplace platform using React and Vite. Engineered scalable state management with Redux Toolkit, implemented dynamic routing via React Router, and crafted modern, accessible UI components leveraging a combination of TailwindCSS and React-Bootstrap."
      ],
      tags: ["React", "Vite", "Redux Toolkit", "React Router", "TailwindCSS"],
      githubLink: "",
      isPrivate: true,
    },
    {
      group: "massar",
      title: "Massar Backend API",
      subtitle: ".NET 8 / ASP.NET Core — Marketplace REST API",
      description: [
        "Built a secure and scalable RESTful API for the Massar marketplace using ASP.NET Core and PostgreSQL. Engineered robust features including JWT authentication, BCrypt password hashing, and seamless AWS S3 integration for efficient cloud storage of user media and assets."
      ],
      tags: [".NET 8", "ASP.NET Core", "PostgreSQL", "JWT", "AWS S3", "EF Core"],
      githubLink: "",
      isPrivate: true,
    },
    {
      group: "massar",
      title: "Massar Mobile App",
      subtitle: "Flutter — Cross-Platform Marketplace App",
      description: [
        "Developed a feature-rich, cross-platform mobile application for a marketplace platform using Flutter and Riverpod for scalable state management. Integrated complex location-based services via Google Maps and Geolocator, while streamlining network requests with Dio and implementing seamless media file handling for users and service providers."
      ],
      tags: ["Flutter", "Riverpod", "Google Maps", "Dio", "Geolocator"],
      githubLink: "",
      isPrivate: true,
    },
    {
      group: "massar",
      title: "Massar Admin Dashboard",
      subtitle: "React / Vite — Platform Admin Portal",
      description: [
        "Developed the administrative web portal for the Massar platform using React and Vite. Designed a clean, responsive user interface utilizing Bootstrap and integrated secure API communications via Axios to enable comprehensive management of marketplace activities and user data."
      ],
      tags: ["React", "Vite", "Bootstrap", "Axios"],
      githubLink: "",
      isPrivate: true,
    },
    // ── AI Visual Assistant ───────────────────────────────────────────────
    {
      group: "ai",
      title: "AI Visual Assistant for the Visually Impaired",
      subtitle: "Flutter / Provider — Accessibility App",
      description: [
        "Engineered an accessible mobile application designed to assist visually impaired users using Flutter and Provider. Integrated native device hardware (Camera, Speech-to-Text, and Text-to-Speech) alongside WebSockets to process real-time voice commands and deliver AI-driven auditory feedback about the user's surroundings."
      ],
      tags: ["Flutter", "Provider", "WebSocket", "STT/TTS", "Gemini AI", "Accessibility"],
      githubLink: "https://github.com/aboodzatar",
      isPrivate: false,
    },
    {
      group: "ai",
      title: "AI Visual Assistant Backend",
      subtitle: ".NET 8 / ASP.NET Core — WebSocket + Gemini Vision API",
      description: [
        "Designed and implemented a scalable RESTful and WebSocket API using C# and ASP.NET Core. The backend orchestrates a complex processing pipeline featuring Base64 image validation, real-time data streaming, and direct integration with Google's Gemini Vision AI to deliver rapid auditory feedback to the companion mobile app."
      ],
      tags: [".NET 8", "WebSocket", "Gemini Vision AI", "REST API", "C#"],
      githubLink: "https://github.com/aboodzatar",
      isPrivate: false,
    },
    // ── Ghusun IoT ────────────────────────────────────────────────────────
    {
      group: "ghusun",
      title: "Ghusun — Smart Greenhouse IoT Mobile App",
      subtitle: "Flutter — Smart Farming Mobile Frontend",
      description: [
        "Developed the cross-platform mobile frontend for an IoT-based smart greenhouse system. Integrated with a custom ASP.NET Core backend and Firebase Cloud Messaging to provide farmers with real-time sensor dashboards, manual actuator controls, and predictive crop insights powered by Google's Gemini AI."
      ],
      tags: ["Flutter", "Firebase FCM", "IoT", "Gemini AI", "Real-time"],
      githubLink: "",
      isPrivate: true,
    },
    {
      group: "ghusun",
      title: "Ghusun API Core Backend",
      subtitle: ".NET 9 / ASP.NET Core — Scalable IoT REST API",
      description: [
        "Architected a robust, highly scalable RESTful API for an IoT greenhouse ecosystem using ASP.NET Core (.NET 9) and PostgreSQL with Entity Framework Core. Implemented secure JWT-based identity authentication and integrated the Firebase Admin SDK to push real-time automation alerts and sensor notifications to mobile clients."
      ],
      tags: [".NET 9", "ASP.NET Core", "PostgreSQL", "JWT", "Firebase Admin", "EF Core"],
      githubLink: "",
      isPrivate: true,
    },
    // ── Flutter Apps ─────────────────────────────────────────────────────
    {
      group: "flutter",
      title: "Tawjihi / University Guide App",
      subtitle: "Flutter / GetX — Educational App with Google AI & i18n",
      description: [
        "Developed a cross-platform educational application using Flutter and GetX for state management. The app integrates with Google Generative AI to provide smart insights and features a comprehensive Jordanian university education dataset to guide high school (Tawjihi) graduates. Implemented secure local storage and internationalization (i18n) for a robust, bilingual user experience."
      ],
      tags: ["Flutter", "GetX", "Google Generative AI", "i18n", "Secure Storage"],
      githubLink: "https://github.com/aboodzatar",
      isPrivate: false,
    },
    {
      group: "flutter",
      title: "Offline Expense Tracker",
      subtitle: "Flutter / GetX — Offline-First Finance App",
      description: [
        "Built a robust, offline-first personal finance application using Flutter and GetX for reactive state management. Implemented efficient local data persistence with Hive database and created interactive visual dashboards using fl_chart to help users seamlessly track and categorize their daily expenses."
      ],
      tags: ["Flutter", "GetX", "Hive", "fl_chart", "Offline-First"],
      githubLink: "https://github.com/aboodzatar",
      isPrivate: false,
    },
    {
      group: "flutter",
      title: "Cloud-Integrated Flutter Application",
      subtitle: "Flutter / Firebase — Full-Stack Cloud App",
      description: [
        "Developed a dynamic, full-stack Flutter application utilizing GetX state management and the complete Firebase ecosystem. Implemented secure user authentication, real-time NoSQL database operations via Cloud Firestore, and seamless media uploads with Firebase Storage. Enhanced the user interface with interactive elements like Lottie animations and a rating system."
      ],
      tags: ["Flutter", "GetX", "Firebase Auth", "Firestore", "Lottie"],
      githubLink: "https://github.com/aboodzatar",
      isPrivate: false,
    },
    // ── Web & .NET ────────────────────────────────────────────────────────
    {
      group: "web",
      title: "iTeam System",
      subtitle: "ASP.NET Core — Secure MVC + REST API",
      description: [
        "Delivered a secure full-stack web app with role-based JWT authentication (Admin/User) using ASP.NET Core MVC.",
        "Designed PostgreSQL schema and implemented full CRUD operations with Entity Framework Core.",
        "Accompanied by a Flutter mobile client that consumes the same REST API.",
      ],
      tags: ["ASP.NET Core", "PostgreSQL", "JWT", "EF Core", "Flutter"],
      githubLink: "",
      isPrivate: true,
    },
    {
      group: "web",
      title: "ITNation API",
      subtitle: "ASP.NET Core — Production REST API",
      description: [
        "Engineered a production-ready REST API with token-based security and role-based access control.",
        "Designed a dynamic MVC frontend with real-time data rendering and an optimized user interface.",
      ],
      tags: ["ASP.NET Core", "REST API", "JWT", "Security", "MVC"],
      githubLink: "",
      isPrivate: true,
    },
  ]

  const achievements = [
    {
      title: "JoPACC 2025",
      description: "National Fintech programming competition — built a Flutter banking integration app with sandbox APIs and data visualization.",
      icon: "bi-trophy-fill",
    },
    {
      title: "ACM-JUCPC",
      description: "Participant in the Jordan University Competitive Programming Contest, solving algorithmic challenges under time pressure.",
      icon: "bi-code-slash",
    },
    {
      title: "NonNerds Course Instructor",
      description: "Published 2 paid courses (OOP in Java & Data Structures in C++) on NonNerds platform with 200+ enrolled students (2024–2026).",
      icon: "bi-person-video3",
    },
    {
      title: "YouTube Educator",
      description: "@a.zforprograming — 600+ subscribers, 55K+ views, 65+ Arabic videos covering OOP, DSA, C++, Java, and project tutorials.",
      icon: "bi-youtube",
    },
  ]

  const training = [
    {
      title: "Mobile Developer Trainee",
      organization: "Maysalward",
      duration: "90 Hours",
      description: "Intensive professional training in Flutter architecture, production mobile workflows, state management, and industry best practices.",
    },
    {
      title: ".NET Backend Development",
      organization: "UBA Jordan",
      duration: "1 Month",
      description: "Enterprise-grade API development, database design, JWT security, and industry-standard coding practices.",
    },
    {
      title: "Flutter Development Bootcamp",
      organization: "Udemy",
      duration: "Self-Paced",
      description: "Comprehensive Flutter & Dart bootcamp covering widgets, state management, Firebase, APIs, and app publishing.",
    },
    {
      title: "Full-Stack Web Development",
      organization: "YouTube Self-Study",
      duration: "Self-Paced",
      description: "Extensive self-directed learning covering React, ASP.NET Core MVC, Entity Framework Core, and Web Dev fundamentals (HTML/CSS/JS/Bootstrap).",
    },
  ]

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        rel="stylesheet"
      />

      <style>{`
        :root {
          --primary: #00d4ff;
          --primary-dark: #00a8cc;
          --secondary: #7c3aed;
          --accent: #f59e0b;
          --bg-dark: #0a0a0f;
          --bg-card: #12121a;
          --bg-card-hover: #1a1a25;
          --text-primary: #ffffff;
          --text-secondary: #a1a1aa;
          --border-color: #27272a;
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background-color: var(--bg-dark);
          color: var(--text-primary);
          font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
          line-height: 1.6;
          overflow-x: hidden;
        }

        /* Navbar */
        .navbar {
          background: transparent;
          transition: all 0.3s ease;
          padding: 1rem 0;
        }

        .navbar.scrolled {
          background: rgba(10, 10, 15, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 30px rgba(0, 212, 255, 0.1);
        }

        .navbar-brand {
          font-weight: 700;
          font-size: 1.5rem;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-link {
          color: var(--text-secondary) !important;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-link:hover {
          color: var(--primary) !important;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        /* Hero Section */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          padding-top: 80px;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle at 30% 30%, rgba(0, 212, 255, 0.08) 0%, transparent 50%),
                      radial-gradient(circle at 70% 70%, rgba(124, 58, 237, 0.08) 0%, transparent 50%);
          animation: pulse 15s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.1) rotate(5deg); }
        }

        .profile-image-container {
          position: relative;
          width: 280px;
          height: 280px;
          margin: 0 auto 2rem;
        }

        .profile-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border: 4px solid var(--primary);
          box-shadow: 0 0 40px rgba(0, 212, 255, 0.3),
                      0 0 80px rgba(0, 212, 255, 0.1);
          transition: all 0.5s ease;
          background: var(--bg-card);
        }

        .profile-image:hover {
          transform: scale(1.05);
          box-shadow: 0 0 60px rgba(0, 212, 255, 0.5),
                      0 0 100px rgba(0, 212, 255, 0.2);
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, var(--text-primary) 0%, var(--primary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: var(--primary);
          margin-bottom: 1rem;
          font-weight: 500;
        }

        .hero-location {
          color: var(--text-secondary);
          font-size: 1.1rem;
          margin-bottom: 2rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .social-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 50px;
          color: var(--text-primary);
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .social-link:hover {
          background: var(--primary);
          color: var(--bg-dark);
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
        }

        /* Section Styles */
        section {
          padding: 100px 0;
          position: relative;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 3rem;
          text-align: center;
          position: relative;
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          border-radius: 2px;
        }

        /* Cards */
        .custom-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 2rem;
          height: 100%;
          transition: all 0.4s ease;
        }

        .custom-card:hover {
          transform: translateY(-10px);
          border-color: var(--primary);
          box-shadow: 0 20px 40px rgba(0, 212, 255, 0.15);
        }

        /* About Section */
        .about-text {
          font-size: 1.15rem;
          line-height: 1.8;
          color: var(--text-secondary);
        }

        .highlight {
          color: var(--primary);
          font-weight: 600;
        }

        .stat-card {
          text-align: center;
          padding: 2rem;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .stat-label {
          color: var(--text-secondary);
          font-size: 1rem;
          margin-top: 0.5rem;
        }

        /* Skills Section */
        .skill-category {
          margin-bottom: 2rem;
        }

        .skill-category-title {
          color: var(--primary);
          font-weight: 600;
          margin-bottom: 1rem;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .skill-tag {
          background: rgba(0, 212, 255, 0.1);
          border: 1px solid rgba(0, 212, 255, 0.3);
          color: var(--text-primary);
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .skill-tag:hover {
          background: var(--primary);
          color: var(--bg-dark);
          transform: scale(1.05);
        }

        /* Projects */
        .project-card {
          position: relative;
          overflow: hidden;
        }

        .project-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .project-subtitle {
          color: var(--primary);
          font-size: 0.95rem;
          margin-bottom: 1rem;
        }

        .project-description {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .project-description li {
          margin-bottom: 0.5rem;
          list-style: none;
          position: relative;
          padding-left: 1.5rem;
        }

        .project-description li::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: var(--primary);
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .project-tag {
          background: rgba(124, 58, 237, 0.2);
          color: var(--secondary);
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.8rem;
          border: 1px solid rgba(124, 58, 237, 0.3);
        }

        /* Education */
        .education-card {
          position: relative;
          padding-left: 2rem;
          border-left: 3px solid var(--primary);
        }

        .education-icon {
          position: absolute;
          left: -18px;
          top: 0;
          width: 35px;
          height: 35px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--bg-dark);
        }

        .education-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .education-institution {
          color: var(--primary);
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
        }

        .education-details {
          color: var(--text-secondary);
        }

        .gpa-badge {
          display: inline-block;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: var(--bg-dark);
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-weight: 700;
          margin: 1rem 0;
        }

        /* Achievements */
        .achievement-card {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
        }

        .achievement-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, var(--accent), #f97316);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          color: var(--bg-dark);
          flex-shrink: 0;
        }

        .achievement-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .achievement-description {
          color: var(--text-secondary);
        }

        /* Training */
        .training-card {
          position: relative;
        }

        .training-duration {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: var(--primary);
          color: var(--bg-dark);
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .training-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
          padding-right: 80px;
        }

        .training-org {
          color: var(--primary);
          margin-bottom: 1rem;
        }

        .training-description {
          color: var(--text-secondary);
        }

        /* YouTube Section */
        .youtube-section {
          background: linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(0, 212, 255, 0.1));
        }

        .youtube-stats {
          display: flex;
          gap: 2rem;
          justify-content: center;
          flex-wrap: wrap;
          margin: 2rem 0;
        }

        .youtube-stat {
          text-align: center;
        }

        .youtube-stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: #ff0000;
        }

        .youtube-stat-label {
          color: var(--text-secondary);
        }

        .youtube-link {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background: #ff0000;
          color: white;
          padding: 1rem 2rem;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .youtube-link:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 30px rgba(255, 0, 0, 0.3);
          color: white;
        }

        /* Contact Section */
        .contact-card {
          text-align: center;
        }

        .contact-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 1.5rem;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          color: var(--bg-dark);
        }

        .contact-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .contact-info {
          color: var(--text-secondary);
        }

        .contact-info a {
          color: var(--primary);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .contact-info a:hover {
          color: var(--secondary);
        }

        .availability-badge {
          display: inline-block;
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          margin-top: 2rem;
          animation: glow 2s ease-in-out infinite;
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.5); }
          50% { box-shadow: 0 0 40px rgba(16, 185, 129, 0.8); }
        }

        /* Footer */
        footer {
          background: var(--bg-card);
          padding: 3rem 0;
          text-align: center;
          border-top: 1px solid var(--border-color);
        }

        .footer-text {
          color: var(--text-secondary);
        }

        /* Animations */
        .fade-in {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease;
        }

        .fade-in.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }

          .hero-subtitle {
            font-size: 1.2rem;
          }

          .profile-image-container {
            width: 200px;
            height: 200px;
          }

          .section-title {
            font-size: 2rem;
          }

          .stat-number {
            font-size: 2rem;
          }

          .youtube-stat-number {
            font-size: 2rem;
          }
        }

        /* Scroll to top button */
        .scroll-top {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 50px;
          height: 50px;
          background: var(--primary);
          color: var(--bg-dark);
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          transition: all 0.3s ease;
          z-index: 1000;
          opacity: 0.9;
        }

        .scroll-top:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 212, 255, 0.4);
        }

        /* Download CV Button */
        .download-cv-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 2rem;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: var(--bg-dark);
          text-decoration: none;
          font-weight: 700;
          font-size: 1.1rem;
          border-radius: 50px;
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
        }

        .download-cv-btn:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 15px 40px rgba(0, 212, 255, 0.5);
          color: var(--bg-dark);
        }

        /* Contact Form Styles */
        .contact-form {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 2rem;
        }

        .form-control {
          background: var(--bg-dark);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          border-radius: 8px;
          padding: 0.875rem 1rem;
          transition: all 0.3s ease;
        }

        .form-control:focus {
          background: var(--bg-dark);
          border-color: var(--primary);
          color: var(--text-primary);
          box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.2);
        }

        .form-control::placeholder {
          color: var(--text-secondary);
        }

        .form-label {
          color: var(--text-primary);
          font-weight: 500;
          margin-bottom: 0.5rem;
        }

        .submit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          width: 100%;
          padding: 1rem 2rem;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: var(--bg-dark);
          border: none;
          font-weight: 700;
          font-size: 1rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0, 212, 255, 0.4);
        }

        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .form-success {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: #10b981;
          padding: 1rem;
          border-radius: 8px;
          text-align: center;
          margin-top: 1rem;
        }

        .form-error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #ef4444;
          padding: 1rem;
          border-radius: 8px;
          text-align: center;
          margin-top: 1rem;
        }

        .navbar-toggler {
          border-color: var(--primary) !important;
        }

        .navbar-toggler-icon {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(0, 212, 255, 1)' strokeLinecap='round' strokeMiterlimit='10' strokeWidth='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e") !important;
        }
      `}</style>

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg fixed-top">
        <div className="container">
          <a className="navbar-brand" href="#home">
            {"<AZ />"}
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav gap-3">
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#skills">Skills</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">Projects</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#education">Education</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#achievements">Achievements</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="profile-image-container fade-in">
                {/* Replace "/profile.jpg" with your actual image path */}
                <img
                  src="/6600.jpeg"
                  alt="Abood Zatar - Software Engineer"
                  className="profile-image"
                />
              </div>
              <h1 className="hero-title fade-in">ABDALHADI ZATAR</h1>
              <p className="hero-subtitle fade-in">Fullstack & Mobile Developer | .NET · React · Flutter</p>
              <p className="hero-location fade-in">
                <i className="bi bi-geo-alt-fill me-2"></i>
                Amman, Jordan
              </p>
              <div className="social-links fade-in">
                <a target="_blank" href="mailto:aboodwork2026@gmail.com" className="social-link">
                  <i className="bi bi-envelope-fill"></i>
                  Email
                </a>
                <a target="_blank" href="https://github.com/aboodzatar" className="social-link">
                  <i className="bi bi-github"></i>
                  GitHub
                </a>
                <a target="_blank" href="https://www.linkedin.com/in/abood-zatar-181872254" className="social-link">
                  <i className="bi bi-linkedin"></i>
                  LinkedIn
                </a>
                <a href="https://youtube.com/@a.zforprograming" target="_blank" rel="noopener noreferrer" className="social-link">
                  <i className="bi bi-youtube"></i>
                  YouTube
                </a>
              </div>
              <div className="mt-4 fade-in" style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                <a
                  href="https://drive.google.com/file/d/18fnLb9r6ZPI8UGctjQa2vhegj3Oi1Y8z/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download-cv-btn"
                >
                  <i className="bi bi-file-earmark-person me-2"></i>
                  Web CV
                </a>
                <a
                  href="https://drive.google.com/file/d/1ru8LcmqahqYvUvTsJ_6fG_CjCnYLoQck/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download-cv-btn"
                  style={{ background: "linear-gradient(135deg, var(--secondary), #a855f7)" }}
                >
                  <i className="bi bi-phone me-2"></i>
                  Mobile CV
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <div className="container">
          <h2 className="section-title fade-in">About Me</h2>
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="custom-card fade-in">
                <p className="about-text">
                  Top-ranked Computer Science student (<span className="highlight">GPA: 3.79, Top 4 in Faculty of IT</span>) at the
                  University of Jordan with <span className="highlight">2+ years</span> building production applications.
                  Delivered <span className="highlight">10+ full-stack projects</span> across
                  <span className="highlight"> .NET Core</span>, <span className="highlight">React</span>, and <span className="highlight">Flutter</span> —
                  featuring JWT auth, WebSocket APIs, Firebase, AWS S3, and AI integrations.
                  Actively seeking a <span className="highlight">full-time position</span> as a Fullstack or Mobile Developer
                  where I can ship real products and grow fast. Educator with <span className="highlight">55K+ YouTube views</span>
                  and 200+ students taught, demonstrating strong communication skills and passion for technology.
                </p>
              </div>
            </div>
          </div>
          <div className="row mt-5">
            <div className="col-md-3 col-6">
              <div className="custom-card stat-card fade-in">
                <div className="stat-number">3.79</div>
                <div className="stat-label">GPA</div>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="custom-card stat-card fade-in">
                <div className="stat-number">Top 4</div>
                <div className="stat-label">Faculty Rank</div>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="custom-card stat-card fade-in">
                <div className="stat-number">10+</div>
                <div className="stat-label">Projects</div>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="custom-card stat-card fade-in">
                <div className="stat-number">55K+</div>
                <div className="stat-label">YouTube Views</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" style={{ background: "var(--bg-card)" }}>
        <div className="container">
          <h2 className="section-title fade-in">Technical Skills</h2>
          <div className="row">
            {Object.entries(skills).map(([category, skillList]) => (
              <div className="col-lg-4 col-md-6 mb-4" key={category}>
                <div className="custom-card fade-in">
                  <div className="skill-category">
                    <h4 className="skill-category-title">
                      <i className="bi bi-code-slash"></i>
                      {category}
                    </h4>
                    <div className="skill-tags">
                      {skillList.map((skill) => (
                        <span className="skill-tag" key={skill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="custom-card fade-in">
                <div className="skill-category">
                  <h4 className="skill-category-title">
                    <i className="bi bi-translate"></i>
                    Languages
                  </h4>
                  <div className="skill-tags">
                    <span className="skill-tag">Arabic (Native)</span>
                    <span className="skill-tag">English (Fluent)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <div className="container">
          <h2 className="section-title fade-in">Projects</h2>

          {/* Filter Tabs */}
          <div className="fade-in" style={{ display: "flex", gap: "0.6rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "2.5rem" }}>
            {[
              { id: "all", label: "All Projects", icon: "bi-grid-fill" },
              { id: "massar", label: "Massar Platform", icon: "bi-shop" },
              { id: "ai", label: "AI Visual Assistant", icon: "bi-robot" },
              { id: "ghusun", label: "Ghusun IoT", icon: "bi-thermometer-half" },
              { id: "flutter", label: "Flutter Apps", icon: "bi-phone-fill" },
              { id: "web", label: "Web & .NET", icon: "bi-globe" },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.4rem",
                  padding: "0.5rem 1.1rem",
                  borderRadius: "50px",
                  border: activeFilter === tab.id ? "1px solid var(--primary)" : "1px solid var(--border-color)",
                  background: activeFilter === tab.id ? "var(--primary)" : "var(--bg-card)",
                  color: activeFilter === tab.id ? "var(--bg-dark)" : "var(--text-secondary)",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  fontSize: "0.85rem",
                }}
              >
                <i className={`bi ${tab.icon}`}></i>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Project Count */}
          <p className="fade-in" style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: "2rem", fontSize: "0.9rem" }}>
            Showing {projects.filter(p => activeFilter === "all" || p.group === activeFilter).length} of {projects.length} projects
          </p>

          <div className="row">
            {projects
              .filter(p => activeFilter === "all" || p.group === activeFilter)
              .map((project, index) => (
                <div className="col-lg-6 mb-4" key={index}>
                  <div className="custom-card project-card fade-in">
                    {/* Group label chip */}
                    <div style={{ marginBottom: "0.75rem" }}>
                      <span style={{
                        fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em",
                        background: project.group === "massar" ? "rgba(245,158,11,0.15)" :
                          project.group === "ai" ? "rgba(168,85,247,0.15)" :
                            project.group === "ghusun" ? "rgba(16,185,129,0.15)" :
                              project.group === "flutter" ? "rgba(0,212,255,0.12)" :
                                "rgba(124,58,237,0.15)",
                        color: project.group === "massar" ? "#f59e0b" :
                          project.group === "ai" ? "#a855f7" :
                            project.group === "ghusun" ? "#10b981" :
                              project.group === "flutter" ? "var(--primary)" :
                                "var(--secondary)",
                        padding: "0.2rem 0.65rem",
                        borderRadius: "20px",
                        border: "1px solid currentColor",
                        opacity: 0.9,
                      }}>
                        {project.group === "massar" ? "Massar Platform" :
                          project.group === "ai" ? "AI Visual Assistant" :
                            project.group === "ghusun" ? "Ghusun IoT" :
                              project.group === "flutter" ? "Flutter Apps" : "Web & .NET"}
                      </span>
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.25rem" }}>
                      <h3 className="project-title" style={{ marginBottom: 0 }}>{project.title}</h3>
                      {project.isPrivate ? (
                        <span style={{ fontSize: "0.75rem", background: "rgba(161,161,170,0.15)", color: "var(--text-secondary)", padding: "0.2rem 0.6rem", borderRadius: "20px", border: "1px solid var(--border-color)", whiteSpace: "nowrap", marginLeft: "0.5rem", flexShrink: 0 }}>
                          <i className="bi bi-lock-fill me-1"></i>Private
                        </span>
                      ) : project.githubLink ? (
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                          style={{ fontSize: "0.75rem", background: "rgba(0,212,255,0.1)", color: "var(--primary)", padding: "0.2rem 0.6rem", borderRadius: "20px", border: "1px solid rgba(0,212,255,0.3)", textDecoration: "none", whiteSpace: "nowrap", marginLeft: "0.5rem", display: "inline-flex", alignItems: "center", gap: "0.3rem", transition: "all 0.3s ease", flexShrink: 0 }}
                          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--primary)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--bg-dark)"; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,212,255,0.1)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--primary)"; }}
                        >
                          <i className="bi bi-github"></i>GitHub
                        </a>
                      ) : null}
                    </div>

                    <p className="project-subtitle">{project.subtitle}</p>
                    <ul className="project-description">
                      {project.description.map((desc, i) => (
                        <li key={i}>{desc}</li>
                      ))}
                    </ul>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span className="project-tag" key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" style={{ background: "var(--bg-card)" }}>
        <div className="container">
          <h2 className="section-title fade-in">Education</h2>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="custom-card fade-in">
                <div className="education-card">
                  <div className="education-icon">
                    <i className="bi bi-mortarboard-fill"></i>
                  </div>
                  <h3 className="education-title">B.Sc. in Computer Science</h3>
                  <p className="education-institution">University of Jordan (UJ)</p>
                  <p className="education-details">Expected Graduation: Fall 2026</p>
                  <div className="gpa-badge">GPA: 3.79 / 4.0 - Ranked Top 4 in Faculty of IT</div>
                  <div className="mt-3">
                    <h5 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Relevant Coursework:</h5>
                    <div className="skill-tags">
                      {["Data Structures", "Algorithms", "Databases", "Software Engineering", "Web Development", "Object-Oriented Programming (OOP)"].map((course) => (
                        <span className="skill-tag" key={course}>{course}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements">
        <div className="container">
          <h2 className="section-title fade-in">Competitions & Achievements</h2>
          <div className="row">
            {achievements.map((achievement, index) => (
              <div className="col-lg-3 col-md-6 mb-4" key={index}>
                <div className="custom-card fade-in">
                  <div className="achievement-card">
                    <div className="achievement-icon">
                      <i className={`bi ${achievement.icon}`}></i>
                    </div>
                    <div>
                      <h4 className="achievement-title">{achievement.title}</h4>
                      <p className="achievement-description">{achievement.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section style={{ background: "var(--bg-card)" }}>
        <div className="container">
          <h2 className="section-title fade-in">Experience & Training</h2>
          <div className="row justify-content-center">
            {training.map((item, index) => (
              <div className="col-lg-5 col-md-6 mb-4" key={index}>
                <div className="custom-card training-card fade-in">
                  <span className="training-duration">{item.duration}</span>
                  <h4 className="training-title">{item.title}</h4>
                  <p className="training-org">{item.organization}</p>
                  <p className="training-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Section */}
      <section className="youtube-section">
        <div className="container">
          <h2 className="section-title fade-in">Content Creation</h2>
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="custom-card fade-in">
                <h3 style={{ color: "var(--text-primary)", marginBottom: "1rem" }}>
                  <i className="bi bi-youtube me-2" style={{ color: "#ff0000" }}></i>
                  @a.zforprograming
                </h3>
                <div className="youtube-stats">
                  <div className="youtube-stat">
                    <div className="youtube-stat-number">600+</div>
                    <div className="youtube-stat-label">Subscribers</div>
                  </div>
                  <div className="youtube-stat">
                    <div className="youtube-stat-number">65+</div>
                    <div className="youtube-stat-label">Videos</div>
                  </div>
                  <div className="youtube-stat">
                    <div className="youtube-stat-number">55K+</div>
                    <div className="youtube-stat-label">Lifetime Views</div>
                  </div>
                </div>
                <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
                  Producing educational programming content in Arabic and English covering Flutter, .NET, Algorithms,
                  and project tutorials. Demonstrating the ability to explain complex technical concepts clearly—a
                  vital skill for team collaboration and client-facing roles.
                </p>
                <a
                  href="https://youtube.com/@a.zforprograming"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="youtube-link"
                >
                  <i className="bi bi-youtube"></i>
                  Visit My Channel
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <div className="container">
          <h2 className="section-title fade-in">Get In Touch</h2>
          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="custom-card contact-card fade-in">
                <div className="contact-icon">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <h4 className="contact-title">Email</h4>
                <p className="contact-info">
                  <a href="mailto:aboodwork2026@gmail.com">aboodwork2026@gmail.com</a>
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="custom-card contact-card fade-in">
                <div className="contact-icon">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <h4 className="contact-title">Location</h4>
                <p className="contact-info">Amman, Jordan</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="custom-card contact-card fade-in">
                <div className="contact-icon">
                  <i className="bi bi-calendar-check-fill"></i>
                </div>
                <h4 className="contact-title">Availability</h4>
                <p className="contact-info">Open to full-time opportunities</p>
                <p className="contact-info" style={{ color: "var(--primary)", fontWeight: 600 }}>Available Immediately</p>
              </div>
            </div>
          </div>

          <div className="text-center fade-in mt-5">
            <div className="availability-badge">
              <i className="bi bi-check-circle-fill me-2"></i>
              Available for Immediate Start
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p className="footer-text">
            &copy; {new Date().getFullYear()} Abood Zatar. All Rights Reserved.
          </p>
          <div className="social-links justify-content-center mt-3" style={{ gap: "0.5rem" }}>
            <a target="_blank" href="https://github.com/aboodzatar" className="social-link" style={{ padding: "0.5rem 1rem" }}>
              <i className="bi bi-github"></i>
            </a>
            <a target="_blank" href="https://www.linkedin.com/in/abood-zatar-181872254" className="social-link" style={{ padding: "0.5rem 1rem" }}>
              <i className="bi bi-linkedin"></i>
            </a>
            <a href="https://youtube.com/@a.zforprograming" target="_blank" rel="noopener noreferrer" className="social-link" style={{ padding: "0.5rem 1rem" }}>
              <i className="bi bi-youtube"></i>
            </a>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
      >
        <i className="bi bi-arrow-up"></i>
      </button>

      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" async></script>
    </>
  )
}
