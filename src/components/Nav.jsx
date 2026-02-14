import React from 'react'
import DateTime from './DateTime'

const Nav = () => {
  return (
    <nav className='w-full text-white font-mono px-3 py-2 bg-[#9e9e9e1e] backdrop-blur-[5px] flex justify-between'>
        <div className='flex gap-4'>
            <div>
                <img src="/navbar-icons/apple.svg" alt="" />
            </div>
            <div>
                <p>Kovid Chouhan</p>
            </div>
            <div>
                <p>File</p>
            </div>
            <div>
                <p>Window</p>
            </div>
            <div>
                <p>terminal</p>
            </div>
        </div>
        <div className='flex gap-2'>
            <div>
                <img src="/navbar-icons/wifi.svg" alt="" />
            </div>
            <div>
                <DateTime />
            </div>
        </div>
    </nav>
  )
}

export default Nav