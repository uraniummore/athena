import AbilityScores from "@/app/components/AbilityScores"
import CharacterConditions from "@/app/components/CharacterConditions"
import { CombatSkills } from "@/app/components/CombatSkills"
import { ProtectionBox } from "@/app/components/ProtectionBox"
import Skills from "@/app/components/Skills"
import { ResourceStatBox } from "@/app/components/statBoxes"

const Character = async ({
  params,
}: {
  params: Promise<{ characterId: string }>
}) => {
  const { characterId } = await params
  void characterId

  return (
    <div className="mx-auto flex w-8/10 max-w-5xl flex-col items-center gap-4">
      {/* CHARACTER INFO */}
      <div className="flex flex-col items-center">
        <h1 className="text-3xl font-semibold">Chen Liang</h1>
        <div className="flex flex-row gap-2 text-sm text-gray-400 uppercase">
          <p>Human (Cursed Soul)</p>
          <p>Psychic</p>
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
          { resource: "Initiative", currentValue: 12 },
        ]}/>

        <ResourceStatBox items={[
          { resource: "Health", currentValue: 32, maxValue: 32 },
          { resource: "Energy", currentValue: 85, maxValue: 35 },
          { resource: "Grace", currentValue: 35, maxValue: 32 },
          { resource: "AP", currentValue: 8 },
        ]}/>
      </div>
      {/* END RESOURCE BOXES */}

      {/* MAIN STAT BLOCK */}
      <div className="mt-4 flex w-full flex-row gap-4">
        
        {/* LEFT COLUMN */}

        <div className="w-1/3">
          <Skills />
        </div>

        {/* END LEFT COLUMN */}

        {/* RIGHT COLUMN */}

        <div className="flex w-2/3 flex-col items-center justify-start gap-4">
          {/* FIRST ROW */}
          <CombatSkills />
          {/* END FIRST ROW */}

          {/* SECOND ROW */}
          <div className="flex flex-row gap-4">
            <ProtectionBox />
            
            <div className="flex w-1/3 flex-col gap-4">
              <AbilityScores />

              <CharacterConditions />
            </div>
          </div>
          {/* END SECOND ROW */}
        </div>

        {/* END RIGHT COLUMN */}

      </div>
      {/* END MAIN STAT BLOCK */}
    </div>
  )
}

export default Character
