import { data, Form, Link, redirect, useNavigation } from "react-router-dom"
import Wrapper from "../wrappers/RegisterPage"
import Logo from "../component/Logo"
import FLowRow from "../component/FLow-row"
import customFetch from "../utilities/fetchData"
import { toast } from "react-toastify"

export const action = async ( {request} ) => {
 
      const formData = await request.formData()
  console.log('Form submitted', formData)
  const data = Object.fromEntries(formData)
  console.log('Form data object:', data)

  try {
    await customFetch.post('/auth/register', data)
    toast.success('Registration successful! Please login.')
    return redirect('/Login')
  } catch (error) {
    console.error('error:', error)
    toast.error('Registration failed. Please try again.')
    return error
  }
}


const Register = () =>  {

  const navigate = useNavigation()
  console.log('Navigate',navigate)
  const submiting = navigate.state === 'submitting'


  return (
    <Wrapper>
      <Form method="post" className="form">
        <Logo/>
        <FLowRow type="text" name="name" label="Name" defaultValue="" required/>
        <FLowRow type="text" name="lastName" label="Lastname" defaultValue="" required/>
        <FLowRow type="text" name="location" label="Location" defaultValue="" required/>
        <FLowRow type="email" name="email" label="Email" defaultValue="" required/>
        <FLowRow type="password" name="password" label="Password" defaultValue="" required/>
      <button type="submit" className="btn btn-block" disabled={submiting}>{submiting ? 'Submitting...' : 'Submit'}</button>
      <p>Already have an account? <Link to="/Login">Login</Link></p>
      </Form>
    </Wrapper>
  )
}

export default Register