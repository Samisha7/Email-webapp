const Sidebar = ({ activeNav, setActiveNav }) => {
    const navItems = [
        { id: 'inbox', icon: 'mail', label: 'Inbox' },
        { id: 'sent', icon: 'send', label: 'Sent' },
        { id: 'drafts', icon: 'file-text', label: 'Drafts' },
        { id: 'starred', icon: 'star', label: 'Starred' },
        { id: 'trash', icon: 'trash-2', label: 'Trash' },
        { id: 'settings', icon: 'settings', label: 'Settings' }
    ];

    const handleNavClick = (item) => {
        if (item.id === 'settings') {
            // Settings could open a settings modal or navigate to settings page
            alert('Settings functionality would open here');
        } else {
            setActiveNav(item.id);
        }
    };

    return (
        <nav className="sidebar">
            {navItems.map((item) => (
                <div
                    key={item.id}
                    className={`sidebar-item ${activeNav === item.id ? 'active' : ''}`}
                    onClick={() => handleNavClick(item)}
                    title={item.label}
                >
                    <i data-lucide={item.icon} className="w-5 h-5"></i>
                </div>
            ))}
        </nav>
    );
};

window.Sidebar = Sidebar;
