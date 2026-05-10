import React, { useState } from 'react'
import Wrapper from '../wrappers/Theme'
import { useDashboardContext } from '../pages/Dashboard'
import { BsFillSunFill, BsFillMoonFill } from 'react-icons/bs'

const ThemeToggle = () => {

    const {toggleDarkTheme, toggleTheme} = useDashboardContext()
    

  return (
    <div>
        <Wrapper onClick={toggleDarkTheme}>
            {toggleTheme ? (<BsFillSunFill  className='toggle-icon'/>) : (<BsFillMoonFill className='toggle-icon'/>)}
        </Wrapper>
    </div>
  )
}

export default ThemeToggle 