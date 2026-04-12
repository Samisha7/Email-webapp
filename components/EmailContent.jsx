const EmailContent = ({ email, onReply, onForward, onDelete }) => {
    if (!email) {
        return (
            <main className="email-content">
                <div className="text-center text-gray-500 mt-20 fade-in">
                    <i data-lucide="mail" className="w-16 h-16 mx-auto mb-4 text-gray-300"></i>
                    <p>Select an email to view its content</p>
                </div>
            </main>
        );
    }

    return (
        <main className="email-content">
            <div className="slide-in">
                <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    {email.subject}
                </h3>
                
                <div className="card">
                    <div className="flex-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">From:</p>
                            <p className="font-semibold text-lg">{email.from}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-600 mb-1">Date:</p>
                            <p className="font-semibold">{email.date}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="whitespace-pre-line text-gray-800 leading-relaxed text-lg">
                        {email.content}
                    </div>
                </div>

                <div className="flex gap-2 mt-6">
                    <button onClick={onReply} className="btn btn-primary">
                        <i data-lucide="reply" className="w-4 h-4"></i>
                        Reply
                    </button>
                    <button onClick={onForward} className="btn">
                        <i data-lucide="send" className="w-4 h-4"></i>
                        Forward
                    </button>
                    <button onClick={onDelete} className="btn btn-danger">
                        <i data-lucide="trash-2" className="w-4 h-4"></i>
                        Delete
                    </button>
                </div>
            </div>
        </main>
    );
};

window.EmailContent = EmailContent;
