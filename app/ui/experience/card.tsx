import { ExperienceData } from "@/app/lib/definitions";
import SkillsChips from "../chips-skills";
import { Paragraph } from "../text-paragraph";
import SectionHeader from "../header-section";

export default function ExperienceCard({
  experienceData,
}: {
  experienceData: ExperienceData;
}) {
  return (
    <div>
      <h3 className="mb-0 text-lg font-medium text-white">
        {experienceData.title}
      </h3>
      <div className="flex justify-between font-light">
        <h4 className="text-sm">{experienceData.companyName}</h4>
        <div className="text-sm italic">{experienceData.timeFrame}</div>
      </div>
      {experienceData.descriptionParagraphs.map((paragraph, index) => (
        <Paragraph size="sm" key={index}>
          {paragraph}
        </Paragraph>
      ))}
      <SkillsChips skills={experienceData.skills} />
    </div>
  );
}
