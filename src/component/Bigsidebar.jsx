import React from 'react'
import Wrapper from '../wrappers/BigSlider'
import Navlinks from './Navlinks'
import { useDashboardContext } from '../pages/Dashboard'
import Logo from './Logo'



const Bigsidebar = () =>  {

  const {showSidebar} = useDashboardContext()
  

  return (
   <Wrapper>
    <div className={showSidebar ? 'sidebar-container show-sidebar ' : 'sidebar-container'}>
      <div className='content'>
        <header>
          <Logo />
        </header>
        <Navlinks isBigSidebar />
      </div>
    </div>
   </Wrapper>
  )
}
// ``
export default Bigsidebar