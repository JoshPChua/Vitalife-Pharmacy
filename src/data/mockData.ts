import type { Branch, Category, User, Product, Lot, Sale, SaleItem, StockTransfer, StockMovement } from '../types';

export function generateId(): string {
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).substr(2, 9);
}

// Dynamic date helpers — mock "today" sales always match current PHT date
function phtToday(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }); // YYYY-MM-DD
}
function todayTime(h: number, m: number): string {
  const d = phtToday();
  return `${d}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00+08:00`;
}

export const branches: Branch[] = [
  { id: 'branch-munoz', name: 'Muñoz - Main Branch', address: 'Muñoz, Nueva Ecija', phone: '(044) 456-1234', type: 'sales' },
  { id: 'branch-pagataan', name: 'Pagataan - Warehouse / Office', address: 'Pagataan, Muñoz, Nueva Ecija', phone: '(044) 456-5678', type: 'warehouse' },
];

export const categories: Category[] = [
  { id: 'cat-1', name: 'Antibiotics' },
  { id: 'cat-2', name: 'Pain Relief' },
  { id: 'cat-3', name: 'Vitamins & Supplements' },
  { id: 'cat-4', name: 'Cardiovascular' },
  { id: 'cat-5', name: 'Respiratory' },
  { id: 'cat-6', name: 'Gastrointestinal' },
  { id: 'cat-7', name: 'Diabetes Care' },
  { id: 'cat-8', name: 'Medical Supplies' },
];

export const users: User[] = [
  { id: 'user-1', name: 'Admin Chen', role: 'admin', branchId: 'branch-pagataan' },
  { id: 'user-2', name: 'Maria Santos', role: 'manager', branchId: 'branch-pagataan' },
  { id: 'user-3', name: 'John Reyes', role: 'staff', branchId: 'branch-munoz' },
  { id: 'user-4', name: 'Anna Lim', role: 'staff', branchId: 'branch-munoz' },
];

export const products: Product[] = [
  { id: 'prod-1',  sku: 'AMX-001', name: 'Amoxicillin 500mg Capsule',  categoryId: 'cat-1', unit: 'BX 100s',  unitPrice: 285,  costPrice: 195,  reorderLevel: 20 },
  { id: 'prod-2',  sku: 'AZT-002', name: 'Azithromycin 500mg Tablet',  categoryId: 'cat-1', unit: 'BX 30s',   unitPrice: 420,  costPrice: 310,  reorderLevel: 15 },
  { id: 'prod-3',  sku: 'CFX-003', name: 'Cefalexin 500mg Capsule',    categoryId: 'cat-1', unit: 'BX 100s',  unitPrice: 350,  costPrice: 240,  reorderLevel: 15 },
  { id: 'prod-4',  sku: 'PCM-004', name: 'Paracetamol 500mg Tablet',   categoryId: 'cat-2', unit: 'BX 100s',  unitPrice: 85,   costPrice: 45,   reorderLevel: 50 },
  { id: 'prod-5',  sku: 'IBP-005', name: 'Ibuprofen 400mg Tablet',     categoryId: 'cat-2', unit: 'BX 100s',  unitPrice: 120,  costPrice: 72,   reorderLevel: 40 },
  { id: 'prod-6',  sku: 'MFA-006', name: 'Mefenamic Acid 500mg',       categoryId: 'cat-2', unit: 'BX 100s',  unitPrice: 95,   costPrice: 55,   reorderLevel: 30 },
  { id: 'prod-7',  sku: 'VTC-007', name: 'Vitamin C 500mg Tablet',     categoryId: 'cat-3', unit: 'BTL 60s',  unitPrice: 350,  costPrice: 220,  reorderLevel: 25 },
  { id: 'prod-8',  sku: 'VTB-008', name: 'Vitamin B Complex',          categoryId: 'cat-3', unit: 'BTL 60s',  unitPrice: 280,  costPrice: 165,  reorderLevel: 20 },
  { id: 'prod-9',  sku: 'MVM-009', name: 'Multivitamins Adults',       categoryId: 'cat-3', unit: 'BTL 30s',  unitPrice: 450,  costPrice: 290,  reorderLevel: 20 },
  { id: 'prod-10', sku: 'AML-010', name: 'Amlodipine 5mg Tablet',      categoryId: 'cat-4', unit: 'BX 100s',  unitPrice: 180,  costPrice: 110,  reorderLevel: 25 },
  { id: 'prod-11', sku: 'LOS-011', name: 'Losartan 50mg Tablet',       categoryId: 'cat-4', unit: 'BX 100s',  unitPrice: 220,  costPrice: 140,  reorderLevel: 25 },
  { id: 'prod-12', sku: 'ATV-012', name: 'Atorvastatin 20mg Tablet',   categoryId: 'cat-4', unit: 'BX 30s',   unitPrice: 350,  costPrice: 210,  reorderLevel: 20 },
  { id: 'prod-13', sku: 'SAL-013', name: 'Salbutamol Nebule 2.5mg',    categoryId: 'cat-5', unit: 'BX 30s',   unitPrice: 180,  costPrice: 95,   reorderLevel: 30 },
  { id: 'prod-14', sku: 'CTZ-014', name: 'Cetirizine 10mg Tablet',     categoryId: 'cat-5', unit: 'BX 100s',  unitPrice: 65,   costPrice: 30,   reorderLevel: 40 },
  { id: 'prod-15', sku: 'MCL-015', name: 'Montelukast 10mg Tablet',    categoryId: 'cat-5', unit: 'BX 30s',   unitPrice: 280,  costPrice: 180,  reorderLevel: 20 },
  { id: 'prod-16', sku: 'OMP-016', name: 'Omeprazole 20mg Capsule',    categoryId: 'cat-6', unit: 'BX 100s',  unitPrice: 150,  costPrice: 80,   reorderLevel: 30 },
  { id: 'prod-17', sku: 'LPR-017', name: 'Loperamide 2mg Capsule',     categoryId: 'cat-6', unit: 'BX 100s',  unitPrice: 45,   costPrice: 22,   reorderLevel: 40 },
  { id: 'prod-18', sku: 'DMP-018', name: 'Domperidone 10mg Tablet',    categoryId: 'cat-6', unit: 'BX 100s',  unitPrice: 120,  costPrice: 65,   reorderLevel: 25 },
  { id: 'prod-19', sku: 'MET-019', name: 'Metformin 500mg Tablet',     categoryId: 'cat-7', unit: 'BX 100s',  unitPrice: 160,  costPrice: 90,   reorderLevel: 25 },
  { id: 'prod-20', sku: 'GLB-020', name: 'Glibenclamide 5mg Tablet',   categoryId: 'cat-7', unit: 'BX 100s',  unitPrice: 95,   costPrice: 50,   reorderLevel: 20 },
  { id: 'prod-21', sku: 'INS-021', name: 'Insulin Pen (Lantus)',       categoryId: 'cat-7', unit: 'PC',       unitPrice: 2800, costPrice: 2100, reorderLevel: 10 },
  { id: 'prod-22', sku: 'SYR-022', name: 'Disposable Syringe 5ml',    categoryId: 'cat-8', unit: 'PC',       unitPrice: 12,   costPrice: 5,    reorderLevel: 100 },
  { id: 'prod-23', sku: 'MSK-023', name: 'Surgical Face Mask',        categoryId: 'cat-8', unit: 'BX 50s',   unitPrice: 180,  costPrice: 95,   reorderLevel: 50 },
  { id: 'prod-24', sku: 'BND-024', name: 'Elastic Bandage 4in',       categoryId: 'cat-8', unit: 'PC',       unitPrice: 85,   costPrice: 40,   reorderLevel: 30 },
  { id: 'prod-25', sku: 'GLV-025', name: 'Latex Gloves (M)',          categoryId: 'cat-8', unit: 'BX 100s',  unitPrice: 320,  costPrice: 195,  reorderLevel: 30 },
  { id: 'prod-26', sku: 'CLO-150', barcode: '4800002363271', name: 'CLODINE CLONIDINE 150mcg TABLET 100s', categoryId: 'cat-4', unit: 'BX 100s', unitPrice: 318, costPrice: 238, reorderLevel: 20, genericName: 'Clonidine', brand: 'Clodine', supplier: 'D&C Drugstore' },
  { id: 'prod-27', sku: 'CLO-075', barcode: '4800002363272', name: 'CLODINE CLONIDINE 75mcg TABLET 100s', categoryId: 'cat-4', unit: 'BX 100s', unitPrice: 308, costPrice: 228, reorderLevel: 20, genericName: 'Clonidine', brand: 'Clodine', supplier: 'D&C Drugstore' },
  { id: 'prod-28', sku: 'MYD-250', barcode: '4800002363273', name: 'MYDOPA METHYLDOPA 250mg TABLET 100s', categoryId: 'cat-4', unit: 'BX 100s', unitPrice: 260, costPrice: 190, reorderLevel: 20, genericName: 'Methyldopa', brand: 'Mydopa', supplier: 'D&C Drugstore' },
  { id: 'prod-29', sku: 'CAL-010', barcode: '4800002363274', name: 'CALCIGARD-10 NIFEDIPINE 10mg CAPSULE 100s', categoryId: 'cat-4', unit: 'BX 100s', unitPrice: 192, costPrice: 140, reorderLevel: 20, genericName: 'Nifedipine', brand: 'Calcigard-10', supplier: 'D&C Drugstore' },
];

