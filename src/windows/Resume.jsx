import React from 'react'
import MacWindow from './MacWindow'

const Resume = ({windowName,setWindowsState}) => {
  return (
    <MacWindow windowName={windowName} setWindowState={setWindowsState}>
        <div className='h-full overflow-auto '>
            <iframe className='w-full h-full' src="/resume.pdf" frameborder="0"></iframe>
        </div>
    </MacWindow>
  )
}

export default Resume