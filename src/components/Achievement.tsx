import ResumeCard from "./ResumeCard";

const Achievement = () => {
  return (
    <div className="mt-10 grid grid-cols-1 lgl:grid-cols-2 gap-10">
      <div>
        <h2 className="text-2xl font-titleFont font-semibold text-lightText mb-6">Honors & leadership</h2>
        <div className="flex flex-col gap-4">
          <ResumeCard
            title="Academic Dean's Award"
            subTitle="American International University-Bangladesh"
            points={["Recognized for consistent academic excellence."]}
          />
          <ResumeCard
            title="Dr. Anwarul Abedin Leadership Award"
            subTitle="American International University-Bangladesh"
            meta="Aug 2023"
            points={["Recognized for leadership and organizational work."]}
          />
          <ResumeCard
            title="Assistant General Secretary"
            subTitle="Public Relations, AIUB Computer Club"
            meta="2023 – 2024"
            points={["Supported public relations and technical events, including AIUB CS Fest, Cyber Gaming Fest, and Jarvis."]}
          />
        </div>
      </div>
      <div>
        <h2 className="text-2xl font-titleFont font-semibold text-lightText mb-6">Courses</h2>
        <div className="flex flex-col gap-4">
          <ResumeCard
            title="Data Science Certificate Program"
            subTitle="Ostad"
            points={["Completed applied data science work in Python."]}
          />
          <ResumeCard
            title="Web Development"
            subTitle="Programming Hero"
            points={["Built a foundation in the MERN stack and client project work."]}
          />
        </div>
      </div>
    </div>
  );
};

export default Achievement;
