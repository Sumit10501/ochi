import React from 'react'

function Cards() {
  return (
    <div className='w-full h-screen bg-zinc-900 flex items-center gap-5 px-20'>
        <div className='cardcontainer h-[60vh] w-1/2'>
            <div className='card relative rounded-xl w-full h-full flex justify-center items-center bg-[#004D43]'>
                <img className='w-32' src='https://ochi.design/wp-content/uploads/2022/04/logo001.svg'/>
                <button className='absolute px-5 py-1 border-2 left-10 bottom-10 rounded-full uppercase'>&copy;2019-2026</button>
            </div>
        </div>
        <div className='cardcontainer h-[60vh] w-1/2 flex gap-5'>
            <div className='card relative rounded-xl w-1/2 h-full flex items-center justify-center bg-zinc-700'>
                <img className='w-32' src='https://ochi.design/wp-content/uploads/2022/04/logo002.svg'/>
                <button className='absolute px-5 py-1 border-2 left-10 bottom-10 rounded-full uppercase'>Rating 5.0 on clutch</button>
            </div>
            <div className='card relative rounded-xl w-1/2 h-full flex items-center justify-center bg-zinc-700'>
                <img className='w-32' src='	https://ochi.design/wp-content/uploads/2022/04/logo003.png'/>
                <button className='absolute px-5 py-1 border-2 left-10 bottom-10 rounded-full uppercase'>Business bootcamp alumni</button>
            </div>

        </div>
    </div>
  )
}

export default Cards