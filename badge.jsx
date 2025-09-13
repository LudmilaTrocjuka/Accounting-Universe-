import React from 'react'
export function Badge({ variant = 'default', className = '', ...props }) {
  const v = variant === 'secondary'
    ? 'bg-slate-100 text-slate-700'
    : 'bg-indigo-600 text-white'
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-xl ${v} ${className}`} {...props} />
}
export default Badge