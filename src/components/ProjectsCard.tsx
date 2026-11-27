type ProjectLink = {
  label: string;
  href: string;
};

type Project = {
  title: string;
  role?: string;
  summary: string;
  highlights?: string[];
  technologies?: string[];
  image?: string;
  links?: ProjectLink[];
};

const ProjectsCard = ({ project }: { project: Project }) => {
  const { image, title, role, summary, highlights = [], technologies = [], links = [] } = project;

  return (
    <article className="h-full rounded-lg border border-surface bg-bodyColor overflow-hidden flex flex-col transition-colors duration-300 hover:border-designColor">
      {image ? (
        <img
          className="w-full h-60 object-cover object-top"
          src={image}
          alt={title}
        />
      ) : null}
      <div className="p-6 flex flex-col gap-4 flex-1">
        {role ? (
          <p className="text-xs uppercase tracking-[0.18em] text-designColor">{role}</p>
        ) : null}
        <h3 className="text-xl font-titleFont text-lightText">{title}</h3>
        <p className="text-sm leading-6 text-mutedText">{summary}</p>
        {highlights.length > 0 ? (
          <ul className="list-disc pl-4 space-y-2 text-sm leading-6 text-lightText">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        {technologies.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs text-mutedText border border-surface bg-surface rounded-full px-3 py-1"
              >
                {tech}
              </span>
            ))}
          </div>
        ) : null}
        {links.length > 0 ? (
          <div className="mt-auto pt-2 flex flex-wrap gap-3">
            {links.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-lightText border border-surface rounded-md px-3 py-2 hover:border-designColor hover:text-designColor transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
};

export default ProjectsCard;
