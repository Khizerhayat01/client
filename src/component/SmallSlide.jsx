import React, { use } from 'react'
import Wrapper from '../wrappers/SmallSlider'
import { FaTimes } from 'react-icons/fa'
import Logo from './Logo'
import { links } from '../utilities/links'
import { NavLink } from 'react-router-dom'
import { useDashboardContext } from '../pages/Dashboard'
import Navlinks from './Navlinks'

const SmallSlide = () => {

  const {toggleSidebar, showSidebar } = useDashboardContext()

//   const { showSidebar } = toggleSidebar
//   const { setShowSidebar } = toggleSidebar

// const showSlider = () => {
//   setShowSidebar(prev => !prev)
// }


  return (
    <Wrapper>
        <div className={` ${showSidebar ? 'sidebar-container show-sidebar' : 'sidebar-container'}`}>
          <div className='content'>
            <button type='button' className='close-btn' onClick={toggleSidebar}>
              <FaTimes />
            </button>
            <header>
              <Logo/>
            </header>
            <div className='nav-links'>
             <Navlinks />
            </div>
          </div>

        </div>
    </Wrapper>
  )
}

export default SmallSlide