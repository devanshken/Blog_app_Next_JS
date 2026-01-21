'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

export const Refresh = () => {
    const router = useRouter()
  return (
    <div>
        <button className='bg-amber-600 h-20 w-20' onClick={()=>router.refresh()}>Refresh</button></div>
  )
}

