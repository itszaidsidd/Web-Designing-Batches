import React from 'react'
import { useForm } from 'react-hook-form'

const Login = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

  return (
    <div>
      <h1>Login</h1>
      
    </div>
  )
}

export default Login
