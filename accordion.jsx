import React, { useState } from 'react'

export function Accordion({ children, ...props }) {
  return <div {...props}>{children}</div>
}
export function AccordionItem({ value, children }) {
  return <div className="border-b border-slate-200 py-2">{children}</div>
}
export function AccordionTrigger({ children }) {
  const [open, setOpen] = useState(false)
  return (
    <button type="button" onClick={() => setOpen(o => !o)} className="w-full py-2 font-medium flex justify-between items-center text-left">
      <span>{children}</span>
      <span className="ml-2 text-slate-500">{open ? '−' : '+'}</span>
    </button>
  )
}
export function AccordionContent({ children }) {
  return <div className="pb-3 text-slate-600">{children}</div>
}