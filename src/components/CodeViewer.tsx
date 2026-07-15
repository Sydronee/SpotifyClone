import { useState } from 'react';
import { Copy, Check, ExternalLink, Terminal, ShieldAlert, Rocket } from 'lucide-react';
import { ActiveTab } from '../types';
import { vanillaIndexHtml, vanillaStyleCss, vanillaAppJs, playlistJsonSource, generatePlaylistPy } from '../vanillaSource';

export default function CodeViewer() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('index.html');
  const [copied, setCopied] = useState(false);

  const getSourceCode = (): string => {
    switch (activeTab) {
      case 'index.html': return vanillaIndexHtml;
      case 'style.css': return vanillaStyleCss;
      case 'app.js': return vanillaAppJs;
      case 'playlist.json': return playlistJsonSource;
      case 'generate_playlist.py': return generatePlaylistPy;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getSourceCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-grow flex flex-col bg-[#121212] overflow-y-auto select-none text-white h-full pr-2">
      {/* Code Header banner */}
      <header className="px-8 py-6 bg-gradient-to-r from-emerald-950 to-[#121212] shrink-0 border-b border-white/5 flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-[#1db954]" />
          <span className="text-xs font-bold tracking-widest text-[#1db954] uppercase">CODE EXPORTER</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight">Host Instantly on Vercel</h1>
        <p className="text-xs text-gray-400 max-w-2xl mt-1">
          Below is the clean, framework-free codebase. Copy these files into a single local folder and drag-and-drop them into Vercel or Netlify for an instant, high-performance web player deployment.
        </p>
      </header>

      {/* Tabs navigation */}
      <div className="px-8 mt-6 flex justify-between items-center border-b border-white/5 pb-3 shrink-0">
        <div className="flex bg-[#242424] p-1 rounded-lg gap-1">
          {(['index.html', 'style.css', 'app.js', 'playlist.json', 'generate_playlist.py'] as ActiveTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setCopied(false);
              }}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-white text-black shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-1.5 rounded bg-[#1db954] hover:bg-[#1ed760] text-black font-semibold text-xs transition-transform active:scale-95 cursor-pointer shadow-md"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>

      {/* Code viewport */}
      <div className="px-8 mt-4 flex-grow flex flex-col min-h-0">
        <div className="bg-black/40 border border-white/5 rounded-xl p-4 overflow-auto font-mono text-xs text-emerald-300 leading-relaxed max-h-[420px] scrollbar-thin select-text">
          <pre className="whitespace-pre">{getSourceCode()}</pre>
        </div>

        {/* Quick Vercel Setup Instructions */}
        <div className="mt-6 mb-8 bg-[#181818] border border-white/5 rounded-xl p-6">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <Rocket className="w-4 h-4 text-[#1db954]" />
            Quick Hosting Steps (Vercel)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-black/30 p-3.5 rounded-lg border border-white/5">
              <div className="font-bold text-[#1db954] mb-1">1. Save Locally</div>
              <p className="text-gray-400 leading-normal">
                Create a folder on your computer named <code className="text-emerald-400">spotify-player</code>. Create four files inside and paste the codes above.
              </p>
            </div>
            <div className="bg-black/30 p-3.5 rounded-lg border border-white/5">
              <div className="font-bold text-[#1db954] mb-1">2. Drop in Vercel</div>
              <p className="text-gray-400 leading-normal">
                Log in to <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-white underline hover:text-[#1db954] inline-flex items-center gap-0.5">vercel.com <ExternalLink className="w-3 h-3" /></a> and drag your folder onto their deployment canvas.
              </p>
            </div>
            <div className="bg-black/30 p-3.5 rounded-lg border border-white/5">
              <div className="font-bold text-[#1db954] mb-1">3. Live Stream!</div>
              <p className="text-gray-400 leading-normal">
                Vercel compiles the static site in ~3 seconds and gives you a free secure global <code className="text-emerald-400">.vercel.app</code> URL.
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2.5 bg-yellow-500/10 border border-yellow-500/20 px-4 py-3 rounded-lg text-[11px] text-yellow-200">
            <ShieldAlert className="w-4 h-4 shrink-0 text-yellow-500" />
            <span>
              <strong>Note on Raw Audio:</strong> Create a folder named <code className="text-emerald-400 bg-emerald-900/30 px-1 py-0.5 rounded">songs</code> next to your files and place your local MP3s inside. Then, copy and run the <code className="text-emerald-400 bg-emerald-900/30 px-1 py-0.5 rounded">generate_playlist.py</code> script! It will scan the folder and generate your custom <code className="text-emerald-400 bg-emerald-900/30 px-1 py-0.5 rounded">playlist.json</code> instantly with URL paths and cover pictures.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
