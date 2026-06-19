import React from 'react'

type Props = {
  children: React.ReactNode
}

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="flex h-screen w-full justify-center items-center bg-background">
      {children}
    </div>
  )
}

export default AuthLayout