import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import {
  Dashboard,
  Register,
  Login,
  Error,
  Profile,
  Landing,
  EditJobs,
  Addjob,
  DeleteJob,
  Admin,
  HomeLayout,
} from './pages'
import Alljobs, { fetchJobsData as allJobsLoader } from './pages/Alljobs'
import { action as registerAction } from './pages/Register'
import { loginAction } from './pages/Login'
import { loader as dashboardLoader } from './pages/Dashboard'
import { addJobAction } from './pages/Addjob'
import { EditAction as ActionEdit } from './pages/EditJobs'
import { loader as editloader } from './pages/EditJobs'
import { deleteAction as action } from './component/deleteJob'
import { loader as adminLoader } from './pages/Admin'
import { action as updatedUserAction } from './pages/Profile'
import StatsContainer, { loader as statsLoader } from './component/StatsContainer'
import { currentTheme } from './utilities/theme'

currentTheme();

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomeLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Landing />
      },
       {
    path: 'dashboard',
    element: <Dashboard />,
    loader: dashboardLoader,
    children: [
      {
        index: true,
        element: <Addjob />,
        action: addJobAction
      },
      {
        path: 'all-jobs',
        element: <Alljobs />,
        loader: allJobsLoader
      },
      {
        path: 'admin',
        element: <Admin />,
        loader: adminLoader
      },
      {
        path: 'edit-job/:id',
        element: <EditJobs />,
        action: ActionEdit,
        loader: editloader
      },
      {
        path: 'delete-job/:id',
        element: <DeleteJob />,
        action: action
      },
      {
        path: 'stats',
        element: <StatsContainer />,
        loader: statsLoader
      },
      {
        path: 'profile',
        element: <Profile />,
        action: updatedUserAction
      }
    ]  },
  {
    path: 'register',
    element: <Register />,
    action: registerAction
  },
  {
    path: 'login',
    element: <Login />,
    action: loginAction
  }
    ]
  },
 



])


function App() {

  return (
    <>
    <RouterProvider router={router} />
    
    </>
  )
}

export default App
