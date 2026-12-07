import type { IconType } from "react-icons"
import {
  PiBrainDuotone,
  PiChalkboardTeacherDuotone,
  PiChartLineUpDuotone,
  PiCloudDuotone,
  PiSigmaDuotone,
} from "react-icons/pi"

export interface CoreConcept {
  title: string
  description: string
  icon: IconType
  iconColorClass: string
  pillBorderClass: string
  pillIconBgClass: string
  cardIconBgClass: string
}

/**
 * Shared icon and theme definitions for the portfolio's five core domains
 * using the Phosphor Duotone icon set (`react-icons/pi`).
 */
export const CORE_CONCEPTS: CoreConcept[] = [
  {
    title: "Cloud Computing",
    description: "Deploying and scaling systems on cloud infrastructure.",
    icon: PiCloudDuotone,
    iconColorClass: "text-sky-600",
    pillBorderClass: "border-sky-200",
    pillIconBgClass: "bg-sky-100",
    cardIconBgClass: "bg-sky-50",
  },
  {
    title: "Finance",
    description: "Applying financial principles to real-world decisions.",
    icon: PiChartLineUpDuotone,
    iconColorClass: "text-emerald-600",
    pillBorderClass: "border-emerald-200",
    pillIconBgClass: "bg-emerald-100",
    cardIconBgClass: "bg-emerald-50",
  },
  {
    title: "Mathematics",
    description: "Strong analytical foundation behind every solution.",
    icon: PiSigmaDuotone,
    iconColorClass: "text-indigo-600",
    pillBorderClass: "border-indigo-200",
    pillIconBgClass: "bg-indigo-100",
    cardIconBgClass: "bg-indigo-50",
  },
  {
    title: "AI",
    description: "Engineering intelligent, production-grade AI systems.",
    icon: PiBrainDuotone,
    iconColorClass: "text-purple-600",
    pillBorderClass: "border-purple-200",
    pillIconBgClass: "bg-purple-100",
    cardIconBgClass: "bg-purple-50",
  },
  {
    title: "Teaching",
    description: "Sharing knowledge and mentoring others to grow.",
    icon: PiChalkboardTeacherDuotone,
    iconColorClass: "text-amber-600",
    pillBorderClass: "border-amber-200",
    pillIconBgClass: "bg-amber-100",
    cardIconBgClass: "bg-amber-50",
  },
]
