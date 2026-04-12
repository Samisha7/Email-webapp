const { useState, useEffect } = React;

const initialEmails = [
    {
        id: 1,
        subject: 'Welcome to Our Platform',
        from: 'support@example.com',
        date: 'Jan 26, 2026',
        content: `Hello Samuel,

Thank you for joining our platform. We are excited to have you on board.

This email contains important information to get you started.

If you have any questions, feel free to reply.

Best regards,
Support Team`,
        status: 'unread',
        priority: 'normal',
        attachments: 2,
        labels: ['inbox', 'work'],
        starred: false
    },
    {
        id: 2,
        subject: 'Project Update',
        from: 'team@company.com',
        date: 'Jan 25, 2026',
        content: `Hi Samuel,

Here's the latest update on our project progress.

We've completed the frontend development and are now working on the backend integration.

Let me know if you have any questions.

Best,
Team`,
        status: 'read',
        priority: 'high',
        attachments: 0,
        labels: ['inbox', 'projects'],
        starred: true
    },
    {
        id: 3,
        subject: 'Meeting Tomorrow',
        from: 'hr@company.com',
        date: 'Jan 24, 2026',
        content: `Dear Samuel,

Reminder about our meeting tomorrow at 10 AM.

Please prepare your presentation slides.

Thanks,
HR Team`,
        status: 'unread',
        priority: 'normal',
        attachments: 1,
        labels: ['inbox', 'meetings'],
        starred: false
    },
    {
        id: 4,
        subject: 'Re: Project Proposal',
        from: 'me@example.com',
        date: 'Jan 23, 2026',
        content: `Hi Team,

I've reviewed the project proposal and have some feedback:

1. Timeline seems aggressive - consider extending by 2 weeks
2. Budget allocation looks good
3. Resource plan needs adjustment for the QA phase

Let's discuss in tomorrow's meeting.

Best regards,
Samuel`,
        status: 'sent',
        priority: 'normal',
        attachments: 0,
        labels: ['sent'],
        starred: false
    },
    {
        id: 5,
        subject: 'Draft: Marketing Strategy',
        from: 'me@example.com',
        date: 'Jan 22, 2026',
        content: `Draft content for marketing strategy:

[TO BE COMPLETED]

Key points to cover:
- Target audience analysis
- Budget allocation
- Timeline and milestones
- Success metrics

Need to add more details before sending.`,
        status: 'draft',
        priority: 'normal',
        attachments: 2,
        labels: ['drafts'],
        starred: false
    },
    {
        id: 6,
        subject: 'Old Newsletter',
        from: 'marketing@oldcompany.com',
        date: 'Jan 15, 2026',
        content: `This is an old newsletter that has been moved to trash.

Content no longer relevant.`,
        status: 'read',
        priority: 'low',
        attachments: 0,
        labels: ['trash'],
        starred: false
    }
];

