import { clsx } from 'clsx';
import {
    LayoutDashboard,
    ArrowLeftRight,
    PlusCircle,
    PiggyBank,
    Settings,
    LogOut,
    Wallet
} from 'lucide-react';

const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight, path: '/transactions' },
    { id: 'add', label: 'Add New', icon: PlusCircle, path: '/add' },
    { id: 'budgets', label: 'Budgets', icon: PiggyBank, path: '/budgets' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
];

export default function Sidebar({ currentPage = 'dashboard', onNavigate }) {
    return (
        <aside
            className="fixed left-0 top-0 h-screen bg-gray-900 flex flex-col border-r border-gray-800 z-50"
            style={{ width: '256px' }}
        >
            {/* Logo / Brand */}
            <div className="p-6 border-b border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center shrink-0 shadow-lg shadow-teal-500/20">
                        <Wallet className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                        <h1 className="text-lg font-bold text-white truncate">SmartSpend</h1>
                        <p className="text-xs text-gray-500">Manage your money</p>
                    </div>
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onNavigate?.(item.id, item.path)}
                            className={clsx(
                                'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200',
                                isActive
                                    ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30'
                                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                            )}
                        >
                            <Icon className="w-5 h-5 shrink-0" />
                            <span className="font-medium truncate">{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            {/* Bottom Section */}
            <div className="p-4 border-t border-gray-800">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-rose-500/20 transition-all duration-200">
                    <LogOut className="w-5 h-5 shrink-0" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
}
