import React from 'react'
import { MdArrowBack, MdArrowForward } from 'react-icons/md'
import Wrapper from '../wrappers/pagination'
import { useAllJobsContext } from '../pages/Alljobs'
import { useLocation, useNavigate } from 'react-router-dom'

const Paginationbtn = () => {


  
    const {search, pathname} = useLocation()
    const navigate = useNavigate()
    console.log('Current location:', {search, pathname})

    const {data: {totalPages, currentPage}} = useAllJobsContext()
    console.log('Paginationbtn totalPages:', totalPages, 'currentPage:', currentPage)

    const pages = Array.from({length: totalPages}, (_, i) => i + 1)



    const handlePageChange = (page) => {
        console.log('Page change requested:', page)
        const searchParams = new URLSearchParams(search)
        searchParams.set('page', page)
        const newSearch = searchParams.toString()
        console.log('Navigating to:', {pathname, search: newSearch})
        navigate(`${pathname}?${newSearch}`)
    }

    const addPageButton = (page, index, activeClass) => {
        return page === '...' ? (
            <span key={`ellipsis-${index}`} className="ellipsis">
              ...
            </span>
          ) : (
            <button
              key={page}
              className={`page-number-btn ${activeClass ? 'active' : ''}`}
              onClick={() => handlePageChange(page)}
              title={`Go to page ${page}`}
            >
              {page}
            </button>
          )
    }

    const generatePageNumbers = () => {
        const pages = []
        const delta = 2 // number of pages to show around current page

        if (totalPages <= 7) {
            // Show all pages if total is small
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i)
            }
        } else {
            // Always show first page
            pages.push(1)

            // Calculate start and end for the range around current page
            let start = Math.max(2, currentPage - delta)
            let end = Math.min(totalPages - 1, currentPage + delta)

            // Add ellipsis if there's a gap after first page
            if (start > 2) {
                pages.push('...')
            }

            // Add the range
            for (let i = start; i <= end; i++) {
                pages.push(i)
            }

            // Add ellipsis if there's a gap before last page
            if (end < totalPages - 1) {
                pages.push('...')
            }

            // Always show last page
            if (totalPages > 1) {
                pages.push(totalPages)
            }
        }

        return pages
    }

    const pageNumbers = generatePageNumbers()



  return (
    <Wrapper>
      <div className="pagination-container">
        {/* Previous Button */}
        <button
          className="pagination-btn"
          disabled={currentPage === 1}
          title="Previous Page"
          onClick={() => handlePageChange(currentPage - 1)}
        >
          <MdArrowBack />
        </button>

        {/* Page Numbers */}
        {pageNumbers.map((page, index) => addPageButton(page, index, page === currentPage))}

        {/* Next Button */}
        <button
          className="pagination-btn"
          disabled={currentPage === totalPages}
          title="Next Page"
          onClick={() => handlePageChange(currentPage + 1)}
        >
          <MdArrowForward />
        </button>
      </div>
    </Wrapper>
  )
}

export default Paginationbtn