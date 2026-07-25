import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export const Modal = ({ isOpen, onClose, title, children, footer, size = 'md' }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className={`w-full ${sizes[size]} bg-gray-900/95 border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]`}>
        {title && (
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-100">{title}</h3>
            <button onClick={onClose} className="p-1 rounded-xl text-gray-400 hover:text-white hover:bg-white/10">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="p-6 overflow-y-auto flex-1">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-white/10 bg-gray-950/40 flex justify-end gap-3">{footer}</div>}
      </div>
    </div>
  );
};

export const Drawer = ({ isOpen, onClose, title, children, position = 'right' }) => {
  if (!isOpen) return null;

  const posClasses = {
    right: 'top-0 right-0 h-full w-96 border-l',
    left: 'top-0 left-0 h-full w-96 border-r',
    bottom: 'bottom-0 left-0 right-0 h-96 border-t',
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm">
      <div className={`fixed bg-gray-900/95 border-white/15 shadow-2xl p-6 flex flex-col backdrop-blur-2xl ${posClasses[position]}`}>
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
          <h3 className="text-base font-bold text-gray-100">{title}</h3>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export const ConfirmationDialog = ({ isOpen, onClose, onConfirm, title = 'Confirm Action', message = 'Are you sure you want to proceed?' }) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title={title}
    footer={
      <>
        <button onClick={onClose} className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white">
          Cancel
        </button>
        <button onClick={onConfirm} className="px-4 py-2 text-xs font-semibold rounded-xl bg-rose-600 text-white hover:bg-rose-500">
          Confirm
        </button>
      </>
    }
  >
    <p className="text-sm text-gray-300">{message}</p>
  </Modal>
);

export default Modal;
