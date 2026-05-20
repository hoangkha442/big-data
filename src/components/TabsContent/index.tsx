
type ContentTabsProps = {
  title: string;
};

export default function ContentTabs({ title }: ContentTabsProps) {

  return (
    <div className="">
      <p className="text-2xl font-bold font-inter">{title}</p>
    </div>
  );
}
