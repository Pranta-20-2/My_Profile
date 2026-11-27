import Title from "./Title";
import ProjectsCard from "./ProjectsCard";
import { FadeIn } from "./FadeIn";
import { useEffect, useState } from "react";

const Projects = () => {
  const [projects, setProjects] = useState<any[]>([]);
  useEffect(() => {
    fetch("projects.json", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, []);

  return (
    <section
      id="projects"
      className="w-full py-20 border-b-[1px] border-b-surface"
    >
      <FadeIn>
        <div className="flex justify-center items-center text-center">
          <Title title="Selected work" des="Projects" />
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {projects.map((project, id) => (
            <ProjectsCard key={id} project={project}></ProjectsCard>
          ))}
        </div>
      </FadeIn>
    </section>
  );
};

export default Projects;
