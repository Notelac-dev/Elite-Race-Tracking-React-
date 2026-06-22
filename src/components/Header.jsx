import { useNav } from '../context/NavigationContext'

export default function Header({ activePage }) {
  const { navigateTo } = useNav()

  return (
    <header className="fixed top-0 w-full z-50 grid grid-cols-3 items-center px-container-margin py-md bg-surface/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-primary/5">
      <div className="flex items-center">
        <img
          src="/images/notelac-logo.png"
          alt="Notelac Logo"
          className="h-12 w-auto object-contain"
        />
      </div>
      <nav className="flex gap-lg items-center justify-center">
        <button
          onClick={() => navigateTo('/')}
          className={`font-medium hover:text-primary transition-colors duration-200 bg-transparent border-none cursor-pointer ${
            activePage === 'overview'
              ? 'text-primary-fixed font-bold border-b-2 border-primary-fixed'
              : 'text-on-surface-variant'
          }`}
        >
          LEADERBOARD
        </button>
        <button
          onClick={() => navigateTo('/splits')}
          className={`font-medium hover:text-primary transition-colors duration-200 bg-transparent border-none cursor-pointer ${
            activePage === 'splits'
              ? 'text-primary-fixed font-bold border-b-2 border-primary-fixed'
              : 'text-on-surface-variant'
          }`}
        >
          SPLITS
        </button>
      </nav>
      <div></div>
    </header>
  )
}
