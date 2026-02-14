import React from 'react'
import { Rnd } from 'react-rnd'

const MacWindow = ({children,width="60vw",height="60vh",windowName,setWindowState}) => {
  return (
    <Rnd default={{
        width:width,
        height:height,
        x:300,
        y:200
    }}>
        <div className='bg-black rounded-2xl overflow-hidden text-[#b7b6b6f6] font-mono font-bold h-full flex flex-col' > 
            <div className='px-3 py-2 flex gap-6 items-center border-b-2 border-[#d4d1d1e3]' >                             
                <div className='flex gap-1' >
                    <div onClick={()=>setWindowState(state=>({...state,[windowName]:false}))} className='h-3 w-3 rounded-full bg-red-500 cursor-default'></div> 
                    <div className='h-3 w-3 rounded-full bg-yellow-500'></div>
                    <div className='h-3 w-3 rounded-full bg-green-500'></div>
                </div>
                <div>
                    <p>kovidchouhan-rsh$</p>
                </div>
            </div>
            <div className='flex-1 overflow-hidden mac-window-content'>
                <style>{`
                    .mac-window-content ::-webkit-scrollbar {
                        width: 8px;
                        height: 8px;
                    }
                    .mac-window-content ::-webkit-scrollbar-track {
                        background: transparent;
                    }
                    .mac-window-content ::-webkit-scrollbar-thumb {
                        background: #4b5563;
                        border-radius: 4px;
                    }
                    .mac-window-content ::-webkit-scrollbar-thumb:hover {
                        background: #6b7280;
                    }
                `}</style>
                {children}
            </div>
        </div>
    </Rnd>
  )
}

export default MacWindow