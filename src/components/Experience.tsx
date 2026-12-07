import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import freelanceLogo from "../free.jpg"
import scaleFullLogo from "../scalefull__logo.png"
import { formatDateRange } from "../lib/dateRange"

export function Experience() {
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
  ]

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-left mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-red-800 leading-none">Experience.</h2>
          <div className="h-1 w-40 md:w-52 bg-red-800 rounded-full mt-0" />
        </div>

        <div className="max-w-6xl mx-auto md:mx-0 space-y-8 md:ml-16 lg:ml-28">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
            >
              <Card className="w-full border-border/50 bg-card/50 backdrop-blur-sm shadow-sm">
                <CardHeader className="pb-2">
                  <div className="flex flex-col sm:flex-row sm:items-start items-center justify-between gap-4">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 min-w-0 text-center sm:text-left">
                      {/* Left: Logo */}
                      {exp.logo && (
                        <div className="shrink-0 mt-1 w-20 h-16 sm:w-24 sm:h-20 bg-white p-2 rounded-md shadow-sm border border-gray-100 flex items-center justify-center">
                          <img
                            src={exp.logo}
                            alt={`${exp.company} logo`}
                            className="max-w-full max-h-full w-auto h-auto object-contain rounded-sm"
                          />
                        </div>
                      )}

                      {/* Company & Role */}
                      <div className="flex flex-col items-center sm:items-start min-w-0">
                        <CardTitle className="text-base sm:text-lg xl:text-xl text-foreground font-bold">{exp.company}</CardTitle>
                        <div className="mt-1 text-sm sm:text-base xl:text-lg text-slate-800 font-semibold flex flex-wrap items-center justify-center sm:justify-start">
                          <span className="">{exp.role}</span>
                        </div>
                        <div className="h-px w-full max-w-[220px] bg-black/25 mt-2" />

                        {/* Project Links */}
                        {exp.links && exp.links.length > 0 && (
                          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 mt-2">
                            {exp.links.map((link, lIdx) => (
                              <span key={lIdx} className="flex items-center gap-x-3">
                                {lIdx > 0 && <span className="text-black/25">|</span>}
                                <a
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sm text-red-600 hover:text-red-700 hover:underline transition-colors"
                                >
                                  {link.label}
                                </a>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right: Duration & Location */}
                    <div className="flex flex-col items-center text-center shrink-0 gap-1">
                      <span className="text-sm font-medium text-muted-foreground/80 bg-muted/50 w-fit px-2 py-0.5 rounded-full">
                        {exp.duration}
                      </span>
                      {exp.location && (
                        <span className="text-sm text-muted-foreground">{exp.location}</span>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mt-2 pl-4 sm:pl-[88px] md:pl-[104px]">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-slate-700 text-sm flex items-start">
                        <span className="text-black mr-2 mt-1 -ml-1 text-lg leading-none">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
