interface Props {
  title: string;
  des: string;
  icon: React.ReactNode;
}

const Card = ({ title, des, icon }: Props) => {
  return (
    <div className="w-full h-full p-8 rounded-lg border border-surface bg-bodyColor transition-colors duration-300 hover:border-designColor">
      {icon ? <span className="text-3xl text-designColor">{icon}</span> : null}
      <h2 className="mt-6 text-xl font-titleFont font-semibold text-lightText">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-6 text-mutedText">{des}</p>
    </div>
  );
};

export default Card;
