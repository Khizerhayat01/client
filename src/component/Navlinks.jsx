import React from 'react'
import { links } from '../utilities/links'
import { useDashboardContext } from '../pages/Dashboard'
import { NavLink } from 'react-router-dom'


const Navlinks = ({isBigSidebar}) => {

const {toggleSidebar, user} = useDashboardContext()

  return (
    <div className='nav-links'>
         {links.map(link => {
                const {text, path, icon} = link
                // Hide admin link if user is not admin
                if (text === 'admin' && user.role !== 'admin') {
                  return null;
                }
                return (
                  <NavLink to={path} key={text} className='nav-link' onClick={isBigSidebar ? null : toggleSidebar}>
                    <span className='icon'>{icon}</span>
                    {text}
                  </NavLink> 
                )
              })}
    </div>
  )
}

export default Navlinks