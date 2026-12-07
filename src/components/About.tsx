import { motion } from "framer-motion"
import nutanLogo from "../col.webp"
import aspirImg from "../aspir.jpg"
import manipalLogo from "../ma.webp"
import { formatDateRange } from "../lib/dateRange"

export function About() {
  const manipalDuration = formatDateRange(new Date(2027, 0, 1), new Date(2029, 0, 1))

  return (
    <section id="about" className="py-20 bg-muted/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-left mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-red-800 leading-none">Education.</h2>
          <div className="h-1 w-40 md:w-52 bg-red-800 rounded-full mt-0" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="max-w-6xl mx-auto md:mx-0 space-y-8 md:ml-16 lg:ml-28"
        >
          {/* Manipal */}
          <div className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-sm gap-5 md:gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
              <div className="bg-white p-2 rounded-full border border-black/10 shadow-sm shrink-0 flex items-center justify-center w-20 h-20 md:w-24 md:h-24 overflow-hidden mx-auto sm:mx-0">
                <img src={manipalLogo} alt="Manipal University Jaipur Logo" className="w-full h-full object-contain p-1" />
              </div>
              <div className="space-y-1.5 text-center sm:text-left">
                <h4 className="font-bold text-foreground text-lg">Manipal University Jaipur</h4>
                <p className="text-slate-700 font-medium">Master of Business Administration</p>
              </div>
            </div>
            <div className="mt-4 md:mt-0 flex flex-col items-center text-center gap-1 shrink-0 md:ml-auto">
              <span className="text-sm font-medium text-muted-foreground/80 bg-muted/50 w-fit px-2 py-0.5 rounded-full">{manipalDuration}</span>
            </div>
          </div>

          {/* Aspire */}
          <div className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-sm gap-5 md:gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
              <div className="bg-white p-2 rounded-full border border-black/10 shadow-sm shrink-0 flex items-center justify-center w-20 h-20 md:w-24 md:h-24 overflow-hidden mx-auto sm:mx-0">
                <img src={aspirImg} alt="Aspire Logo" className="w-[140%] max-w-none object-contain scale-[1.2]" />
              </div>
              <div className="space-y-1.5 text-center sm:text-left">
                <h4 className="font-bold text-foreground text-lg">Aspire Institute</h4>
                <p className="text-slate-700 font-medium">Founded by Harvard Business School.</p>
              </div>
            </div>
            <div className="mt-4 md:mt-0 flex flex-col items-center text-center gap-1 shrink-0 md:ml-auto">
              <span className="text-sm font-medium text-muted-foreground/80 bg-muted/50 w-fit px-2 py-0.5 rounded-full">April 29 – June 30, 2026</span>
            </div>
          </div>

          {/* Nutan */}
          <div className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-sm gap-5 md:gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
              <div className="bg-white p-1.5 rounded-full border border-black/10 shadow-sm shrink-0 flex items-center justify-center mx-auto sm:mx-0">
                <img src={nutanLogo} alt="Savitribai Phule Pune University Logo" className="w-20 h-20 md:w-24 md:h-24 rounded-full object-contain" />
              </div>
              <div className="space-y-1.5 text-center sm:text-left">
                <h4 className="font-bold text-foreground text-lg">Savitribai Phule Pune University</h4>
                <p className="text-slate-700 font-medium">Bachelor of Engineering in Information Technology</p>
              </div>
            </div>
            <div className="mt-4 md:mt-0 flex flex-col items-center text-center gap-1 shrink-0 md:ml-auto">
              <span className="text-sm font-medium text-muted-foreground/80 bg-muted/50 w-fit px-2 py-0.5 rounded-full">Jul 2022 – Jul 2026</span>
              <span className="text-sm font-medium text-muted-foreground/80">CGPA: 7.28</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
