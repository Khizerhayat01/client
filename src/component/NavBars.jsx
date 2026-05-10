import Logo from './Logo'
import Wrapper from '../wrappers/NavBar'
import { useDashboardContext } from '../pages/Dashboard'
import LogoutContainer from './LogoutContainer'
import ThemeToggle from './ThemeToggle'
import { FaAlignRight } from 'react-icons/fa'

const NavBars = ({isOpen}) => {

    const {toggleSidebar} = useDashboardContext();
   

  return (
    <Wrapper>
        <div className='nav-center'>
            <button type='button' className='toggle-btn' onClick={toggleSidebar}>
                {<FaAlignRight />}
            </button>
            <div>
                <Logo className='logo'/>
            </div>
            <div  className='btn-container'>
                <ThemeToggle />
                <LogoutContainer  />
            </div>

        </div>
    </Wrapper>
  )
}

export default NavBars