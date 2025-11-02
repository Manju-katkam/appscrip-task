'use client'

import { useState } from 'react'

const Filters = () => {
  const [expandedFilters, setExpandedFilters] = useState({})

  const toggleFilter = (filterName) => {
    setExpandedFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName]
    }))
  }

  const filters = [
    { name: 'IDEAL FOR', options: ['Men', 'Women', 'Baby & Kids'] },
    { name: 'occasion', options: [] },
    { name: 'work', options: [] },
    { name: 'fabric', options: [] },
    { name: 'segment', options: [] },
    { name: 'suitable for', options: [] },
    { name: 'raw materials', options: [] },
    { name: 'Pattern', options: [] },
  ]

  return (
    <div className="w-[300px] flex flex-col gap-6">
      {/* Customizable Checkbox */}
      <div className="flex items-center gap-2">
        <input type="checkbox" id="customizable" className="w-[22px] h-[22px] border border-text-secondary rounded" />
        <label htmlFor="customizable" className="text-[18px] font-bold text-text-primary uppercase">
          Customizble
        </label>
      </div>

      <div className="h-[1px] bg-stroke"></div>

      {/* Filter Sections */}
      {filters.map((filter, index) => (
        <div key={index} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[179px]">
                <span className="text-[18px] font-bold text-text-primary uppercase">
                  {filter.name}
                </span>
                <button onClick={() => toggleFilter(filter.name)} className="w-4 h-4">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform ${expandedFilters[filter.name] ? 'rotate-180' : ''}`}>
                    <path d="M10 6L8 8L6 6" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
            <span className="text-[18px] font-normal text-text-primary">All</span>
          </div>

          {expandedFilters[filter.name] && filter.options.length > 0 && (
            <div className="flex flex-col gap-6 pl-0">
              <span className="text-[16px] font-normal text-text-tertiary">Unselect all</span>
              {filter.options.map((option, optIndex) => (
                <div key={optIndex} className="flex items-end gap-2">
                  <input type="checkbox" id={`${filter.name}-${optIndex}`} className="w-[18px] h-[18px] border border-text-secondary rounded" />
                  <label htmlFor={`${filter.name}-${optIndex}`} className="text-[18px] font-normal text-text-primary">
                    {option}
                  </label>
                </div>
              ))}
            </div>
          )}

          {index < filters.length - 1 && <div className="h-[1px] bg-stroke"></div>}
        </div>
      ))}
    </div>
  )
}

export default Filters

