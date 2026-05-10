import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import customFetch from '../utilities/fetchData'
import JobsContainer from '../component/JobsContainer'
import SearchJobs from '../component/SearchJobs'
import { useSearchParams } from 'react-router-dom'

// ============================================================================
// CONSTANTS
// ============================================================================

const DEFAULT_LIMIT = 10
const DEFAULT_JOBS_STATE = {
  jobs: [],
  totalJobs: 0,
  totalPages: 0,
  currentPage: 1,
}

const DEFAULT_SEARCH_VALUES = {
  search: '',
  jobStatus: 'all',
  jobType: 'all',
  sort: 'newest',
  page: 1,
  limit: DEFAULT_LIMIT,
}

// ============================================================================
// CONTEXT
// ============================================================================

const AllJobsContext = createContext()

// ============================================================================
// API FUNCTION
// ============================================================================

/**
 * Fetch jobs from the server based on search parameters
 * @param {Object} params - Search parameters (search, jobStatus, jobType, sort, page, limit)
 * @returns {Promise<Object>} - Jobs data and search values
 */
export const fetchJobsData = async (params = {}) => {
  try {
    const response = await customFetch.get('/jobs', { params })
    
    return {
      data: response.data || DEFAULT_JOBS_STATE,
      searchValues: params,
      error: null,
    }
  } catch (error) {
    console.error('Error fetching jobs:', error.message)
    
    return {
      data: DEFAULT_JOBS_STATE,
      searchValues: params,
      error: error.message || 'Failed to fetch jobs',
    }
  }
}

// ============================================================================
// COMPONENT
// ============================================================================

/**
 * Alljobs Component
 * Manages job listing with search, filter, and pagination functionality
 */
const Alljobs = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [jobsData, setJobsData] = useState(DEFAULT_JOBS_STATE)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  // Initialize search values from URL params or use defaults
  const searchValues = {
    search: searchParams.get('search') || DEFAULT_SEARCH_VALUES.search,
    jobStatus: searchParams.get('jobStatus') || DEFAULT_SEARCH_VALUES.jobStatus,
    jobType: searchParams.get('jobType') || DEFAULT_SEARCH_VALUES.jobType,
    sort: searchParams.get('sort') || DEFAULT_SEARCH_VALUES.sort,
    page: parseInt(searchParams.get('page')) || DEFAULT_SEARCH_VALUES.page,
    limit: parseInt(searchParams.get('limit')) || DEFAULT_SEARCH_VALUES.limit,
  }

  const { search, jobStatus, jobType, sort, page, limit } = searchValues

  /**
   * Update search values and URL params
   */
  const setSearchValues = useCallback((newValues) => {
    const updatedValues = {
      search: newValues.search !== undefined ? newValues.search : search,
      jobStatus: newValues.jobStatus !== undefined ? newValues.jobStatus : jobStatus,
      jobType: newValues.jobType !== undefined ? newValues.jobType : jobType,
      sort: newValues.sort !== undefined ? newValues.sort : sort,
      page: newValues.page !== undefined ? newValues.page : page,
      limit: newValues.limit !== undefined ? newValues.limit : limit,
    }
    setSearchParams(updatedValues)
  }, [search, jobStatus, jobType, sort, page, limit, setSearchParams])

  /**
   * Fetch jobs whenever search parameters change
   */
  useEffect(() => {
    const loadJobs = async () => {
      setIsLoading(true)
      setError(null)

      const result = await fetchJobsData({
        search,
        jobStatus,
        jobType,
        sort,
        page,
        limit,
      })

      setJobsData(result.data)
      if (result.error) {
        setError(result.error)
      }
      setIsLoading(false)
    }

    loadJobs()
  }, [search, jobStatus, jobType, sort, page, limit])

  // Context value
  const contextValue = {
    data: jobsData,
    searchValues,
    setSearchValues,
    isLoading,
    error,
  }

  return (
    <AllJobsContext.Provider value={contextValue}>
      <SearchJobs />
      <JobsContainer />
    </AllJobsContext.Provider>
  )
}

// ============================================================================
// CUSTOM HOOK
// ============================================================================

/**
 * Custom hook to use the All Jobs context
 * @returns {Object} - Context value with data, searchValues, setSearchValues, isLoading, error
 */
export const useAllJobsContext = () => {
  const context = useContext(AllJobsContext)
  
  if (!context) {
    throw new Error('useAllJobsContext must be used within Alljobs component')
  }
  
  return context
}

export default Alljobs
