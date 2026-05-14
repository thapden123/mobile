import { useState, useCallback } from 'react';

export function useAlert() {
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

  return {
    visible,
    message,
    showAlert,
    hideAlert,
    confirmText,
    cancelText,
    showCancel,
    onConfirm: handleConfirm,
    onCancel: handleCancel,
  };
}