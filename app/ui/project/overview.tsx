import { ProjectOverviewDefinition } from "@/app/lib/definitions";

export default function ProjectOverview({
  definitions,
}: {
  definitions: ProjectOverviewDefinition[];
}) {
  return (
    <dl className="grid grid-cols-1 gap-x-8 gap-y-4 bg-white/10 p-4 sm:grid-cols-2">
      {definitions.map((def, index) => (
        <div key={index} className="border-t pt-2">
          <dt className="mb-1 text-xs font-semibold text-orange-300 italic">
            {def.label}
          </dt>
          <dd className="text-sm text-white">{def.value}</dd>
        </div>
      ))}
    </dl>
  );
}
