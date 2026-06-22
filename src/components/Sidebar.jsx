import { useNav } from '../context/NavigationContext'

export default function Sidebar({ activePage }) {
  const { navigateTo } = useNav()

  return (
    <aside className="fixed left-0 top-0 h-full z-40 hidden lg:flex flex-col p-md w-64 bg-surface-container-low border-r border-white/10 shadow-xl">
      <nav className="flex-grow flex flex-col gap-xs mt-[100px]">
        <button
          onClick={() => navigateTo('/')}
          className={`flex items-center gap-md p-md rounded-lg cursor-pointer transition-all w-full text-left border-none ${
            activePage === 'overview'
              ? 'bg-primary-container text-on-primary-fixed font-bold'
              : 'bg-transparent text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span>Overview</span>
        </button>
        <button
          onClick={() => navigateTo('/splits')}
          className={`flex items-center gap-md p-md rounded-lg cursor-pointer transition-all w-full text-left border-none ${
            activePage === 'splits'
              ? 'bg-primary-container text-on-primary-fixed font-bold'
              : 'bg-transparent text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined">timer</span>
          <span>Splits</span>
        </button>
      </nav>
    </aside>
  )
}
