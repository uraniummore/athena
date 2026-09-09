import { StatBoxWrapper } from "./statBoxes"

const AbilityScores = () => (
  <StatBoxWrapper className="flex h-1/3 w-full flex-col items-center gap-4 px-4 py-5">
    <span className="mb-1 w-full text-sm font-bold uppercase">Ability Scores</span>
              
    {/* PHYSICAL ABILITY SCORES */}
    <div className="flex w-full flex-row items-center justify-evenly gap-3">
      <div className="flex flex-col items-center justify-center">
        <span className="text-sm/4 text-gray-500">STR</span>
        <span className="text-xl/5">4</span>
      </div>
      <div className="flex flex-col items-center justify-center">
        <span className="text-sm/4 text-gray-500">AGI</span>
        <span className="text-xl/5">7</span>
      </div>
      <div className="flex flex-col items-center justify-center">
        <span className="text-sm/4 text-gray-500">END</span>
        <span className="text-xl/5">4</span>
      </div>
    </div>
    {/* END PHYSICAL ABILITY SCORES */}

    {/* MENTAL ABILITY SCORES */}
    <div className="flex w-full flex-row items-center justify-evenly gap-3">
      <div className="flex flex-col items-center justify-center">
        <span className="text-sm/4 text-gray-500">PER</span>
        <span className="text-xl/5">5</span>
      </div>
      <div className="flex flex-col items-center justify-center">
        <span className="text-sm/4 text-gray-500">INT</span>
        <span className="text-xl/5">7</span>
      </div>
      <div className="flex flex-col items-center justify-center">
        <span className="text-sm/4 text-gray-500">CHA</span>
        <span className="text-xl/5">8</span>
      </div>
    </div>
    {/* END MENTAL ABILITY SCORES */}
  </StatBoxWrapper>
)

export default AbilityScores
