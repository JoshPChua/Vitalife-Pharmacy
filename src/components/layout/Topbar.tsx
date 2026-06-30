import React, { useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';
import { Clock, Wifi, WifiOff, RefreshCw, User } from 'lucide-react';
import { formatPHTShort, formatPHT } from '../../types';

export const Topbar: React.FC = () => {
  const store = useStore();
  const [now, setNow] = useState(() => new Date().toISOString());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date().toISOString()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="h-[44px] bg-topbar border-b border-slate-200 flex items-center justify-between px-3 shrink-0 no-print">
      <div className="flex items-center gap-3">
        <select className="vl-input !w-auto !py-1 !text-[12px]" value={store.selectedBranchId} onChange={(e) => store.setSelectedBranch(e.target.value)}>
          <option value="all">All Locations</option>
          {store.branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
        <span className="inline-flex items-center gap-1 rounded border border-primary-200 bg-primary-50 px-2 py-1 text-[11px] font-semibold text-primary-700">
          Demo Mode
        </span>
      </div>
      <div className="flex items-center gap-3 text-[12px]">
        <span className="text-slate-600 flex items-center gap-1 whitespace-nowrap">
          <Clock size={12} /> {formatPHT(now)}
        </span>
        <button className={`flex items-center gap-1.5 px-2 py-1 rounded transition-colors ${store.isOnline ? 'text-success-600 hover:bg-success-50' : 'text-danger-600 hover:bg-danger-50'}`} onClick={store.toggleOnline}>
          {store.isOnline ? <Wifi size={13} /> : <WifiOff size={13} />}
          <span>{store.isOnline ? 'Online' : 'Offline'}</span>
          {!store.isOnline && store.offlineQueueCount > 0 && <span className="bg-danger-100 text-danger-700 text-[10px] px-1.5 rounded-full font-bold">{store.offlineQueueCount}</span>}
        </button>
        {store.isOnline && <span className="text-slate-400 flex items-center gap-1"><RefreshCw size={11} /> {formatPHTShort(store.lastSyncedAt)}</span>}
        <div className="flex items-center gap-1.5 text-slate-600"><User size={13} /> {store.currentUser.name}</div>
      </div>
    </header>
  );
};
