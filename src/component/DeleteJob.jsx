import React from 'react'
import customFetch from '../utilities/fetchData'
import { redirect } from 'react-router-dom'


export const deleteAction = async ({params}) => {
    try {
        const { id } = params
        
        // Make DELETE request to backend
        const response = await customFetch.delete(`/jobs/${id}`)
        
        console.log('Job deleted:', response.data)
        
        // Redirect to all jobs page after successful deletion
        return redirect('/dashboard/all-jobs?refresh=' + Date.now())
    } catch (error) {
        console.error('Error deleting job:', error)
        
        // Handle error - you can throw an error that will be caught by error boundary
        if (error.response?.status === 404) {
            throw new Error('Job not found')
        }
        
        throw new Error(error.response?.data?.message || 'Failed to delete job')
    }
}

function Deletejob() {
  return (
    <div>
        Deleting job...
    </div>
  )
}

export default Deletejob