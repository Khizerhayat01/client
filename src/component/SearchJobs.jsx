import React, { useCallback, useMemo } from 'react'
import { Form, useSubmit } from 'react-router-dom'
import { useAllJobsContext } from '../pages/Alljobs'
import FLowRow from './FLow-row'
import Wrapper from '../wrappers/DashboardForm'
import { JOBSTATUS, JOBTYPE, JOB_SORT_FIRST } from '../../../utilities/utilit'

// ============================================================================
// UTILITIES
// ============================================================================

/**
 * Safely convert object to array
 * @param {*} obj - Object to convert
 * @returns {Array} - Array of values or empty array
 */
const getArrayFromObject = (obj = {}) => {
  if (!obj || typeof obj !== 'object') {
    return []
  }
  return Array.isArray(obj) ? obj : Object.values(obj)
}

/**
 * Debounce function to delay form submissions
 * @param {Function} callback - Function to debounce
 * @param {number} delay - Delay in milliseconds (default: 500ms)
 * @returns {Function} - Debounced function
 */
const debounce = (callback, delay = 500) => {
  let timeoutId

  return (event) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      callback(event)
    }, delay)
  }
}

// ============================================================================
// COMPONENT
// ============================================================================

/**
 * SearchJobs Component
 * Provides search and filter UI for job listings
 */
const SearchJobs = () => {
  const { searchValues, setSearchValues } = useAllJobsContext()
  const { search = '', jobStatus = 'all', jobType = 'all', sort = 'newest', page = 1, limit = 10 } =
    searchValues || {}

  const submit = useSubmit()

  // Memoize filter options
  const jobStatusOptions = useMemo(
    () => ['all', ...getArrayFromObject(JOBSTATUS)],
    []
  )

  const jobTypeOptions = useMemo(
    () => ['all', ...getArrayFromObject(JOBTYPE)],
    []
  )

  const sortOptions = useMemo(
    () => getArrayFromObject(JOB_SORT_FIRST),
    []
  )

  /**
   * Handle search input change with debounce
   */
  const handleSearchChange = useCallback(
    (e) => {
      const value = e.target.value
      setSearchValues({ search: value, page: 1 })
    },
    [setSearchValues]
  )

  /**
   * Handle filter change with debounce
   */
  const handleFilterChange = useCallback(
    debounce((fieldName, value) => {
      setSearchValues({
        [fieldName]: value,
        page: 1, // Reset to first page when filter changes
      })
    }),
    [setSearchValues]
  )

  /**
   * Reset all search and filter values to defaults
   */
  const handleReset = useCallback(() => {
    setSearchValues({
      search: '',
      jobStatus: 'all',
      jobType: 'all',
      sort: 'newest',
      page: 1,
      limit: 10,
    })
  }, [setSearchValues])

  /**
   * Prevent default form submission
   */
  const handleFormSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <Wrapper>
      <Form className='form' onSubmit={handleFormSubmit}>
        <h5 className='form-title'>Search & Filter Jobs</h5>

        <div className='form-center'>
          {/* Search Input */}
          <FLowRow
            type='text'
            name='search'
            labelText='Search by Position or Company'
            value={search}
            onChange={handleSearchChange}
            placeholder='e.g., React Developer, Google'
            required={false}
          />

          {/* Job Status Filter */}
          <FLowRow
            labelText='Job Status'
            name='jobStatus'
            list={jobStatusOptions}
            value={jobStatus}
            onChange={(e) => handleFilterChange('jobStatus', e.target.value)}
          />

          {/* Job Type Filter */}
          <FLowRow
            labelText='Job Type'
            name='jobType'
            list={jobTypeOptions}
            value={jobType}
            onChange={(e) => handleFilterChange('jobType', e.target.value)}
          />

          {/* Sort */}
          <FLowRow
            name='sort'
            labelText='Sort By'
            value={sort}
            list={sortOptions}
            onChange={(e) => handleFilterChange('sort', e.target.value)}
          />

          {/* Reset Button */}
          <button
            type='button'
            className='btn form-btn delete-btn'
            onClick={handleReset}
            title='Clear all filters and search'
          >
            Reset Filters
          </button>
        </div>
      </Form>
    </Wrapper>
  )
}

export default SearchJobs