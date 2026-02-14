import React, {  useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import MacWindow from './MacWindow'
import SyntaxHighLighter from 'react-syntax-highlighter'
import {atelierDuneDark} from 'react-syntax-highlighter/dist/esm/styles/hljs'




const Note = ({windowName,setWindowsState}) => {
    const [markdown, setMarkdown] = useState(null)
    useEffect(()=>{
        fetch("/note.txt").then(res=>res.text()).then(text=>setMarkdown(text))
    },[])
  return (
    <MacWindow windowName={windowName} setWindowState={setWindowsState}>
        <div className='p-4 overflow-auto h-full pb-40 text-xl'>
            {markdown ? <SyntaxHighLighter className='bg-transparent!' language='typescript'style={atelierDuneDark} >{markdown}</SyntaxHighLighter>:<p>Loading...</p>}
        </div>
    </MacWindow>
  )
}

export default Note