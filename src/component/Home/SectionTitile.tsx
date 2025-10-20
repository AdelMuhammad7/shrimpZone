import hr from "../../photo/hr.png"

type Props = {
  title: string;
};

function SectionTitle({ title }: Props) {
  return (
    <div className="flex flex-col justify-center items-center">
      <b className="text-3xl text-blue-950 font-dancing">{title}</b>
      <img src={hr} alt="" />
    </div>
  );
}

export default SectionTitle;
