import { toast } from "react-toastify"
import customFetch from "../utilities/fetchData"
import { Form, redirect, useNavigation, useOutlet, useOutletContext } from "react-router-dom"
import FLowRow from "../component/FLow-row"
import Wrapper from "../wrappers/DashboardForm"
import {JOBSTATUS} from '../../../utilities/utilit'
import { deleteAction } from "../component/deleteJob"


export const addJobAction = async ({request}) => {
  
  const form = await request.formData()
  const data = Object.fromEntries([
    ... new URLSearchParams(form).entries()
  ])

  
  try {
      await customFetch.post('/jobs', data)
      toast.success('Job added successfully')
      return redirect('/dashboard/all-jobs')
  } catch (error) {
      toast.error('Failed to add job')
  }
}

const Addjob = () => {

  const {user} = useOutletContext()
  const navigate = useNavigation()
  const submiting = navigate.state === 'submitting'

  return (
   
      <Wrapper >
           <Form className="form" method="post" onSubmit={addJobAction}>
        <h4 className="form-center">Add Job</h4>
        <div className="form-center">
          <FLowRow type='text' name='position' />
          <FLowRow type='text' name='company' />
          <FLowRow type='text' name='jobLocation' labelText='Job Location' defaultValue={user.location} />
          <div className="form-row">
        <label htmlFor="jobStatus" className="form-label" id="jobStatus">Job Status</label>
        <select name="jobStatus" className="form-select" id="jobStatus" required>
          <option value="">Select Job Status</option>
          {Object.values(JOBSTATUS).map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
         <button type='submit' className='btn form-btn btn-block' disabled={submiting}>Add Job</button>
        </div>
      </Form>

      

      </Wrapper>
  )
}

export default Addjob