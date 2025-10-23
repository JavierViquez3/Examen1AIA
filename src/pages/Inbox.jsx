import { useState } from 'react';
import { Link } from 'react-router-dom';
import octopusLogo from '../assets/images/octopus.webp';

function Inbox() {
  const [selectedEmails, setSelectedEmails] = useState([1]);

  return (
    <div className="h-screen grid grid-rows-[auto_1fr] overflow-hidden bg-background text-white">
      {/* Header */}
      <header className="bg-card border-b border-white/10 px-6 py-3 flex justify-between items-center gap-8 sticky top-0 z-50">
        <div className="flex items-center gap-6 flex-1">
          <div className="flex items-center gap-2">
            <img src={octopusLogo} alt="Octopus Logo" className="w-10 h-10 rounded-md" />
            <h2 className="text-xl font-bold">Octopus</h2>
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-3 bg-card border border-white/10 rounded-lg px-4 py-2 flex-1 max-w-2xl focus-within:border-primary-light focus-within:ring-4 focus-within:ring-primary-light/15 transition-all">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/70">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input type="text" placeholder="Search by sender, subject, or keyword (Ctrl+K)" className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-white/70" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/settings" className="border border-white/10 text-white/90 p-2 rounded-lg cursor-pointer flex items-center justify-center hover:bg-card hover:border-primary-light hover:text-white transition-all">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z" />
              <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
            </svg>
          </Link>
          <button className="border border-white/10 text-white/90 p-2 rounded-lg cursor-pointer flex items-center justify-center hover:bg-card hover:border-primary-light hover:text-white transition-all">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
          <button className="bg-primary text-white px-5 py-2 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:bg-primary-hover hover:-translate-y-px hover:shadow-[0_4px_12px_rgba(98,47,123,0.3)] transition-all">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5l0 14" />
              <path d="M5 12l14 0" />
            </svg>
            New Rule
          </button>
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-3xl bg-card border border-white/10 cursor-pointer hover:border-primary-light hover:bg-primary-light/10 transition-all">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="John Paul" className="w-8 h-8 rounded-full border-2 border-white/10" />
            <span className="text-sm font-medium">John Paul</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="grid grid-cols-[240px_1fr_280px] h-full overflow-hidden">
        {/* Sidebar */}
        <aside className="bg-background border-r border-white/10 overflow-y-auto px-4 py-6">
          <div className="mb-8">
            <h3 className="text-xs font-semibold uppercase text-white/70 mb-3 tracking-wider">Main Filters</h3>
            <nav className="flex flex-col gap-1">
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-white text-sm font-medium transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                  <path d="M4 13h3l3 3h4l3 -3h3" />
                </svg>
                All
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/90 text-sm font-medium hover:bg-card hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 21h-9a3 3 0 0 1 -3 -3v-1h10v2a2 2 0 0 0 4 0v-14a2 2 0 1 1 2 2h-2m2 -4h-11a3 3 0 0 0 -3 3v11" />
                  <path d="M9 7l4 0" />
                  <path d="M9 11l4 0" />
                </svg>
                Invoices
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/90 text-sm font-medium hover:bg-card hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                  <path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3z" />
                  <path d="M12.5 13.847l-1.5 1.153l.532 -1.857l-1.532 -1.143h1.902l.598 -1.8l.598 1.8h1.902l-1.532 1.143l.532 1.857z" />
                </svg>
                Offers
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/90 text-sm font-medium hover:bg-card hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
                Work
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/90 text-sm font-medium hover:bg-card hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                Personal
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/90 text-sm font-medium hover:bg-card hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 9v4" />
                  <path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z" />
                  <path d="M12 16h.01" />
                </svg>
                Phishing
              </a>
            </nav>
          </div>

          <div className="mb-8">
            <h3 className="text-xs font-semibold uppercase text-white/70 mb-3 tracking-wider">Smart Filters</h3>
            <nav className="flex flex-col gap-1">
              <a href="#" className="flex items-center justify-between px-3 py-2.5 rounded-lg text-white/90 text-sm font-medium hover:bg-card hover:text-white transition-all group">
                <div className="flex items-center gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  </svg>
                  Unread + Phishing
                </div>
                <button className="text-white/70 p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-white/10 hover:text-white transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                  </svg>
                </button>
              </a>
              <a href="#" className="flex items-center justify-between px-3 py-2.5 rounded-lg text-white/90 text-sm font-medium hover:bg-card hover:text-white transition-all group">
                <div className="flex items-center gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  </svg>
                  Invoices + Last 30d
                </div>
                <button className="text-white/70 p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-white/10 hover:text-white transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                  </svg>
                </button>
              </a>
              <button className="flex items-center justify-center gap-2 w-full px-3 py-2.5 mt-2 border border-dashed border-white/10 rounded-lg text-white/70 text-xs font-medium hover:border-primary-light hover:text-primary-light hover:bg-primary-light/5 transition-all">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Create Smart Filter
              </button>
            </nav>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase text-white/70 mb-3 tracking-wider">Connected Accounts</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 px-3 py-3 bg-card border border-white/10 rounded-lg hover:border-primary-light hover:bg-primary-light/5 transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white/90">
                  <path d="M20 18h-2V9.25L12 13 6 9.25V18H4V6h1.2l6.8 4.25L18.8 6H20m0-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                </svg>
                <div className="flex-1">
                  <div className="text-sm font-medium">Gmail</div>
                  <div className="text-xs text-white/70">Synced 12:05 AM</div>
                </div>
                <span className="w-2 h-2 rounded-full bg-secondary-2 shadow-[0_0_8px_#5F9F44]" />
              </div>
              <div className="flex items-center gap-3 px-3 py-3 bg-card border border-white/10 rounded-lg hover:border-primary-light hover:bg-primary-light/5 transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white/90">
                  <path d="M20 18h-2V9.25L12 13 6 9.25V18H4V6h1.2l6.8 4.25L18.8 6H20m0-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                </svg>
                <div className="flex-1">
                  <div className="text-sm font-medium">Outlook</div>
                  <div className="text-xs text-white/70">Syncing...</div>
                </div>
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              </div>
            </div>
          </div>
        </aside>

        {/* Main Email Area */}
        <main className="bg-card flex flex-col overflow-hidden">
          {/* Toolbar */}
          <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-background">
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold">1 selected</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-lg text-white/90 text-sm font-medium hover:bg-card hover:border-primary-light hover:text-white transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Mark Read
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-lg text-white/90 text-sm font-medium hover:bg-card hover:border-primary-light hover:text-white transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 19h-7a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v5.5" />
                  <path d="M19 16v6" />
                  <path d="M22 19l-3 3l-3 -3" />
                  <path d="M3 7l9 6l9 -6" />
                </svg>
                Archive
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-red-500/30 rounded-lg text-red-500 text-sm font-medium hover:bg-red-500/10 hover:border-red-500 transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
                Delete
              </button>
            </div>
          </div>

          {/* Email List */}
          <div className="flex-1 overflow-y-auto bg-background">
            {/* Email 1 - Phishing Alert */}
            <div className="grid grid-cols-[auto_auto_1fr_auto_auto] items-center gap-4 px-6 py-4 border-b border-white/10 cursor-pointer hover:bg-card transition-all bg-card">
              <input type="checkbox" className="w-4.5 h-4.5 cursor-pointer accent-primary" />
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" className="w-10 h-10 rounded-full border-2 border-white/10" />
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-semibold text-sm">Admin</span>
                  <span className="font-semibold text-sm text-white">Unusual sign-in activity</span>
                </div>
                <p className="text-xs text-white/70 overflow-hidden text-ellipsis whitespace-nowrap max-w-2xl">We detected an unusual sign-in...</p>
              </div>
              <div className="flex items-center gap-3 justify-self-end">
                <span className="text-xs text-white/70 whitespace-nowrap font-semibold">2 days ago</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-red-500/15 text-red-200 border border-red-500/30 whitespace-nowrap">
                  Phishing
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </span>
              </div>
              <button className="text-white/70 p-1.5 rounded hover:bg-white/10 hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>

            {/* Email 2 - Invoice (checked) */}
            <div className="grid grid-cols-[auto_auto_1fr_auto_auto] items-center gap-4 px-6 py-4 border-b border-white/10 cursor-pointer hover:bg-card transition-all bg-primary-light/8">
              <input type="checkbox" className="w-4.5 h-4.5 cursor-pointer accent-primary" defaultChecked />
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Acme" alt="Acme Corp" className="w-10 h-10 rounded-full border-2 border-white/10" />
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-semibold text-sm">Acme Corp</span>
                  <span className="font-semibold text-sm text-white">Your invoice is ready</span>
                </div>
                <p className="text-xs text-white/70 overflow-hidden text-ellipsis whitespace-nowrap max-w-2xl">Hi John, your invoice for the month of...</p>
              </div>
              <div className="flex items-center gap-3 justify-self-end">
                <span className="text-xs text-white/90 whitespace-nowrap font-semibold">10:30 AM</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-green-500/15 text-green-200 border border-green-500/30 whitespace-nowrap">Invoice</span>
              </div>
              <button className="text-yellow-400 p-1.5 rounded hover:bg-white/10 transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>

            {/* Email 3 - Work */}
            <div className="grid grid-cols-[auto_auto_1fr_auto_auto] items-center gap-4 px-6 py-4 border-b border-white/10 cursor-pointer hover:bg-card transition-all bg-card">
              <input type="checkbox" className="w-4.5 h-4.5 cursor-pointer accent-primary" />
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Figma" alt="Figma" className="w-10 h-10 rounded-full border-2 border-white/10" />
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-semibold text-sm">Figma</span>
                  <span className="font-semibold text-sm text-white">New comment on your design</span>
                </div>
                <p className="text-xs text-white/70 overflow-hidden text-ellipsis whitespace-nowrap max-w-2xl">Jane commented on your design...</p>
              </div>
              <div className="flex items-center gap-3 justify-self-end">
                <span className="text-xs text-white/90 whitespace-nowrap font-semibold">9:45 AM</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-blue-500/15 text-blue-200 border border-blue-500/30 whitespace-nowrap">Work</span>
              </div>
              <button className="text-white/70 p-1.5 rounded hover:bg-white/10 hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>

            {/* Email 4 - Offers */}
            <div className="grid grid-cols-[auto_auto_1fr_auto_auto] items-center gap-4 px-6 py-4 border-b border-white/10 cursor-pointer hover:bg-card transition-all bg-background">
              <input type="checkbox" className="w-4.5 h-4.5 cursor-pointer accent-primary" />
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=BestBuy" alt="Best Buy" className="w-10 h-10 rounded-full border-2 border-white/10" />
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-semibold text-sm text-white/90">Best Buy</span>
                  <span className="font-medium text-sm text-white/90">Don't miss our offers!</span>
                </div>
                <p className="text-xs text-white/70 overflow-hidden text-ellipsis whitespace-nowrap max-w-2xl">Save up to 50% on selected items this...</p>
              </div>
              <div className="flex items-center gap-3 justify-self-end">
                <span className="text-xs text-white/70 whitespace-nowrap">Yesterday</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-orange-500/15 text-orange-200 border border-orange-500/30 whitespace-nowrap">Offers</span>
              </div>
              <button className="text-white/70 p-1.5 rounded hover:bg-white/10 hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>
          </div>
        </main>

        {/* Quick Actions Panel */}
        <aside className="bg-background border-l border-white/10 px-4 py-6 overflow-y-auto">
          <h3 className="text-sm font-semibold mb-4">Quick Actions</h3>
          <div className="flex flex-col gap-3">
            <button className="px-4 py-3 bg-card border border-white/10 rounded-lg text-white/90 text-sm font-medium text-left hover:bg-card hover:border-primary-light hover:text-white hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(98,47,123,0.2)] transition-all leading-snug">
              Mark all as read
            </button>
            <button className="px-4 py-3 bg-card border border-white/10 rounded-lg text-white/90 text-sm font-medium text-left hover:bg-card hover:border-primary-light hover:text-white hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(98,47,123,0.2)] transition-all leading-snug">
              Export Invoices
            </button>
            <button className="px-4 py-3 bg-card border border-white/10 rounded-lg text-white/90 text-sm font-medium text-left hover:bg-card hover:border-primary-light hover:text-white hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(98,47,123,0.2)] transition-all leading-snug">
              Adjust phishing sensitivity
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Inbox;
