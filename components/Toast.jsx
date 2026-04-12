const Toast = ({ message, type, isVisible, onClose }) => {
    if (!isVisible) return null;

    const getIcon = () => {
        switch (type) {
            case 'success':
                return 'check-circle';
            case 'error':
                return 'x-circle';
            case 'warning':
                return 'alert-triangle';
            case 'info':
                return 'info';
            default:
                return 'info';
        }
    };

    const getToastClass = () => {
        switch (type) {
            case 'success':
                return 'toast-success';
            case 'error':
                return 'toast-error';
            case 'warning':
                return 'toast-warning';
            case 'info':
                return 'toast-info';
            default:
                return 'toast-info';
        }
    };

    return (
        <div className={`toast ${getToastClass()} fade-in`}>
            <div className="toast-content">
                <i data-lucide={getIcon()} className="toast-icon w-5 h-5"></i>
                <span className="toast-message">{message}</span>
                <button className="toast-close" onClick={onClose}>
                    <i data-lucide="x" className="w-4 h-4"></i>
                </button>
            </div>
        </div>
    );
};

window.Toast = Toast;
