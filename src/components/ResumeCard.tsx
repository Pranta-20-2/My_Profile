type Props = {
  title: string;
  subTitle: string;
  meta?: string;
  points?: string[];
};

const ResumeCard = ({ title, subTitle, meta, points = [] }: Props) => {
  return (
    <article className="border border-surface rounded-lg p-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <div>
          <h3 className="text-xl font-titleFont font-semibold text-lightText">{title}</h3>
          <p className="mt-1 text-sm text-mutedText">{subTitle}</p>
        </div>
        {meta ? <p className="text-sm text-designColor shrink-0">{meta}</p> : null}
      </div>
      {points.length > 0 ? (
        <ul className="mt-4 list-disc pl-5 space-y-2 text-sm leading-6 text-mutedText">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : null}
    </article>
  );
};

export default ResumeCard;
