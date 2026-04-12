const EmailDetails = ({ email, onReply, onForward, onDelete }) => {
    if (!email) {
        return (
            <aside className="email-details">
                <div className="text-center text-gray-500 mt-20 fade-in">
                    <i data-lucide="info" className="w-16 h-16 mx-auto mb-4 text-gray-300"></i>
                    <p>Select an email to view details</p>
                </div>
            </aside>
        );
    }

    return (
        <aside className="email-details">
            <div className="slide-in">
                <h5 className="text-xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    Email Details
                </h5>
                
                <div className="card space-y-4">
                    <div className="flex-between">
                        <span className="font-semibold">Status:</span>
                        <span className={`badge ${email.status === 'unread' ? 'badge-primary' : 'badge-success'}`}>
                            {email.status === 'unread' ? 'Unread' : 'Read'}
                        </span>
                    </div>

                    <div className="flex-between">
                        <span className="font-semibold">Priority:</span>
                        <span className={`badge ${email.priority === 'high' ? 'badge-danger' : email.priority === 'medium' ? 'badge-warning' : 'badge-primary'}`}>
                            {email.priority}
                        </span>
                    </div>

                    <div className="flex-between">
                        <div className="flex items-center space-x-2">
                            <i data-lucide="paperclip" className="w-4 h-4"></i>
                            <span className="font-semibold">Attachments:</span>
                        </div>
                        <span className="text-sm font-medium">{email.attachments} files</span>
                    </div>

                    <div className="flex-between">
                        <div className="flex items-center space-x-2">
                            <i data-lucide="star" className="w-4 h-4"></i>
                            <span className="font-semibold">Starred:</span>
                        </div>
                        <span className={`badge ${email.starred ? 'badge-warning' : 'badge-secondary'}`}>
                            {email.starred ? 'Yes' : 'No'}
                        </span>
                    </div>

                    <div>
                        <div className="flex items-center space-x-2 mb-3">
                            <i data-lucide="tag" className="w-4 h-4"></i>
                            <span className="font-semibold">Labels:</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {email.labels.map((label, index) => (
                                <span key={index} className="badge badge-secondary">
                                    {label}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center space-x-2 mb-3">
                            <i data-lucide="clock" className="w-4 h-4"></i>
                            <span className="font-semibold">Time:</span>
                        </div>
                        <p className="text-sm text-gray-600">{email.date}</p>
                    </div>

                    <div>
                        <div className="flex items-center space-x-2 mb-3">
                            <i data-lucide="user" className="w-4 h-4"></i>
                            <span className="font-semibold">Sender:</span>
                        </div>
                        <p className="text-sm text-gray-600">{email.from}</p>
                    </div>
                </div>

                <div className="card mt-4">
                    <h6 className="font-semibold mb-3">Quick Actions</h6>
                    <div className="space-y-1">
                        <button onClick={onReply} className="btn btn-primary w-full">
                            <i data-lucide="reply" className="w-4 h-4"></i>
                            Reply to Sender
                        </button>
                        <button onClick={onForward} className="btn w-full" style={{
                            display: 'block', 
                            textAlign: 'center',
                            color: 'white',
                            fontSize: '14px',
                            fontWeight: '500',
                            lineHeight: '1.5'
                        }}>
                            Forward Email
                        </button>
                        <button onClick={onDelete} className="btn btn-danger w-full">
                            <i data-lucide="trash-2" className="w-4 h-4"></i>
                            Delete Email
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
};

window.EmailDetails = EmailDetails;
