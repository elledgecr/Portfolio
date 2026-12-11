import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import { Navigation, Pagination, EffectCoverflow } from "swiper/modules";

interface WorkExperienceListing {
  title: string;
  company: string;
  date: string;
  description: Array<string>;
}

const works: Array<WorkExperienceListing> = [
  {
    title: "AI Training & Evaluation Contractor",
    company: "Scale AI",
    date: "October 5, 2024 - April 2026",
    description: [
      "Wrote and evaluated JavaScript and TypeScript prompts and responses used to train state-of-the-art AI language models, across many projects with different rubrics and quality standards.",
      "Compared batches of model responses and rated correctness, quality, and low-effort output, and corrected hallucinations in code and technical answers.",
    ],
  },
  {
    title: "Contract Developer (Front-End, UI/UX focus)",
    company: "Peak Agile Solutions",
    date: "March 2025 - June 2026",
    description: [
      "Built front-end UI for client applications in C# with Blazor (web) and .NET MAUI (mobile), about 10 hours a week.",
      "Integrated REST APIs into data-driven interfaces; tested and debugged UI for performance and accessibility.",
      "Used AI models as development tools for code review, test creation, and security review.",
    ],
  },
  {
    title: "Founder & Lead Full Stack Developer",
    company: "Interbyte Studios",
    date: "October 2018 - PRESENT",
    description: [],
  },
  {
    title: "Kitchen Manager",
    company: "Buffalo Wild Wings",
    date: "March 6, 2022 - PRESENT",
    description: [
      "Promoted three times since joining in March 2022: Line Cook → Certified Trainer (2023) → Shift Manager (2024) → Kitchen Manager (August 2025 to present; running the kitchen since May 2025).",
      "Lead a kitchen team of 20 through high-volume service, covering scheduling, inventory, and food-safety standards.",
      "Conducted first-round interviews for potential hires, providing input on staffing decisions.",
      "Trained numerous newly hired employees over 2 years on safety, company core values, guest service, cleanliness, teamwork, communication, and the roles those things play during a shift.",
      "Cut average ticket time from 22 to 14 minutes since taking over the kitchen in May 2025; tickets running past the 15-minute company goal fell from 28% to 13%.",
      "Improved food cost variance from -1.2% year to date (Does Not Meet Expectations) at takeover to -0.76% by the end of 2025, and have averaged -0.5% in 2026, rated Exceeds Expectations in nearly every month since I took over.",
      "Passed every Food Safety and Cleanliness Audit with over a 90% since becoming Kitchen Manager and assuming the responsibility."
    ],
  },
];

/**
 * @returns The section of the page describing my work experience.
 */
const WorksSection: React.FC = () => {
  return (
    <section id="about" className="bg-darkTwo text-white py-20 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">Work Experience</h2>

      <Swiper
        modules={[Navigation, Pagination, EffectCoverflow]}
        effect="coverflow"
        centeredSlides={true}
        slidesPerView={"auto"}
        breakpoints={{
          640: { slidesPerView: 1 }, // Mobile
          768: { slidesPerView: 1.5 }, // Tablets
          1024: { slidesPerView: 2 }, // Desktop
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: 50,
          depth: 100,
          modifier: 1,
          slideShadows: false,
        }}
        spaceBetween={125}
        navigation
        pagination={{ clickable: true }}
        className="max-w-5xl mx-auto"
      >
        {works.map((work, index) => (
          <SwiperSlide key={index} className="w-full md:w-[400px] lg:w-[450px]">
            <div className="bg-darkOne p-6 rounded-lg shadow-lg mx-auto">
              <h3 className="text-xl md:text-2xl font-bold mb-2">
                {work.title}
              </h3>
              <p className="text-base md:text-lg font-semibold mb-2">
                {work.company}
              </p>
              <p className="text-xs md:text-sm text-gray-400 mb-6">
                {work.date}
              </p>
              <ul className="list-disc list-inside space-y-1 md:space-y-2 text-gray-300 leading-tight md:leading-normal">
                {work.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </SwiperSlide>
        ))}
        <div className="custom-pagination flex justify-center mt-10"></div>
      </Swiper>

      <style>{`
        .swiper-button-prev,
        .swiper-button-next {
          color: #f66b4b;
        }

        .swiper-button-prev:hover,
        .swiper-button-next:hover {
          color: #5DE2E7;
        }

        .swiper-pagination-bullet {
          background-color: #888;
          width: 10px;
          height: 10px;
          opacity: 0.7;
          transition: background-color 0.3s, transform 0.3s;
        }

        .swiper-pagination-bullet-active {
          background-color: #f66b4b;
          transform: scale(1.3);
        }
      `}</style>
    </section>
  );
};

export default WorksSection;
