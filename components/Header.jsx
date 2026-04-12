const Header = ({ onNewEmail, onReply, onForward, onMarkAsRead, onTrash, selectedEmails, searchQuery, setSearchQuery, loadingStates }) => {
    return (
        <header className="header">
            <div className="search-container">
                <i data-lucide="search" className="search-icon w-4 h-4"></i>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search emails..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <button onClick={onNewEmail} className="btn btn-primary">
                <i data-lucide="plus" className="w-4 h-4"></i>
                Compose
            </button>
            <button onClick={onReply} disabled={selectedEmails.length === 0} className="btn">
                <i data-lucide="reply" className="w-4 h-4"></i>
                Reply
            </button>
            <button onClick={onForward} disabled={selectedEmails.length === 0} className="btn">
                <i data-lucide="forward" className="w-4 h-4"></i>
                Forward
            </button>
            <button 
                onClick={onMarkAsRead} 
                disabled={selectedEmails.length === 0 || loadingStates.markAsRead} 
                className={`btn ${loadingStates.markAsRead ? 'loading' : ''}`}
            >
                <i data-lucide="check" className="w-4 h-4"></i>
                Mark as read
            </button>
            <button 
                onClick={onTrash} 
                disabled={selectedEmails.length === 0 || loadingStates.trash} 
                className={`btn btn-danger ${loadingStates.trash ? 'loading' : ''}`}
            >
                <i data-lucide="trash-2" className="w-4 h-4"></i>
                Delete
            </button>
        </header>
    );
};

window.Header = Header;
