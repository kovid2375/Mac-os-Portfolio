import React from 'react'
import MacWindow from './MacWindow'
import githubData from '../assets/github.json'

const GitCard = ({ data = { id: 1, image: "", title: "", description: "", tags: [], repoLink: "", demoLink: "" } }) => {
    return <div className="grow basis-80 max-w-120 px-4 py-3 bg-[#1c1c1c] rounded-xl text-[rgb(245,245,245)] flex flex-col gap-4">

        <img className='w-full rounded-2xl' src={data.image} alt="" />
        <h1 className='text-2xl font-bold'>{data.title}</h1>
        <p className='opacity-0.7 text-sm/[1.3] tracking-[0.4rem]' >{data.description}</p>

        <div className="flex flex-wrap gap-3">
            {
                data.tags.map(tag => <p className='bg-[#353735] w-fit px-5 py-3 rounded-xl whitespace-nowrap' >{tag}</p>)
            }
        </div>

        <div className="flex gap-4">
            <a href={data.repoLink}>Repository</a>
            {data.demoLink && <a className='text-white'href={data.demoLink}>Demo link</a>}
        </div>
    </div>
}


const Github = ({ windowName, setWindowsState }) => {
    return (
        <MacWindow windowName={windowName} setWindowState={setWindowsState} >
            <div className="overflow-auto h-full p-4 flex flex-wrap gap-8 justify-center pb-40">
                {githubData.map(project => {
                    return <GitCard key={project.id} data={project} />
                })}
            </div>
        </MacWindow>
    )
}
export default Github