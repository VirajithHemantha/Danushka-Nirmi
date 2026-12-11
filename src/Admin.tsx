import React, { useState } from 'react';
import { PREFIXES, GROOM_NAME, BRIDE_NAME, buildDisplayName } from './guest';

export default function Admin() {
  const [prefix, setPrefix] = useState<string>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [toast, setToast] = useState('');

  const handleGenerateLink = () => {
    const name = buildDisplayName(prefix, guestName);
    if (!name) {
      alert('Please enter a guest name.');
      return;
    }
    setDisplayName(name);
    setGeneratedLink(`${window.location.origin}/${encodeURIComponent(name)}`);
  };

  const generateMessage = () =>
    `Dear ${displayName} ❤️\n\nWith joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.\n\nPlease view our wedding invitation and all the event details through the link below 🌐:\n\n${generatedLink}\n\nYour presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.\n\nWith love,\n❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2000);
  };

  const copy = (text: string, msg: string) => {
    navigator.clipboard.writeText(text)
      .then(() => showToast(msg))
      .catch(() => showToast('Copy failed'));
  };

  const disabled = !generatedLink;
  const btnBase = 'p-3 rounded-full font-bold text-xs uppercase tracking-wider transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed';

  return (
    <div className="h-[100dvh] bg-theme-50 flex flex-col p-4 md:p-8 font-montserrat overflow-y-auto py-8 w-full">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-theme-200 w-full max-w-2xl m-auto shrink-0">
        <h1 className="text-3xl font-cinzel text-theme-900 mb-1 text-center font-bold">Invitation Link Generator</h1>
        <p className="text-center text-stone-500 text-sm mb-6">{GROOM_NAME} &amp; {BRIDE_NAME}</p>

        <form
          className="space-y-6"
          onSubmit={(e) => { e.preventDefault(); handleGenerateLink(); }}
        >
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-stone-600 uppercase tracking-widest">Select Prefix</label>
            <select
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
              className="w-full p-3 border border-theme-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-500 bg-white"
            >
              {PREFIXES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-stone-600 uppercase tracking-widest">Guest Name</label>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Sanjaya"
              className="w-full p-3 border border-theme-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-theme-800 text-white p-4 rounded-full font-bold uppercase tracking-widest hover:bg-theme-900 transition-colors shadow-md"
          >
            Generate Link
          </button>
        </form>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <button disabled={disabled} onClick={() => copy(generatedLink, 'Link copied!')}
            className={`${btnBase} bg-stone-200 text-stone-800 hover:bg-stone-300`}>
            Copy Link Only
          </button>
          <button disabled={disabled} onClick={() => copy(generateMessage(), 'Message copied!')}
            className={`${btnBase} bg-theme-600 text-white hover:bg-theme-700`}>
            Copy Full Message
          </button>
        </div>

        {generatedLink && (
          <div className="mt-8 pt-8 border-t border-theme-200 space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-stone-600 uppercase tracking-widest">Greeting Preview</label>
              <div className="p-3 bg-theme-50 rounded-lg text-lg font-playball text-theme-800">Dear {displayName} ❤️</div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-stone-600 uppercase tracking-widest">Generated Link</label>
              <a href={generatedLink} target="_blank" rel="noopener noreferrer"
                className="p-3 bg-stone-100 rounded-lg break-all text-sm font-mono text-stone-700 hover:underline">
                {generatedLink}
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-stone-600 uppercase tracking-widest">Full Message</label>
              <div className="p-4 bg-stone-100 rounded-lg text-sm text-stone-700 whitespace-pre-wrap border border-stone-200">
                {generateMessage()}
              </div>
            </div>
          </div>
        )}
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-stone-900 text-white text-sm px-5 py-2 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
