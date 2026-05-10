import { Outlet, redirect, useLoaderData, useNavigate } from "react-router-dom"
import Wrapper from "../wrappers/DasbordPage"
import Bigsidebar from "../component/Bigsidebar"
import SmallSlide from "../component/SmallSlide"
import NavBars from "../component/NavBars"
import { createContext, useContext, useState } from "react"
import { currentTheme } from "../utilities/theme"
import customFetch from "../utilities/fetchData"
import { toast } from "react-toastify"


export const loader = async () => {
  try {
    const {data} = await customFetch('/user/current-user')
    return data
  }
catch (error) {
  return redirect('/')
} 
}



export const useDashboardLayout = createContext()




const Dashboard = ({savedTheme}) => {

  const navigate = useNavigate()
  const {user} = useLoaderData();// ✅ check if loader is called and data is received
  const [showSidebar, setShowSidebar] = useState(false)
  const [toggleTheme, setToggleTheme] = useState(currentTheme())

  

  const toggleDarkTheme = () => {
    const newDarkTheme = !toggleTheme
    setToggleTheme(newDarkTheme)
    document.body.classList.toggle('dark-theme', newDarkTheme)
    localStorage.setItem('dark-theme', newDarkTheme)
    
  }

  const userLogout = async () => {
    try {
      const {data} = await customFetch.get('/auth/logout')
      toast.success('logout successful!')
      navigate('/')
    } catch (error) {
      toast.error(error?.response?.data?.msg || 'Logout failed. Please try again.')
    }
  }
  

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar)
  }

  return (
    <useDashboardLayout.Provider value={{
      user,
      showSidebar,
      setShowSidebar,
      toggleSidebar,
      toggleDarkTheme,
      setToggleTheme,
      toggleTheme,
      userLogout
    }}>

    <Wrapper>
      <main className="dashboard">
        <div>
           <Bigsidebar />
          <SmallSlide /> 
        </div>

        <div>
          <NavBars isOpen/>
          <div>
          <Outlet context={{user}} />
          </div>
        </div>
      </main>
    </Wrapper>
    </useDashboardLayout.Provider>
  )
}
export const useDashboardContext = () => useContext(useDashboardLayout);

export default Dashboard