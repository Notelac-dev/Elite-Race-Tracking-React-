import Disclaimer from '../components/Disclaimer'

export default function Splits() {
  return (
    <>
      <div className="min-h-screen pt-[88px] pb-[72px] lg:pb-0">
        <main className="lg:ml-64 px-container-margin md:px-xl py-lg">

          {/* Filter / Search Bar */}
          <section
            className="glass-card-splits rounded-xl p-md flex flex-wrap items-center gap-md border border-white/10 mb-lg"
            style={{ boxShadow: '0 0 15px rgba(204,255,0,0.2)' }}
          >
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

          {/* Page Header */}
          <header className="mb-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg">
              <div>
                <div className="flex items-center gap-sm text-primary-fixed mb-xs">
                  <span className="pulse-dot w-2 h-2 rounded-full bg-primary-fixed"></span>
                  <span className="font-label-bold">LIVE PERFORMANCE DATA</span>
                </div>
                <h1 className="font-headline-xl text-on-surface uppercase">Race Splits Tracking</h1>
                <p className="text-on-surface-variant max-w-xl">
                  Real-time split analysis for the Berlin Marathon. Comparing current performance
                  against the Sub-2:00 target pace.
                </p>
              </div>
              <div className="flex gap-md">
                <div className="glass-card-splits px-lg py-md rounded-xl text-center">
                  <div className="text-xs text-on-surface-variant uppercase mb-xs font-label-bold">
                    Current Pace
                  </div>
                  <div className="font-metric-large text-primary-fixed">
                    2:52<span className="text-lg">/km</span>
                  </div>
                </div>
                <div className="glass-card-splits px-lg py-md rounded-xl text-center">
                  <div className="text-xs text-on-surface-variant uppercase mb-xs font-label-bold">
                    Estimated Time
                  </div>
                  <div className="font-metric-large text-secondary-fixed">2:01:14</div>
                </div>
              </div>
            </div>
          </header>

          {/* Splits Grid */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg">

            {/* Interval Analysis */}
            <div className="lg:col-span-8 glass-card-splits rounded-2xl p-lg overflow-hidden relative">
              <div className="flex items-center justify-between mb-lg">
                <h2 className="font-headline-lg text-on-surface">Interval Analysis</h2>
                <div className="flex gap-sm">
                  <span className="px-md py-xs rounded-full bg-surface-container-high border border-white/10 text-xs font-label-bold text-on-surface-variant">
                    5KM INTERVALS
                  </span>
                  <span className="px-md py-xs rounded-full bg-primary-container text-on-primary-container text-xs font-label-bold">
                    KILOMETERS
                  </span>
                </div>
              </div>

              <div className="relative space-y-md">
                <div className="absolute left-[23px] top-4 bottom-4 w-px bg-white/10 z-0"></div>

                {/* 5K Split */}
                <div className="relative z-10 flex items-center gap-lg group">
                  <div className="w-12 h-12 rounded-full bg-surface-container-highest border border-white/10 flex items-center justify-center font-label-bold text-on-surface-variant shrink-0">
                    5K
                  </div>
                  <div className="flex-1 glass-card-splits group-hover:bg-white/5 transition-all p-md rounded-xl grid grid-cols-3 items-center">
                    <div>
                      <div className="text-xs text-on-surface-variant uppercase font-label-bold">Split Time</div>
                      <div className="font-metric-large text-[24px] text-on-surface">14:12</div>
                    </div>
                    <div>
                      <div className="text-xs text-on-surface-variant uppercase font-label-bold">Cumulative</div>
                      <div className="font-metric-large text-[24px] text-on-surface">14:12</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-on-surface-variant uppercase font-label-bold">Avg Pace</div>
                      <div className="font-metric-large text-[24px] text-secondary-fixed">
                        2:50<span className="text-xs ml-1">/km</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 10K Split */}
                <div className="relative z-10 flex items-center gap-lg group">
                  <div className="w-12 h-12 rounded-full bg-surface-container-highest border border-white/10 flex items-center justify-center font-label-bold text-on-surface-variant shrink-0">
                    10K
                  </div>
                  <div className="flex-1 glass-card-splits group-hover:bg-white/5 transition-all p-md rounded-xl grid grid-cols-3 items-center">
                    <div>
                      <div className="text-xs text-on-surface-variant uppercase font-label-bold">Split Time</div>
                      <div className="font-metric-large text-[24px] text-on-surface">14:15</div>
                    </div>
                    <div>
                      <div className="text-xs text-on-surface-variant uppercase font-label-bold">Cumulative</div>
                      <div className="font-metric-large text-[24px] text-on-surface">28:27</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-on-surface-variant uppercase font-label-bold">Avg Pace</div>
                      <div className="font-metric-large text-[24px] text-secondary-fixed">
                        2:51<span className="text-xs ml-1">/km</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 15K Split — Fastest */}
                <div className="relative z-10 flex items-center gap-lg group">
                  <div className="w-12 h-12 rounded-full bg-primary-container border border-primary-fixed flex items-center justify-center font-label-bold text-on-primary-container shrink-0 shadow-lg shadow-primary-container/20">
                    15K
                  </div>
                  <div className="flex-1 bg-primary-container/10 border border-primary-fixed/30 p-md rounded-xl grid grid-cols-3 items-center glow-border-primary relative overflow-hidden">
                    <div className="absolute top-0 right-0 px-md py-xs bg-primary-fixed text-on-primary-fixed font-label-bold text-[10px] rounded-bl-lg">
                      FASTEST SPLIT
                    </div>
                    <div>
                      <div className="text-xs text-on-primary-container uppercase font-label-bold opacity-70">
                        Split Time
                      </div>
                      <div className="font-metric-large text-[24px] text-primary-fixed">14:08</div>
                    </div>
                    <div>
                      <div className="text-xs text-on-primary-container uppercase font-label-bold opacity-70">
                        Cumulative
                      </div>
                      <div className="font-metric-large text-[24px] text-on-surface">42:35</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-on-primary-container uppercase font-label-bold opacity-70">
                        Avg Pace
                      </div>
                      <div className="font-metric-large text-[24px] text-primary-fixed">
                        2:49<span className="text-xs ml-1">/km</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 20K Split */}
                <div className="relative z-10 flex items-center gap-lg group">
                  <div className="w-12 h-12 rounded-full bg-surface-container-highest border border-white/10 flex items-center justify-center font-label-bold text-on-surface-variant shrink-0">
                    20K
                  </div>
                  <div className="flex-1 glass-card-splits group-hover:bg-white/5 transition-all p-md rounded-xl grid grid-cols-3 items-center">
                    <div>
                      <div className="text-xs text-on-surface-variant uppercase font-label-bold">Split Time</div>
                      <div className="font-metric-large text-[24px] text-on-surface">14:18</div>
                    </div>
                    <div>
                      <div className="text-xs text-on-surface-variant uppercase font-label-bold">Cumulative</div>
                      <div className="font-metric-large text-[24px] text-on-surface">56:53</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-on-surface-variant uppercase font-label-bold">Avg Pace</div>
                      <div className="font-metric-large text-[24px] text-secondary-fixed">
                        2:52<span className="text-xs ml-1">/km</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 25K — Incoming */}
                <div className="relative z-10 flex items-center gap-lg group opacity-60">
                  <div className="w-12 h-12 rounded-full bg-surface-container border border-dashed border-white/20 flex items-center justify-center font-label-bold text-on-surface-variant shrink-0">
                    25K
                  </div>
                  <div className="flex-1 border border-dashed border-white/10 p-md rounded-xl flex items-center justify-center text-on-surface-variant italic">
                    Incoming Data...
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-4 space-y-lg">
              <div className="glass-card-splits rounded-2xl overflow-hidden aspect-video relative group cursor-crosshair">
                <img
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-80 transition-opacity"
                  data-alt="A detailed, technical dark-mode GPS race map of a city marathon route, showing intricate street lines and a glowing lime green path indicating the runner's progress."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKFG3Pj6Yo1msa5C7DCp_r1NvYdd9I0cjvVf_rUr2EVJv3mgNLUm8hw-Rphpq_lA7DK9M2Bj2wHITO5ytUU0zmxnOW9hmWTOxUYHRdm88i8ZdoqeD_RhBb-z2_5lFAybPHltlJ035TWULtJTtG24FFKerCTpN8IxdK2vxw94GQafMtLkh7D5wo9wRb-Vo2JBdc0Q3bGkiluuafVtG2Au1G7m2mN_Ad9Mk9sAyIjaKxETzLfgEIYlHSOH4iFGYXsEN77owaiurIOS4"
                  alt="GPS race map"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent"></div>
              </div>
              <div className="glass-card-splits rounded-2xl p-lg flex items-center justify-between">
                <div>
                  <div className="text-xs font-label-bold text-on-surface-variant mb-xs uppercase">
                    Conditions
                  </div>
                  <div className="font-body-lg text-on-surface font-bold">11°C Overcast</div>
                  <div className="text-xs text-on-surface-variant">Wind: 4km/h NW</div>
                </div>
                <span className="material-symbols-outlined text-secondary-fixed text-4xl">cloud</span>
              </div>
            </div>
          </section>
        </main>
      </div>

      <Disclaimer />
    </>
  )
}
