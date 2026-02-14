import React, { useState, useEffect} from 'react'
import Dock from './components/Dock'
import Loader from './components/Loader'


import './App.css'
import Nav from './components/Nav'
import MacWindow from './windows/MacWindow'
import Github from './windows/GitHub'
import Note from './windows/Note'
import Resume from './windows/Resume'
import Spotify from './windows/Spotify'
import Cli from './windows/Cli'

const App = () => {
  const [windowsState, setWindowsState] = useState({
    github:false,
    note:false,
    resume:false,
    spotify:false,
    cli:false,
  })
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate a boot sequence duration
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      {isLoading ? <Loader /> :
    <main className='h-full w-full bg-[url(/wallpaper.jpg)] bg-no-repeat bg-cover bg-center overflow-hidden relative'>
      <Nav /> 
      <Dock windowsState={windowsState} setWindowsState={setWindowsState} />
     { windowsState.github && <Github windowName="github" setWindowsState={setWindowsState} />}
      { windowsState.note && <Note windowName="note" setWindowsState={setWindowsState} />}
      { windowsState.resume && <Resume windowName="resume" setWindowsState={setWindowsState} />}
      { windowsState.spotify && <Spotify windowName="spotify" setWindowsState={setWindowsState} />}
      { windowsState.cli && <Cli windowName="cli" setWindowsState={setWindowsState} />}
    </main>
      }
    </>
  )
}

export default App