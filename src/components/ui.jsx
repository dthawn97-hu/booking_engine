export { iso } from '../engine'

export const Btn = ({ className = '', ...p }) => <button className={`bg-sand hover:bg-sand-d disabled:opacity-50 disabled:pointer-events-none text-ink font-bold text-xs tracking-[.16em] uppercase px-7 h-[50px] rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all ${className}`} {...p} />
export const Wrap = ({ className = '', ...p }) => <div className={`mx-auto max-w-[1500px] px-4 lg:px-8 ${className}`} {...p} />
export const inp = 'w-full border border-line rounded-xl px-4 h-12 bg-white focus:border-sand focus:outline-none focus:ring-4 focus:ring-sand/20 transition'
