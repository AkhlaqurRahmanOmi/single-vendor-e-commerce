interface DescriptionSection {
  title: string;
  content: string;
}

interface ProductDescriptionProps {
  sections: DescriptionSection[];
}

export default function ProductDescription({
  sections,
}: ProductDescriptionProps) {
  return (
    <div className="bg-white py-12">
      <div className="max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
          Description
        </h2>
        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={index} className="space-y-3">
              <h3 className="text-xl font-semibold text-gray-900">
                {section.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