const App = () => {
    const [emails, setEmails] = useState(initialEmails);
    const [selectedEmail, setSelectedEmail] = useState(initialEmails[0]);
    const [selectedEmails, setSelectedEmails] = useState([initialEmails[0]]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState('all');
    const [activeNav, setActiveNav] = useState('inbox');
    const [showComposeModal, setShowComposeModal] = useState(false);
    const [composeMode, setComposeMode] = useState('new'); // 'new', 'reply', 'forward'
    const [composeData, setComposeData] = useState({});
    const [toast, setToast] = useState({ message: '', type: 'info', isVisible: false });
    const [loadingStates, setLoadingStates] = useState({});

    // Make setFilter available globally for EmailList component
    window.setFilter = setFilter;

    // Toast notification helper
    const showToast = (message, type = 'info') => {
        setToast({ message, type, isVisible: true });
        setTimeout(() => {
            setToast(prev => ({ ...prev, isVisible: false }));
        }, 3000);
    };

    // Loading state helper
    const setLoading = (action, isLoading) => {
        setLoadingStates(prev => ({ ...prev, [action]: isLoading }));
    };

    const handleEmailSelect = (email) => {
        setSelectedEmail(email);
        setSelectedEmails([email]);
        // Mark as read when selected
        if (email.status === 'unread') {
            setEmails(emails.map(e => 
                e.id === email.id ? { ...e, status: 'read' } : e
            ));
        }
    };

    const handleToggleStar = (emailId) => {
        setEmails(emails.map(email => 
            email.id === emailId ? { ...email, starred: !email.starred } : email
        ));
        const email = emails.find(e => e.id === emailId);
        showToast(
            email.starred ? 'Email unstarred' : 'Email starred', 
            email.starred ? 'info' : 'success'
        );
    };

    const handleMarkAsRead = () => {
        if (selectedEmails.length === 0) {
            showToast('No emails selected', 'warning');
            return;
        }
        
        setLoading('markAsRead', true);
        setTimeout(() => {
            setEmails(emails.map(email => 
                selectedEmails.includes(email) 
                    ? { ...email, status: 'read' }
                    : email
            ));
            setLoading('markAsRead', false);
            showToast(`Marked ${selectedEmails.length} email(s) as read`, 'success');
        }, 500);
    };

    const handleTrash = () => {
        if (selectedEmails.length === 0) {
            showToast('No emails selected', 'warning');
            return;
        }
        
        setLoading('trash', true);
        setTimeout(() => {
            setEmails(emails.filter(email => !selectedEmails.includes(email)));
            if (selectedEmails.includes(selectedEmail)) {
                const remainingEmails = emails.find(e => !selectedEmails.includes(e));
                setSelectedEmail(remainingEmails || null);
                setSelectedEmails(remainingEmails ? [remainingEmails] : []);
            }
            setLoading('trash', false);
            showToast(`Deleted ${selectedEmails.length} email(s)`, 'success');
        }, 500);
    };

    const handleReply = () => {
        if (!selectedEmail) {
            showToast('No email selected', 'warning');
            return;
        }
        
        // Set compose mode and pre-fill data for reply
        setComposeMode('reply');
        setComposeData({
            to: selectedEmail.from,
            subject: `Re: ${selectedEmail.subject}`,
            content: ''
        });
        setShowComposeModal(true);
        showToast('Opening reply composer', 'info');
    };

    const handleForward = () => {
        if (!selectedEmail) {
            showToast('No email selected', 'warning');
            return;
        }
        
        // Set compose mode and pre-fill data for forward
        setComposeMode('forward');
        setComposeData({
            to: '',
            subject: `Fwd: ${selectedEmail.subject}`,
            content: `\n\n--- Forwarded message ---\nFrom: ${selectedEmail.from}\nDate: ${selectedEmail.date}\nSubject: ${selectedEmail.subject}\n\n${selectedEmail.content}`
        });
        setShowComposeModal(true);
        showToast('Opening forward composer', 'info');
    };

    const handleNewEmail = () => {
        // Reset compose mode for new email
        setComposeMode('new');
        setComposeData({});
        setShowComposeModal(true);
        showToast('Opening new email composer', 'info');
    };

    const handleSendEmail = (formData) => {
        setLoading('send', true);
        setTimeout(() => {
            const newEmail = {
                id: emails.length + 1,
                subject: formData.subject,
                from: 'me@example.com',
                to: formData.to,
                date: new Date().toLocaleDateString(),
                content: formData.content,
                status: 'sent',
                priority: 'normal',
                attachments: 0,
                labels: ['sent'],
                starred: false
            };
            setEmails([newEmail, ...emails]);
            setLoading('send', false);
            showToast('Email sent successfully!', 'success');
        }, 1000);
    };

    // Navigation handler for sidebar
    const handleNavigation = (navItem) => {
        setActiveNav(navItem);
        showToast(`Switched to ${navItem}`, 'info');
        
        // Reset filter when navigating
        setFilter('all');
        
        // Clear selection when navigating
        setSelectedEmail(null);
        setSelectedEmails([]);
    };

    // Additional handlers for EmailContent and EmailDetails buttons
    const handleContentReply = () => {
        handleReply();
    };

    const handleContentForward = () => {
        handleForward();
    };

    const handleContentDelete = () => {
        handleTrash();
    };

    const handleDetailsReply = () => {
        handleReply();
    };

    const handleDetailsForward = () => {
        handleForward();
    };

    const handleDetailsDelete = () => {
        handleTrash();
    };

    // Filter emails based on search, filter, and navigation
    const filteredEmails = emails.filter(email => {
        const matchesSearch = searchQuery === '' || 
            email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
            email.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
            email.content.toLowerCase().includes(searchQuery.toLowerCase());
        
        // Apply navigation filter
        let matchesNavigation = true;
        if (activeNav === 'inbox') {
            matchesNavigation = email.labels.includes('inbox');
        } else if (activeNav === 'sent') {
            matchesNavigation = email.labels.includes('sent');
        } else if (activeNav === 'drafts') {
            matchesNavigation = email.labels.includes('drafts');
        } else if (activeNav === 'starred') {
            matchesNavigation = email.starred;
        } else if (activeNav === 'trash') {
            matchesNavigation = email.labels.includes('trash');
        }
        
        return matchesSearch && matchesNavigation;
    });

    useEffect(() => {
        lucide.createIcons();
    });

    return (
        <div className="app">
            <Sidebar activeNav={activeNav} setActiveNav={handleNavigation} />
            <Header 
                onNewEmail={handleNewEmail}
                onReply={handleReply}
                onForward={handleForward}
                onMarkAsRead={handleMarkAsRead}
                onTrash={handleTrash}
                selectedEmails={selectedEmails}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                loadingStates={loadingStates}
            />
            <EmailList 
                emails={filteredEmails}
                selectedEmail={selectedEmail}
                onEmailSelect={handleEmailSelect}
                onToggleStar={handleToggleStar}
                filter={filter}
            />
            <EmailContent 
                email={selectedEmail} 
                onReply={handleContentReply}
                onForward={handleContentForward}
                onDelete={handleContentDelete}
            />
            <EmailDetails 
                email={selectedEmail}
                onReply={handleDetailsReply}
                onForward={handleDetailsForward}
                onDelete={handleDetailsDelete}
            />
            <ComposeModal 
                isOpen={showComposeModal}
                onClose={() => setShowComposeModal(false)}
                onSend={handleSendEmail}
                loading={loadingStates.send}
                mode={composeMode}
                initialData={composeData}
            />
            <Toast 
                message={toast.message}
                type={toast.type}
                isVisible={toast.isVisible}
                onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
            />
        </div>
    );
};

window.App = App;
