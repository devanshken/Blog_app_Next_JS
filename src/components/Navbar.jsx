import Link from 'next/link';
import React from 'react'
import HelloGit from './HelloGit';

const Navbar = () => {
  return (
    <div className='flex justify-between p-2 bg-green-500 rounded h-15 items-center'>
        <div className='p-4 text-3xl'><p>NavBar</p></div>
        <div className='flex gap-4 p-4'>
            <Link href='/'>Home</Link><span>|{' '}</span>
            <Link href='/blog'>Blog</Link>
        </div>
        <HelloGit/>
    </div>
  )
}

export default Navbar;