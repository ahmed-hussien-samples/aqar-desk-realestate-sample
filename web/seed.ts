import { addUsers, day, put } from './shared/seedutil.ts';
export async function seed(db: any, ctx0: any) {
  const ctx = { ...ctx0, db };
  await addUsers(ctx, [['Nour Admin', 'admin@demo.test', 'admin'], ['Adel Agent', 'agent@demo.test', 'agent'], ['Amal Accountant', 'accountant@demo.test', 'accountant'], ['Vera Viewer', 'viewer@demo.test', 'viewer']]);
  const O = [['Hesham Rizk', '+201000000021', 2.5], ['Mona Fawzy', '+201000000022', 3], ['Ramy Sobhy', '+201000000023', 2]];
  const o: number[] = [];
  for (const [name, phone, commission] of O) o.push((await put(ctx, 'owners', { name, phone, commission, email: String(name).split(' ')[0].toLowerCase() + '@example.test' }))!);
  const P: [string, string, string, number, string, number, number, number, string][] = [
    ['2BR Maadi, near metro', 'apartment', 'rent', 0, 'Maadi', 120, 2, 14000, 'rented'],
    ['3BR Zamalek river view', 'apartment', 'rent', 1, 'Zamalek', 180, 3, 32000, 'rented'],
    ['Villa New Cairo, garden', 'villa', 'sale', 2, 'New Cairo', 420, 5, 9500000, 'available'],
    ['Shop on main street', 'shop', 'rent', 0, 'Nasr City', 60, 0, 18000, 'available'],
    ['Studio Heliopolis', 'apartment', 'rent', 1, 'Heliopolis', 55, 1, 7500, 'available'],
    ['Office floor Downtown', 'office', 'rent', 2, 'Downtown', 200, 0, 45000, 'reserved'],
    ['Land plot 6th October', 'land', 'sale', 0, '6th October', 600, 0, 3200000, 'available'],
    ['2BR Sheikh Zayed', 'apartment', 'sale', 1, 'Sheikh Zayed', 140, 2, 3600000, 'sold'],
  ];
  const p: number[] = [];
  for (const [title, kind, purpose, oi, area, size, bedrooms, price, status] of P) p.push((await put(ctx, 'properties', { title, kind, purpose, owner_id: o[oi], area, size, bedrooms, price, status, description: 'Sample listing.' }))!);
  const C = [['Ola Tarek', '+201000000031', 'tenant', 15000], ['Wael Hamdy', '+201000000032', 'tenant', 35000], ['Reem Salah', '+201000000033', 'buyer', 4000000], ['Farida Nashat', '+201000000034', 'tenant', 8000]];
  const c: number[] = [];
  for (const [name, phone, kind, budget] of C) c.push((await put(ctx, 'clients', { name, phone, kind, budget, notes: '' }))!);
  await put(ctx, 'contracts', { number: 'C-2026-001', property_id: p[0], client_id: c[0], kind: 'rent', start_date: day(-120), months: 12, installment: 14000, deposit: 28000, status: 'active' });
  await put(ctx, 'contracts', { number: 'C-2026-002', property_id: p[1], client_id: c[1], kind: 'rent', start_date: day(-50), months: 12, installment: 32000, deposit: 64000, status: 'active' });
  await put(ctx, 'contracts', { number: 'C-2026-003', property_id: p[7], client_id: c[2], kind: 'sale', start_date: day(-70), months: 6, installment: 600000, deposit: 0, status: 'active' });
  await put(ctx, 'contracts', { number: 'C-2026-004', property_id: p[5], client_id: c[3], kind: 'rent', start_date: day(10), months: 12, installment: 45000, deposit: 90000, status: 'draft' });
}