// Lots: Munoz has sales stock, Pagataan has warehouse stock
export const lots: Lot[] = [
  // ---- MUNOZ (Sales) ----
  { id: 'lot-1',  productId: 'prod-1',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-001', expiryDate: '2027-06-15', onHand: 45, reserved: 3,  damaged: 0, inTransit: 0, shelfLocation: 'M-A1-01' },
  { id: 'lot-2',  productId: 'prod-1',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-002', expiryDate: '2026-08-10', onHand: 12, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-A1-02' },
  { id: 'lot-5',  productId: 'prod-2',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-005', expiryDate: '2028-01-25', onHand: 35, reserved: 10, damaged: 0, inTransit: 0, shelfLocation: 'M-A1-03' },
  { id: 'lot-6',  productId: 'prod-2',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-006', expiryDate: '2026-06-30', onHand: 5,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-A1-03' },
  { id: 'lot-8',  productId: 'prod-3',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-008', expiryDate: '2027-11-05', onHand: 22, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-A1-04' },
  { id: 'lot-11', productId: 'prod-4',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-011', expiryDate: '2028-02-28', onHand: 120, reserved: 15, damaged: 0, inTransit: 0, shelfLocation: 'M-A2-01' },
  { id: 'lot-12', productId: 'prod-4',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-012', expiryDate: '2027-05-10', onHand: 60,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-A2-01' },
  { id: 'lot-15', productId: 'prod-5',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-015', expiryDate: '2027-08-14', onHand: 55, reserved: 8,  damaged: 0, inTransit: 0, shelfLocation: 'M-A2-02' },
  { id: 'lot-18', productId: 'prod-6',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-018', expiryDate: '2027-10-30', onHand: 40, reserved: 5,  damaged: 0, inTransit: 0, shelfLocation: 'M-A2-03' },
  { id: 'lot-20', productId: 'prod-7',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-020', expiryDate: '2028-09-01', onHand: 50, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-B1-01' },
  { id: 'lot-21', productId: 'prod-7',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-021', expiryDate: '2026-08-05', onHand: 10, reserved: 3,  damaged: 0, inTransit: 0, shelfLocation: 'M-B1-01' },
  { id: 'lot-23', productId: 'prod-8',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-023', expiryDate: '2028-11-20', onHand: 30, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-B1-02' },
  { id: 'lot-25', productId: 'prod-9',  branchId: 'branch-munoz', lotNumber: 'LOT-2025-025', expiryDate: '2028-05-30', onHand: 25, reserved: 4,  damaged: 0, inTransit: 0, shelfLocation: 'M-B1-03' },
  { id: 'lot-27', productId: 'prod-10', branchId: 'branch-munoz', lotNumber: 'LOT-2025-027', expiryDate: '2027-12-10', onHand: 40, reserved: 6,  damaged: 0, inTransit: 0, shelfLocation: 'M-B2-01' },
  { id: 'lot-28', productId: 'prod-10', branchId: 'branch-munoz', lotNumber: 'LOT-2025-028', expiryDate: '2026-06-18', onHand: 10, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-B2-01' },
  { id: 'lot-30', productId: 'prod-11', branchId: 'branch-munoz', lotNumber: 'LOT-2025-030', expiryDate: '2027-09-25', onHand: 38, reserved: 5,  damaged: 0, inTransit: 0, shelfLocation: 'M-B2-02' },
  { id: 'lot-33', productId: 'prod-12', branchId: 'branch-munoz', lotNumber: 'LOT-2025-033', expiryDate: '2028-04-20', onHand: 28, reserved: 3,  damaged: 0, inTransit: 0, shelfLocation: 'M-B2-03' },
  { id: 'lot-35', productId: 'prod-13', branchId: 'branch-munoz', lotNumber: 'LOT-2025-035', expiryDate: '2027-03-08', onHand: 42, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-C1-01' },
  { id: 'lot-36', productId: 'prod-13', branchId: 'branch-munoz', lotNumber: 'LOT-2025-036', expiryDate: '2026-07-25', onHand: 15, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-C1-01' },
  { id: 'lot-38', productId: 'prod-14', branchId: 'branch-munoz', lotNumber: 'LOT-2025-038', expiryDate: '2028-08-18', onHand: 60, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-C1-02' },
  { id: 'lot-40', productId: 'prod-15', branchId: 'branch-munoz', lotNumber: 'LOT-2025-040', expiryDate: '2027-07-22', onHand: 18, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-C1-03' },
  { id: 'lot-42', productId: 'prod-16', branchId: 'branch-munoz', lotNumber: 'LOT-2025-042', expiryDate: '2027-05-17', onHand: 35, reserved: 8,  damaged: 0, inTransit: 0, shelfLocation: 'M-C2-01' },
  { id: 'lot-43', productId: 'prod-16', branchId: 'branch-munoz', lotNumber: 'LOT-2025-043', expiryDate: '2026-06-10', onHand: 12, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-C2-01' },
  { id: 'lot-45', productId: 'prod-17', branchId: 'branch-munoz', lotNumber: 'LOT-2025-045', expiryDate: '2028-06-22', onHand: 55, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-C2-02' },
  { id: 'lot-47', productId: 'prod-18', branchId: 'branch-munoz', lotNumber: 'LOT-2025-047', expiryDate: '2027-08-09', onHand: 32, reserved: 4,  damaged: 0, inTransit: 0, shelfLocation: 'M-C2-03' },
  { id: 'lot-49', productId: 'prod-19', branchId: 'branch-munoz', lotNumber: 'LOT-2025-049', expiryDate: '2028-01-18', onHand: 50, reserved: 7,  damaged: 0, inTransit: 0, shelfLocation: 'M-D1-01' },
  { id: 'lot-50', productId: 'prod-19', branchId: 'branch-munoz', lotNumber: 'LOT-2025-050', expiryDate: '2026-04-05', onHand: 4,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-D1-01' },
  { id: 'lot-52', productId: 'prod-20', branchId: 'branch-munoz', lotNumber: 'LOT-2025-052', expiryDate: '2027-06-28', onHand: 25, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-D1-02' },
  { id: 'lot-54', productId: 'prod-21', branchId: 'branch-munoz', lotNumber: 'LOT-2025-054', expiryDate: '2027-04-15', onHand: 12, reserved: 2,  damaged: 0, inTransit: 0, shelfLocation: 'M-D1-03' },
  { id: 'lot-55', productId: 'prod-21', branchId: 'branch-munoz', lotNumber: 'LOT-2025-055', expiryDate: '2026-07-10', onHand: 3,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-D1-03' },
  { id: 'lot-57', productId: 'prod-22', branchId: 'branch-munoz', lotNumber: 'LOT-2025-057', expiryDate: '2028-12-31', onHand: 200, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-D2-01' },
  { id: 'lot-58', productId: 'prod-22', branchId: 'branch-munoz', lotNumber: 'LOT-2025-058', expiryDate: '2027-09-30', onHand: 150, reserved: 20, damaged: 0, inTransit: 0, shelfLocation: 'M-D2-01' },
  { id: 'lot-60', productId: 'prod-23', branchId: 'branch-munoz', lotNumber: 'LOT-2025-060', expiryDate: '2028-10-25', onHand: 75, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-D2-02' },
  { id: 'lot-62', productId: 'prod-24', branchId: 'branch-munoz', lotNumber: 'LOT-2025-062', expiryDate: '2028-07-07', onHand: 45, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-D2-03' },
  { id: 'lot-64', productId: 'prod-25', branchId: 'branch-munoz', lotNumber: 'LOT-2025-064', expiryDate: '2028-06-15', onHand: 50, reserved: 5,  damaged: 0, inTransit: 0, shelfLocation: 'M-D3-01' },
  { id: 'lot-65', productId: 'prod-25', branchId: 'branch-munoz', lotNumber: 'LOT-2025-065', expiryDate: '2026-03-28', onHand: 5,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-D3-01' },
  // Extra Munoz lots
  { id: 'lot-67', productId: 'prod-1',  branchId: 'branch-munoz', lotNumber: 'LOT-2026-001', expiryDate: '2028-03-10', onHand: 60, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-A1-01' },
  { id: 'lot-68', productId: 'prod-4',  branchId: 'branch-munoz', lotNumber: 'LOT-2026-002', expiryDate: '2028-11-18', onHand: 90, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-A2-01' },
  { id: 'lot-69', productId: 'prod-5',  branchId: 'branch-munoz', lotNumber: 'LOT-2026-003', expiryDate: '2028-09-22', onHand: 30, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-A2-02' },
  { id: 'lot-73', productId: 'prod-14', branchId: 'branch-munoz', lotNumber: 'LOT-2026-007', expiryDate: '2026-07-30', onHand: 20, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-C1-02' },
  { id: 'lot-77', productId: 'prod-23', branchId: 'branch-munoz', lotNumber: 'LOT-2026-011', expiryDate: '2026-08-15', onHand: 20, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-D2-02' },
  { id: 'lot-78', productId: 'prod-6',  branchId: 'branch-munoz', lotNumber: 'LOT-2026-012', expiryDate: '2026-05-01', onHand: 2,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-A2-03' },
  { id: 'lot-79', productId: 'prod-11', branchId: 'branch-munoz', lotNumber: 'LOT-2026-013', expiryDate: '2028-06-28', onHand: 15, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-B2-02' },
  { id: 'lot-80', productId: 'prod-15', branchId: 'branch-munoz', lotNumber: 'LOT-2026-014', expiryDate: '2028-02-10', onHand: 12, reserved: 0,  damaged: 0, inTransit: 5, shelfLocation: 'M-C1-03' },
  { id: 'lot-81', productId: 'prod-17', branchId: 'branch-munoz', lotNumber: 'LOT-2026-015', expiryDate: '2027-04-09', onHand: 48, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-C2-02' },
  { id: 'lot-83', productId: 'prod-24', branchId: 'branch-munoz', lotNumber: 'LOT-2026-017', expiryDate: '2027-09-12', onHand: 18, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-D2-03' },
  { id: 'lot-84', productId: 'prod-8',  branchId: 'branch-munoz', lotNumber: 'LOT-2026-018', expiryDate: '2027-10-20', onHand: 14, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'M-B1-02' },
  { id: 'lot-86', productId: 'prod-26', branchId: 'branch-munoz', lotNumber: 'DB 54H23',      expiryDate: '2028-08-31', onHand: 72, reserved: 30, damaged: 0, inTransit: 0, shelfLocation: 'M-B3-01' },
  { id: 'lot-87', productId: 'prod-27', branchId: 'branch-munoz', lotNumber: 'DB 5D166',      expiryDate: '2028-04-30', onHand: 64, reserved: 20, damaged: 0, inTransit: 0, shelfLocation: 'M-B3-02' },
  { id: 'lot-88', productId: 'prod-28', branchId: 'branch-munoz', lotNumber: 'SKAN MH25012',  expiryDate: '2028-06-30', onHand: 80, reserved: 25, damaged: 0, inTransit: 0, shelfLocation: 'M-B3-03' },
  { id: 'lot-89', productId: 'prod-29', branchId: 'branch-munoz', lotNumber: 'SHAN 01241168', expiryDate: '2027-09-30', onHand: 40, reserved: 10, damaged: 0, inTransit: 0, shelfLocation: 'M-B3-04' },

  // ---- PAGATAAN (Warehouse) ----
  { id: 'lot-3',  productId: 'prod-1',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-003', expiryDate: '2027-03-20', onHand: 150, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-A1-01' },
  { id: 'lot-4',  productId: 'prod-1',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-004', expiryDate: '2026-07-01', onHand: 80,  reserved: 0,  damaged: 0, inTransit: 5, shelfLocation: 'W-A1-02' },
  { id: 'lot-7',  productId: 'prod-2',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-007', expiryDate: '2027-09-12', onHand: 100, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-A1-03' },
  { id: 'lot-9',  productId: 'prod-3',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-009', expiryDate: '2028-04-18', onHand: 120, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-A1-04' },
  { id: 'lot-10', productId: 'prod-3',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-010', expiryDate: '2026-03-15', onHand: 30,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-A1-04' },
  { id: 'lot-13', productId: 'prod-4',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-013', expiryDate: '2027-12-01', onHand: 300, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-A2-01' },
  { id: 'lot-14', productId: 'prod-4',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-014', expiryDate: '2026-07-20', onHand: 100, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-A2-01' },
  { id: 'lot-16', productId: 'prod-5',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-016', expiryDate: '2028-03-22', onHand: 200, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-A2-02' },
  { id: 'lot-17', productId: 'prod-5',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-017', expiryDate: '2026-04-10', onHand: 50,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-A2-02' },
  { id: 'lot-19', productId: 'prod-6',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-019', expiryDate: '2028-06-15', onHand: 180, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-A2-03' },
  { id: 'lot-22', productId: 'prod-7',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-022', expiryDate: '2027-04-12', onHand: 200, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-B1-01' },
  { id: 'lot-24', productId: 'prod-8',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-024', expiryDate: '2027-07-08', onHand: 120, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-B1-02' },
  { id: 'lot-26', productId: 'prod-9',  branchId: 'branch-pagataan', lotNumber: 'LOT-2025-026', expiryDate: '2027-02-14', onHand: 80,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-B1-03' },
  { id: 'lot-29', productId: 'prod-10', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-029', expiryDate: '2028-01-05', onHand: 200, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-B2-01' },
  { id: 'lot-31', productId: 'prod-11', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-031', expiryDate: '2028-07-12', onHand: 150, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-B2-02' },
  { id: 'lot-34', productId: 'prod-12', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-034', expiryDate: '2027-06-14', onHand: 100, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-B2-03' },
  { id: 'lot-37', productId: 'prod-13', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-037', expiryDate: '2028-10-11', onHand: 150, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-C1-01' },
  { id: 'lot-39', productId: 'prod-14', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-039', expiryDate: '2027-11-30', onHand: 250, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-C1-02' },
  { id: 'lot-41', productId: 'prod-15', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-041', expiryDate: '2028-12-05', onHand: 120, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-C1-03' },
  { id: 'lot-44', productId: 'prod-16', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-044', expiryDate: '2028-02-28', onHand: 180, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-C2-01' },
  { id: 'lot-46', productId: 'prod-17', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-046', expiryDate: '2027-10-14', onHand: 200, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-C2-02' },
  { id: 'lot-48', productId: 'prod-18', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-048', expiryDate: '2028-03-15', onHand: 150, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-C2-03' },
  { id: 'lot-51', productId: 'prod-19', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-051', expiryDate: '2027-11-22', onHand: 200, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-D1-01' },
  { id: 'lot-53', productId: 'prod-20', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-053', expiryDate: '2028-09-10', onHand: 120, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-D1-02' },
  { id: 'lot-56', productId: 'prod-21', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-056', expiryDate: '2028-08-20', onHand: 30,  reserved: 0,  damaged: 0, inTransit: 3, shelfLocation: 'W-D1-03' },
  { id: 'lot-59', productId: 'prod-22', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-059', expiryDate: '2028-05-14', onHand: 500, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-D2-01' },
  { id: 'lot-61', productId: 'prod-23', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-061', expiryDate: '2027-08-18', onHand: 300, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-D2-02' },
  { id: 'lot-63', productId: 'prod-24', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-063', expiryDate: '2027-12-20', onHand: 200, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-D2-03' },
  { id: 'lot-66', productId: 'prod-25', branchId: 'branch-pagataan', lotNumber: 'LOT-2025-066', expiryDate: '2027-10-05', onHand: 200, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-D3-01' },
  // Extra warehouse lots
  { id: 'lot-70', productId: 'prod-7',  branchId: 'branch-pagataan', lotNumber: 'LOT-2026-004', expiryDate: '2028-12-01', onHand: 250, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-B1-01' },
  { id: 'lot-71', productId: 'prod-10', branchId: 'branch-pagataan', lotNumber: 'LOT-2026-005', expiryDate: '2028-10-30', onHand: 150, reserved: 0,  damaged: 0, inTransit: 8, shelfLocation: 'W-B2-01' },
  { id: 'lot-72', productId: 'prod-13', branchId: 'branch-pagataan', lotNumber: 'LOT-2026-006', expiryDate: '2026-06-05', onHand: 60,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-C1-01' },
  { id: 'lot-74', productId: 'prod-16', branchId: 'branch-pagataan', lotNumber: 'LOT-2026-008', expiryDate: '2028-08-14', onHand: 200, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-C2-01' },
  { id: 'lot-75', productId: 'prod-19', branchId: 'branch-pagataan', lotNumber: 'LOT-2026-009', expiryDate: '2028-04-25', onHand: 180, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-D1-01' },
  { id: 'lot-76', productId: 'prod-22', branchId: 'branch-pagataan', lotNumber: 'LOT-2026-010', expiryDate: '2028-11-30', onHand: 800, reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-D2-01' },
  { id: 'lot-82', productId: 'prod-20', branchId: 'branch-pagataan', lotNumber: 'LOT-2026-016', expiryDate: '2026-07-15', onHand: 50,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-D1-02' },
  { id: 'lot-85', productId: 'prod-9',  branchId: 'branch-pagataan', lotNumber: 'LOT-2026-019', expiryDate: '2026-06-22', onHand: 40,  reserved: 0,  damaged: 0, inTransit: 0, shelfLocation: 'W-B1-03' },
];

const mkItem = (id: string, prodId: string, lotId: string, lotNum: string, expiry: string, qty: number, price: number, status: 'reserved' | 'released', fefoRank: number, shelf: string, relAt?: string): SaleItem => ({
  id, productId: prodId, lotId, lotNumber: lotNum, expiryDate: expiry, quantity: qty, unitPrice: price, totalPrice: qty * price, status, fefoRank, shelfLocation: shelf, releasedAt: relAt,
});

export const sales: Sale[] = [
  { id: 'sale-1', saleNumber: 'SL-2026-0001', branchId: 'branch-munoz', dateTime: '2026-05-01T09:15:00+08:00', status: 'released', orderType: 'walk_in', paymentMethod: 'cash', paymentStatus: 'paid', deliveryStatus: 'for_pickup', totalAmount: 1175, discount: 0, subtotal: 1175, amountPaid: 1200, change: 25, balance: 0, isCOD: false, preparedBy: 'John Reyes', checkedBy: 'Anna Lim', releasedBy: 'John Reyes', createdBy: 'user-3', customerName: 'Mrs. Tan',
    items: [mkItem('si-1','prod-4','lot-11','LOT-2025-011','2028-02-28',10,85,'released',1,'M-A2-01','2026-05-01T10:00:00+08:00'), mkItem('si-2','prod-14','lot-38','LOT-2025-038','2028-08-18',5,65,'released',1,'M-C1-02','2026-05-01T10:00:00+08:00')]},
  { id: 'sale-2', saleNumber: 'SL-2026-0002', branchId: 'branch-munoz', dateTime: '2026-05-03T11:30:00+08:00', status: 'released', orderType: 'walk_in', paymentMethod: 'cash', paymentStatus: 'paid', deliveryStatus: 'for_pickup', totalAmount: 1425, discount: 0, subtotal: 1425, amountPaid: 1500, change: 75, balance: 0, isCOD: false, preparedBy: 'John Reyes', checkedBy: 'Anna Lim', releasedBy: 'John Reyes', createdBy: 'user-3',
    items: [mkItem('si-3','prod-1','lot-2','LOT-2025-002','2026-08-10',5,285,'released',1,'M-A1-02','2026-05-03T12:00:00+08:00')]},
  { id: 'sale-3', saleNumber: 'SL-2026-0003', branchId: 'branch-munoz', dateTime: '2026-05-05T14:00:00+08:00', status: 'released', orderType: 'walk_in', paymentMethod: 'gcash', paymentStatus: 'paid', deliveryStatus: 'for_pickup', totalAmount: 1770, discount: 0, subtotal: 1770, amountPaid: 1770, change: 0, balance: 0, isCOD: false, referenceNumber: 'GC-20260505-001', createdBy: 'user-4', customerName: 'Mr. Cruz', preparedBy: 'Anna Lim', checkedBy: 'John Reyes', releasedBy: 'Anna Lim',
    items: [mkItem('si-4','prod-7','lot-21','LOT-2025-021','2026-08-05',3,350,'released',1,'M-B1-01','2026-05-05T14:30:00+08:00'), mkItem('si-5','prod-10','lot-28','LOT-2025-028','2026-06-18',4,180,'released',1,'M-B2-01','2026-05-05T14:30:00+08:00')]},
  { id: 'sale-4', saleNumber: 'SL-2026-0004', branchId: 'branch-munoz', dateTime: '2026-05-08T10:00:00+08:00', status: 'released', orderType: 'bulk_order', paymentMethod: 'cheque', paymentStatus: 'paid', deliveryStatus: 'for_pickup', totalAmount: 1840, discount: 0, subtotal: 1840, amountPaid: 1840, change: 0, balance: 0, isCOD: false, referenceNumber: 'CHK-5544', createdBy: 'user-3', customerName: 'San Jose Clinic', preparedBy: 'John Reyes', checkedBy: 'Anna Lim', releasedBy: 'John Reyes',
    items: [mkItem('si-6','prod-22','lot-58','LOT-2025-058','2027-09-30',20,12,'released',1,'M-D2-01','2026-05-08T10:30:00+08:00'), mkItem('si-7','prod-25','lot-64','LOT-2025-064','2028-06-15',5,320,'released',1,'M-D3-01','2026-05-08T10:30:00+08:00')]},
  { id: 'sale-5', saleNumber: 'SL-2026-0005', branchId: 'branch-munoz', dateTime: '2026-05-10T09:00:00+08:00', status: 'confirmed', orderType: 'bulk_order', paymentMethod: 'online_banking', paymentStatus: 'paid', deliveryStatus: 'for_pickup', totalAmount: 5400, discount: 0, subtotal: 5400, amountPaid: 5400, change: 0, balance: 0, isCOD: false, referenceNumber: 'BDO-20260510', createdBy: 'user-3', customerName: 'Clinic A',
    items: [mkItem('si-8','prod-2','lot-6','LOT-2025-006','2026-06-30',10,420,'reserved',1,'M-A1-03'), mkItem('si-9','prod-16','lot-43','LOT-2025-043','2026-06-10',8,150,'reserved',1,'M-C2-01')]},
  { id: 'sale-6', saleNumber: 'SL-2026-0006', branchId: 'branch-munoz', dateTime: '2026-05-14T11:00:00+08:00', status: 'partially_released', orderType: 'walk_in', paymentMethod: 'cash', paymentStatus: 'paid', deliveryStatus: 'for_pickup', totalAmount: 2675, discount: 0, subtotal: 2675, amountPaid: 2675, change: 0, balance: 0, isCOD: false, createdBy: 'user-3', customerName: 'Mrs. Lee', preparedBy: 'John Reyes',
    items: [mkItem('si-12','prod-6','lot-18','LOT-2025-018','2027-10-30',5,95,'released',1,'M-A2-03','2026-05-14T12:00:00+08:00'), mkItem('si-13','prod-10','lot-27','LOT-2025-027','2027-12-10',6,180,'reserved',1,'M-B2-01'), mkItem('si-14','prod-19','lot-49','LOT-2025-049','2028-01-18',7,160,'reserved',1,'M-D1-01')]},
  { id: 'sale-7', saleNumber: 'SL-2026-0007', branchId: 'branch-munoz', dateTime: '2026-05-16T13:00:00+08:00', status: 'confirmed', orderType: 'cod', paymentMethod: 'cod', paymentStatus: 'unpaid', deliveryStatus: 'for_delivery', totalAmount: 2150, discount: 0, subtotal: 2150, amountPaid: 0, change: 0, balance: 2150, isCOD: true, createdBy: 'user-3', customerName: 'Mr. Ong', customerAddress: 'Brgy. Rizal, Muñoz, NE',
    items: [mkItem('si-15','prod-11','lot-30','LOT-2025-030','2027-09-25',5,220,'reserved',1,'M-B2-02'), mkItem('si-16','prod-12','lot-33','LOT-2025-033','2028-04-20',3,350,'reserved',1,'M-B2-03')]},
  { id: 'sale-8', saleNumber: 'SL-2026-0008', branchId: 'branch-munoz', dateTime: '2026-05-20T16:00:00+08:00', status: 'confirmed', orderType: 'walk_in', paymentMethod: 'cash', paymentStatus: 'paid', deliveryStatus: 'for_pickup', totalAmount: 2385, discount: 0, subtotal: 2385, amountPaid: 2400, change: 15, balance: 0, isCOD: false, createdBy: 'user-3',
    items: [mkItem('si-18','prod-1','lot-2','LOT-2025-002','2026-08-10',3,285,'reserved',1,'M-A1-02'), mkItem('si-19','prod-7','lot-21','LOT-2025-021','2026-08-05',3,350,'reserved',1,'M-B1-01'), mkItem('si-20','prod-18','lot-47','LOT-2025-047','2027-08-09',4,120,'reserved',1,'M-C2-03')]},
  { id: 'sale-9', saleNumber: 'SL-2026-0009', branchId: 'branch-munoz', dateTime: todayTime(8,30), status: 'confirmed', orderType: 'bulk_order', paymentMethod: 'credit_card', paymentStatus: 'paid', deliveryStatus: 'for_pickup', totalAmount: 2560, discount: 0, subtotal: 2560, amountPaid: 2560, change: 0, balance: 0, isCOD: false, referenceNumber: 'VISA-9988', createdBy: 'user-3', customerName: 'Mrs. Santos',
    items: [mkItem('si-21','prod-5','lot-15','LOT-2025-015','2027-08-14',8,120,'reserved',1,'M-A2-02'), mkItem('si-22','prod-25','lot-64','LOT-2025-064','2028-06-15',5,320,'reserved',1,'M-D3-01')]},
  { id: 'sale-10', saleNumber: 'SL-2026-0010', branchId: 'branch-munoz', dateTime: todayTime(10,0), status: 'partially_released', orderType: 'walk_in', paymentMethod: 'cash', paymentStatus: 'paid', deliveryStatus: 'for_pickup', totalAmount: 3075, discount: 0, subtotal: 3075, amountPaid: 3100, change: 25, balance: 0, isCOD: false, createdBy: 'user-3', preparedBy: 'John Reyes', checkedBy: 'Anna Lim',
    items: [mkItem('si-24','prod-4','lot-12','LOT-2025-012','2027-05-10',15,85,'released',1,'M-A2-01',todayTime(10,30)), mkItem('si-25','prod-9','lot-25','LOT-2025-025','2028-05-30',4,450,'reserved',1,'M-B1-03')]},
  { id: 'sale-11', saleNumber: 'SL-2026-0011', branchId: 'branch-munoz', dateTime: todayTime(11,0), status: 'confirmed', orderType: 'bulk_order', paymentMethod: 'online_banking', paymentStatus: 'paid', deliveryStatus: 'for_pickup', totalAmount: 5600, discount: 0, subtotal: 5600, amountPaid: 5600, change: 0, balance: 0, isCOD: false, referenceNumber: 'BPI-20260523', createdBy: 'user-3', customerName: 'Hospital PO',
    items: [mkItem('si-26','prod-21','lot-55','LOT-2025-055','2026-07-10',2,2800,'reserved',1,'M-D1-03')]},
  { id: 'sale-12', saleNumber: 'SL-2026-0012', branchId: 'branch-munoz', dateTime: todayTime(14,0), status: 'confirmed', orderType: 'cod', paymentMethod: 'cod', paymentStatus: 'unpaid', deliveryStatus: 'for_delivery', totalAmount: 1840, discount: 0, subtotal: 1840, amountPaid: 0, change: 0, balance: 1840, isCOD: true, createdBy: 'user-4', customerName: 'Dr. Reyes Clinic', customerAddress: 'Science City of Muñoz',
    items: [mkItem('si-27','prod-11','lot-30','LOT-2025-030','2027-09-25',4,220,'reserved',1,'M-B2-02'), mkItem('si-28','prod-19','lot-49','LOT-2025-049','2028-01-18',6,160,'reserved',1,'M-D1-01')]},
  { id: 'sale-13', saleNumber: 'SL-2026-236327', branchId: 'branch-munoz', dateTime: todayTime(15,30), status: 'confirmed', orderType: 'bulk_order', paymentMethod: 'online_banking', paymentStatus: 'partial', deliveryStatus: 'for_pickup', totalAmount: 24120, discount: 0, subtotal: 24120, amountPaid: 12000, change: 0, balance: 12120, isCOD: false, referenceNumber: 'BPI-236327', createdBy: 'user-3', customerName: 'D&C Drugstore and General Merchandise', preparedBy: 'John Reyes', checkedBy: 'Anna Lim',
    items: [
      mkItem('si-29','prod-26','lot-86','DB 54H23','2028-08-31',30,318,'reserved',1,'M-B3-01'),
      mkItem('si-30','prod-27','lot-87','DB 5D166','2028-04-30',20,308,'reserved',1,'M-B3-02'),
      mkItem('si-31','prod-28','lot-88','SKAN MH25012','2028-06-30',25,260,'reserved',1,'M-B3-03'),
      mkItem('si-32','prod-29','lot-89','SHAN 01241168','2027-09-30',10,192,'reserved',1,'M-B3-04'),
    ]},
];

export const stockTransfers: StockTransfer[] = [
  { id: 'transfer-1', transferNumber: 'TR-2026-001', fromBranchId: 'branch-pagataan', toBranchId: 'branch-munoz', status: 'received', dateTime: '2026-05-02T09:00:00+08:00', createdBy: 'user-2', receivedBy: 'user-3', receivedAt: '2026-05-04T14:00:00+08:00',
    items: [
      { id: 'ti-1', productId: 'prod-4', lotId: 'lot-13', lotNumber: 'LOT-2025-013', expiryDate: '2027-12-01', quantity: 20 },
      { id: 'ti-2', productId: 'prod-14', lotId: 'lot-39', lotNumber: 'LOT-2025-039', expiryDate: '2027-11-30', quantity: 10 },
    ]},
  { id: 'transfer-2', transferNumber: 'TR-2026-002', fromBranchId: 'branch-pagataan', toBranchId: 'branch-munoz', status: 'received', dateTime: '2026-05-07T10:00:00+08:00', createdBy: 'user-2', receivedBy: 'user-3', receivedAt: '2026-05-09T11:00:00+08:00',
    items: [
      { id: 'ti-3', productId: 'prod-7', lotId: 'lot-22', lotNumber: 'LOT-2025-022', expiryDate: '2027-04-12', quantity: 8 },
    ]},
  { id: 'transfer-3', transferNumber: 'TR-2026-003', fromBranchId: 'branch-pagataan', toBranchId: 'branch-munoz', status: 'in_transit', dateTime: '2026-05-20T08:00:00+08:00', createdBy: 'user-2',
    items: [
      { id: 'ti-4', productId: 'prod-1', lotId: 'lot-4', lotNumber: 'LOT-2025-004', expiryDate: '2026-07-01', quantity: 5 },
      { id: 'ti-5', productId: 'prod-15', lotId: 'lot-41', lotNumber: 'LOT-2025-041', expiryDate: '2028-12-05', quantity: 5 },
    ]},
  { id: 'transfer-4', transferNumber: 'TR-2026-004', fromBranchId: 'branch-pagataan', toBranchId: 'branch-munoz', status: 'sent', dateTime: '2026-05-22T09:30:00+08:00', createdBy: 'user-2',
    items: [
      { id: 'ti-6', productId: 'prod-10', lotId: 'lot-71', lotNumber: 'LOT-2026-005', expiryDate: '2028-10-30', quantity: 8 },
    ]},
  { id: 'transfer-5', transferNumber: 'TR-2026-005', fromBranchId: 'branch-pagataan', toBranchId: 'branch-munoz', status: 'draft', dateTime: todayTime(7,0), createdBy: 'user-2',
    items: [
      { id: 'ti-7', productId: 'prod-21', lotId: 'lot-56', lotNumber: 'LOT-2025-056', expiryDate: '2028-08-20', quantity: 3 },
      { id: 'ti-8', productId: 'prod-23', lotId: 'lot-61', lotNumber: 'LOT-2025-061', expiryDate: '2027-08-18', quantity: 10 },
    ]},
];

export const stockMovements: StockMovement[] = [
  { id: 'mov-1',  type: 'purchase_received', productId: 'prod-1',  lotId: 'lot-3',  branchId: 'branch-pagataan', quantity: 150,  dateTime: '2026-05-01T08:00:00+08:00', createdBy: 'user-2', notes: 'Received from PharmaCorp' },
  { id: 'mov-2',  type: 'purchase_received', productId: 'prod-4',  lotId: 'lot-13', branchId: 'branch-pagataan', quantity: 300,  dateTime: '2026-05-01T08:00:00+08:00', createdBy: 'user-2', notes: 'Bulk from MedSupply Inc.' },
  { id: 'mov-3',  type: 'purchase_received', productId: 'prod-22', lotId: 'lot-76', branchId: 'branch-pagataan', quantity: 800,  dateTime: '2026-05-03T09:00:00+08:00', createdBy: 'user-2', notes: 'Syringe warehouse restock' },
  { id: 'mov-4',  type: 'transfer_out',      productId: 'prod-4',  lotId: 'lot-13', branchId: 'branch-pagataan', quantity: 20,   dateTime: '2026-05-02T09:00:00+08:00', createdBy: 'user-2', referenceId: 'transfer-1', referenceNumber: 'TR-2026-001', notes: 'Transfer to Muñoz' },
  { id: 'mov-5',  type: 'transfer_in',       productId: 'prod-4',  lotId: 'lot-13', branchId: 'branch-munoz',    quantity: 20,   dateTime: '2026-05-04T14:00:00+08:00', createdBy: 'user-3', referenceId: 'transfer-1', referenceNumber: 'TR-2026-001', notes: 'Received from Pagataan' },
  { id: 'mov-6',  type: 'sale_reserved',     productId: 'prod-2',  lotId: 'lot-6',  branchId: 'branch-munoz',    quantity: 10,   dateTime: '2026-05-10T09:00:00+08:00', createdBy: 'user-3', referenceId: 'sale-5', referenceNumber: 'SL-2026-0005', notes: 'Sale reserved — FEFO' },
  { id: 'mov-7',  type: 'sale_reserved',     productId: 'prod-16', lotId: 'lot-43', branchId: 'branch-munoz',    quantity: 8,    dateTime: '2026-05-10T09:00:00+08:00', createdBy: 'user-3', referenceId: 'sale-5', referenceNumber: 'SL-2026-0005', notes: 'Sale reserved — FEFO' },
  { id: 'mov-8',  type: 'sale_released',     productId: 'prod-4',  lotId: 'lot-11', branchId: 'branch-munoz',    quantity: 10,   dateTime: '2026-05-01T10:00:00+08:00', createdBy: 'user-3', referenceId: 'sale-1', referenceNumber: 'SL-2026-0001', notes: 'Released — Prepared: John Reyes, Checked: Anna Lim' },
  { id: 'mov-9',  type: 'sale_released',     productId: 'prod-1',  lotId: 'lot-2',  branchId: 'branch-munoz',    quantity: 5,    dateTime: '2026-05-03T12:00:00+08:00', createdBy: 'user-3', referenceId: 'sale-2', referenceNumber: 'SL-2026-0002', notes: 'Released' },
  { id: 'mov-10', type: 'sale_reserved',     productId: 'prod-5',  lotId: 'lot-15', branchId: 'branch-munoz',    quantity: 8,    dateTime: todayTime(8,30), createdBy: 'user-3', referenceId: 'sale-9', referenceNumber: 'SL-2026-0009', notes: 'Bulk order reserved' },
  { id: 'mov-11', type: 'sale_released',     productId: 'prod-4',  lotId: 'lot-12', branchId: 'branch-munoz',    quantity: 15,   dateTime: todayTime(10,30), createdBy: 'user-3', referenceId: 'sale-10', referenceNumber: 'SL-2026-0010', notes: 'Released' },
  { id: 'mov-12', type: 'sale_reserved',     productId: 'prod-21', lotId: 'lot-55', branchId: 'branch-munoz',    quantity: 2,    dateTime: todayTime(11,0), createdBy: 'user-3', referenceId: 'sale-11', referenceNumber: 'SL-2026-0011', notes: 'Hospital PO reserved' },
  { id: 'mov-13', type: 'transfer_out',      productId: 'prod-1',  lotId: 'lot-4',  branchId: 'branch-pagataan', quantity: 5,    dateTime: '2026-05-20T08:00:00+08:00', createdBy: 'user-2', referenceId: 'transfer-3', referenceNumber: 'TR-2026-003', notes: 'In transit to Muñoz' },
  { id: 'mov-14', type: 'adjustment_out',    productId: 'prod-6',  lotId: 'lot-78', branchId: 'branch-munoz',    quantity: -2,   dateTime: '2026-05-15T14:00:00+08:00', createdBy: 'user-3', notes: 'Expired stock removed' },
  { id: 'mov-15', type: 'adjustment_out',    productId: 'prod-25', lotId: 'lot-65', branchId: 'branch-munoz',    quantity: -3,   dateTime: '2026-05-10T11:00:00+08:00', createdBy: 'user-3', notes: 'Water damage write-off' },
  { id: 'mov-16', type: 'purchase_received', productId: 'prod-7',  lotId: 'lot-70', branchId: 'branch-pagataan', quantity: 250,  dateTime: '2026-05-15T10:00:00+08:00', createdBy: 'user-2', notes: 'Vitamin C warehouse restock' },
  { id: 'mov-17', type: 'sale_reserved',     productId: 'prod-11', lotId: 'lot-30', branchId: 'branch-munoz',    quantity: 5,    dateTime: '2026-05-16T13:00:00+08:00', createdBy: 'user-3', referenceId: 'sale-7', referenceNumber: 'SL-2026-0007', notes: 'COD order reserved' },
  { id: 'mov-18', type: 'sale_reserved',     productId: 'prod-12', lotId: 'lot-33', branchId: 'branch-munoz',    quantity: 3,    dateTime: '2026-05-16T13:00:00+08:00', createdBy: 'user-3', referenceId: 'sale-7', referenceNumber: 'SL-2026-0007', notes: 'COD order reserved' },
  { id: 'mov-19', type: 'sale_reserved',     productId: 'prod-26', lotId: 'lot-86', branchId: 'branch-munoz',    quantity: 30,   dateTime: todayTime(15,30), createdBy: 'user-3', referenceId: 'sale-13', referenceNumber: 'SL-2026-236327', notes: 'Sample receipt bulk order reserved - FEFO' },
  { id: 'mov-20', type: 'sale_reserved',     productId: 'prod-27', lotId: 'lot-87', branchId: 'branch-munoz',    quantity: 20,   dateTime: todayTime(15,30), createdBy: 'user-3', referenceId: 'sale-13', referenceNumber: 'SL-2026-236327', notes: 'Sample receipt bulk order reserved - FEFO' },
  { id: 'mov-21', type: 'sale_reserved',     productId: 'prod-28', lotId: 'lot-88', branchId: 'branch-munoz',    quantity: 25,   dateTime: todayTime(15,30), createdBy: 'user-3', referenceId: 'sale-13', referenceNumber: 'SL-2026-236327', notes: 'Sample receipt bulk order reserved - FEFO' },
  { id: 'mov-22', type: 'sale_reserved',     productId: 'prod-29', lotId: 'lot-89', branchId: 'branch-munoz',    quantity: 10,   dateTime: todayTime(15,30), createdBy: 'user-3', referenceId: 'sale-13', referenceNumber: 'SL-2026-236327', notes: 'Sample receipt bulk order reserved - FEFO' },
];

