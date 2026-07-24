"use client";

import { motion } from "framer-motion";
import { HiOutlineArrowTrendingUp } from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";
import Counter from "@/components/ui/Counter";

interface Story {
  industry: string;
  tech: string;
  size: string;
  result: string;
  metric: number;
  metricSuffix: string;
  metricLabel: string;
}

const stories: Story[] = [
  {
    industry: "Government",
    tech: "Enterprise Servers & Networking",
    size: "500+ Employees",
    result:
      "Deployed a redundant data-center infrastructure that eliminated downtime across departments.",
    metric: 99,
    metricSuffix: "%",
    metricLabel: "Uptime achieved",
  },
  {
    industry: "Education",
    tech: "Smart Classrooms & Laptops",
    size: "12 Campuses",
    result:
      "Rolled out 3,000 managed devices and campus-wide Wi-Fi for a leading university network.",
    metric: 3000,
    metricSuffix: "+",
    metricLabel: "Devices deployed",
  },
  {
    industry: "Healthcare",
    tech: "Storage & Security Systems",
    size: "Multi-Site Hospital",
    result:
      "Implemented secure storage and CCTV that safeguarded patient data and facilities.",
    metric: 40,
    metricSuffix: "%",
    metricLabel: "Faster data access",
  },
];

export default function SuccessStories() {
  return (
    <section className="section-pad relative overflow-hidden bg-[#0b1220]">
      <div className="absolute right-1/4 top-0 -z-10 h-72 w-72 rounded-full bg-cyan/10 blur-[120px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Success Stories"
          title={
            <>
              Real results for{" "}
              <span className="gradient-text">real organizations</span>
            </>
          }
          description="See how we've helped businesses across the UAE modernize their technology and achieve measurable outcomes."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {stories.map((story, i) => (
            <motion.article
              key={story.industry}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="group card-hairline relative flex flex-col overflow-hidden rounded-3xl bg-card p-7 shadow-card"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-cyan/10 blur-2xl transition-opacity duration-300 group-hover:bg-cyan/20" />

              <div className="flex items-center justify-between">
                <span className="eyebrow !border-cyan/20 !text-cyan">
                  {story.industry}
                </span>
                <HiOutlineArrowTrendingUp className="h-6 w-6 text-cyan" />
              </div>

              <div className="mt-6 flex items-baseline gap-1">
                <Counter
                  to={story.metric}
                  suffix={story.metricSuffix}
                  className="text-4xl font-bold text-white sm:text-5xl"
                />
              </div>
              <p className="mt-1 text-sm text-slate-400">{story.metricLabel}</p>

              <p className="mt-6 text-sm leading-relaxed text-slate-300">
                {story.result}
              </p>

              <dl className="mt-6 space-y-2 border-t border-white/5 pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Technology</dt>
                  <dd className="text-right font-medium text-white">
                    {story.tech}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Business Size</dt>
                  <dd className="text-right font-medium text-white">
                    {story.size}
                  </dd>
                </div>
              </dl>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
