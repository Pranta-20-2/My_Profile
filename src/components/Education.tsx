import ResumeCard from "./ResumeCard";

const Education = () => {
  return (
    <div className="mt-10 grid grid-cols-1 lgl:grid-cols-2 gap-10">
      <div>
        <h2 className="text-2xl font-titleFont font-semibold text-lightText mb-6">Experience</h2>
        <div className="flex flex-col gap-4">
          <ResumeCard
            title="Software Engineer"
            subTitle="JB Connect Ltd · Dhaka, Bangladesh"
            meta="Jun 2024 – Present"
            points={[
              "Develop and maintain web applications and backend services with React, Next.js, FastAPI, Laravel, and PHP.",
              "Build reusable, responsive components and connect them to REST APIs.",
              "Contribute to system architecture and database migrations.",
              "Use Redux and modern data fetching across React applications.",
              "Connect services with webhooks and backend integrations.",
              "Customize WordPress and PHP for articles, CMS features, and live preview.",
              "Improve Next.js technical SEO: metadata, structured data, sitemaps, and indexing.",
            ]}
          />
          <ResumeCard
            title="App & Web Developer Trainee"
            subTitle="Programee · Remote, Bangladesh"
            meta="Feb 2024 – Apr 2024"
            points={[
              "Built and maintained web applications with React.js and Node.js.",
              "Contributed to an e-learning application and its user flows.",
            ]}
          />
        </div>
      </div>
      <div>
        <h2 className="text-2xl font-titleFont font-semibold text-lightText mb-6">Education</h2>
        <div className="flex flex-col gap-4">
          <ResumeCard
            title="B.Sc. in Computer Science and Engineering"
            subTitle="American International University-Bangladesh"
            meta="2020 – 2024 · 3.84/4"
          />
          <ResumeCard
            title="Higher Secondary Certificate"
            subTitle="Govt. City College, Chattogram"
            meta="2017 – 2019 · 4.75/5"
          />
          <ResumeCard
            title="Secondary School Certificate"
            subTitle="St. Placide’s High School, Chattogram"
            meta="2017 · 5.00/5"
          />
        </div>
      </div>
    </div>
  );
};

export default Education;
