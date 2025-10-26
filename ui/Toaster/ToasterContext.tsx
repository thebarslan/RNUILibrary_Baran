import React, { createContext, useState, useContext, ReactNode } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { Toast } from './Toaster';

type ToastVariant = 'success' | 'error' | 'warning' | 'info';

type ToastItem = {
  id: string;
  message: string;
  variant: ToastVariant;
  duration?: number;
};

type ToasterContextType = {
  showToast: (message: string, variant?: ToastVariant, duration?: number) => void;
  success: (message: string, duration?: number) => void;
  error: (message: string, duration?: number) => void;
  warning: (message: string, duration?: number) => void;
  info: (message: string, duration?: number) => void;
};

const ToasterContext = createContext<ToasterContextType | undefined>(undefined);

export const ToasterProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = (message: string, variant: ToastVariant = 'info', duration = 3000) => {
    const id = Date.now().toString();
    const newToast: ToastItem = { id, message, variant, duration };

    setToasts((prev) => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const success = (message: string, duration = 3000) => {
    showToast(message, 'success', duration);
  };

  const error = (message: string, duration = 3000) => {
    showToast(message, 'error', duration);
  };

  const warning = (message: string, duration = 3000) => {
    showToast(message, 'warning', duration);
  };

  const info = (message: string, duration = 3000) => {
    showToast(message, 'info', duration);
  };

  return (
    <ToasterContext.Provider value={{ showToast, success, error, warning, info }}>
      {children}

      {/* Toast Container */}
      {toasts.length > 0 && (
        <SafeAreaView style={styles.container} pointerEvents="box-none">
          <View style={styles.toastContainer}>
            {toasts.map((toast) => (
              <Toast
                key={toast.id}
                id={toast.id}
                message={toast.message}
                variant={toast.variant}
                duration={toast.duration}
                onDismiss={removeToast}
              />
            ))}
          </View>
        </SafeAreaView>
      )}
    </ToasterContext.Provider>
  );
};

export const useToaster = (): ToasterContextType => {
  const context = useContext(ToasterContext);
  if (!context) {
    throw new Error('useToaster must be used within a ToasterProvider');
  }
  return context;
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    pointerEvents: 'box-none',
  },
  toastContainer: {
    paddingTop: 10,
    alignItems: 'center',
  },
});
