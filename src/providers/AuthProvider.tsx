'use client'
import { SessionProvider } from 'next-auth/react'
import React from 'react'

const AuthProver = ({ children }: { children: React.ReactNode }) => {
  return <SessionProvider>{children}</SessionProvider>
}

export default AuthProver
