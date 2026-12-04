import type { Entity } from './shared/types.ts';
const ALL = ['admin', 'agent', 'accountant', 'viewer'];
const OFFICE = ['admin', 'agent'];
export const entities: Entity[] = [
  {
    key: 'owners', module: 'owners', icon: 'KeyRound', label: { singular: { en: 'Owner', ar: 'مالك' }, plural: { en: 'Owners', ar: 'الملاك' } },
    titleField: 'name', roles: { read: ALL, write: OFFICE, delete: ['admin'] },
    fields: [
      { key: 'name', type: 'text', required: true, list: true, label: { en: 'Name', ar: 'الاسم' } },
      { key: 'phone', type: 'phone', list: true, label: { en: 'Phone (with country code)', ar: 'الهاتف (مع رمز الدولة)' } },
      { key: 'email', type: 'email', label: { en: 'Email', ar: 'البريد الإلكتروني' } },
      { key: 'commission', type: 'number', list: true, default: 2.5, label: { en: 'Commission %', ar: 'العمولة %' } },
      { key: 'notes', type: 'textarea', label: { en: 'Notes', ar: 'ملاحظات' } },
    ],
  },
  {
    key: 'properties', module: 'properties', icon: 'Building2', label: { singular: { en: 'Unit', ar: 'وحدة' }, plural: { en: 'Units / listings', ar: 'الوحدات والإعلانات' } },
    titleField: 'title', statusField: 'status', board: true, roles: { read: ALL, write: OFFICE, delete: ['admin'] },
    fields: [
      { key: 'title', type: 'text', required: true, list: true, label: { en: 'Title', ar: 'العنوان' } },
      { key: 'kind', type: 'select', required: true, list: true, default: 'apartment', label: { en: 'Type', ar: 'النوع' }, options: [
        { value: 'apartment', label: { en: 'Apartment', ar: 'شقة' } }, { value: 'villa', label: { en: 'Villa', ar: 'فيلا' } }, { value: 'shop', label: { en: 'Shop', ar: 'محل' } },
        { value: 'office', label: { en: 'Office', ar: 'مكتب' } }, { value: 'land', label: { en: 'Land', ar: 'أرض' } }] },
      { key: 'purpose', type: 'select', required: true, list: true, default: 'rent', label: { en: 'For', ar: 'الغرض' }, options: [
        { value: 'rent', label: { en: 'Rent', ar: 'إيجار' } }, { value: 'sale', label: { en: 'Sale', ar: 'بيع' } }] },
      { key: 'owner_id', type: 'ref', ref: 'owners', required: true, list: true, label: { en: 'Owner', ar: 'المالك' } },
      { key: 'area', type: 'text', list: true, label: { en: 'District', ar: 'الحي' } },
      { key: 'size', type: 'number', label: { en: 'Size (m²)', ar: 'المساحة (م²)' } },
      { key: 'bedrooms', type: 'number', label: { en: 'Bedrooms', ar: 'غرف النوم' } },
      { key: 'price', type: 'money', list: true, label: { en: 'Price (monthly rent or sale)', ar: 'السعر (إيجار شهري أو بيع)' } },
      { key: 'status', type: 'select', required: true, list: true, default: 'available', label: { en: 'Status', ar: 'الحالة' }, options: [
        { value: 'available', label: { en: 'Available', ar: 'متاحة' }, tone: 'green' }, { value: 'reserved', label: { en: 'Reserved', ar: 'محجوزة' }, tone: 'amber' },
        { value: 'rented', label: { en: 'Rented', ar: 'مؤجرة' }, tone: 'blue' }, { value: 'sold', label: { en: 'Sold', ar: 'مباعة' }, tone: 'gray' }] },
      { key: 'description', type: 'textarea', label: { en: 'Description', ar: 'الوصف' } },
    ],
  },
  {
    key: 'clients', module: 'clients', icon: 'Users', label: { singular: { en: 'Client', ar: 'عميل' }, plural: { en: 'Clients', ar: 'العملاء' } },
    titleField: 'name', roles: { read: ALL, write: OFFICE, delete: ['admin'] },
    fields: [
      { key: 'name', type: 'text', required: true, list: true, label: { en: 'Name', ar: 'الاسم' } },
      { key: 'phone', type: 'phone', list: true, label: { en: 'Phone (with country code)', ar: 'الهاتف (مع رمز الدولة)' } },
      { key: 'kind', type: 'select', list: true, default: 'tenant', label: { en: 'Looking to', ar: 'يبحث عن' }, options: [
        { value: 'tenant', label: { en: 'Rent', ar: 'إيجار' } }, { value: 'buyer', label: { en: 'Buy', ar: 'شراء' } }] },
      { key: 'budget', type: 'money', list: true, label: { en: 'Budget', ar: 'الميزانية' } },
      { key: 'notes', type: 'textarea', label: { en: 'Notes', ar: 'ملاحظات' } },
    ],
  },
  {
    key: 'contracts', module: 'contracts', icon: 'FileSignature', label: { singular: { en: 'Contract', ar: 'عقد' }, plural: { en: 'Contracts', ar: 'العقود' } },
    titleField: 'number', statusField: 'status', roles: { read: ALL, write: OFFICE, delete: ['admin'] }, sort: { field: 'start_date', dir: 'desc' },
    fields: [
      { key: 'number', type: 'text', required: true, list: true, label: { en: 'Contract no.', ar: 'رقم العقد' } },
      { key: 'property_id', type: 'ref', ref: 'properties', required: true, list: true, label: { en: 'Unit', ar: 'الوحدة' } },
      { key: 'client_id', type: 'ref', ref: 'clients', required: true, list: true, label: { en: 'Client', ar: 'العميل' } },
      { key: 'kind', type: 'select', required: true, default: 'rent', label: { en: 'Contract type', ar: 'نوع العقد' }, options: [
        { value: 'rent', label: { en: 'Rent', ar: 'إيجار' } }, { value: 'sale', label: { en: 'Sale', ar: 'بيع' } }] },
      { key: 'start_date', type: 'date', required: true, list: true, label: { en: 'Start date', ar: 'تاريخ البدء' } },
      { key: 'months', type: 'number', default: 12, label: { en: 'Months / installments', ar: 'عدد الأشهر / الأقساط' } },
      { key: 'installment', type: 'money', required: true, label: { en: 'Installment amount (monthly rent or sale installment)', ar: 'قيمة القسط (إيجار شهري أو قسط بيع)' } },
      { key: 'total', type: 'money', list: true, computed: { op: 'mul', of: ['installment', 'months'] }, label: { en: 'Contract total', ar: 'إجمالي العقد' } },
      { key: 'deposit', type: 'money', label: { en: 'Security deposit', ar: 'التأمين' } },
      { key: 'status', type: 'select', required: true, list: true, default: 'active', label: { en: 'Status', ar: 'الحالة' }, options: [
        { value: 'draft', label: { en: 'Draft', ar: 'مسودة' }, tone: 'gray' }, { value: 'active', label: { en: 'Active', ar: 'ساري' }, tone: 'green' },
        { value: 'ended', label: { en: 'Ended', ar: 'منتهي' }, tone: 'gray' }, { value: 'cancelled', label: { en: 'Cancelled', ar: 'ملغي' }, tone: 'red' }] },
    ],
  },
  {
    key: 'installments', module: 'installments', icon: 'Banknote', label: { singular: { en: 'Installment', ar: 'قسط' }, plural: { en: 'Rent installments', ar: 'أقساط الإيجار' } },
    titleField: 'label', statusField: 'status', roles: { read: ALL, write: ['admin', 'accountant'], delete: ['admin'] }, sort: { field: 'due', dir: 'asc' },
    fields: [
      { key: 'label', type: 'text', required: true, label: { en: 'Label', ar: 'البيان' } },
      { key: 'contract_id', type: 'ref', ref: 'contracts', required: true, list: true, label: { en: 'Contract', ar: 'العقد' } },
      { key: 'due', type: 'date', required: true, list: true, label: { en: 'Due date', ar: 'تاريخ الاستحقاق' } },
      { key: 'amount', type: 'money', required: true, list: true, label: { en: 'Amount', ar: 'المبلغ' } },
      { key: 'status', type: 'select', required: true, list: true, default: 'pending', label: { en: 'Status', ar: 'الحالة' }, options: [
        { value: 'pending', label: { en: 'Pending', ar: 'قادم' }, tone: 'blue' }, { value: 'paid', label: { en: 'Paid', ar: 'مدفوع' }, tone: 'green' }, { value: 'overdue', label: { en: 'Overdue', ar: 'متأخر' }, tone: 'red' }] },
      { key: 'paid_on', type: 'date', list: true, label: { en: 'Paid on', ar: 'تاريخ السداد' } },
    ],
  },
];
