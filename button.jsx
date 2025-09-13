import React from 'react'
export function Button({ variant = 'default', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition border rounded-2xl focus:outline-none focus:ring'
  const v = variant === 'outline'
    ? 'bg-transparent border-slate-300 hover:bg-slate-50 text-slate-800'
    : 'bg-indigo-600 text-white hover:bg-indigo-700 border-transparent'
  return <button className={`${base} ${v} ${className}`} {...props} />
}
export default Button