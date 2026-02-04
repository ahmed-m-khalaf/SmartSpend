import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function MainLayout({ children, currentPage, pageTitle, onNavigate, searchQuery, onSearchChange }) {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar - Fixed width */}
            <Sidebar currentPage={currentPage} onNavigate={onNavigate} />

            {/* Main Content Area - Takes remaining space */}
            <div className="flex-1 min-h-screen flex flex-col pl-6" style={{ marginLeft: '256px' }}>
                {/* Navbar */}
                <Navbar pageTitle={pageTitle} searchQuery={searchQuery} onSearchChange={onSearchChange} />

                {/* Page Content */}
                <main className="flex-1 px-8 py-10 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
