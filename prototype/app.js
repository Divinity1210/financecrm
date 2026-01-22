// Shared JavaScript for TradeCRM Prototype
// ==========================================

// Icons library (SVG strings)
const Icons = {
  dashboard: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>`,
  customers: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>`,
  orders: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>`,
  invoices: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"/></svg>`,
  payments: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>`,
  visits: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
  campaigns: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/></svg>`,
  products: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
  reports: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`,
  settings: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
  users: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
  bell: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>`,
  search: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`,
  plus: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>`,
  menu: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>`,
  close: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
  chevronDown: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>`,
  chevronRight: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`,
  check: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`,
  arrowUp: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>`,
  arrowDown: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>`,
  phone: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`,
  mail: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
  calendar: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
  clock: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  star: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>`,
  camera: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
  logout: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>`,
  filter: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>`,
  download: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>`,
  upload: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>`,
  dots: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
  leads: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`,
  opportunities: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`,
  home: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`
};

// Navigation configurations per role
const NavigationConfig = {
  sales_rep: [
    { section: 'Main', items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', href: 'dashboard-sales-rep.html' },
      { id: 'customers', label: 'Customers', icon: 'customers', href: 'customers.html' },
      { id: 'visits', label: 'My Visits', icon: 'visits', href: 'visits.html', badge: 3 },
    ]},
    { section: 'Sales', items: [
      { id: 'orders', label: 'Orders', icon: 'orders', href: 'orders.html' },
      { id: 'products', label: 'Products', icon: 'products', href: 'products.html' },
    ]},
  ],
  sales_manager: [
    { section: 'Main', items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', href: 'dashboard-sales-manager.html' },
      { id: 'customers', label: 'Customers', icon: 'customers', href: 'customers.html' },
      { id: 'leads', label: 'Leads', icon: 'leads', href: 'leads.html', badge: 12 },
      { id: 'opportunities', label: 'Pipeline', icon: 'opportunities', href: 'opportunities.html' },
    ]},
    { section: 'Operations', items: [
      { id: 'orders', label: 'Orders', icon: 'orders', href: 'orders.html' },
      { id: 'visits', label: 'Team Visits', icon: 'visits', href: 'visits.html' },
      { id: 'reports', label: 'Reports', icon: 'reports', href: 'reports.html' },
    ]},
  ],
  accountant: [
    { section: 'Main', items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', href: 'dashboard-accountant.html' },
    ]},
    { section: 'Finance', items: [
      { id: 'invoices', label: 'Invoices', icon: 'invoices', href: 'invoices.html' },
      { id: 'payments', label: 'Payments', icon: 'payments', href: 'payments.html' },
      { id: 'reconciliation', label: 'Reconciliation', icon: 'check', href: 'reconciliation.html' },
    ]},
    { section: 'Reports', items: [
      { id: 'aging', label: 'Aging Report', icon: 'reports', href: 'aging.html' },
    ]},
  ],
  customer_service: [
    { section: 'Main', items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', href: 'dashboard-customer-service.html' },
      { id: 'customers', label: 'Customers', icon: 'customers', href: 'customers.html' },
    ]},
    { section: 'Support', items: [
      { id: 'tickets', label: 'Tickets', icon: 'mail', href: 'tickets.html', badge: 8 },
      { id: 'orders', label: 'Order Issues', icon: 'orders', href: 'orders.html' },
    ]},
  ],
  marketing: [
    { section: 'Main', items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', href: 'dashboard-marketing.html' },
      { id: 'customers', label: 'Customers', icon: 'customers', href: 'customers.html' },
    ]},
    { section: 'Campaigns', items: [
      { id: 'campaigns', label: 'Campaigns', icon: 'campaigns', href: 'campaigns.html' },
      { id: 'templates', label: 'Templates', icon: 'mail', href: 'templates.html' },
      { id: 'segments', label: 'Segments', icon: 'filter', href: 'segments.html' },
    ]},
    { section: 'Analytics', items: [
      { id: 'reports', label: 'Performance', icon: 'reports', href: 'campaign-reports.html' },
    ]},
  ],
  admin: [
    { section: 'Main', items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', href: 'dashboard-admin.html' },
    ]},
    { section: 'Management', items: [
      { id: 'users', label: 'Users', icon: 'users', href: 'admin-users.html' },
      { id: 'roles', label: 'Roles & Permissions', icon: 'settings', href: 'admin-roles.html' },
    ]},
    { section: 'System', items: [
      { id: 'integrations', label: 'Integrations', icon: 'link', href: 'admin-integrations.html' },
      { id: 'audit', label: 'Audit Log', icon: 'clock', href: 'admin-audit.html' },
      { id: 'settings', label: 'Settings', icon: 'settings', href: 'admin-settings.html' },
    ]},
  ]
};

// User data simulation
const Users = {
  sales_rep: { name: 'Alex Johnson', initials: 'AJ', role: 'Sales Representative' },
  sales_manager: { name: 'Sarah Chen', initials: 'SC', role: 'Sales Manager' },
  accountant: { name: 'Mike Taylor', initials: 'MT', role: 'Accountant' },
  customer_service: { name: 'Emma Wilson', initials: 'EW', role: 'Customer Service' },
  marketing: { name: 'David Lee', initials: 'DL', role: 'Marketing Manager' },
  admin: { name: 'James Brown', initials: 'JB', role: 'Administrator' }
};

// Generate Sidebar HTML
function generateSidebar(role, activeItem) {
  const nav = NavigationConfig[role] || NavigationConfig.sales_rep;
  const user = Users[role] || Users.sales_rep;
  
  let navHtml = '';
  nav.forEach(section => {
    navHtml += `<div class="nav-section">
      <div class="nav-section-title">${section.section}</div>`;
    
    section.items.forEach(item => {
      const isActive = item.id === activeItem;
      const badge = item.badge ? `<span class="nav-item-badge">${item.badge}</span>` : '';
      navHtml += `
        <a href="${item.href}" class="nav-item ${isActive ? 'active' : ''}">
          <span class="nav-item-icon">${Icons[item.icon] || ''}</span>
          <span>${item.label}</span>
          ${badge}
        </a>`;
    });
    
    navHtml += '</div>';
  });
  
  return `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-logo">
        <div class="sidebar-logo-icon">T</div>
        <span class="sidebar-logo-text">TradeCRM</span>
      </div>
      
      <nav class="sidebar-nav">
        ${navHtml}
      </nav>
      
      <div class="sidebar-footer">
        <div class="user-profile">
          <div class="user-avatar">${user.initials}</div>
          <div class="user-info">
            <div class="user-name">${user.name}</div>
            <div class="user-role">${user.role}</div>
          </div>
          <button class="btn btn-ghost btn-icon" onclick="logout()" title="Logout">
            ${Icons.logout}
          </button>
        </div>
      </div>
    </aside>
  `;
}

// Generate Header HTML
function generateHeader(title) {
  return `
    <header class="header">
      <div class="flex items-center gap-4">
        <button class="btn btn-ghost btn-icon" id="menuToggle" onclick="toggleSidebar()">
          ${Icons.menu}
        </button>
        <h1 style="font-size: 1.25rem; font-weight: 600;">${title}</h1>
      </div>
      
      <div class="flex items-center gap-4">
        <div class="search-box">
          <span class="search-icon">${Icons.search}</span>
          <input type="text" class="form-input" placeholder="Search...">
          <span class="shortcut">⌘K</span>
        </div>
        
        <div class="notification-bell">
          <button class="btn btn-ghost btn-icon">
            ${Icons.bell}
          </button>
          <span class="notification-badge">5</span>
        </div>
      </div>
    </header>
  `;
}

// Toggle sidebar
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const mainContent = document.querySelector('.main-content');
  sidebar.classList.toggle('sidebar-collapsed');
  mainContent.classList.toggle('main-content-expanded');
}

// Logout
function logout() {
  window.location.href = 'login.html';
}

// Format currency
function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

// Format date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

// Format time ago
function timeAgo(dateString) {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now - date) / 1000);
  
  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60
  };
  
  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit);
    if (interval >= 1) {
      return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
    }
  }
  
  return 'Just now';
}

// Sample data generators
const SampleData = {
  customers: [
    { id: 1, name: 'Acme Trading Co.', type: 'Wholesaler', contact: 'John Smith', email: 'john@acme.com', phone: '+1 555-0101', balance: 12500, status: 'Active', lastOrder: '2024-01-12' },
    { id: 2, name: 'Best Retail Ltd.', type: 'Retailer', contact: 'Sarah Johnson', email: 'sarah@bestretail.com', phone: '+1 555-0102', balance: 8750, status: 'Active', lastOrder: '2024-01-10' },
    { id: 3, name: 'City Supplies', type: 'Distributor', contact: 'Mike Chen', email: 'mike@citysupplies.com', phone: '+1 555-0103', balance: -2100, status: 'Active', lastOrder: '2024-01-08' },
    { id: 4, name: 'Quick Mart', type: 'Retailer', contact: 'Emma Davis', email: 'emma@quickmart.com', phone: '+1 555-0104', balance: 3200, status: 'Inactive', lastOrder: '2023-12-15' },
    { id: 5, name: 'Global Traders', type: 'Wholesaler', contact: 'David Lee', email: 'david@globaltraders.com', phone: '+1 555-0105', balance: 45000, status: 'VIP', lastOrder: '2024-01-14' },
  ],
  
  orders: [
    { id: 'ORD-001', customer: 'Acme Trading Co.', date: '2024-01-14', total: 4500, status: 'Pending', items: 12 },
    { id: 'ORD-002', customer: 'Best Retail Ltd.', date: '2024-01-14', total: 2800, status: 'Confirmed', items: 8 },
    { id: 'ORD-003', customer: 'Global Traders', date: '2024-01-13', total: 12500, status: 'Shipped', items: 25 },
    { id: 'ORD-004', customer: 'City Supplies', date: '2024-01-12', total: 1900, status: 'Delivered', items: 6 },
    { id: 'ORD-005', customer: 'Quick Mart', date: '2024-01-10', total: 850, status: 'Cancelled', items: 3 },
  ],
  
  visits: [
    { id: 1, customer: 'Acme Trading Co.', date: '2024-01-14T10:30:00', outcome: 'Sale', notes: 'Placed large order for Q1 inventory', amount: 4500 },
    { id: 2, customer: 'Best Retail Ltd.', date: '2024-01-14T14:00:00', outcome: 'Follow-up', notes: 'Discussed new product line, needs proposal', amount: 0 },
    { id: 3, customer: 'City Supplies', date: '2024-01-13T09:00:00', outcome: 'No sale', notes: 'Stock still sufficient, will contact next week', amount: 0 },
  ],
  
  activities: [
    { type: 'order', description: 'New order from Acme Trading Co.', time: '2024-01-14T10:45:00', amount: 4500 },
    { type: 'payment', description: 'Payment received from Global Traders', time: '2024-01-14T09:30:00', amount: 12500 },
    { type: 'visit', description: 'Visit completed at Best Retail Ltd.', time: '2024-01-14T14:30:00' },
    { type: 'campaign', description: 'WhatsApp campaign sent to 250 customers', time: '2024-01-14T08:00:00' },
    { type: 'customer', description: 'New customer added: Metro Supplies', time: '2024-01-13T16:00:00' },
  ]
};

// Generate status badge
function statusBadge(status) {
  const statusClasses = {
    'Pending': 'badge-warning',
    'Confirmed': 'badge-info',
    'Shipped': 'badge-primary',
    'Delivered': 'badge-success',
    'Cancelled': 'badge-danger',
    'Active': 'badge-success',
    'Inactive': 'badge-warning',
    'VIP': 'badge-primary',
    'Sale': 'badge-success',
    'No sale': 'badge-danger',
    'Follow-up': 'badge-warning',
    'Paid': 'badge-success',
    'Overdue': 'badge-danger',
    'Partial': 'badge-warning',
    'Sent': 'badge-info',
    'Delivered': 'badge-success',
    'Failed': 'badge-danger',
    'Opened': 'badge-primary'
  };
  
  return `<span class="badge ${statusClasses[status] || 'badge-info'}">${status}</span>`;
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
  // Handle mobile sidebar
  if (window.innerWidth < 768) {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.add('sidebar-collapsed');
      document.querySelector('.main-content')?.classList.add('main-content-expanded');
    }
  }
  
  // Keyboard shortcuts
  document.addEventListener('keydown', function(e) {
    // Cmd/Ctrl + K for search
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      document.querySelector('.search-box .form-input')?.focus();
    }
  });
});

// Export for use in other files
window.TradeCRM = {
  Icons,
  NavigationConfig,
  Users,
  SampleData,
  generateSidebar,
  generateHeader,
  formatCurrency,
  formatDate,
  timeAgo,
  statusBadge
};
