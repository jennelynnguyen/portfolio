export function RecycleBinContent() {
  return (
    <div className="p-6 h-full bg-white">
      <div className="flex flex-col items-center justify-center h-full text-gray-500">
        <svg width="64" height="64" viewBox="0 0 48 48" fill="none" className="mb-4 opacity-30">
          <path 
            d="M12 14h24v26a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V14z" 
            fill="#E0E0E0"
            stroke="#999"
            strokeWidth="1.5"
          />
          <rect x="10" y="10" width="28" height="4" rx="1" fill="#B0B0B0" stroke="#999" strokeWidth="1"/>
          <path d="M18 10V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" stroke="#999" strokeWidth="1.5" fill="none"/>
          <line x1="20" y1="20" x2="20" y2="34" stroke="#999" strokeWidth="2" strokeLinecap="round"/>
          <line x1="24" y1="20" x2="24" y2="34" stroke="#999" strokeWidth="2" strokeLinecap="round"/>
          <line x1="28" y1="20" x2="28" y2="34" stroke="#999" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <p className="text-center">
          Recycle Bin is empty
          <br />
          <span className="text-sm opacity-60">(Content coming soon!)</span>
        </p>
      </div>
    </div>
  );
}
