import { skillGroups } from "@/data/skills";
import SectionHeading from "./SectionHeading";

// Skills grouped by area. Plain tags, no skill bars or ratings.
// Neutral wrapper so pages control spacing.
export default function Skills() {
  return (
    <div>
      <SectionHeading label="Skills" title="The stack I work in" />

      <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="mb-3 text-sm font-semibold text-fg">
              {group.label}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 text-sm text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
