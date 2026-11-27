const skillGroups = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "PHP", "SQL"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "shadcn/ui"],
  },
  {
    title: "State & data",
    items: ["Redux", "TanStack Query"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "FastAPI", "Laravel"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    title: "Cloud & tools",
    items: ["AWS", "Docker", "Git", "GitHub", "Postman", "Vercel"],
  },
  {
    title: "Practice",
    items: [
      "REST APIs",
      "Webhooks",
      "Database migrations",
      "WordPress",
      "Technical SEO",
      "Data visualization",
    ],
  },
];

const Skills = () => {
  return (
    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
      {skillGroups.map((group) => (
        <div key={group.title} className="border border-surface rounded-lg p-6">
          <h3 className="text-sm uppercase tracking-[0.16em] text-designColor">{group.title}</h3>
          <p className="mt-3 text-base leading-7 text-lightText">{group.items.join(" · ")}</p>
        </div>
      ))}
    </div>
  );
};

export default Skills;
