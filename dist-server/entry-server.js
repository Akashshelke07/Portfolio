import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import ReactDOMServer from "react-dom/server";
import { motion, AnimatePresence } from "framer-motion";
import Typewriter from "typewriter-effect";
import { ArrowUpRight, ExternalLink, X, ChevronLeft, ChevronRight, Send, Github, Linkedin, Twitter, Mail, Brain, Rocket, Camera, Tablet, Cpu, Code, Server, Smartphone, Layout, Monitor, Database, Zap, Command, Cloud, Briefcase, Trophy, Terminal, GraduationCap, Network } from "lucide-react";
import { PiCloudDuotone, PiChartLineUpDuotone, PiSigmaDuotone, PiBrainDuotone, PiChalkboardTeacherDuotone } from "react-icons/pi";
import * as React from "react";
import { useState } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { FaMedal, FaPython, FaJs, FaJava, FaDocker, FaRobot, FaBrain } from "react-icons/fa";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import * as LabelPrimitive from "@radix-ui/react-label";
import * as ToastPrimitives from "@radix-ui/react-toast";
const profilePhoto = "/Portfolio/assets/profile-photo-DGogPQgv.jpeg";
const CORE_CONCEPTS = [
  {
    title: "Cloud Computing",
    description: "Deploying and scaling systems on cloud infrastructure.",
    icon: PiCloudDuotone,
    iconColorClass: "text-sky-600",
    pillBorderClass: "border-sky-200",
    pillIconBgClass: "bg-sky-100",
    cardIconBgClass: "bg-sky-50"
  },
  {
    title: "Finance",
    description: "Applying financial principles to real-world decisions.",
    icon: PiChartLineUpDuotone,
    iconColorClass: "text-emerald-600",
    pillBorderClass: "border-emerald-200",
    pillIconBgClass: "bg-emerald-100",
    cardIconBgClass: "bg-emerald-50"
  },
  {
    title: "Mathematics",
    description: "Strong analytical foundation behind every solution.",
    icon: PiSigmaDuotone,
    iconColorClass: "text-indigo-600",
    pillBorderClass: "border-indigo-200",
    pillIconBgClass: "bg-indigo-100",
    cardIconBgClass: "bg-indigo-50"
  },
  {
    title: "AI",
    description: "Engineering intelligent, production-grade AI systems.",
    icon: PiBrainDuotone,
    iconColorClass: "text-purple-600",
    pillBorderClass: "border-purple-200",
    pillIconBgClass: "bg-purple-100",
    cardIconBgClass: "bg-purple-50"
  },
  {
    title: "Teaching",
    description: "Sharing knowledge and mentoring others to grow.",
    icon: PiChalkboardTeacherDuotone,
    iconColorClass: "text-amber-600",
    pillBorderClass: "border-amber-200",
    pillIconBgClass: "bg-amber-100",
    cardIconBgClass: "bg-amber-50"
  }
];
function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };
  return /* @__PURE__ */ jsx("section", { id: "home", className: "min-h-screen flex items-center pt-8 pb-16 relative overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)]", children: /* @__PURE__ */ jsx("div", { className: "container mx-auto px-4 md:px-6 relative z-10", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-6", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.8, delay: 0.5 },
        className: "relative flex flex-col justify-center items-center",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute -inset-4 bg-black rounded-full blur-3xl opacity-20" }),
            /* @__PURE__ */ jsx(
              "img",
              {
                src: profilePhoto,
                alt: "Akash Shelke",
                className: "relative w-64 h-64 sm:w-80 sm:h-80 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-white/20 shadow-2xl"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-4 w-full max-w-64 sm:max-w-80 lg:max-w-80 flex flex-col items-center text-center", children: [
            /* @__PURE__ */ jsx("p", { className: "text-3xl md:text-4xl font-bold tracking-tight text-black", children: "Akash Shelke Patil" }),
            /* @__PURE__ */ jsx("h2", { className: "mt-1 text-2xl md:text-3xl font-bold tracking-wide text-sky-700", children: /* @__PURE__ */ jsx(
              Typewriter,
              {
                options: {
                  strings: [
                    "AI Engineer",
                    "Educator",
                    "Finance Enthusiast"
                  ],
                  autoStart: true,
                  loop: true
                }
              }
            ) }),
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: "mailto:akashshelke594@gmail.com",
                className: "group mt-2 inline-flex items-center gap-1 text-sm md:text-base font-medium text-neutral-700 hover:text-sky-700 transition-colors duration-200 whitespace-nowrap",
                children: [
                  /* @__PURE__ */ jsx("span", { className: "underline-offset-4 group-hover:underline", children: "akashshelke594@gmail.com" }),
                  /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 shrink-0 text-sky-700 stroke-[2.25] translate-y-[0.5px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200", "aria-hidden": "true" })
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        variants: containerVariants,
        initial: "hidden",
        animate: "visible",
        className: "space-y-4 text-center max-w-6xl mx-auto",
        children: [
          /* @__PURE__ */ jsx(
            motion.p,
            {
              variants: itemVariants,
              className: "text-lg md:text-xl max-w-4xl mx-auto leading-snug font-semibold text-foreground",
              children: "AI Engineer with a strong foundation in finance and mathematics, focused on system architecture, complex problem-solving, and engineering scalable solutions. I also teach, write, and share insights on deep tech, AI, and technical solution architecture."
            }
          ),
          /* @__PURE__ */ jsx(
            motion.p,
            {
              variants: itemVariants,
              className: "text-lg md:text-xl mx-auto leading-relaxed font-extrabold pt-3 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-800 drop-shadow-sm italic",
              children: '"Driving innovation through AI engineering, system design, and architecture to solve complex real-world challenges."'
            }
          ),
          /* @__PURE__ */ jsx(
            motion.div,
            {
              variants: itemVariants,
              className: "text-lg md:text-xl text-black mx-auto leading-relaxed font-bold flex flex-wrap items-center justify-center gap-x-2 gap-y-3 pt-2",
              children: CORE_CONCEPTS.map((concept) => {
                const Icon = concept.icon;
                return /* @__PURE__ */ jsxs(
                  "span",
                  {
                    className: `group inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-full border ${concept.pillBorderClass} shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-sm align-middle whitespace-nowrap`,
                    children: [
                      /* @__PURE__ */ jsx(
                        "span",
                        {
                          className: `flex items-center justify-center w-6 h-6 rounded-full ${concept.pillIconBgClass} group-hover:scale-110 transition-transform duration-300`,
                          children: /* @__PURE__ */ jsx(Icon, { className: `w-4 h-4 ${concept.iconColorClass}`, "aria-hidden": "true" })
                        }
                      ),
                      concept.title
                    ]
                  },
                  concept.title
                );
              })
            }
          )
        ]
      }
    )
  ] }) }) });
}
const nutanLogo = "/Portfolio/assets/col-CeCkxH_4.webp";
const aspirImg = "/Portfolio/assets/aspir-CNs2Iakx.jpg";
const manipalLogo = "/Portfolio/assets/ma-u213WUyL.webp";
const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
function formatMonthYear(date) {
  return `${MONTH_LABELS[date.getMonth()]} ${date.getFullYear()}`;
}
function formatDateRange(start, end, now = /* @__PURE__ */ new Date()) {
  const startLabel = formatMonthYear(start);
  const endLabel = now < end ? "Present" : formatMonthYear(end);
  return `${startLabel} – ${endLabel}`;
}
function About() {
  const manipalDuration = formatDateRange(new Date(2027, 0, 1), new Date(2029, 0, 1));
  return /* @__PURE__ */ jsx("section", { id: "about", className: "py-20 bg-muted/30 relative", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 md:px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "text-left mb-16", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-bold tracking-tight text-red-800 leading-none", children: "Education." }),
      /* @__PURE__ */ jsx("div", { className: "h-1 w-40 md:w-52 bg-red-800 rounded-full mt-0" })
    ] }),
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.3 },
        className: "max-w-6xl mx-auto md:mx-0 space-y-8 md:ml-16 lg:ml-28",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-sm gap-5 md:gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6", children: [
              /* @__PURE__ */ jsx("div", { className: "bg-white p-2 rounded-full border border-black/10 shadow-sm shrink-0 flex items-center justify-center w-20 h-20 md:w-24 md:h-24 overflow-hidden mx-auto sm:mx-0", children: /* @__PURE__ */ jsx("img", { src: manipalLogo, alt: "Manipal University Jaipur Logo", className: "w-full h-full object-contain p-1" }) }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-1.5 text-center sm:text-left", children: [
                /* @__PURE__ */ jsx("h4", { className: "font-bold text-foreground text-lg", children: "Manipal University Jaipur" }),
                /* @__PURE__ */ jsx("p", { className: "text-slate-700 font-medium", children: "Master of Business Administration" })
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "mt-4 md:mt-0 flex flex-col items-center text-center gap-1 shrink-0 md:ml-auto", children: /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-muted-foreground/80 bg-muted/50 w-fit px-2 py-0.5 rounded-full", children: manipalDuration }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-sm gap-5 md:gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6", children: [
              /* @__PURE__ */ jsx("div", { className: "bg-white p-2 rounded-full border border-black/10 shadow-sm shrink-0 flex items-center justify-center w-20 h-20 md:w-24 md:h-24 overflow-hidden mx-auto sm:mx-0", children: /* @__PURE__ */ jsx("img", { src: aspirImg, alt: "Aspire Logo", className: "w-[140%] max-w-none object-contain scale-[1.2]" }) }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-1.5 text-center sm:text-left", children: [
                /* @__PURE__ */ jsx("h4", { className: "font-bold text-foreground text-lg", children: "Aspire Institute" }),
                /* @__PURE__ */ jsx("p", { className: "text-slate-700 font-medium", children: "Founded by Harvard Business School." })
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "mt-4 md:mt-0 flex flex-col items-center text-center gap-1 shrink-0 md:ml-auto", children: /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-muted-foreground/80 bg-muted/50 w-fit px-2 py-0.5 rounded-full", children: "April 29 – June 30, 2026" }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-sm gap-5 md:gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6", children: [
              /* @__PURE__ */ jsx("div", { className: "bg-white p-1.5 rounded-full border border-black/10 shadow-sm shrink-0 flex items-center justify-center mx-auto sm:mx-0", children: /* @__PURE__ */ jsx("img", { src: nutanLogo, alt: "Savitribai Phule Pune University Logo", className: "w-20 h-20 md:w-24 md:h-24 rounded-full object-contain" }) }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-1.5 text-center sm:text-left", children: [
                /* @__PURE__ */ jsx("h4", { className: "font-bold text-foreground text-lg", children: "Savitribai Phule Pune University" }),
                /* @__PURE__ */ jsx("p", { className: "text-slate-700 font-medium", children: "Bachelor of Engineering in Information Technology" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "mt-4 md:mt-0 flex flex-col items-center text-center gap-1 shrink-0 md:ml-auto", children: [
              /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-muted-foreground/80 bg-muted/50 w-fit px-2 py-0.5 rounded-full", children: "Jul 2022 – Jul 2026" }),
              /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-muted-foreground/80", children: "CGPA: 7.28" })
            ] })
          ] })
        ]
      }
    )
  ] }) });
}
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const Card = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("rounded-lg border bg-card text-card-foreground shadow-sm", className), ...props })
);
Card.displayName = "Card";
const CardHeader = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("flex flex-col space-y-1.5 p-6", className), ...props })
);
CardHeader.displayName = "CardHeader";
const CardTitle = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("h3", { ref, className: cn("text-2xl font-semibold leading-none tracking-tight", className), ...props })
);
CardTitle.displayName = "CardTitle";
const CardDescription = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("p", { ref, className: cn("text-sm text-muted-foreground", className), ...props })
);
CardDescription.displayName = "CardDescription";
const CardContent = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("p-6 pt-0", className), ...props })
);
CardContent.displayName = "CardContent";
const CardFooter = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("flex items-center p-6 pt-0", className), ...props })
);
CardFooter.displayName = "CardFooter";
const freelanceLogo = "data:image/jpeg;base64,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";
const scaleFullLogo = "/Portfolio/assets/scalefull__logo-DJ5iyx0Q.png";
function Experience() {
  const experiences = [
    {
      role: "Full Stack Developer",
      company: "Contract Freelancer",
      logo: freelanceLogo,
      duration: formatDateRange(new Date(2025, 9, 1), new Date(2026, 8, 1)),
      location: "Pune (Remote)",
      links: [
        { label: "S. Brainiac Learning", url: "https://www.sbrainiaclearning.com/" },
        { label: "Humanity Conserve", url: "https://www.humanityconserve.co.in/" }
      ],
      bullets: [
        "Developed two production-grade MERN applications: S. Brainiac Learning (E-learning) and Humanity Conserve (Toy Library Management).",
        "Built core modules for authentication, role-based access, course management, inventory, rentals, payments, and progress tracking.",
        "Integrated Razorpay, AWS S3, Firebase, Google Sheets API, and JWT authentication.",
        "Managed database design, bulk Excel/CSV imports, deployment on Vercel and Render, and production support."
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "ScaleFull Technologies LLP",
      logo: scaleFullLogo,
      duration: "Dec 2024 – Feb 2025",
      location: "Pune (Remote)",
      bullets: [
        "Designed and integrated an AI-powered recommendation engine using Scikit-learn and Sentence-Transformers, personalizing travel suggestions based on user mood, budget, and preferences.",
        "Built the full-stack application layer with React.js, Node.js, Express, and MongoDB, integrating the AI engine via custom API interfaces.",
        "Built a Python/Flask microservice that used NLP-based embeddings and Sentence-Transformers to match users with destinations from large-scale Kaggle datasets.",
        "Contributed to the full development life cycle — from data pre-processing and model selection to API integration, testing, and deployment."
      ]
    }
  ];
  return /* @__PURE__ */ jsx("section", { id: "experience", className: "py-20 relative", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 md:px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "text-left mb-16", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-bold tracking-tight text-red-800 leading-none", children: "Experience." }),
      /* @__PURE__ */ jsx("div", { className: "h-1 w-40 md:w-52 bg-red-800 rounded-full mt-0" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "max-w-6xl mx-auto md:mx-0 space-y-8 md:ml-16 lg:ml-28", children: experiences.map((exp, idx) => /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "0px" },
        transition: { duration: 0.3, delay: idx * 0.1 },
        children: /* @__PURE__ */ jsxs(Card, { className: "w-full border-border/50 bg-card/50 backdrop-blur-sm shadow-sm", children: [
          /* @__PURE__ */ jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-start items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 min-w-0 text-center sm:text-left", children: [
              exp.logo && /* @__PURE__ */ jsx("div", { className: "shrink-0 mt-1 w-20 h-16 sm:w-24 sm:h-20 bg-white p-2 rounded-md shadow-sm border border-gray-100 flex items-center justify-center", children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: exp.logo,
                  alt: `${exp.company} logo`,
                  className: "max-w-full max-h-full w-auto h-auto object-contain rounded-sm"
                }
              ) }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center sm:items-start min-w-0", children: [
                /* @__PURE__ */ jsx(CardTitle, { className: "text-base sm:text-lg xl:text-xl text-foreground font-bold", children: exp.company }),
                /* @__PURE__ */ jsx("div", { className: "mt-1 text-sm sm:text-base xl:text-lg text-slate-800 font-semibold flex flex-wrap items-center justify-center sm:justify-start", children: /* @__PURE__ */ jsx("span", { className: "", children: exp.role }) }),
                /* @__PURE__ */ jsx("div", { className: "h-px w-full max-w-[220px] bg-black/25 mt-2" }),
                exp.links && exp.links.length > 0 && /* @__PURE__ */ jsx("div", { className: "flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 mt-2", children: exp.links.map((link, lIdx) => /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-x-3", children: [
                  lIdx > 0 && /* @__PURE__ */ jsx("span", { className: "text-black/25", children: "|" }),
                  /* @__PURE__ */ jsx(
                    "a",
                    {
                      href: link.url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "text-sm text-red-600 hover:text-red-700 hover:underline transition-colors",
                      children: link.label
                    }
                  )
                ] }, lIdx)) })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center text-center shrink-0 gap-1", children: [
              /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-muted-foreground/80 bg-muted/50 w-fit px-2 py-0.5 rounded-full", children: exp.duration }),
              exp.location && /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: exp.location })
            ] })
          ] }) }),
          /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("ul", { className: "space-y-2 mt-2 pl-4 sm:pl-[88px] md:pl-[104px]", children: exp.bullets.map((bullet, bIdx) => /* @__PURE__ */ jsxs("li", { className: "text-slate-700 text-sm flex items-start", children: [
            /* @__PURE__ */ jsx("span", { className: "text-black mr-2 mt-1 -ml-1 text-lg leading-none", children: "•" }),
            /* @__PURE__ */ jsx("span", { children: bullet })
          ] }, bIdx)) }) })
        ] })
      },
      idx
    )) })
  ] }) });
}
const yoloHackImg = "/Portfolio/assets/YoloHack-tkxz6Yvt.jpg";
const hack2Img = "/Portfolio/assets/hack2-Cj5S4Ytg.jpg";
const gssocImg = "/Portfolio/assets/Gssoc-C1yXSuxU.jpg";
const gdgcImg = "/Portfolio/assets/GDGC-DBYVCVXP.webp";
function ImageSlider({ images, altText, onImageClick, heightClassName = "h-40" }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  return /* @__PURE__ */ jsxs("div", { className: `relative overflow-hidden rounded-xl border border-border/50 shadow-sm group ${heightClassName} bg-white flex items-center justify-center`, children: [
    /* @__PURE__ */ jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsx(
      motion.img,
      {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
        transition: { duration: 0.2 },
        src: images[currentIndex],
        alt: altText,
        className: "w-full h-full object-contain cursor-pointer",
        onClick: () => onImageClick(images[currentIndex])
      },
      currentIndex
    ) }),
    images.length > 1 && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: prevImage,
          className: "absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity",
          children: /* @__PURE__ */ jsx(ChevronLeft, { size: 18 })
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: nextImage,
          className: "absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity",
          children: /* @__PURE__ */ jsx(ChevronRight, { size: 18 })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5", children: images.map((_, idx) => /* @__PURE__ */ jsx("div", { className: `w-1.5 h-1.5 rounded-full transition-colors ${idx === currentIndex ? "bg-white" : "bg-white/50"}` }, idx)) })
    ] })
  ] });
}
function Certificates() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const achievements = [
    {
      title: "Technical Mentor",
      description: "Selected for GirlScript Summer of Code, guiding open-source contributors.",
      icon: /* @__PURE__ */ jsx(FaMedal, { className: "w-6 h-6 text-yellow-500" }),
      images: [gssocImg]
    },
    {
      title: "Mentor - GDGC NMIET, Pune",
      description: "As a mentor, I guide bright minds on campus and collaborate with the GDG team to organize impactful workshops and events.",
      icon: /* @__PURE__ */ jsx(FaMedal, { className: "w-6 h-6 text-blue-500" }),
      images: [gdgcImg]
    },
    {
      title: "Mentor & Judge",
      description: "Mentor and Presentation Judge at the YOLO National-Level Hackathon, organized by 23 Ventures at MIT World Peace University.",
      icon: /* @__PURE__ */ jsx(FaMedal, { className: "w-6 h-6 text-yellow-500" }),
      images: [yoloHackImg, hack2Img]
    }
  ];
  const certificates = [
    {
      title: "Python",
      description: "Issued by Udemy. Demonstrated proficiency in Python programming and problem solving.",
      icon: /* @__PURE__ */ jsx(FaPython, { className: "w-6 h-6 text-blue-500" }),
      link: "https://drive.google.com/file/d/1H3L-VcdHf2lMN5Q0R280C6k6tL55FRr5/view?usp=drive_link"
    },
    {
      title: "JavaScript",
      description: "Issued by Udemy. Demonstrated proficiency in JavaScript programming.",
      icon: /* @__PURE__ */ jsx(FaJs, { className: "w-6 h-6 text-yellow-500" }),
      link: "https://drive.google.com/file/d/1eyvvCY8OJkE0_1viw8FXfKJfO1ew6pbe/view?usp=drive_link"
    },
    {
      title: "Java Certification",
      description: "Diamond MindGlance",
      icon: /* @__PURE__ */ jsx(FaJava, { className: "w-6 h-6 text-[#f89820]" }),
      link: "https://drive.google.com/file/d/1w3G-YR8VvhwijocbpPMnUIvcPRrOBggC/view?usp=drive_link"
    },
    {
      title: "Intermediate DevOps",
      description: "Issued by Udemy. Certified proficiency in DevOps tools and practices.",
      icon: /* @__PURE__ */ jsx(FaDocker, { className: "w-6 h-6 text-[#2496ED]" }),
      link: "https://drive.google.com/file/d/1TuwiRE_i8Kuyrq4nQ0eH-rD5Ac2fQuig/view?usp=drive_link"
    },
    {
      title: "Generative AI",
      description: "Issued by NxtWave. Focused on GenAI systems and prompt engineering.",
      icon: /* @__PURE__ */ jsx(FaRobot, { className: "w-6 h-6 text-indigo-500" }),
      link: "https://drive.google.com/file/d/1X2QeEIpjU-0yclnxCJf-oOddyAFJr90W/view?usp=sharing"
    },
    {
      title: "Machine Learning",
      description: "Issued by Internshala. Building predictive models and data analysis.",
      icon: /* @__PURE__ */ jsx(FaBrain, { className: "w-6 h-6 text-pink-500" }),
      link: "https://drive.google.com/file/d/1fyfKuY0uUSIsEA7zjNvh4MN0ZrVuFnva/view?usp=sharing"
    }
  ];
  return /* @__PURE__ */ jsxs("section", { id: "certificates", className: "py-20 bg-muted/30 relative", children: [
    /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 md:px-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-left mb-16", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-bold tracking-tight text-red-800 leading-none pb-2", children: "Areas of Expertise." }),
        /* @__PURE__ */ jsx("div", { className: "h-1 w-40 md:w-52 bg-red-800 rounded-full mt-2" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto space-y-12", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold text-red-800", children: "Expertise" }),
          /* @__PURE__ */ jsx("div", { className: "h-1 w-16 bg-red-800 rounded-full mt-1 mb-6" }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: achievements.map((item, idx) => /* @__PURE__ */ jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.95 },
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true, margin: "0px" },
              transition: { duration: 0.4, delay: idx * 0.1 },
              className: "flex flex-col p-6 rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm shadow-sm",
              children: /* @__PURE__ */ jsxs("div", { className: "space-y-4 w-full", children: [
                item.images && item.images.length > 0 && /* @__PURE__ */ jsx(ImageSlider, { images: item.images, altText: item.title, onImageClick: setSelectedImage }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("h3", { className: "font-semibold text-foreground text-lg leading-tight mb-1.5", children: item.title }),
                  /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: item.description })
                ] })
              ] })
            },
            idx
          )) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold text-red-800", children: "Certificates" }),
          /* @__PURE__ */ jsx("div", { className: "h-1 w-16 bg-red-800 rounded-full mt-1 mb-6" }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: certificates.map((item, idx) => /* @__PURE__ */ jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.95 },
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true, margin: "0px" },
              transition: { duration: 0.4, delay: idx * 0.1 },
              className: "flex flex-col p-6 rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm shadow-sm h-full",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "space-y-2 w-full flex-grow", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                    /* @__PURE__ */ jsx("span", { className: "shrink-0", children: item.icon }),
                    /* @__PURE__ */ jsx("h3", { className: "font-semibold text-foreground text-lg leading-tight", children: item.title })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: item.description })
                ] }),
                item.link && /* @__PURE__ */ jsx("div", { className: "mt-4 pt-4 border-t border-border/30", children: /* @__PURE__ */ jsxs(
                  "button",
                  {
                    onClick: () => setSelectedCertificate(item.link),
                    className: "inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors",
                    children: [
                      "View Certificate ",
                      /* @__PURE__ */ jsx(ExternalLink, { size: 14 })
                    ]
                  }
                ) })
              ]
            },
            idx
          )) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(AnimatePresence, { children: selectedImage && /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: () => setSelectedImage(null),
        className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4 cursor-zoom-out",
        children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setSelectedImage(null),
              className: "absolute top-4 right-4 md:top-6 md:right-6 text-white/70 hover:text-white bg-black/50 hover:bg-black/80 rounded-full p-2 transition-all z-10",
              children: /* @__PURE__ */ jsx(X, { className: "w-6 h-6 md:w-8 md:h-8" })
            }
          ),
          /* @__PURE__ */ jsx(
            motion.img,
            {
              initial: { scale: 0.9 },
              animate: { scale: 1 },
              exit: { scale: 0.9 },
              src: selectedImage,
              alt: `Expanded view of ${(selectedImage == null ? void 0 : selectedImage.split("/").pop()) ?? "image"}`,
              className: "max-w-full max-h-[90vh] rounded-lg shadow-2xl object-contain cursor-default",
              onClick: (e) => e.stopPropagation()
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsx(AnimatePresence, { children: selectedCertificate && /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: () => setSelectedCertificate(null),
        className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4",
        children: /* @__PURE__ */ jsxs(
          motion.div,
          {
            className: "relative w-full max-w-5xl h-[90vh] md:h-[85vh] bg-background rounded-xl overflow-hidden shadow-2xl flex flex-col",
            initial: { scale: 0.9, y: 20 },
            animate: { scale: 1, y: 0 },
            exit: { scale: 0.9, y: 20 },
            onClick: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between p-3 md:p-4 border-b border-border/50 bg-muted/30", children: [
                /* @__PURE__ */ jsx("h3", { className: "font-semibold text-foreground text-sm md:text-base", children: "Certificate Preview" }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: () => setSelectedCertificate(null),
                    className: "bg-black/5 hover:bg-black/10 text-foreground rounded-full p-1.5 md:p-2 transition-all",
                    children: /* @__PURE__ */ jsx(X, { className: "w-5 h-5 md:w-6 md:h-6" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("div", { className: "w-full flex-grow p-1 md:p-2 bg-muted/10", children: /* @__PURE__ */ jsx(
                "iframe",
                {
                  src: selectedCertificate.replace(/\/view\?usp=(sharing|drive_link)/, "/preview"),
                  className: "w-full h-full border-0 rounded-lg shadow-inner bg-white",
                  title: "Certificate Preview",
                  allow: "autoplay"
                }
              ) })
            ]
          }
        )
      }
    ) })
  ] });
}
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsx(
      Comp,
      {
        className: cn(buttonVariants({ variant, size, className })),
        ref,
        ...props
      }
    );
  }
);
Button.displayName = "Button";
const Input = React.forwardRef(
  ({ className, type, ...props }, ref) => {
    return /* @__PURE__ */ jsx(
      "input",
      {
        type,
        className: cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Input.displayName = "Input";
const Textarea = React.forwardRef(
  ({ className, ...props }, ref) => {
    return /* @__PURE__ */ jsx(
      "textarea",
      {
        className: cn(
          "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Textarea.displayName = "Textarea";
const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);
const Label = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  LabelPrimitive.Root,
  {
    ref,
    className: cn(labelVariants(), className),
    ...props
  }
));
Label.displayName = LabelPrimitive.Root.displayName;
let memoryState = { toasts: [] };
let listeners = [];
function toast({ ...props }) {
  const id = Math.random().toString(36).slice(2, 9);
  const newToast = {
    ...props,
    id
  };
  memoryState = {
    ...memoryState,
    toasts: [newToast, ...memoryState.toasts].slice(0, 5)
  };
  listeners.forEach((listener) => listener(memoryState));
  setTimeout(() => {
    memoryState = {
      ...memoryState,
      toasts: memoryState.toasts.filter((t) => t.id !== id)
    };
    listeners.forEach((listener) => listener(memoryState));
  }, 5e3);
  return id;
}
function useToast() {
  const [state, setState] = React.useState(memoryState);
  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      listeners = listeners.filter((l) => l !== setState);
    };
  }, [state]);
  return {
    ...state,
    toast
  };
}
const mapIcon = "/Portfolio/assets/map-C9WaQaoK.png";
const mailIcon = "/Portfolio/assets/mail-DpfIUwVa.png";
function normalize(text) {
  return text.toLowerCase().replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s").replace(/7/g, "t").replace(/@/g, "a").replace(/\$/g, "s").replace(/[^a-z\s]/g, "").replace(/\s+/g, " ");
}
const TARGET = "(you|youre|ur|u|your)";
const INSULT = "(idiot|moron|loser|bastard|bitch|asshole|worthless|stupid|pathetic)";
const ABUSE_PATTERNS = [
  /\bf+u+c*k+ *(you|u|off)\b/,
  /\bk+i+l+l+ *(you|u|yourself|urself)\b/,
  /\bd+i+e+ *(you|u)\b/,
  new RegExp(`\\b${TARGET}\\b(?:\\s+\\w+){0,3}?\\s+${INSULT}\\b`),
  /\bh+a+t+e+ *you\b/,
  /\br+a+c+i+s+t+\b/,
  /\bn+a+z+i+\b/
];
function moderateMessage(message, honeypot) {
  if (honeypot && honeypot.trim().length > 0) {
    return { allowed: false, reason: "honeypot" };
  }
  const normalized = normalize(message.trim());
  for (const pattern of ABUSE_PATTERNS) {
    if (pattern.test(normalized)) {
      return { allowed: false, reason: "abusive" };
    }
  }
  return { allowed: true };
}
function Contact() {
  const { toast: toast2 } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [website, setWebsite] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    const nameRegex = /^[a-zA-Z\s]{3,50}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!nameRegex.test(formData.name.trim())) {
      toast2({
        title: "Invalid Name",
        description: "Please enter a valid name (letters and spaces only, minimum 3 characters).",
        variant: "destructive"
      });
      return;
    }
    if (!emailRegex.test(formData.email.trim())) {
      toast2({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return;
    }
    if (formData.message.trim().length < 10) {
      toast2({
        title: "Message Too Short",
        description: "Please enter a message of at least 10 characters so I can understand your request.",
        variant: "destructive"
      });
      return;
    }
    const moderation = moderateMessage(formData.message, website);
    if (!moderation.allowed) {
      toast2({
        title: "Please revise your message",
        description: "Keep it respectful and on-topic so I can understand and respond properly.",
        variant: "destructive"
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "6c190bd7-013a-4d96-aed4-40e58feeafd9",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Project Requirement from ${formData.name}`,
          from_name: "Portfolio Contact Form"
        })
      });
      const result = await response.json();
      if (result.success) {
        toast2({
          title: "Message sent successfully!",
          description: "Thank you for reaching out. I will get back to you soon.",
          variant: "default"
        });
        setFormData({ name: "", email: "", message: "" });
        setWebsite("");
      } else {
        toast2({
          title: "Submission failed",
          description: result.message || "Something went wrong. Please try again or email me directly.",
          variant: "destructive"
        });
      }
    } catch {
      toast2({
        title: "Submission failed",
        description: "A network error occurred. Please try again or email me directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsx("section", { id: "contact", className: "py-20 relative", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 md:px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "text-center space-y-4 mb-16", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-bold tracking-tight", children: "Get In Touch" }),
      /* @__PURE__ */ jsx("div", { className: "h-1 w-20 bg-black mx-auto rounded-full" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto pt-4 text-lg", children: "Have a project in mind or want to discuss opportunities? I'd love to hear from you." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-start relative z-10", children: [
      /* @__PURE__ */ jsx(
        motion.div,
        {
          initial: { opacity: 0, x: -20 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.3 },
          className: "space-y-6",
          children: [
            {
              imgUrl: mapIcon,
              title: "Location",
              value: "Pune, Maharashtra, India",
              isLink: false,
              iconClass: "bg-white border-gray-100 shadow-md shadow-gray-200/50"
            },
            {
              imgUrl: mailIcon,
              title: "Email",
              value: "akashshelke594@gmail.com",
              isLink: true,
              href: "mailto:akashshelke594@gmail.com",
              iconClass: "bg-white border-gray-100 shadow-md shadow-gray-200/50"
            }
          ].map((item, index) => /* @__PURE__ */ jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.3, delay: index * 0.1 },
              className: "flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 p-6 rounded-2xl border-2 border-gray-100 bg-white shadow-lg group",
              children: [
                /* @__PURE__ */ jsx("div", { className: "shrink-0", children: /* @__PURE__ */ jsx("img", { src: item.imgUrl, alt: item.title, className: "w-10 h-10 md:w-12 md:h-12 object-contain drop-shadow-md" }) }),
                /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0 w-full", children: [
                  /* @__PURE__ */ jsx("h3", { className: "font-bold text-gray-500 text-xs sm:text-sm uppercase tracking-wider mb-1", children: item.title }),
                  item.isLink ? /* @__PURE__ */ jsxs("a", { href: item.href, className: "inline-flex items-center gap-1.5 text-base sm:text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors break-words sm:break-normal group/link", children: [
                    /* @__PURE__ */ jsx("span", { children: item.value }),
                    /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 shrink-0 text-sky-700 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200", "aria-hidden": "true" })
                  ] }) : /* @__PURE__ */ jsx("p", { className: "text-base sm:text-lg font-bold text-gray-900 break-words sm:break-normal block", children: item.value })
                ] })
              ]
            },
            index
          ))
        }
      ),
      /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.3 },
          className: "p-8 rounded-2xl border-2 border-gray-100 shadow-2xl relative overflow-hidden group transition-all duration-500",
          children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-black/5 to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" }),
            /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6 relative z-10", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "website",
                  value: website,
                  onChange: (e) => setWebsite(e.target.value),
                  tabIndex: -1,
                  autoComplete: "off",
                  className: "absolute left-[-9999px] top-auto w-px h-px overflow-hidden",
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsx(Label, { htmlFor: "name", className: "text-gray-900 font-bold", children: "Full Name" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    id: "name",
                    placeholder: "Enter your full name",
                    required: true,
                    className: "bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-500 focus-visible:ring-black h-12 border-2",
                    value: formData.name,
                    onChange: (e) => setFormData({ ...formData, name: e.target.value })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsx(Label, { htmlFor: "email", className: "text-gray-900 font-bold", children: "Email Address" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    id: "email",
                    type: "email",
                    placeholder: "Enter your email address",
                    required: true,
                    className: "bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-500 focus-visible:ring-black h-12 border-2",
                    value: formData.email,
                    onChange: (e) => setFormData({ ...formData, email: e.target.value })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsx(Label, { htmlFor: "message", className: "text-gray-900 font-bold", children: "Project Details & Message" }),
                /* @__PURE__ */ jsx(
                  Textarea,
                  {
                    id: "message",
                    placeholder: "Tell me about your project requirements, goals, or timeline...",
                    rows: 5,
                    required: true,
                    className: "bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-500 focus-visible:ring-black resize-none pt-4 border-2",
                    value: formData.message,
                    onChange: (e) => setFormData({ ...formData, message: e.target.value })
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(
                Button,
                {
                  type: "submit",
                  className: "w-full h-12 bg-black hover:bg-slate-800 text-white rounded-lg transition-all",
                  disabled: isSubmitting,
                  children: isSubmitting ? /* @__PURE__ */ jsx("span", { className: "animate-pulse", children: "Sending..." }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                    "Send Message ",
                    /* @__PURE__ */ jsx(Send, { className: "ml-2 w-4 h-4" })
                  ] })
                }
              )
            ] })
          ]
        }
      )
    ] })
  ] }) });
}
function Footer() {
  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/Akashshelke07/",
      icon: Github,
      colorClass: "text-[#181717] hover:bg-[#181717]/10"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/akash-kailas-shelke-5b1520259/",
      icon: Linkedin,
      colorClass: "text-[#0A66C2] hover:bg-[#0A66C2]/10"
    },
    {
      name: "X (Twitter)",
      url: "https://x.com/akashshelke07",
      icon: Twitter,
      colorClass: "text-[#1DA1F2] hover:bg-[#1DA1F2]/10"
    },
    {
      name: "Email",
      url: "mailto:akashshelke594@gmail.com",
      icon: Mail,
      colorClass: "text-[#EA4335] hover:bg-[#EA4335]/10"
    }
  ];
  return /* @__PURE__ */ jsx("footer", { className: "border-t border-border/50 bg-background py-10", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 flex flex-col items-center justify-between text-center space-y-6", children: [
    /* @__PURE__ */ jsx("div", { className: "flex space-x-6", children: socialLinks.map((link) => /* @__PURE__ */ jsxs(
      "a",
      {
        href: link.url,
        target: link.name !== "Email" ? "_blank" : void 0,
        rel: link.name !== "Email" ? "noopener noreferrer" : void 0,
        className: `group relative flex items-center justify-center p-2 rounded-full transition-all duration-300 hover:scale-110 ${link.colorClass}`,
        children: [
          /* @__PURE__ */ jsx(link.icon, { className: "w-6 h-6" }),
          /* @__PURE__ */ jsx("span", { className: "sr-only", children: link.name }),
          /* @__PURE__ */ jsxs("span", { className: "absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-[#1e1e1e] text-white text-xs font-semibold rounded-lg opacity-0 translate-y-1 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-xl z-20", children: [
            link.name,
            /* @__PURE__ */ jsx("span", { className: "absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#1e1e1e] rotate-45 rounded-sm -z-10" })
          ] })
        ]
      },
      link.name
    )) }),
    /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Akash Shelke. All rights reserved."
    ] })
  ] }) });
}
const ToastProvider = ToastPrimitives.Provider;
const ToastViewport = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  ToastPrimitives.Viewport,
  {
    ref,
    className: cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className
    ),
    ...props
  }
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;
const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
const Toast = React.forwardRef(({ className, variant, ...props }, ref) => {
  return /* @__PURE__ */ jsx(
    ToastPrimitives.Root,
    {
      ref,
      className: cn(toastVariants({ variant }), className),
      ...props
    }
  );
});
Toast.displayName = ToastPrimitives.Root.displayName;
const ToastClose = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  ToastPrimitives.Close,
  {
    ref,
    className: cn(
      "absolute right-2 top-2 rounded-md p-1 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100",
      className
    ),
    "toast-close": "",
    ...props,
    children: "X"
  }
));
ToastClose.displayName = ToastPrimitives.Close.displayName;
const ToastTitle = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  ToastPrimitives.Title,
  {
    ref,
    className: cn("text-sm font-semibold", className),
    ...props
  }
));
ToastTitle.displayName = ToastPrimitives.Title.displayName;
const ToastDescription = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  ToastPrimitives.Description,
  {
    ref,
    className: cn("text-sm opacity-90", className),
    ...props
  }
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;
function Toaster() {
  const { toasts } = useToast();
  return /* @__PURE__ */ jsxs(ToastProvider, { children: [
    toasts.map(function({ id, title, description, action, ...props }) {
      return /* @__PURE__ */ jsxs(Toast, { ...props, children: [
        /* @__PURE__ */ jsxs("div", { className: "grid gap-1", children: [
          title && /* @__PURE__ */ jsx(ToastTitle, { children: title }),
          description && /* @__PURE__ */ jsx(ToastDescription, { children: description })
        ] }),
        action,
        /* @__PURE__ */ jsx(ToastClose, {})
      ] }, id);
    }),
    /* @__PURE__ */ jsx(ToastViewport, {})
  ] });
}
function FloatingElement({
  icon: Icon,
  className = "",
  delay = 0,
  duration = 5,
  yOffset = 20,
  rotate = 10
}) {
  return /* @__PURE__ */ jsx(
    motion.div,
    {
      initial: { opacity: 0, y: yOffset },
      animate: {
        opacity: [0.1, 0.3, 0.1],
        y: [0, -yOffset, 0],
        rotate: [0, rotate, -rotate, 0],
        scale: [1, 1.15, 1]
      },
      transition: {
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      },
      className: `absolute pointer-events-none drop-shadow-[0_0_20px_rgba(37,99,235,0.4)] ${className}`,
      children: /* @__PURE__ */ jsx(Icon, { className: "w-14 h-14 md:w-24 md:h-24 text-black" })
    }
  );
}
const TechMesh = () => /* @__PURE__ */ jsxs("svg", { className: "absolute inset-0 w-full h-full opacity-[0.05] -z-10", viewBox: "0 0 800 800", children: [
  /* @__PURE__ */ jsx(
    motion.path,
    {
      d: "M100 100 L300 200 L200 400 L500 300 L700 500 L400 700 L100 600 Z",
      fill: "none",
      stroke: "url(#gradient)",
      strokeWidth: "1",
      initial: { pathLength: 0, opacity: 0 },
      animate: { pathLength: 1, opacity: 1 },
      transition: { duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
    }
  ),
  /* @__PURE__ */ jsx(
    motion.circle,
    {
      cx: "300",
      cy: "200",
      r: "4",
      fill: "#000000",
      animate: { scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] },
      transition: { duration: 2, repeat: Infinity }
    }
  ),
  /* @__PURE__ */ jsx(
    motion.circle,
    {
      cx: "500",
      cy: "300",
      r: "4",
      fill: "#000000",
      animate: { scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] },
      transition: { duration: 2, delay: 0.5, repeat: Infinity }
    }
  ),
  /* @__PURE__ */ jsx(
    motion.circle,
    {
      cx: "200",
      cy: "400",
      r: "3",
      fill: "#000000",
      animate: { scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] },
      transition: { duration: 2, delay: 1, repeat: Infinity }
    }
  ),
  /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: "gradient", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
    /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "#000000" }),
    /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "#000000" })
  ] }) })
] });
const floatingIcons = [
  // Row 1 (Top 0-20%)
  { icon: Brain, className: "top-[8%] left-[10%]", delay: 0, duration: 8 },
  { icon: Rocket, className: "top-[12%] left-[38%]", delay: 4, duration: 10 },
  { icon: Camera, className: "top-[5%] left-[60%]", delay: 2, duration: 9 },
  { icon: Tablet, className: "top-[15%] left-[85%]", delay: 5, duration: 11 },
  // Row 2 (Upper-Middle 20-40%)
  { icon: Cpu, className: "top-[30%] left-[15%]", delay: 1.5, duration: 9 },
  { icon: Code, className: "top-[25%] left-[32%]", delay: 0.5, duration: 7 },
  { icon: Server, className: "top-[35%] left-[65%]", delay: 3, duration: 10 },
  { icon: Smartphone, className: "top-[28%] left-[90%]", delay: 2.2, duration: 8 },
  // Row 3 (Center 40-60%)
  { icon: Layout, className: "top-[50%] left-[8%]", delay: 1, duration: 8 },
  { icon: Monitor, className: "top-[55%] left-[40%]", delay: 3.5, duration: 10 },
  { icon: Database, className: "top-[45%] left-[58%]", delay: 1.8, duration: 9 },
  { icon: Zap, className: "top-[52%] left-[82%]", delay: 0.8, duration: 7 },
  // Row 4 (Lower-Middle 60-80%)
  { icon: Command, className: "top-[75%] left-[12%]", delay: 2.6, duration: 11 },
  { icon: Cloud, className: "top-[65%] left-[35%]", delay: 1.2, duration: 8 },
  { icon: Briefcase, className: "top-[72%] left-[62%]", delay: 4, duration: 11 },
  { icon: Trophy, className: "top-[68%] left-[88%]", delay: 2.5, duration: 9 },
  // Row 5 (Bottom 80-100%)
  { icon: Terminal, className: "top-[85%] left-[18%]", delay: 2, duration: 9 },
  { icon: GraduationCap, className: "top-[95%] left-[42%]", delay: 1.5, duration: 8 },
  { icon: Send, className: "top-[88%] left-[68%]", delay: 3.5, duration: 12 },
  { icon: Network, className: "top-[92%] left-[85%]", delay: 4.2, duration: 10 }
];
function GlobalAnimations() {
  return /* @__PURE__ */ jsxs("div", { className: "fixed inset-0 pointer-events-none z-0 overflow-hidden h-full", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#00000018_1px,transparent_1px),linear-gradient(to_bottom,#00000018_1px,transparent_1px)] bg-[size:40px_40px]" }),
    floatingIcons.map((item, i) => /* @__PURE__ */ jsx(
      FloatingElement,
      {
        icon: item.icon,
        className: item.className,
        delay: item.delay,
        duration: item.duration
      },
      i
    )),
    /* @__PURE__ */ jsx(TechMesh, {}),
    /* @__PURE__ */ jsx("div", { className: "absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-black/5 rounded-full blur-[120px] -z-20 animate-pulse" }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-black/5 rounded-full blur-[120px] -z-20 animate-pulse" }),
    /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,rgba(0,0,0,0.03)_0%,transparent_50%)]" }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_100%,rgba(0,0,0,0.03)_0%,transparent_50%)]" })
  ] });
}
function App() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background text-foreground selection:bg-black/30 selection:text-black font-sans relative", children: [
    /* @__PURE__ */ jsx(GlobalAnimations, {}),
    /* @__PURE__ */ jsxs("main", { children: [
      /* @__PURE__ */ jsx(Hero, {}),
      /* @__PURE__ */ jsx("hr", { className: "w-full border-t-2 border-dashed border-red-600 relative z-10" }),
      /* @__PURE__ */ jsx(Experience, {}),
      /* @__PURE__ */ jsx("hr", { className: "w-full border-t-2 border-dashed border-red-600 relative z-10" }),
      /* @__PURE__ */ jsx(About, {}),
      /* @__PURE__ */ jsx("hr", { className: "w-full border-t-2 border-dashed border-red-600 relative z-10" }),
      /* @__PURE__ */ jsx(Certificates, {}),
      /* @__PURE__ */ jsx("hr", { className: "w-full border-t-2 border-dashed border-red-600 relative z-10" }),
      /* @__PURE__ */ jsx(Contact, {})
    ] }),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(Toaster, {})
  ] });
}
function render() {
  return ReactDOMServer.renderToString(/* @__PURE__ */ jsx(App, {}));
}
export {
  render
};
