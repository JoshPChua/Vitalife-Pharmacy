import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { PageHeader } from '../components/shared/SharedComponents';
import { Modal } from '../components/shared/Modal';
import { getAvailable } from '../types';
import { differenceInDays } from 'date-fns';
import { Search, Eye, Edit, X, Plus } from 'lucide-react';

export const Inventory: React.FC = () => {
  const store = useStore();
  const nav = useNavigate();
  const [search, setSearch] = useState('');
  const [branchF, setBranchF] = useState('');
  const [catF, setCatF] = useState('');
  const [toggle, setToggle] = useState('');
  const [page, setPage] = useState(0);
  const [adjLot, setAdjLot] = useState<typeof store.lots[0] | null>(null);
  const [adjAmt, setAdjAmt] = useState(0);
  const [adjReason, setAdjReason] = useState('Physical count correction');
  const [showReceive, setShowReceive] = useState(false);
  const [receiveMode, setReceiveMode] = useState<'existing' | 'new'>('existing');
  const [rcvProduct, setRcvProduct] = useState('');
  const [rcvBranch, setRcvBranch] = useState(store.getPagataanBranchId());
  const [rcvLot, setRcvLot] = useState('');
  const [rcvExpiry, setRcvExpiry] = useState('');
  const [rcvQty, setRcvQty] = useState(0);
  const [rcvShelf, setRcvShelf] = useState('');
  const [rcvSupplier, setRcvSupplier] = useState('');
  const [rcvInvoice, setRcvInvoice] = useState('');
  const [rcvReceivedBy, setRcvReceivedBy] = useState(store.currentUser.name);
  const [rcvNotes, setRcvNotes] = useState('');
  const [newSku, setNewSku] = useState('');
  const [newBarcode, setNewBarcode] = useState('');
  const [newName, setNewName] = useState('');
  const [newGeneric, setNewGeneric] = useState('');
  const [newBrand, setNewBrand] = useState('');
  const [newCategory, setNewCategory] = useState(store.categories[0]?.id || '');
  const [newUnit, setNewUnit] = useState('BX 100s');
  const [newCost, setNewCost] = useState(0);
  const [newPrice, setNewPrice] = useState(0);
  const [newReorder, setNewReorder] = useState(10);
  const [newDescription, setNewDescription] = useState('');
  const now = new Date();
  const PER = 25;

  // Compute FEFO ranks
  const fefoRanks = useMemo(() => {
    const groups: Record<string, string[]> = {};
    store.lots.forEach((l) => {
      const key = `${l.productId}-${l.branchId}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(l.id);
    });
    const ranks: Record<string, number> = {};
    Object.values(groups).forEach((ids) => {
      const sorted = ids.sort((a, b) => new Date(store.lots.find((l) => l.id === a)!.expiryDate).getTime() - new Date(store.lots.find((l) => l.id === b)!.expiryDate).getTime());
      sorted.forEach((id, i) => { ranks[id] = i + 1; });
    });
    return ranks;
  }, [store.lots]);

  const filtered = useMemo(() => {
    return store.lots.filter((lot) => {
      const p = store.getProductById(lot.productId);
      if (!p) return false;
      if (branchF && lot.branchId !== branchF) return false;
      if (catF && p.categoryId !== catF) return false;
      if (search) { const s = search.toLowerCase(); if (!p.name.toLowerCase().includes(s) && !p.sku.toLowerCase().includes(s) && !lot.lotNumber.toLowerCase().includes(s)) return false; }
      const avail = getAvailable(lot);
      if (toggle === 'low' && avail >= p.reorderLevel) return false;
      if (toggle === 'expiring') { const d = differenceInDays(new Date(lot.expiryDate), now); if (d > 90 || d < 0) return false; }
      if (toggle === 'reserved' && lot.reserved === 0) return false;
      return true;
    });
  }, [store, search, branchF, catF, toggle, now]);

  const paged = filtered.slice(page * PER, (page + 1) * PER);
  const totalPages = Math.ceil(filtered.length / PER);

  const doAdjust = () => {
    if (adjLot && adjAmt !== 0) { store.adjustStock(adjLot.id, adjAmt, adjReason); setAdjLot(null); setAdjAmt(0); }
  };
  const resetReceiveForm = () => {
    setShowReceive(false); setReceiveMode('existing'); setRcvProduct(''); setRcvLot(''); setRcvExpiry(''); setRcvQty(0); setRcvShelf(''); setRcvSupplier('');
    setRcvInvoice(''); setRcvReceivedBy(store.currentUser.name); setRcvNotes('');
    setNewSku(''); setNewBarcode(''); setNewName(''); setNewGeneric(''); setNewBrand(''); setNewCategory(store.categories[0]?.id || '');
    setNewUnit('BX 100s'); setNewCost(0); setNewPrice(0); setNewReorder(10); setNewDescription('');
  };
  const doReceive = () => {
    if (!rcvLot || !rcvExpiry || rcvQty <= 0) { store.addToast('Fill lot number, expiry, and quantity', 'error'); return; }
    if (receiveMode === 'existing') {
      if (!rcvProduct) { store.addToast('Select an existing product', 'error'); return; }
      store.receiveStock(rcvProduct, rcvBranch, rcvLot, rcvExpiry, rcvQty, rcvShelf, rcvSupplier || undefined);
      resetReceiveForm();
      return;
    }
    if (!newSku || !newName || !newCategory || !newUnit || newPrice <= 0) { store.addToast('Complete the required product details', 'error'); return; }
    store.createProductWithStock({
      sku: newSku,
      barcode: newBarcode || undefined,
      name: newName,
      genericName: newGeneric || undefined,
      brand: newBrand || undefined,
      categoryId: newCategory,
      unit: newUnit,
      unitPrice: newPrice,
      costPrice: newCost,
      reorderLevel: newReorder,
      supplier: rcvSupplier || undefined,
      description: newDescription || undefined,
      isActive: true,
    }, {
      branchId: rcvBranch,
      lotNumber: rcvLot,
      expiryDate: rcvExpiry,
      quantity: rcvQty,
      shelfLocation: rcvShelf,
      supplier: rcvSupplier || undefined,
      invoiceNumber: rcvInvoice || undefined,
      receivedBy: rcvReceivedBy || undefined,
      notes: rcvNotes || undefined,
    });
    resetReceiveForm();
  };

  return (
    <div>
      <PageHeader title="Inventory" subtitle={`${filtered.length} lots across ${store.branches.length} locations`} actions={<button className="btn btn-primary btn-sm" onClick={() => setShowReceive(true)}><Plus size={14} /> Receive Stock</button>} />
      <div className="vl-card mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[180px]"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input className="vl-input !pl-8" placeholder="Product, SKU, lot #..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} /></div>
          <select className="vl-input !w-auto" value={branchF} onChange={(e) => { setBranchF(e.target.value); setPage(0); }}><option value="">All Locations</option>{store.branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select>
          <select className="vl-input !w-auto" value={catF} onChange={(e) => { setCatF(e.target.value); setPage(0); }}><option value="">All Categories</option>{store.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          {['low', 'expiring', 'reserved'].map((t) => <button key={t} className={`btn btn-sm ${toggle === t ? 'btn-primary' : 'btn-outline'}`} onClick={() => { setToggle(toggle === t ? '' : t); setPage(0); }}>{t === 'low' ? 'Low Stock' : t === 'expiring' ? 'Expiring' : 'Reserved'}</button>)}
          {(search || branchF || catF || toggle) && <button className="btn btn-sm btn-ghost" onClick={() => { setSearch(''); setBranchF(''); setCatF(''); setToggle(''); setPage(0); }}><X size={13} /> Clear</button>}
        </div>
      </div>
      <div className="vl-card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="vl-table">
            <thead><tr><th>SKU</th><th>Product</th><th>Branch</th><th>Lot #</th><th>Shelf</th><th>Expiry</th><th>FEFO</th><th className="text-right">On Hand</th><th className="text-right">Rsrvd</th><th className="text-right">Avail</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {paged.map((lot) => {
                const p = store.getProductById(lot.productId)!;
                const avail = getAvailable(lot);
                const daysLeft = differenceInDays(new Date(lot.expiryDate), now);
                const rank = fefoRanks[lot.id] || 0;
                const br = store.getBranchById(lot.branchId);
                let statusBadge = { l: 'OK', b: 'badge-ok' };
                if (daysLeft < 0) statusBadge = { l: 'Expired', b: 'badge-danger' };
                else if (daysLeft <= 90) statusBadge = { l: 'Expiring', b: 'badge-warning' };
                else if (avail < p.reorderLevel) statusBadge = { l: 'Low', b: 'badge-danger' };
                else if (lot.reserved > 0) statusBadge = { l: 'Reserved', b: 'badge-reserved' };
                return (
                  <tr key={lot.id}>
                    <td className="font-mono text-[11px] text-slate-500">{p.sku}</td>
                    <td className="font-medium text-[12px] max-w-[150px] truncate">{p.name}</td>
                    <td className="text-[11px]">{br?.name.split(' -')[0]}</td>
                    <td className="font-mono text-[11px]">{lot.lotNumber}</td>
                    <td className="text-[11px] text-slate-500">{lot.shelfLocation}</td>
                    <td className={`text-[12px] ${daysLeft < 0 ? 'text-danger-600 font-medium' : daysLeft <= 90 ? 'text-warning-600' : ''}`}>{lot.expiryDate.substring(0, 10)}</td>
                    <td><span className={`fefo-rank ${rank === 1 ? 'fefo-1' : rank === 2 ? 'fefo-2' : 'fefo-n'}`}>#{rank}</span></td>
                    <td className="text-right">{lot.onHand}</td>
                    <td className="text-right">{lot.reserved > 0 ? <span className="text-warning-600 font-medium">{lot.reserved}</span> : <span className="text-slate-300">0</span>}</td>
                    <td className={`text-right font-bold ${avail < p.reorderLevel ? 'text-danger-600' : ''}`}>{avail}</td>
                    <td><span className={`badge ${statusBadge.b}`}>{statusBadge.l}</span></td>
                    <td><div className="flex gap-1"><button className="btn btn-sm btn-ghost" onClick={() => nav(`/inventory/${p.id}`)} title="View"><Eye size={13} /></button><button className="btn btn-sm btn-ghost" onClick={() => { setAdjLot(lot); setAdjAmt(0); }} title="Adjust"><Edit size={13} /></button></div></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && <div className="flex justify-between items-center px-4 py-2 border-t border-slate-100 text-[12px]"><span className="text-slate-500">Page {page + 1} of {totalPages} ({filtered.length} lots)</span><div className="flex gap-1"><button className="btn btn-sm btn-outline" disabled={page === 0} onClick={() => setPage(page - 1)}>Prev</button><button className="btn btn-sm btn-outline" disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)}>Next</button></div></div>}
      </div>
      {adjLot && <Modal isOpen={!!adjLot} title="Adjust Stock" onClose={() => setAdjLot(null)} width="420px">
        <div className="space-y-3 text-[13px]">
          <div className="bg-slate-50 p-3 rounded text-[12px]"><strong>{store.getProductById(adjLot.productId)?.name}</strong><div className="text-slate-500">{adjLot.lotNumber} · {adjLot.shelfLocation} · On Hand: {adjLot.onHand}</div></div>
          <div><label className="text-[11px] font-medium text-slate-500">Adjustment (+/-)</label><input type="number" className="vl-input" value={adjAmt} onChange={(e) => setAdjAmt(parseInt(e.target.value) || 0)} /></div>
          <div><label className="text-[11px] font-medium text-slate-500">Reason</label><select className="vl-input" value={adjReason} onChange={(e) => setAdjReason(e.target.value)}><option>Physical count correction</option><option>Damaged goods</option><option>Expired removal</option><option>Received delivery</option><option>Other</option></select></div>
          <button className="btn btn-primary w-full" disabled={adjAmt === 0} onClick={doAdjust}>Confirm Adjustment</button>
        </div>
      </Modal>}
      {showReceive && <Modal isOpen={showReceive} title="Add Product / Receive Stock" onClose={resetReceiveForm} width="760px">
        <div className="space-y-3 text-[13px]">
          <div className="flex gap-2 rounded-md bg-slate-100 p-1">
            <button className={`btn btn-sm flex-1 ${receiveMode === 'existing' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setReceiveMode('existing')}>Existing Product</button>
            <button className={`btn btn-sm flex-1 ${receiveMode === 'new' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setReceiveMode('new')}>New Product + Initial Stock</button>
          </div>

          {receiveMode === 'existing' ? (
            <div><label className="text-[11px] font-medium text-slate-500">Product *</label>
              <select className="vl-input" value={rcvProduct} onChange={(e) => setRcvProduct(e.target.value)}><option value="">Select product...</option>{store.products.map((p) => <option key={p.id} value={p.id}>{p.sku} - {p.name} ({p.unit})</option>)}</select></div>
          ) : (
            <div className="rounded-md border border-slate-200 p-3">
              <div className="vl-card-header mb-2">Product Master Details</div>
              <div className="grid grid-cols-2 gap-2">
                <div><label className="text-[11px] font-medium text-slate-500">SKU *</label><input className="vl-input" value={newSku} onChange={(e) => setNewSku(e.target.value.toUpperCase())} placeholder="e.g. CLN-150" /></div>
                <div><label className="text-[11px] font-medium text-slate-500">Barcode</label><input className="vl-input" value={newBarcode} onChange={(e) => setNewBarcode(e.target.value)} placeholder="Scan or type barcode" /></div>
                <div className="col-span-2"><label className="text-[11px] font-medium text-slate-500">Item Name *</label><input className="vl-input" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Product name as printed on receipt" /></div>
                <div><label className="text-[11px] font-medium text-slate-500">Generic Name</label><input className="vl-input" value={newGeneric} onChange={(e) => setNewGeneric(e.target.value)} placeholder="e.g. Clonidine" /></div>
                <div><label className="text-[11px] font-medium text-slate-500">Brand</label><input className="vl-input" value={newBrand} onChange={(e) => setNewBrand(e.target.value)} placeholder="e.g. Clodine" /></div>
                <div><label className="text-[11px] font-medium text-slate-500">Category *</label><select className="vl-input" value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>{store.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
                <div><label className="text-[11px] font-medium text-slate-500">Unit / Packaging *</label><input className="vl-input" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} placeholder="BX 100s, PC, BTL 60s" /></div>
                <div><label className="text-[11px] font-medium text-slate-500">Cost Price</label><input type="number" className="vl-input" value={newCost || ''} onChange={(e) => setNewCost(parseFloat(e.target.value) || 0)} /></div>
                <div><label className="text-[11px] font-medium text-slate-500">Selling Price *</label><input type="number" className="vl-input" value={newPrice || ''} onChange={(e) => setNewPrice(parseFloat(e.target.value) || 0)} /></div>
                <div><label className="text-[11px] font-medium text-slate-500">Reorder Level</label><input type="number" className="vl-input" value={newReorder || ''} onChange={(e) => setNewReorder(parseInt(e.target.value) || 0)} /></div>
                <div><label className="text-[11px] font-medium text-slate-500">Active Status</label><input className="vl-input" value="Active" disabled /></div>
                <div className="col-span-2"><label className="text-[11px] font-medium text-slate-500">Description / Notes</label><input className="vl-input" value={newDescription} onChange={(e) => setNewDescription(e.target.value)} placeholder="Optional product notes" /></div>
              </div>
            </div>
          )}

          <div className="rounded-md border border-slate-200 p-3">
            <div className="vl-card-header mb-2">Lot / Receiving Details</div>
            <div className="grid grid-cols-2 gap-2">
              <div><label className="text-[11px] font-medium text-slate-500">Receiving Branch *</label>
                <select className="vl-input" value={rcvBranch} onChange={(e) => setRcvBranch(e.target.value)}>{store.branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
              <div><label className="text-[11px] font-medium text-slate-500">Supplier / Source</label><input className="vl-input" value={rcvSupplier} onChange={(e) => setRcvSupplier(e.target.value)} placeholder="e.g. PharmaCorp Manila" /></div>
              <div><label className="text-[11px] font-medium text-slate-500">Lot Number *</label><input className="vl-input" value={rcvLot} onChange={(e) => setRcvLot(e.target.value.toUpperCase())} placeholder="e.g. DB 54H23" /></div>
              <div><label className="text-[11px] font-medium text-slate-500">Expiry Date *</label><input type="date" className="vl-input" value={rcvExpiry} onChange={(e) => setRcvExpiry(e.target.value)} /></div>
              <div><label className="text-[11px] font-medium text-slate-500">Quantity Received *</label><input type="number" className="vl-input" value={rcvQty || ''} onChange={(e) => setRcvQty(parseInt(e.target.value) || 0)} min={1} /></div>
              <div><label className="text-[11px] font-medium text-slate-500">Shelf / Bin Location</label><input className="vl-input" value={rcvShelf} onChange={(e) => setRcvShelf(e.target.value.toUpperCase())} placeholder="e.g. W-A1-05" /></div>
              <div><label className="text-[11px] font-medium text-slate-500">Supplier Invoice #</label><input className="vl-input" value={rcvInvoice} onChange={(e) => setRcvInvoice(e.target.value)} placeholder="Invoice / DR number" /></div>
              <div><label className="text-[11px] font-medium text-slate-500">Received By</label><input className="vl-input" value={rcvReceivedBy} onChange={(e) => setRcvReceivedBy(e.target.value)} /></div>
              <div className="col-span-2"><label className="text-[11px] font-medium text-slate-500">Receiving Notes</label><input className="vl-input" value={rcvNotes} onChange={(e) => setRcvNotes(e.target.value)} placeholder="Optional notes for audit trail" /></div>
            </div>
          </div>

          <button className="btn btn-primary w-full" onClick={doReceive}>{receiveMode === 'existing' ? 'Receive Stock for Existing Product' : 'Create Product and Receive Stock'}</button>
        </div>
      </Modal>}
    </div>
  );
};

