import React, { useState } from 'react'
import Wrapper from '../wrappers/LogoutWrapper'
import { useDashboardContext } from '../pages/Dashboard'
import { FaCaretDown, FaUserCircle } from 'react-icons/fa'

const LogoutContainer = () => {

    const [logOut, setLogout] = useState(false)
    const {user, userLogout} = useDashboardContext()


  return (
    <Wrapper>
        <button type='button' onClick={() => setLogout(!logOut)} className='btn logout-btn'> 
            <FaUserCircle/>
            {user?.avatar ? <img src={user.avatar} alt={user.name} className='avatar' /> : null}
        {user?.name}
        <FaCaretDown />
        </button>
        <div className={logOut ? 'show-dropdown dropdown' : 'dropdown'}>
            <button type='button' onClick={userLogout} className='dropdown-btn btn'>Logout</button>
        </div>

     
    </Wrapper>
  )
}

export default LogoutContainer