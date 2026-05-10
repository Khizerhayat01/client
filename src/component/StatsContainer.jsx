import React from 'react'
import styled from 'styled-components'
import { useLoaderData } from 'react-router-dom'
import customFetch from '../utilities/fetchData'
import State from '../pages/States'
import Chartcontainer from '../pages/Chartcontainer'

// ============================================================================
// STYLES
// ============================================================================

const StatsWrapper = styled.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`

// ============================================================================
// API FUNCTION
// ============================================================================

/**
 * Loader function for React Router
 * Fetches job statistics from the server
 */
export const loader = async () => {
  try {
    const response = await customFetch.get('/jobs/state')
    return response.data
  } catch (error) {
    console.error('Error fetching job statistics:', error.message)
    return { defaultState: {}, monthlyApplication: [] }
  }
}

// ============================================================================
// COMPONENT
// ============================================================================

/**
 * StatsContainer Component
 * Displays job statistics cards and monthly application charts
 */
const StatsContainer = () => {
  const { defaultState, monthlyApplication } = useLoaderData()

  return (
    <StatsWrapper>
      <State defaultState={defaultState} />
      {monthlyApplication?.length > 0 && (
        <Chartcontainer data={monthlyApplication} />
      )}
    </StatsWrapper>
  )
}

export default StatsContainer