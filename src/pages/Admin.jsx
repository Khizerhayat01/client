import { useLoaderData, redirect } from 'react-router-dom'
import customFetch from '../utilities/fetchData'
import Wrapper from '../wrappers/AdminPage'
import StatItem from '../component/StatItem'
import { FaSuitcaseRolling, FaUserTie } from 'react-icons/fa'

// ============================================================================
// API FUNCTION
// ============================================================================

/**
 * Loader function for React Router
 * Fetches admin data including users and job counts
 */
export const loader = async () => {
  try {
    const { data } = await customFetch.get('/user/admin/all-users')
    return data
  } catch (error) {
    console.error('Error fetching admin data:', error.message)
    // If unauthorized, redirect to dashboard
    return redirect('/dashboard')
  }
}

// ============================================================================
// COMPONENT
// ============================================================================

/**
 * Admin Component
 * Displays admin statistics and all registered users
 */
const Admin = () => {
  const { users = [], userCount = 0, jobCount = 0 } = useLoaderData() || {}

  return (
    <Wrapper>
      {/* Admin Statistics */}
      <div className='admin-stats'>
        <StatItem
          title='Current Users'
          count={userCount}
          color='#e9b949'
          bcg='#fcefc7'
          icon={<FaUserTie />}
        />
        <StatItem
          title='Current Jobs'
          count={jobCount}
          color='#647acb'
          bcg='#e0e8f9'
          icon={<FaSuitcaseRolling />}
        />
      </div>

      {/* All Users Section */}
      <div className='admin-users'>
        <h2>All Users</h2>

        {users && users.length > 0 ? (
          <ul className='users-list'>
            {users.map((user) => (
              <li key={user._id}>
                <span className='user-name'>{user.name}</span>
                <div className='user-info'>
                  <span className='user-email'>{user.email}</span>
                  <span className='user-role'>{user.role}</span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className='empty-users'>No users found</div>
        )}
      </div>
    </Wrapper>
  )
}

export default Admin