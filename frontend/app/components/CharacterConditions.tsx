import { StatBoxWrapper } from "./statBoxes"

const CharacterConditions = () => (
  <StatBoxWrapper className="flex h-2/3 w-full flex-col gap-1 px-4 py-5">
    <span className="mb-2 w-full text-sm font-bold uppercase">Conditions</span>
    <div className="flex flex-row flex-wrap gap-1 px-1">
      <span className="size-fit rounded-xs bg-gray-100 px-2 py-1 text-sm text-gray-800">Frightened</span>
      <span className="size-fit rounded-xs bg-gray-100 px-2 py-1 text-sm text-gray-800">Anal Bleeding</span>
      <span className="size-fit rounded-xs bg-gray-100 px-2 py-1 text-sm text-gray-800">Depressed</span>
    </div>
  </StatBoxWrapper>
)

export default CharacterConditions
