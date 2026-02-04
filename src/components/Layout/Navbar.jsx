import { Bell, Search, User, ChevronDown } from 'lucide-react';

export default function Navbar({ pageTitle = 'Dashboard', userName = 'User', searchQuery = '', onSearchChange }) {
    return (
        <header
            className="bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0"
            style={{ height: '64px', minHeight: '64px' }}
        >
            {/* Left: Page Title */}
            <div className="min-w-0">
                <h1 className="text-xl font-semibold text-gray-800 truncate">{pageTitle}</h1>
            </div>

            {/* Right: Search, Notifications, Profile */}
            <div className="flex items-center gap-4 shrink-0">
                {/* Search Bar */}
                <div className="relative hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search transactions..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange?.(e.target.value)}
                        className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                        style={{ width: '220px' }}
                    />
                </div>

                {/* Notifications */}
                <button className="relative p-2 rounded-xl text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors">
                    <Bell className="w-5 h-5" />
                    {/* Notification Badge */}
                    <span className="absolute top-1 right-1 w-2 h-2 bg-teal-500 rounded-full"></span>
                </button>

                {/* Divider */}
                <div className="w-px h-8 bg-gray-200"></div>

                {/* User Profile */}
                <button className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center shrink-0">
                        <User className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 hidden sm:block">{userName}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400 hidden sm:block" />
                </button>
            </div>
        </header>
    );
}
