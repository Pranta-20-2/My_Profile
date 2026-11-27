import { useState } from "react";
import { FiDownload } from "react-icons/fi";
import Title from "./Title";
import Education from "./Education";
import Skills from "./Skills";
import Achievement from "./Achievement";
import { FadeIn } from "./FadeIn";

const Resume = () => {
  const [educationData, setEducationData] = useState<boolean>(false);
  const [skillData, setSkillData] = useState<boolean>(true);
  const [achievementData, setAchievementData] = useState<boolean>(false);
  return (
    <section
      id="resume"
      className="w-full py-20 border-b-[1px] border-b-surface"
    >
      <FadeIn>
        <div className="flex flex-col items-center text-center gap-6">
          <Title title="" des="My Resume" />
          <a
            href="/Pranta_Das_Software_Engineer_CV.pdf"
            download="Pranta_Das_Software_Engineer_CV.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 bg-designColor text-lightText rounded-md hover:opacity-90 transition-opacity duration-300 uppercase tracking-wide text-sm"
          >
            <FiDownload />
            Download CV
          </a>
        </div>
        <div>
          <ul className="mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 border-b border-surface">
            <li
              onClick={() => {
                setEducationData(false);
                setSkillData(true);
                setAchievementData(false);
              }}
              className={`${skillData ? "border-designColor text-lightText" : "border-transparent"} resumeLi`}
            >
              Professional Skills
            </li>
            <li
              onClick={() => {
                setEducationData(true);
                setSkillData(false);
                setAchievementData(false);
              }}
              className={`${educationData ? "border-designColor text-lightText" : "border-transparent"} resumeLi`}
            >
              Experience
            </li>
            <li
              onClick={() => {
                setEducationData(false);
                setSkillData(false);
                setAchievementData(true);
              }}
              className={`${achievementData ? "border-designColor text-lightText" : "border-transparent"} resumeLi`}
            >
              Honors
            </li>
          </ul>
        </div>
        {skillData && <Skills />}
        {educationData && <Education />}
        {achievementData && <Achievement />}
      </FadeIn>
    </section>
  );
};

export default Resume;
