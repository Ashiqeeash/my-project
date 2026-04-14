import React from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

const ConfirmationModal = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    type = 'confirm', // 'confirm' or 'danger'
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    isLoading = false
}) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-container">
                <div className="modal-header">
                    <div className="modal-icon-wrapper" style={{
                        backgroundColor: type === 'danger' ? '#FEF2F2' : '#E9E3FF',
                        color: type === 'danger' ? '#EF4444' : '#4318FF'
                    }}>
                        {type === 'danger' ? <AlertCircle size={24} /> : <CheckCircle2 size={24} />}
                    </div>
                    <button className="modal-close-btn" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="modal-body">
                    <h3 className="modal-title">{title}</h3>
                    <p className="modal-message">{message}</p>
                </div>

                <div className="modal-footer">
                    <button className="btn-outline" onClick={onClose} style={{ borderRadius: '14px', fontWeight: '600' }}>
                        {cancelText}
                    </button>
                    <button
                        className={type === 'danger' ? 'btn-danger' : 'btn-primary'}
                        style={{ borderRadius: '14px', fontWeight: '700' }}
                        disabled={isLoading}
                        onClick={async () => {
                            try {
                                await onConfirm();
                                onClose();
                            } catch (error) {
                                console.error("Modal confirmation error:", error);
                            }
                        }}
                    >
                        {isLoading ? 'Processing...' : confirmText}
                    </button>
                </div>
            </div>

            <style>{`
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(27, 37, 89, 0.4);
                    backdrop-filter: blur(4px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    animation: fadeIn 0.15s ease-out;
                }

                .modal-container {
                    background: white;
                    width: 100%;
                    max-width: 400px;
                    border-radius: 24px;
                    padding: 30px;
                    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -6px rgba(0, 0, 0, 0.1);
                    animation: slideUp 0.2s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 20px;
                }

                .modal-icon-wrapper {
                    width: 48px;
                    height: 48px;
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .modal-close-btn {
                    background: none;
                    border: none;
                    color: var(--text-secondary);
                    cursor: pointer;
                    padding: 5px;
                    border-radius: 8px;
                    transition: 0.2s;
                }

                .modal-close-btn:hover {
                    background: #F4F7FE;
                    color: var(--text-main);
                }

                .modal-title {
                    font-size: 20px;
                    font-weight: 700;
                    color: var(--text-main);
                    margin-bottom: 10px;
                }

                .modal-message {
                    font-size: 15px;
                    color: var(--text-secondary);
                    line-height: 1.5;
                }

                .modal-footer {
                    display: flex;
                    gap: 12px;
                    margin-top: 30px;
                }

                .modal-footer button {
                    flex: 1;
                    padding: 12px;
                    height: auto;
                    font-weight: 700;
                    border-radius: 14px;
                }

                .btn-danger {
                    background: #EF4444;
                    color: white;
                    border: none;
                    border-radius: 14px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all 0.2s;
                    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
                }

                .btn-danger:hover {
                    background: #DC2626;
                    transform: translateY(-1px);
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes slideUp {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `}</style>
        </div >
    );
};

export default ConfirmationModal;
