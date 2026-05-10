import React, { useMemo } from 'react'
import { useAllJobsContext } from '../pages/Alljobs'
import Wrapper from '../wrappers/jobsContainer'
import Job from './job'
import Paginationbtn from './Paginationbtn'

/**
 * Filters and sorts jobs based on search criteria
 * @param {Array} jobs - Array of job objects
 * @param {Object} searchValues - Search and filter values
 * @returns {Array} - Filtered and sorted jobs
 */
const filterAndSortJobs = (jobs, searchValues) => {
  const { search = '', jobStatus = 'all', jobType = 'all', sort = 'newest' } = searchValues

  let filteredJobs = [...jobs]

  // Filter by search term (position or company)
  if (search.trim()) {
    const searchLower = search.toLowerCase()
    filteredJobs = filteredJobs.filter(
      (job) =>
        (job.position || '').toLowerCase().includes(searchLower) ||
        (job.company || '').toLowerCase().includes(searchLower)
    )
  }

  // Filter by job status
  if (jobStatus !== 'all') {
    filteredJobs = filteredJobs.filter((job) => job.jobStatus === jobStatus)
  }

  // Filter by job type
  if (jobType !== 'all') {
    filteredJobs = filteredJobs.filter((job) => job.jobType === jobType)
  }

  // Sort jobs
  if (sort === 'newest') {
    filteredJobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  } else if (sort === 'oldest') {
    filteredJobs.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
  }

  return filteredJobs
}

/**
 * JobsContainer Component
 * Displays filtered and paginated jobs with loading and empty states
 */
const JobsContainer = () => {
  const { data, searchValues, isLoading, error } = useAllJobsContext()
  const { jobs: allJobs = [], totalJobs = 0 } = data || {}

  // Memoize filtered jobs to avoid unnecessary re-renders
  const filteredJobs = useMemo(
    () => filterAndSortJobs(Array.isArray(allJobs) ? allJobs : [], searchValues),
    [allJobs, searchValues]
  )

  // Loading state
  if (isLoading) {
    return (
      <Wrapper>
        <div className='loading-container'>
          <div className='loading'></div>
          <p>Loading jobs...</p>
        </div>
      </Wrapper>
    )
  }

  // Error state
  if (error) {
    return (
      <Wrapper>
        <div className='error-container'>
          <p className='error-message'>⚠️ {error}</p>
          <p className='error-hint'>Please try again or contact support if the problem persists.</p>
        </div>
      </Wrapper>
    )
  }

  // Empty state
  if (filteredJobs.length === 0) {
    return (
      <Wrapper>
        <div className='empty-state'>
          <h3>No jobs found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      </Wrapper>
    )
  }

  // Jobs display
  return (
    <Wrapper>
      <div className='jobs-header'>
        <p className='jobs-count'>
          Showing <strong>{filteredJobs.length}</strong> of <strong>{totalJobs}</strong> job
          {totalJobs !== 1 ? 's' : ''}
        </p>
      </div>

      <div className='jobs'>
        {filteredJobs.map((job) => (
          <Job key={job._id} {...job} />
        ))}
      </div>

      <Paginationbtn />
    </Wrapper>
  )
}

export default JobsContainer