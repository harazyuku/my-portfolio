import ShuffleText from "./ShuffleText";

type WorkCardProps = {
  period: string;
  title: string;
  tech: string;
  description: string;
};

export default function WorkCard({
  period,
  title,
  tech,
  description,
}: WorkCardProps) {
  return (
    <div className="border border-white/20 bg-black/60 p-8 transition duration-300 hover:-translate-y-1">
      <p className="text-sm tracking-wider text-gray-500">
        <ShuffleText>{period}</ShuffleText>
      </p>

      <h3 className="mt-2 text-3xl font-semibold">
        <ShuffleText duration={750}>{title}</ShuffleText>
      </h3>

      <p className="mt-2 text-gray-400">
        <ShuffleText>{tech}</ShuffleText>
      </p>

      <p className="mt-6">
        <ShuffleText duration={1000}>{description}</ShuffleText>
      </p>
    </div>
  );
}
