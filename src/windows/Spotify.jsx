import React from 'react'
import MacWindow from './MacWindow'

const Spotify = ({windowName,setWindowsState}) => {
  return (
    <MacWindow  width='50vw'  windowName={windowName} setWindowState={setWindowsState}>
        <div className='w-full h-full'>
            <iframe className='h-full w-full' data-testid="embed-iframe" style={{borderRadius:"12px"}} src="https://open.spotify.com/embed/playlist/37i9dQZF1EpmOvltwOnA1d?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        </div>
    </MacWindow>
  )
}

export default Spotify