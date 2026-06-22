export default function Disclaimer() {
  return (
    <footer className="lg:ml-64 px-container-margin md:px-xl py-xl mt-lg border-t border-white/10">
      <div
        className="relative rounded-2xl overflow-hidden border border-primary-fixed/20 bg-surface-container-low backdrop-blur-xl"
        style={{ boxShadow: '0 0 40px rgba(204,255,0,0.04)' }}
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-primary-fixed/50 to-transparent"></div>

        <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
          <span
            className="material-symbols-outlined text-primary-fixed"
            style={{ fontSize: '200px' }}
          >
            info
          </span>
        </div>

        <div className="relative z-10 p-xl">
          <div className="flex items-center gap-md mb-lg">
            <div className="w-10 h-10 rounded-xl bg-primary-fixed/10 border border-primary-fixed/30 flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-primary-fixed"
                style={{ fontVariationSettings: "'FILL' 1", fontSize: '22px' }}
              >
                info
              </span>
            </div>
            <div>
              <div className="flex items-center gap-sm">
                <span className="font-label-bold text-primary-fixed tracking-widest text-[11px] uppercase">
                  Notice
                </span>
                <span className="w-1 h-1 rounded-full bg-primary-fixed/40"></span>
                <span className="font-label-bold text-on-surface-variant tracking-widest text-[11px] uppercase">
                  RFID Based
                </span>
              </div>
              <h3 className="font-headline-lg text-on-surface text-lg leading-tight mt-[2px]">
                Disclaimer – Live Tracking
              </h3>
            </div>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-primary-fixed/20 via-white/10 to-transparent mb-lg"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <div className="flex gap-sm p-md rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors">
              <div className="mt-[2px] w-5 h-5 rounded-full bg-primary-fixed/10 border border-primary-fixed/20 flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-primary-fixed"
                  style={{ fontSize: '13px' }}
                >
                  rss_feed
                </span>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                This live tracking feature is{' '}
                <span className="text-on-surface font-medium">indicative</span> and based solely
                on <span className="text-primary-fixed font-medium">RFID detections</span>. It
                does not provide continuous or GPS-based tracking.
              </p>
            </div>

            <div className="flex gap-sm p-md rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors">
              <div className="mt-[2px] w-5 h-5 rounded-full bg-primary-fixed/10 border border-primary-fixed/20 flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-primary-fixed"
                  style={{ fontSize: '13px' }}
                >
                  location_searching
                </span>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                The runner's position reflects the{' '}
                <span className="text-on-surface font-medium">most recent RFID detection</span>{' '}
                and may not represent their exact real-time location on the course.
              </p>
            </div>

            <div className="flex gap-sm p-md rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors">
              <div className="mt-[2px] w-5 h-5 rounded-full bg-primary-fixed/10 border border-primary-fixed/20 flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-primary-fixed"
                  style={{ fontSize: '13px' }}
                >
                  speed
                </span>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Metrics such as{' '}
                <span className="text-on-surface font-medium">average pace or speed</span> are{' '}
                <span className="text-primary-fixed font-medium">provisional</span> and derived
                from the latest available detection data.
              </p>
            </div>

            <div className="flex gap-sm p-md rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors">
              <div className="mt-[2px] w-5 h-5 rounded-full bg-primary-fixed/10 border border-primary-fixed/20 flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-primary-fixed"
                  style={{ fontSize: '13px' }}
                >
                  live_tv
                </span>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                The live feed is generated from{' '}
                <span className="text-on-surface font-medium">intermittent RFID reads</span> and
                should be treated as{' '}
                <span className="text-primary-fixed font-medium">approximate</span>.
              </p>
            </div>
          </div>

          <div className="mt-lg pt-lg border-t border-primary-fixed/10 flex items-start gap-sm">
            <span
              className="material-symbols-outlined text-primary-fixed/60 shrink-0"
              style={{ fontSize: '18px' }}
            >
              gavel
            </span>
            <p className="text-on-surface-variant/60 text-xs leading-relaxed">
              This feature is intended for{' '}
              <strong className="text-on-surface-variant font-semibold">
                informational and demonstration purposes only
              </strong>{' '}
              and must not be used for official timing, results, or competitive evaluation.
            </p>
          </div>
        </div>
      </div>
      <p className="text-center text-on-surface-variant/30 text-xs mt-lg tracking-widest uppercase">
        © Notelac · Live Race Tracking System
      </p>
    </footer>
  )
}
