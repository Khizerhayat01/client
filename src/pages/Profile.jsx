
import { Form, useNavigation, useOutletContext } from "react-router-dom"
import Wrapper from "../wrappers/DasbordPage"
import customFetch from "../utilities/fetchData"
import { toast } from "react-toastify"
import FLowRow from "../component/FLow-row"



export const action = async ({request}) => {
  const formData = await request.formData()
  try {
    await customFetch.patch('/user/update-profile', formData)
    toast.success('Profile updated successfully!')
  } catch (error) {
    console.log(error)
    toast.error('Failed to update profile.')
  }
}


const Profile = () =>  {

  const {user} = useOutletContext()
  console.log(user)
  const {name, lastName, email, location} = user

  const navigate = useNavigation()
  const submiting = navigate.state === 'submitting'


  return (
     <Wrapper>
      <Form method='post' className='form' encType='multipart/form-data'>
        <h4 className='form-title'>profile</h4>
        <div className='form-center'>
          <div className='form-row'>
            <label htmlFor='avatar' className='form-label'>
              Select an image file (max 0.5 MB)
            </label>
            <input
              type='file'
              id='avatar'
              name='avatar'
              className='form-input'
              accept='image/*'
            />
          </div>
          <FLowRow type='text' name='name' defaultValue={name} />
          <FLowRow
            type='text'
            name='lastName'
            labelText='last name'
            defaultValue={lastName}
          />
          <FLowRow type='email' name='email' defaultValue={email} />
          <FLowRow type='text' name='location' defaultValue={location} />
          <button type="submit" className='btn btn-block' disabled={submiting}>
           {submiting ? 'Updating...' : 'Update Profile'}
          </button>
        </div>
      </Form>
    </Wrapper>     
  )
}

export default Profile