import {Download, Smartphone, X} from 'lucide-react';
import {useState} from 'react';
import {usePWAInstall} from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-[#00f5d4]/50 bg-[#00f5d4]/12 text-[#00f5d4] text-xs font-bold tracking-wider hover:bg-[#00f5d4] hover:text-[#07090f] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00f5d4] cursor-pointer"
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{isIOS ? 'Install on iOS' : 'Install App'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-sky-400/25 bg-[#0e1320] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#00f5d4] to-[#3a86ff] text-[#07090f]">
                  <Smartphone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 id="install-dialog-title" className="text-lg font-bold text-slate-100">
                    {isIOS ? 'Install LIPU on iPhone / iPad' : 'Install LIPU on Android & Desktop'}
                  </h2>
                  <p className="text-xs text-slate-400">Standalone offline-ready app</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-5 space-y-3 text-sm text-slate-300">
                <li className="flex gap-2.5">
                  <span className="font-mono-num text-[#00f5d4] font-bold">1.</span>
                  <span>
                    Open this app directly in Safari, then tap the <strong className="text-slate-100">Share</strong> button in the browser bar.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-mono-num text-[#00f5d4] font-bold">2.</span>
                  <span>
                    Scroll down and select <strong className="text-slate-100">Add to Home Screen</strong>.
                  </span>
                </li>
              </ol>
            ) : (
              <div className="mt-5 space-y-4 text-sm text-slate-300">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#00f5d4] mb-1.5">
                    Android Direct Install (WebAPK)
                  </h3>
                  <p className="leading-relaxed">
                    Open the live app URL in Chrome on Android (outside an embedded preview), tap the browser menu <strong className="text-slate-100">⋮</strong>, and choose <strong className="text-slate-100">Install app</strong> or <strong className="text-slate-100">Add to Home screen</strong>. Android installs it as a standalone app with its icon and offline cache.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-800">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Standalone .APK Binary Packaging
                  </h3>
                  <p className="leading-relaxed text-slate-400">
                    To compile a signed <code className="text-slate-200">.apk</code> locally, export the project, run <code className="text-slate-200">npm run build</code>, and wrap the <code className="text-slate-200">dist/</code> folder with Capacitor Android or PWABuilder.
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full min-h-[44px] rounded-xl bg-gradient-to-r from-[#00f5d4] to-[#38bdf8] text-[#07090f] font-bold text-sm tracking-wide hover:brightness-105 transition cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
