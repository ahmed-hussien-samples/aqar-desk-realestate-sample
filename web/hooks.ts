// A new rent/sale contract creates its installment schedule automatically (monthly from the start date).
export type HookCtx = { db: any; insert: (table: string, obj: Record<string, any>) => Promise<number> };
const addMonths = (iso: string, n: number) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() + n); return d.toISOString().slice(0, 10); };
export const hooks: Record<string, { afterCreate?: (row: any, ctx: HookCtx) => Promise<void> }> = {
  contracts: {
    async afterCreate(c, ctx) {
      if (c.status === 'draft' || c.status === 'cancelled') return;
      const n = Math.min(Math.max(Math.floor(Number(c.months) || 0), 0), 360);
      const today = new Date().toISOString().slice(0, 10);
      for (let i = 0; i < n; i++) {
        const due = addMonths(String(c.start_date).slice(0, 10), i);
        const daysAgo = (Date.parse(today) - Date.parse(due)) / 86400000;
        const status = daysAgo > 30 ? 'paid' : daysAgo > 0 && i % 2 === 0 ? 'overdue' : daysAgo > 0 ? 'paid' : 'pending';
        await ctx.insert('installments', {
          created_at: new Date().toISOString(), label: `${c.number} · ${i + 1}/${n}`, contract_id: c.id, due, amount: Number(c.installment) || 0,
          status, paid_on: status === 'paid' ? due : null,
        });
      }
    },
  },
};
