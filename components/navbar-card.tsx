"use client";

import CardNav from "./card-nav";
import { useTheme } from "./theme-provider";

const NavbarCard = () => {
  const { theme } = useTheme();

  // Education-focused navigation items
  const items = [
    {
      label: "Subjects",
      bgColor: theme === "dark" ? "#1a1625" : "#f3f4f6",
      textColor: theme === "dark" ? "#EDEDED" : "#111111",
      links: [
        { label: "Computer Science", href: "/subjects/computer-science", ariaLabel: "Computer Science subjects" },
        { label: "Mathematics", href: "/subjects/mathematics", ariaLabel: "Mathematics subjects" },
        { label: "Physics", href: "/subjects/physics", ariaLabel: "Physics subjects" },
        { label: "Chemistry", href: "/subjects/chemistry", ariaLabel: "Chemistry subjects" },
        { label: "Biology", href: "/subjects/biology", ariaLabel: "Biology subjects" },
      ],
    },
    {
      label: "Topics",
      bgColor: theme === "dark" ? "#1f1a2e" : "#e5e7eb",
      textColor: theme === "dark" ? "#EDEDED" : "#111111",
      links: [
        { label: "Latest Discussions", href: "/?sort=latest", ariaLabel: "Latest discussion topics" },
        { label: "Most Discussed", href: "/?sort=discussed", ariaLabel: "Most discussed topics" },
        { label: "Study Groups", href: "/topics/study-groups", ariaLabel: "Study groups" },
        { label: "Exam Prep", href: "/topics/exam-prep", ariaLabel: "Exam preparation topics" },
        { label: "Course Help", href: "/topics/course-help", ariaLabel: "Course help topics" },
      ],
    },
    {
      label: "Resources",
      bgColor: theme === "dark" ? "#271e37" : "#d1d5db",
      textColor: theme === "dark" ? "#EDEDED" : "#111111",
      links: [
        { label: "Study Materials", href: "/resources/study-materials", ariaLabel: "Study materials" },
        { label: "Practice Problems", href: "/resources/practice", ariaLabel: "Practice problems" },
        { label: "Textbooks", href: "/resources/textbooks", ariaLabel: "Textbook resources" },
        { label: "Tutoring", href: "/resources/tutoring", ariaLabel: "Tutoring services" },
      ],
    },
  ];

  return (
    <CardNav
      items={items}
      baseColor={theme === "dark" ? "#121214" : "#FFFFFF"}
      menuColor={theme === "dark" ? "#EDEDED" : "#111111"}
      buttonBgColor={theme === "dark" ? "#818CF8" : "#6366F1"}
      buttonTextColor="#FFFFFF"
    />
  );
};

export default NavbarCard;


