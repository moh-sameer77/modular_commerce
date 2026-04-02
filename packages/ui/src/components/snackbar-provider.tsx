'use client';

import type { ReactNode } from 'react';
import { createContext, useCallback, useContext, useState } from 'react';

import { Alert, Slide, Snackbar, type SlideProps } from '@mui/material';
import CheckCircleOutlineRounded from '@mui/icons-material/CheckCircleOutlineRounded';
import ErrorOutlineRounded from '@mui/icons-material/ErrorOutlineRounded';
import InfoOutlined from '@mui/icons-material/InfoOutlined';

type SnackbarSeverity = 'error' | 'info' | 'success';

type SnackbarMessage = {
  id: number;
  message: string;
  severity: SnackbarSeverity;
};

type SnackbarContextValue = {
  showSnackbar: (message: string, severity?: SnackbarSeverity) => void;
};

const SnackbarContext = createContext<SnackbarContextValue>({
  showSnackbar: () => {},
});

export function useSnackbar() {
  return useContext(SnackbarContext);
}

function SlideTransition(props: any) {
  return <Slide {...props} direction="up" />;
}

const severityIcons: Record<SnackbarSeverity, ReactNode> = {
  error: <ErrorOutlineRounded fontSize="small" />,
  info: <InfoOutlined fontSize="small" />,
  success: <CheckCircleOutlineRounded fontSize="small" />,
};

let idCounter = 0;

export function SnackbarProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<SnackbarMessage | null>(null);
  const [open, setOpen] = useState(false);

  const showSnackbar = useCallback((message: string, severity: SnackbarSeverity = 'success') => {
    idCounter += 1;
    setCurrent({ id: idCounter, message, severity });
    setOpen(true);
  }, []);

  const handleClose = useCallback((_event?: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  }, []);

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      <Snackbar
        key={current?.id}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        autoHideDuration={4000}
        TransitionComponent={SlideTransition}
        TransitionProps={{ appear: true }}
        open={open}
        onClose={handleClose}
        sx={{
          zIndex: (theme) => theme.zIndex.snackbar + 200,
          '& .MuiSnackbar-root': {
            bottom: { xs: 80, sm: 24 },
            left: { xs: '16px !important', sm: 'auto' },
            right: { xs: '16px !important', sm: 'auto' },
            transform: { sm: 'translateX(-50%)' },
          }
        }}
      >
        <Alert
          icon={current ? severityIcons[current.severity] : undefined}
          onClose={handleClose}
          severity={current?.severity ?? 'success'}
          sx={{
            width: '100%',
            minWidth: 300,
            borderRadius: 3,
            boxShadow: '0 12px 40px rgba(0,0,0,0.14)',
            fontWeight: 600,
            alignItems: 'center',
          }}
          variant="filled"
        >
          {current?.message}
        </Alert>
      </Snackbar>
    </SnackbarContext.Provider>
  );
}
