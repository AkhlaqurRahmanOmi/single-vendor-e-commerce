import RightArrowIcon from "../svgs/rightarrow";

const FeatureCard = ({ title, subtitle, icon }: { title: string, subtitle: string, icon: React.ReactNode }) => {
  return (
    <div className="flex items-center gap-3 md:gap-4 bg-shop-gradient bg-opacity-20 rounded-[14px] border-2 border-white/20 py-4 md:py-5 px-4 md:px-5">
      <div className="shrink-0">
        {icon}
      </div>
      <div className="grow flex flex-col gap-1">
        <h3 className="text-white text-lg md:text-xl leading-5 md:leading-6 font-semibold">{title}</h3>
        <p className="text-shop-secondary text-base md:text-lg leading-4 font-bold">{subtitle}</p>
      </div>
      <div className="shrink-0">
        <RightArrowIcon />
      </div>
    </div>
  );
};
export default FeatureCard;