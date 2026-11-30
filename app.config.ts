// ===== RE-SKIN HERE: brand, colours, languages, modules, roles, dashboard, reports =====
import type { AppConfig } from './shared/types.ts';
import { makeTheme } from './shared/theme.ts';

export const config: AppConfig = {
  brand: {
    name: { en: 'Aqar Desk', ar: 'مكتب عقار' },
    tagline: { en: 'Listings, owners, clients, contracts, rent', ar: 'الوحدات والملاك والعملاء والعقود والإيجارات' },
    logo: import.meta.env.BASE_URL + 'logo.svg',          // light-background logo; /logo-dark.svg is used on dark surfaces
    logoDark: import.meta.env.BASE_URL + 'logo-dark.svg',
    currency: 'EGP',
  },
  theme: makeTheme({ primary: '#6d28d9', primaryDark: '#a78bfa', primaryDarkText: '#10081f' }),
  languages: { enabled: ['en', 'ar'], default: 'en' },
  modules: { properties: true, owners: true, clients: true, contracts: true, installments: true, reports: true },
  roles: [
    { key: 'admin', label: { en: 'Admin', ar: 'مدير النظام' } },
    { key: 'agent', label: { en: 'Agent', ar: 'سمسار' } },
    { key: 'accountant', label: { en: 'Accountant', ar: 'محاسب' } },
    { key: 'viewer', label: { en: 'Viewer', ar: 'مشاهد' } },
  ],
  sampleBanner: true,
  whatsappTemplate: {
    en: 'Hi {name}, this is the office. Following up about the unit we discussed.',
    ar: 'مرحباً {name}، معك المكتب. أتابع معك بخصوص الوحدة التي تحدثنا عنها.',
  },
  dashboard: {
    cards: [
      { label: { en: 'Available units', ar: 'وحدات متاحة' }, entity: 'properties', agg: 'count', where: { field: 'status', in: ['available'] } },
      { label: { en: 'Rented or sold', ar: 'مؤجرة أو مباعة' }, entity: 'properties', agg: 'count', where: { field: 'status', in: ['rented', 'sold'] } },
      { label: { en: 'Installments to collect', ar: 'أقساط مستحقة التحصيل' }, entity: 'installments', agg: 'sum', field: 'amount', format: 'money', where: { field: 'status', in: ['pending', 'overdue'] } },
      { label: { en: 'Overdue installments', ar: 'أقساط متأخرة' }, entity: 'installments', agg: 'count', where: { field: 'status', in: ['overdue'] } },
    ],
    charts: [
      { label: { en: 'Units by status', ar: 'الوحدات حسب الحالة' }, entity: 'properties', groupBy: 'status', agg: 'count' },
      { label: { en: 'Installments by status', ar: 'الأقساط حسب الحالة' }, entity: 'installments', groupBy: 'status', agg: 'sum', field: 'amount' },
    ],
  },
  reports: [
    { key: 'collections', label: { en: 'Installments by month and status', ar: 'الأقساط شهرياً حسب الحالة' }, entity: 'installments', dateField: 'due', period: 'month', groupField: 'status', sumFields: ['amount'] },
    { key: 'portfolio', label: { en: 'Units by status', ar: 'الوحدات حسب الحالة' }, entity: 'properties', dateField: 'created_at', period: 'none', groupField: 'status', sumFields: ['price'] },
    { key: 'contracts', label: { en: 'Contracts by month', ar: 'العقود شهرياً' }, entity: 'contracts', dateField: 'start_date', period: 'month', groupField: 'kind', sumFields: ['total'] },
  ],
  nav: [{ page: 'dashboard' }, { entity: 'properties' }, { entity: 'owners' }, { entity: 'clients' }, { entity: 'contracts' }, { entity: 'installments' }, { page: 'reports' }, { page: 'users' }],
};
