type ResourceStatBoxProps = {
    items: {
        resource: string
        maxValue?: number
        currentValue: number
    }[]
}

type StatBoxWrapperProps = {
   children?: React.ReactNode, 
   className?: string 
}

export const StatBoxWrapper = ({ children, className }: StatBoxWrapperProps) => (
  <div className={`flex border border-gray-300 shadow-lg ${className}`}>
    {children}
  </div>
)

export const ResourceStatBox = ({ items }: ResourceStatBoxProps) => (
  <StatBoxWrapper className="flex-row gap-14 p-4">
    {items.map(item => (
      <div
        className={`flex flex-col items-center justify-center gap-1 ${items.length > 1 ? "first:ml-5 last:mr-5" : "mx-2"}`}
        key={item.resource}
      >
        <span className="text-sm text-gray-400 uppercase">{item.resource}</span>
        <div className="flex flex-row items-end gap-1">
          <span className="h-auto text-2xl/6 text-gray-800">{item.currentValue}</span>
          {item.maxValue && <span className="text-sm/4 text-gray-400 uppercase">{item.maxValue}</span>}
        </div>
      </div>
    ))}
  </StatBoxWrapper>
)
