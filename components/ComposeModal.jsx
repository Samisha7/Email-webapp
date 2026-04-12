const ComposeModal = ({ isOpen, onClose, onSend, loading, mode, initialData }) => {
    const [formData, setFormData] = React.useState({
        to: '',
        subject: '',
        content: ''
    });

    // Initialize form data when modal opens or mode changes
    React.useEffect(() => {
        if (isOpen && initialData) {
            setFormData(initialData);
        } else if (isOpen) {
            setFormData({ to: '', subject: '', content: '' });
        }
    }, [isOpen, initialData]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSend(formData);
        setFormData({ to: '', subject: '', content: '' });
        onClose();
    };

    const getModalTitle = () => {
        switch (mode) {
            case 'reply':
                return 'Reply to Message';
            case 'forward':
                return 'Forward Message';
            default:
                return 'New Message';
        }
    };

    const getToPlaceholder = () => {
        switch (mode) {
            case 'reply':
                return 'recipient@example.com (pre-filled)';
            case 'forward':
                return 'forward-to@example.com';
            default:
                return 'recipient@example.com';
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">{getModalTitle()}</h2>
                    <button className="close-btn" onClick={onClose}>×</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">
                            To: {mode === 'reply' && <span className="text-sm text-gray-500">(Original sender)</span>}
                        </label>
                        <input
                            type="email"
                            name="to"
                            className="form-input"
                            value={formData.to}
                            onChange={handleChange}
                            placeholder={getToPlaceholder()}
                            required={mode !== 'reply'}
                            disabled={loading || mode === 'reply'}
                        />
                        {mode === 'reply' && (
                            <p className="text-xs text-gray-500 mt-1">
                                Reply automatically goes to original sender
                            </p>
                        )}
                    </div>
                    <div className="form-group">
                        <label className="form-label">
                            Subject: {mode !== 'new' && <span className="text-sm text-gray-500">(Pre-filled)</span>}
                        </label>
                        <input
                            type="text"
                            name="subject"
                            className="form-input"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="Enter subject"
                            required
                            disabled={loading}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">
                            Message: {mode !== 'new' && <span className="text-sm text-gray-500">(Original message quoted below)</span>}
                        </label>
                        <textarea
                            name="content"
                            className="form-textarea"
                            value={formData.content}
                            onChange={handleChange}
                            placeholder="Type your message here..."
                            required
                            disabled={loading}
                            style={{ minHeight: '200px' }}
                        />
                        {mode === 'reply' && (
                            <p className="text-xs text-gray-500 mt-1">
                                Add your reply above the quoted message
                            </p>
                        )}
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className={`btn btn-primary ${loading ? 'loading' : ''}`} disabled={loading}>
                            <i data-lucide="send" className="w-4 h-4"></i>
                            {loading ? 'Sending...' : mode === 'reply' ? 'Send Reply' : mode === 'forward' ? 'Forward' : 'Send'}
                        </button>
                        <button type="button" className="btn" onClick={onClose} disabled={loading}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

window.ComposeModal = ComposeModal;
