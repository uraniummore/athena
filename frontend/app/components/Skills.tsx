import { StatBoxWrapper } from "./statBoxes"
import testCharacter from "@/data/test-character"

const Skills = () => (
  <StatBoxWrapper className="flex-col items-center justify-center gap-1 px-4 py-5">
    <span className="w-full text-sm font-bold uppercase">Skills</span>
    {Object.entries(testCharacter.skillCategories)
      .map(([key, category]) => (
        <div key={key} className="w-full">
          <span className="uppercase">{category.name}</span>
          <div className="flex flex-col gap-1 px-1">
            {Object.entries(category.skills)
              .map(([skillKey, skill]) => (
                <div key={skillKey} className="flex w-full flex-row items-center justify-between border-b border-gray-300 px-1">
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-700 uppercase">{skill.name}</span>
                    <span className="text-sm text-gray-500">formula</span>
                  </div>
                  <div className="flex w-1/4 flex-row items-end justify-between gap-1">
                    <span className="text-2xl/5">{skill.base + skill.modifiers.creation}</span>
                    <span className="text-sm/3 text-gray-500">{skill.modifiers.creation > 0 ? `+${skill.modifiers.creation}` : skill.modifiers.creation}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
  </StatBoxWrapper>
)

export default Skills
