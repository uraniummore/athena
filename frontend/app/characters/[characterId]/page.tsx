import { ResourceStatBox, StatBoxWrapper } from "@/app/components/statBoxes"
import testCharacter from "@/data/test-character"

const Character = async ({
  params,
}: {
  params: Promise<{ characterId: string }>
}) => {
  const { characterId } = await params
  void characterId

  const character = testCharacter

  return (
    <div className="mx-auto flex w-8/10 flex-col items-center gap-4">
      {/* CHARACTER INFO */}
      <div className="flex flex-col items-center">
        <h1 className="text-3xl font-semibold">{character.name}</h1>
        <div className="flex flex-row gap-2 text-sm text-gray-400 uppercase">
          <p>{character.race}</p>
          <p>{character.background}</p>
        </div>
      </div>
      {/* END CHARACTER INFO */}

      {/* RESOURCE BOXES */}
      <div className="flex flex-row gap-4">
        <ResourceStatBox items={[
          { resource: "HAC", currentValue: 20 },
          { resource: "TAC", currentValue: 20 },
        ]}/>

        <ResourceStatBox items={[
          { resource: "Initiative", currentValue: character.stats.secondary.initiative },
        ]}/>

        <ResourceStatBox items={[
          { resource: "Health", currentValue: character.resources.health.current, maxValue: character.resources.health.base },
          { resource: "Energy", currentValue: character.resources.energy.current, maxValue: character.resources.energy.base },
          { resource: "Grace", currentValue: character.resources.clericPoints.current, maxValue: character.resources.clericPoints.max },
        ]}/>
      </div>
      {/* END RESOURCE BOXES */}

      {/* MAIN STAT BLOCK */}
      <div className="mt-4 flex w-full flex-row gap-4">
        
        {/* SKILL COLUMN */}

        <StatBoxWrapper className="w-1/3 flex-col items-start justify-center gap-1 px-4 py-5">
          <span className="font-bold uppercase">Skills</span>
          {Object.entries(character.skillCategories)
            .map(([key, category]) => (
              <div key={key} className="w-full">
                <span className="uppercase">{category.name}</span>
                <div className="flex flex-col px-1 gap-1">
                  {Object.entries(category.skills)
                    .map(([skillKey, skill]) => (
                      <div key={skillKey} className="flex w-full flex-row items-center justify-between border-b border-gray-300 px-1">
                        <div className="flex flex-col">
                          <span className="text-sm text-gray-700 uppercase">{skill.name}</span>
                          <span className="text-sm text-gray-500">formula</span>
                        </div>
                        <div className="flex w-1/5 flex-row items-end justify-between gap-1">
                          <span className="text-2xl/5">{skill.base + skill.modifiers.creation}</span>
                          <span className="text-sm/3 text-gray-500">{skill.modifiers.creation}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
        </StatBoxWrapper>

        {/* END SKILL COLUMN */}

      </div>
      {/* END MAIN STAT BLOCK */}
    </div>
  )
}

export default Character
