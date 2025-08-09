import React from 'react'

const Navbar = () => {
return (
    <nav className=' bg-blue-950 text-white'>
        <div className="myContainer  flex justify-between items-center px-4 h-11 py-5">
        <div className="logo font-bold">
            <span className='text-yellow-400'>&lt;Pa</span>
            ss-Stro
            <span className="text-yellow-400">ng/&gt;</span>
        </div>
        
        <div className="logo text-white flex items-center justify-center gap-2 p-4 bg-slate-800 rounded-full h-10 ring-white ring-1">
            <img className='invert py-2' width={25} src="./icons/github.svg" alt="Github" />
            <a className='font-bold' href="https://github.com/Ayanshaikh313">Github</a>
        </div>
        </div>
    </nav>
)
}

export default Navbar
