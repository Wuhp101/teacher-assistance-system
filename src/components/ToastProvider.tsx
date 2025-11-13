import React, { createContext, useContext } from 'react'
import { SnackbarProvider, useSnackbar } from 'notistack'

const ToastActionsContext = createContext<any>(null)

function InnerProvider({ children }: any) {
  const { enqueueSnackbar } = useSnackbar()
  const value = {
    success: (msg: string) => enqueueSnackbar(msg, { variant: 'success' }),
    error: (msg: string) => enqueueSnackbar(msg, { variant: 'error' }),
    info: (msg: string) => enqueueSnackbar(msg, { variant: 'info' })
  }
  return <ToastActionsContext.Provider value={value}>{children}</ToastActionsContext.Provider>
}

export default function ToastProvider({ children }: any) {
  return (
    <SnackbarProvider maxSnack={3}>
      <InnerProvider>{children}</InnerProvider>
    </SnackbarProvider>
  )
}

export function useToast() {
  return useContext(ToastActionsContext)
}
