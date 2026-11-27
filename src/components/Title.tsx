interface Props {
  title: string;
  des: string;
}

const Title = ({ title, des }: Props) => {
  return (
    <div className="flex flex-col gap-4 font-titleFont mb-14">
      <h3 className="text-sm uppercase font-light text-designColor tracking-[0.2em]">
        {title}
      </h3>
      <h1 className="text-4xl md:text-5xl text-lightText font-bold capitalize">
        {des}
      </h1>
    </div>
  );
};

export default Title;
