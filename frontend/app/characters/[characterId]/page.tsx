import { ArmourDiagram } from "@/app/components/ArmourDiagram"
import { CharacterBody } from "@/app/components/CharacterBody"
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
        
        {/* LEFT COLUMN */}

        <div className="w-1/3">
          <StatBoxWrapper className="flex-col items-center justify-center gap-1 px-4 py-5">
            <span className="font-bold uppercase">Skills</span>
            {Object.entries(character.skillCategories)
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
        </div>

        {/* END LEFT COLUMN */}

        {/* RIGHT COLUMN */}

        <div className="w-2/3 flex-col items-start justify-center gap-1">
          {/* FIRST ROW */}
              
          <div className="flex flex-row gap-4">
            <StatBoxWrapper className="flex w-2/3 flex-col gap-1 px-4 py-5">
              <span className="w-full font-bold uppercase">Protection</span>
              <div className="flex w-full flex-row items-start justify-center">
                <CharacterBody coverage={{
                  head: 100,
                  face: 0,
                  neck: 50,
                  torso: 100,
                  arms: 100,
                  legs: 100,
                }} durability={{
                  head: {
                    current: 20,
                    max: 20,
                  },
                  torso: {
                    current: 20,
                    max: 20,
                  },
                }} />

                <div className="flex w-1/2 flex-col gap-8">
                  <div className="flex flex-col">
                    <div className="flex flex-row items-center justify-between">
                      <span className="uppercase">Helmet</span>
                    </div>
                    
                    <div className="pl-2 *:w-full">
                      <span className="text-sm text-gray-500">Reinforced Chain Hood</span>
                      <div className="mb-2 flex flex-row gap-1 border-b border-gray-300 text-sm text-gray-400 uppercase">
                        <span>Quality:</span>
                        <span>Normal</span>
                      </div>


                      <table className="text-left">
                        <tr>
                          <th>AC</th>
                          <td>14</td>
                        </tr>
                        <tr>
                          <th>Durability</th>
                          <td>20/20</td>
                        </tr>
                        <tr>
                          <th>Coverage</th>
                          <td>
                            <table className="w-full">
                              <tr className="w-full">
                                <th>Head</th>
                                <td>100%</td>
                              </tr>
                              <tr>
                                <th>Face</th>
                                <td>0%</td>
                              </tr>
                              <tr>
                                <th>Neck</th>
                                <td>50%</td>
                              </tr>
                            </table>
                          </td>
                        </tr>
                      </table>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <span className="uppercase">Armour</span>
                    
                    <div className="pl-2 *:w-full">
                      <span className="text-sm text-gray-500">Leather Coat</span>
                      <div className="mb-2 flex flex-row gap-1 border-b border-gray-300 text-sm text-gray-400 uppercase">
                        <span>Quality:</span>
                        <span>Exceptional</span>
                      </div>

                      <table className="text-left">
                        <tr>
                          <th>AC</th>
                          <td>19</td>
                        </tr>
                        <tr>
                          <th>Durability</th>
                          <td>20/20</td>
                        </tr>
                        <tr>
                          <th>Coverage</th>
                          <td>
                            <table className="w-full">
                              <tr className="w-full">
                                <th>Torso</th>
                                <td>100%</td>
                              </tr>
                              <tr>
                                <th>Arms</th>
                                <td>100%</td>
                              </tr>
                              <tr>
                                <th>Legs</th>
                                <td>100%</td>
                              </tr>
                            </table>
                          </td>
                        </tr>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </StatBoxWrapper>
          </div>

          {/* END FIRST ROW */}
        </div>

        {/* END RIGHT COLUMN */}

      </div>
      {/* END MAIN STAT BLOCK */}
    </div>
  )
}

export default Character
