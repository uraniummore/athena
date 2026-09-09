import { StatBoxWrapper } from "./statBoxes"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import testCharacter from "@/data/test-character"
import COMBAT_ICONS from "@/data/combat-icons"

const martialSkills = testCharacter.combatCategories.martial.skills
const mysticalSkills = testCharacter.combatCategories.mystical.skills

export const CombatSkills = () => (
  <StatBoxWrapper className="w-full">
    <Tabs className="w-full" defaultValue="Combat Skills">
      <TabsList variant="line" className="w-full border-b border-gray-200">
        <TabsTrigger className="cursor-pointer font-bold uppercase" value="Combat Skills">Combat Skills</TabsTrigger>
        <TabsTrigger className="cursor-pointer font-bold uppercase" value="Spells">Spells</TabsTrigger>
      </TabsList>
      <TabsContent value="Combat Skills" className="flex w-full flex-col gap-4 px-4 pt-2 pb-5">
        <div className="flex w-full flex-row items-center justify-evenly gap-1">
          {Object.entries(martialSkills).map(([key, skill]) => {
            const Icon = COMBAT_ICONS[skill.name.replace(" ", "") as keyof typeof COMBAT_ICONS]
            return (
              <div className="relative flex flex-1 cursor-pointer flex-col items-center justify-evenly p-1 select-none **:transition-opacity **:duration-200 hover:[&>div]:opacity-0 hover:[&>span]:opacity-0 hover:[&>svg]:opacity-100" key={key}>
                <span className="text-xs text-gray-500 uppercase">{skill.name}</span>
                <Icon className="pointer-events-none absolute inset-0 size-full opacity-0" />
                <div>
                  <span className="text-4xl">{skill.base + skill.modifiers.creation}</span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex w-full flex-1 flex-row items-center justify-evenly gap-1">
          {Object.entries(mysticalSkills).map(([key, skill]) => {
            const Icon = COMBAT_ICONS[skill.name.replace(" ", "") as keyof typeof COMBAT_ICONS]
            return (
              <div className="relative flex flex-1 cursor-pointer flex-col items-center justify-evenly p-1 select-none **:transition-opacity **:duration-200 hover:[&>div]:opacity-0 hover:[&>span]:opacity-0 hover:[&>svg]:opacity-100" key={key}>
                <span className="text-xs text-gray-500 uppercase">{skill.name}</span>
                <Icon className="pointer-events-none absolute inset-0 size-full opacity-0" />
                <div>
                  <span className="text-4xl">{skill.base + skill.modifiers.creation}</span>
                </div>
              </div>
            )
          })}

        </div>
      </TabsContent>
      <TabsContent value="Spells">
                  goodbye
      </TabsContent>
    </Tabs>
  </StatBoxWrapper>
)
