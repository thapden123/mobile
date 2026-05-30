import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import AlertModal from '../components/alertmodal/AlertModal';

const AlertContext = createContext(null);

export function AlertProvider({ children }) {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmText, setConfirmText] = useState('OK');
  const [cancelText, setCancelText] = useState('Huỷ');
  const [showCancel, setShowCancel] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [cancelAction, setCancelAction] = useState(null);

  const showAlert = useCallback((msg, options = {}) => {
    setMessage(msg);
    setConfirmText(options.confirmText || 'OK');
    setCancelText(options.cancelText || 'Huỷ');
    setShowCancel(Boolean(options.showCancel));
    setConfirmAction(() => options.onConfirm || null);
    setCancelAction(() => options.onCancel || null);
    setVisible(true);
  }, []);

  const hideAlert = useCallback(() => {
    setVisible(false);
  }, []);

  const handleConfirm = useCallback(() => {
    setVisible(false);
    if (confirmAction) confirmAction();
  }, [confirmAction]);

  const handleCancel = useCallback(() => {
    setVisible(false);
    if (cancelAction) cancelAction();
  }, [cancelAction]);

  const value = useMemo(() => ({
    visible,
    message,
    showAlert,
    hideAlert,
    confirmText,
    cancelText,
    showCancel,
    onConfirm: handleConfirm,
    onCancel: handleCancel,
  }), [visible, message, showAlert, hideAlert, confirmText, cancelText, showCancel, handleConfirm, handleCancel]);

  return (
    <AlertContext.Provider value={value}>
      {children}
      <AlertModal
        visible={visible}
        message={message}
        onClose={hideAlert}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmText={confirmText}
        cancelText={cancelText}
        showCancel={showCancel}
      />
    </AlertContext.Provider>
  );
}

export function useAlert() {
  const context = useContext(AlertContext);
  if (!context) throw new Error('useAlert must be used within AlertProvider');
  return context;
}