import { CharacterBody } from "./CharacterBody"
import { StatBoxWrapper } from "./statBoxes"

export const ProtectionBox = () => (
  <StatBoxWrapper className="flex w-2/3 flex-col gap-1 px-4 py-5">
    <span className="w-full text-sm font-bold uppercase">Protection</span>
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
              <tbody>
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
                      <tbody>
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
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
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
              <tbody>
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
                      <tbody>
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
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </StatBoxWrapper>
)
