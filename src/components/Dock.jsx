import React from 'react'

const Dock = ({windowsState,setWindowsState}) => {
  return (
    <footer className=' flex absolute bottom-4 left-[50%] translate-x-[-50%] bg-[rgba(63,63,63,0.47)] backdrop-blur-[5px] rounded-xl  '>
        <div onClick={()=>{setWindowsState(state=>({...state,github:true}))}} className=' p-2.5  flex justify-center items-center aspect-square hover:scale-[1.2] transition-transform duration-300 linear hover:translate-y-[-15%]'><img className='bg-black rounded-2xl p-[0.45rem]' src="/doc-icons/github.svg" alt="" /></div>
        <div onClick={()=>{setWindowsState(state=>({...state,note:true}))}} className=' p-2.5 flex justify-center items-center aspect-square hover:scale-[1.2] transition-transform duration-300 linear hover:translate-y-[-15%] '><img className='bg-[rgb(249,120,0)] p-[0.45rem] rounded-2xl' src="/doc-icons/note.svg" alt="" /></div>
        <div onClick={()=>{setWindowsState(state=>({...state,resume:true}))}} className=' p-2.5 flex justify-center items-center aspect-square hover:scale-[1.2] transition-transform duration-300 linear hover:translate-y-[-15%]'><img className='bg-red-500 p-[0.45rem] rounded-2xl' src="/doc-icons/pdf.svg" alt="" /></div>
        <div onClick={()=>{window.open("https://calendar.google.com/calendar/u/0/r","_blank")}}  className=' p-2.5 flex justify-center items-center aspect-square hover:scale-[1.2] transition-transform duration-300 linear hover:translate-y-[-15%]'><img className='bg-blue-500 p-[0.65rem] rounded-2xl' src="/doc-icons/calender.svg" alt="" /></div>
        <div onClick={()=>{setWindowsState(state=>({...state,spotify:true}))}} className=' p-2.5 flex justify-center items-center aspect-square hover:scale-[1.2] transition-transform duration-300 linear hover:translate-y-[-15%]'><img className='bg-green-400 p-[0.45rem] rounded-2xl' src="/doc-icons/spotify.svg" alt="" /></div>
        <div onClick={()=>{window.open("mailto:kovidchouhan2019@gmail.com")}}  className=' p-2.5 flex justify-center items-center aspect-square hover:scale-[1.2] transition-transform duration-300 linear hover:translate-y-[-15%]'><img className='bg-blue-800 p-[0.45rem] rounded-2xl' src="/doc-icons/mail.svg" alt="" /></div>
        <div onClick={()=>{window.open("https://www.linkedin.com/in/kovid-chouhan-cr7/")}} className=' p-2.5 flex justify-center items-center aspect-square hover:scale-[1.2] transition-transform duration-300 linear hover:translate-y-[-15%]'><img className='bg-purple-500 p-[0.45rem] rounded-2xl' src="/doc-icons/link.svg" alt="" /></div>
        <div onClick={()=>{setWindowsState(state=>({...state,cli:true}))}} className=' p-2.5 flex justify-center items-center aspect-square hover:scale-[1.2] transition-transform duration-300 linear hover:translate-y-[-15%]'><img className='bg-black p-[0.45rem] rounded-2xl' src="/doc-icons/cli.svg" alt="" /></div>
    </footer>
  )
}

export default Dock