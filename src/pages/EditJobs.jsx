import React from 'react'
import customFetch from '../utilities/fetchData'
import { toast } from 'react-toastify'
import { Form, redirect, useLoaderData, useNavigate, useParams } from 'react-router-dom'
import { JOBSTATUS } from '../../../utilities/utilit'
import Wrapper from '../wrappers/DashboardForm'
import FLowRow from '../component/FLow-row'



export const loader = async ({params}) => {
  console.log('Loader params:', params);
  const id = params.id;
  if (!id) return redirect('/dashboard/all-jobs');

  try {
    console.log('calling', `/jobs/${id}`);
    const { data } = await customFetch.get(`/jobs/${id}`);
    console.log('got data', data);
    return { job: data };            // make sure you return {job:…} if you destruct later
  } catch (err) {
    console.error('fetch error', err.response?.data || err.message);
    // handle 400/404/401 appropriately
    return redirect('/dashboard/all-jobs');
  }
  // console.log('Loader params:', params) 
  // try {
  //   const {data} = await customFetch.get(`/jobs/${params.id}`)  
  //   return data
  // } catch (error) {
  //   console.error('error:', error)
  //   toast.error('Registration failed. Please try again.')
  //   return redirect('/dashboard/all-jobs')
  // }
}

export const EditAction = async ({request, params}) => {
  const form = await request.formData()
  const data = Object.fromEntries(form)

 try {
    await customFetch.patch(`/jobs/${params.id}`, data)
    toast.success('Job updated successfully!')
    return redirect('/dashboard/all-jobs')
  } catch (error) {
    console.error('error:', error)
    toast.error('Job update failed. Please try again.')
    return error
  }

}



const EditJobs = () => {

  const navigate = useNavigate()
  const submitting = navigate.state === 'submitting'


  const {job} = useLoaderData()
  console.log('Loaded job data:', job)

  const params = useParams()
  console.log('Component params:', params)

  return (
     <Wrapper >
           <Form className="form" method="post" onSubmit={EditAction}>
        <h4 className="form-center">Edit Job</h4>
        <div className="form-center">
          <FLowRow type='text' name='position' defaultValue={job.position} />
          <FLowRow type='text' name='company' defaultValue={job.company} />
          <FLowRow type='text' name='jobLocation' labelText='Job Location' defaultValue={job.jobLocation} />
          <div className="form-row">
        <label htmlFor="jobsStatus" className="form-label" id="jobsStatus">Job Status</label>
        <select name="jobstatus" className="form-select" id="jobstatus" defaultValue={job.jobstatus}>{Object.values(JOBSTATUS).map((item) => <option key={item} value={item}>{item}</option>)}</select>
      </div>
         <button type='submit' className='btn form-btn btn-block' disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</button>
        </div>

      </Form>

      

      </Wrapper>
  )
}

export default EditJobs