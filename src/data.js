import p1 from "./assets/Screent.png";
import p2 from "./assets/project-2.png";
import p3 from "./assets/project-3.png";
import p4 from "./assets/project-4.png";
import p5 from "./assets/project-5.png";
import p6 from "./assets/project-6.png";
import p7 from "./assets/Screenshot1.png";
import p8 from "./assets/p8.png";


let startYear = new Date().getFullYear(); // current year
let baseYear = 2024;                      // starting reference year
let baseSum = 1;                        // starting sum

let yearsPassed = startYear - baseYear;
let sum = baseSum + yearsPassed;

export const filters = [
    {
        name: "All",
        id: "all",
    },
    {
        name: "Dashboard",
        id: "dashboard",
    },
    {
        name: "Mobile App",
        id: "mobile-app",
    },
    {
        name: "Website",
        id: "website",
    },
    
];

export const projects = [
    {
        name: "My Portfilio",
        href: "https://sudhirkdnw.netlify.app/",
        image: p1,
        tags: ["mobile-app", "website"],
    },
    {
        name: "Kisan.AI",
        href: "https://github.com/Sudhirkdnw/kisanai",
        image: p2,
        tags: ["dashboard", "website","mobile-app"],
    },
    {
        name: "InkandInk.co.Uk",
        href: "https://inkandink.co.uk/",
        image: p3,
        tags: ["mobile-app","website"],
    },
    {
        name: "MAPECO:The Best Professional",
        href: "https://mapeco.be/",
        image: p4,
        tags: ["mobile-app","website"],
    },
    {
        name: "Panchratna Jeweller's (E-Comm.)",
        href: "",
        image: p5,
        tags: ["website", "dashboard"],
    },
    {
        name: "Mani Jeweller's (E-Comm.)",
        href: "",
        image: p6,
        tags: ["website"],
    },
    {
        name: "Student Management System ",
        href: "https://github.com/Sudhirkdnw/Student_Managment_System",
        image: p7,
        tags: ["dashboard"],
    },
    {
        name: "Kisan.AI Deshboard ",
        href: "https://github.com/Sudhirkdnw/SIH",
        image: p8,
        tags: ["dashboard"],
    }
];

export const achievements = [
    {
        id: 1,
        year: 4,
        description: "SUCCESSFULLY<br />COMPLETED<br />PROJECTS",
    },
    {
        id: 2,
        year: sum,
        description: "YEARS OF<br />EXPERIENCE",
    },
    {
        id: 3,
        year: 25,
        description: "TECHNOLOGIES",
    },
    {
        id: 4,
        year:12,
        description: "COMMUNITY<br />POSTS",
    },
];

export const expsum = sum; // Exporting the sum variable for use in other components