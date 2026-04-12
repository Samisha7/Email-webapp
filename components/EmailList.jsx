const EmailList = ({ emails, selectedEmail, onEmailSelect, onToggleStar, filter }) => {
    const filteredEmails = emails.filter(email => {
        if (filter === 'unread') return email.status === 'unread';
        if (filter === 'starred') return email.starred;
        return true;
    });

    return (
        <section className="email-list">
            <div className="filter-tabs">
                <button 
                    className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => window.setFilter('all')}
                >
                    All
                </button>
                <button 
                    className={`filter-tab ${filter === 'unread' ? 'active' : ''}`}
                    onClick={() => window.setFilter('unread')}
                >
                    Unread
                </button>
                <button 
                    className={`filter-tab ${filter === 'starred' ? 'active' : ''}`}
                    onClick={() => window.setFilter('starred')}
                >
                    Starred
                </button>
            </div>
            {filteredEmails.map((email) => (
                <div
                    key={email.id}
                    className={`email-item ${selectedEmail?.id === email.id ? 'active' : ''}`}
                >
                    <div className="email-item-header">
                        <div 
                            className="email-subject"
                            onClick={() => onEmailSelect(email)}
                        >
                            {email.subject}
                        </div>
                        <i 
                            data-lucide="star" 
                            className={`email-star w-4 h-4 ${email.starred ? 'starred' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleStar(email.id);
                            }}
                        ></i>
                    </div>
                    <div className="email-meta">
                        <span>{email.from}</span>
                        <span>{email.date}</span>
                    </div>
                    {email.status === 'unread' && (
                        <div className="badge badge-primary" style={{marginTop: '0.5rem'}}>
                            Unread
                        </div>
                    )}
                </div>
            ))}
        </section>
    );
};

window.EmailList = EmailList;
