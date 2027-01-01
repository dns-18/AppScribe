import React, {useId} from 'react'
import { cn } from '../lib/utils'

function Select({
    options,
    label,
    className = "",
    id: idProp,
    ...props
}, ref) {
    const generatedId = useId()
    const id = idProp || generatedId
  return (
    <div className='w-full'>
        {label && <label htmlFor={id} className='mb-2 inline-block pl-1 text-sm font-medium text-ink'>{label}</label>}
        <select
        {...props}
        id={id}
        ref={ref}
        className={cn(
          'flex h-11 w-full rounded-xl border border-line bg-[#090B0F] px-4 py-3 text-sm text-ink transition-colors hover:border-cobalt/50 focus-visible:outline-none focus-visible:border-cobalt focus-visible:ring-2 focus-visible:ring-cobalt/30 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        >
            <option value="" disabled>
                Select an option
            </option>
            {options?.map((option) => (
                <option key={option} value={option}>
                    {option}
                </option>
            ))}
        </select>
    </div>
  )
}

export default React.forwardRef(Select)