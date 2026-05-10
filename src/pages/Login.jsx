import React, { useState } from 'react'
import Wrapper from '../wrappers/RegisterPage'
import FLowRow from '../component/FLow-row'
import Logo from '../component/Logo'
import { toast } from 'react-toastify'
import customFetch from '../utilities/fetchData'
import { Form, redirect, useActionData, useNavigate } from 'react-router-dom'

export  const loginAction = async ({request}) => {
  const form = await request.formData()
  const data = Object.fromEntries(form)

  const err = {msg: ''}
  if(data.password.length < 6){
    err.msg = 'Password must be at least 6 characters long'
     return err
  }

 

  try{
    await customFetch.post('/auth/login', data)
    toast.success('Login successful!')
    return redirect('/dashboard')
  } catch(error){
    console.error('Login error:', error)
    toast.error('Login failed. Please try again.')
    return { msg: error?.response?.data?.msg || 'Login failed. Please try again.' }
  }
}



const Login = () =>  {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: '', password: '' })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const demoLogin = async () => {
    const demoData = {
      email:'demo@jobposter.com',
      password:'123456'
    }
    try {
      await customFetch.post('/auth/login', demoData)
      toast.success('Demo login successful!')
      navigate('/dashboard')
    } catch (error) {
      console.error('Demo login error:', error)
      toast.error('Demo login failed. Please try again.')
    }
  }

  const err = useActionData()

  return (
    <Wrapper>
      
      <Form method='post' className='form'>
        <Logo/>
        <h4>Login</h4>
        {err?.msg && <p  style={{color: 'red'}}>{err.msg}</p>}
        <FLowRow type="email" name="email" label="Email" value={formData.email} onChange={handleInputChange} required/>
        <FLowRow type="password" name="password" label="Password" value={formData.password} onChange={handleInputChange} required/>
        <button type='submit' className='btn btn-block'>Login</button>
        <button type='button' className='btn btn-block' onClick={demoLogin}>Explore the App</button>
      </Form>
    </Wrapper>
  )
}

export default Login