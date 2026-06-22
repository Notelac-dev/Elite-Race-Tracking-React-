import { useState, useEffect, useRef } from 'react'
import Disclaimer from '../components/Disclaimer'

const LIVE_UPDATES = [
  'Pace increased to 4:05/km entering the final 10K.',
  'Athlete #2401 is currently maintaining target heart rate.',
  'Wind resistance factor dropping on the eastward stretch.',
  'Top 5 runners breaking away from the main pack.',
  'Estimated finish time improved by 12 seconds.',
]

export default function Overview() {
  const [feedItems, setFeedItems] = useState([
    { id: 1, time: '10:24 AM', message: 'Athlete #2401 crossed 20KM checkpoint.' },
    { id: 2, time: '10:18 AM', message: 'Leading pack entered the Hill Section.' },
    { id: 3, time: '10:12 AM', message: 'Rahul Sharma maintains 4:12 pace at 15KM.' },
  ])
  const updateIndexRef = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      const message = LIVE_UPDATES[updateIndexRef.current % LIVE_UPDATES.length]
      updateIndexRef.current++

      setFeedItems(prev => [
        { id: Date.now(), time: timeString, message },
        ...prev.slice(0, 2),
      ])
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <main className="lg:ml-64 pt-xl min-h-screen">
        <div className="p-container-margin md:p-xl space-y-lg">

          {/* Filter / Search Bar */}
          <section className="glass-card rounded-xl p-md flex flex-wrap items-center gap-md border border-white/10 glow-lime">
            <div className="flex flex-col gap-xs min-w-[140px]">
              <label className="font-label-bold text-on-surface-variant opacity-60 ml-1">
                SELECT EVENT
              </label>
              <div className="relative group">
                <select className="w-full bg-surface-container-highest border-none text-on-surface rounded-lg py-2 pl-3 pr-10 appearance-none focus:ring-1 focus:ring-primary-fixed transition-all cursor-pointer">
                  <option>Mumbai Marathon</option>
                  <option>Pune Half Marathon</option>
                  <option>Delhi City Run</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">
                  expand_more
                </span>
              </div>
            </div>
            <div className="flex-grow flex flex-col gap-xs min-w-[240px]">
              <label className="font-label-bold text-on-surface-variant opacity-60 ml-1">
                SEARCH ATHLETE
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                  search
                </span>
                <input
                  className="w-full bg-surface-container-highest border-none text-on-surface rounded-lg py-2 pl-10 pr-3 focus:ring-1 focus:ring-primary-fixed transition-all"
                  placeholder="Search athlete or bib number"
                  type="text"
                />
              </div>
            </div>
            <button className="bg-primary-fixed text-on-primary font-label-bold px-xl py-[10px] rounded-lg self-end flex items-center justify-center gap-sm hover:brightness-110 active:scale-95 transition-all">
              <span className="material-symbols-outlined text-[20px]">track_changes</span>
              VIEW LIVE TRACKING
            </button>
          </section>

          {/* Main Grid */}
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-lg">

            {/* Live Course Tracker */}
            <div className="xl:col-span-2 glass-card rounded-xl p-xl flex flex-col items-center justify-center relative min-h-[400px]">
              <div className="absolute top-md left-md flex items-center gap-sm">
                <div className="w-3 h-3 rounded-full bg-primary-fixed live-pulse"></div>
                <span className="font-label-bold text-primary-fixed">LIVE COURSE TRACKER</span>
              </div>
              <div className="w-full max-w-4xl relative py-xl mt-8">
                <div className="flex justify-between w-full mb-md">
                  <div className="flex flex-col items-center">
                    <span className="font-label-bold text-on-surface-variant">START</span>
                    <span className="font-headline-lg-mobile text-primary-fixed">0K</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="font-label-bold text-on-surface-variant">FINISH</span>
                    <span className="font-headline-lg-mobile text-primary-fixed">42K</span>
                  </div>
                </div>

                <div className="relative w-full h-2 bg-surface-container-highest rounded-full">
                  <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-fixed to-secondary-container rounded-full shadow-[0_0_10px_rgba(204,255,0,0.6)] animate-[fillProgress_15s_linear_infinite]"></div>

                  <div className="absolute top-1/2 -translate-y-1/2 left-[12%] flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-surface-container-highest border-2 border-primary-fixed/30 z-10"></div>
                    <span className="text-[10px] font-label-bold text-on-surface-variant mt-2">5KM</span>
                  </div>
                  <div className="absolute top-1/2 -translate-y-1/2 left-[24%] flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-surface-container-highest border-2 border-primary-fixed/30 z-10"></div>
                    <span className="text-[10px] font-label-bold text-primary-fixed mt-2">10KM</span>
                  </div>
                  <div className="absolute top-1/2 -translate-y-1/2 left-[48%] flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-surface-container-highest border-2 border-primary-fixed/30 z-10"></div>
                    <span className="text-[10px] font-label-bold text-on-surface-variant mt-2">20KM</span>
                  </div>
                  <div className="absolute top-1/2 -translate-y-1/2 left-[72%] flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-surface-container-highest border-2 border-primary-fixed/30 z-10"></div>
                    <span className="text-[10px] font-label-bold text-on-surface-variant mt-2">30KM</span>
                  </div>

                  <div className="absolute bottom-full mb-1 flex flex-col items-center animate-[moveRunner_15s_linear_infinite] z-20">
                    <div className="bg-primary-container text-on-primary-fixed px-3 py-2 rounded-xl shadow-[0_4px_15px_rgba(204,255,0,0.4)] flex items-center gap-1">
                      <span className="font-label-bold text-[12px] tracking-wide">#2401</span>
                      <span
                        className="material-symbols-outlined text-lg"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        directions_run
                      </span>
                    </div>
                    <div className="w-1 h-3 bg-primary-fixed shadow-[0_0_8px_rgba(204,255,0,0.5)]"></div>
                  </div>
                </div>
              </div>

              {/* Live Feed */}
              <div className="w-full mt-xl bg-surface-container-lowest/50 rounded-lg p-md border border-white/5 overflow-hidden">
                <div className="flex items-center gap-md mb-xs">
                  <span className="font-label-bold text-primary-fixed uppercase">Live Feed</span>
                  <div className="h-px flex-grow bg-white/5"></div>
                </div>
                <div className="space-y-sm h-16 overflow-y-auto pr-md scrollbar-hide flex flex-col">
                  {feedItems.map((item, index) => (
                    <div
                      key={item.id}
                      className={`flex items-center gap-sm text-caption ${
                        index === 0
                          ? 'feed-item-new'
                          : index === 1
                          ? 'opacity-80 transition-opacity'
                          : 'opacity-50 transition-opacity'
                      }`}
                    >
                      <span className="text-primary-fixed">{item.time}</span>
                      <span className="text-on-surface">{item.message}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Athlete Card */}
            <div className="xl:col-span-1 space-y-lg">
              <div className="glass-card rounded-xl overflow-hidden border border-white/10">
                <div className="h-32 w-full relative">
                  <img
                    alt="Runner Background"
                    className="w-full h-full object-cover grayscale opacity-50"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAA_4GG8AeZCZS5fmZ4_qv83915gpQRxm3JIUse0E79ET8qIIq5NkGss0ttUUaPit7tyav27mIVf_w4H7qaQRYLHK7OHVaOXF7ayWjrT-DjoVMh_d8IH8BT8IOmslg9_c0h20qW5xR8g6tIo2ENpg9iXiYPrnnhoguRqExrfEa5ayEUv0cmiH8iRDHS_SYcmGdISFB8euGPmiZGN5ZjZL24_DfU8-yjNxqZ2C1EAJ6vx7KpnutJ5ZlK5FV8ELuwZkCkw5qj6RfPfEI"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
                  <div className="absolute bottom-md left-md">
                    <h3 className="font-headline-lg text-primary-fixed">Rahul Sharma</h3>
                    <p className="font-label-bold text-on-surface-variant">BIB NUMBER: #2401</p>
                  </div>
                </div>
                <div className="p-lg grid grid-cols-2 gap-lg">
                  <div className="space-y-xs">
                    <p className="text-caption text-on-surface-variant opacity-60 uppercase">
                      Position
                    </p>
                    <p className="font-headline-lg-mobile text-secondary-container">#12 / 850</p>
                  </div>
                  <div className="space-y-xs border-t border-white/5 pt-md">
                    <p className="text-caption text-on-surface-variant opacity-60 uppercase">
                      Distance
                    </p>
                    <p className="font-metric-large text-primary-fixed">
                      21.4<span className="text-body-md font-body-md ml-1">KM</span>
                    </p>
                  </div>
                  <div className="space-y-xs border-t border-white/5 pt-md">
                    <p className="text-caption text-on-surface-variant opacity-60 uppercase">
                      Avg. Pace
                    </p>
                    <p className="font-metric-large text-primary-fixed">
                      4:12<span className="text-body-md font-body-md ml-1">/KM</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Disclaimer />
    </>
  )
}
