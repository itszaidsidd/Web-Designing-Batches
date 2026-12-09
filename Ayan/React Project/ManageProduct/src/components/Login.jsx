import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const Login = ({ user }) => {
  const navigate=useNavigate()
  const { register, handleSubmit, reset, formState: { errors }, } = useForm()

  const onSubmit = (data) => {

    //  console.log(data)
    //  console.log(user)

    if (user.find((u) => u.email == data.email && u.password == data.password)) {
      alert('successfully login')
      localStorage.setItem("username",data.email)
      navigate('/dashboard')
    } else {
      alert('Invalid username or password')
    }

    reset()
  }

  return (
    <div>
      <div className="form">
        <h1>Login</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input type="email" {...register("email")} placeholder='Enter username or email' />
          <input type="text" {...register("password")} placeholder='Enter Password' />
          <button>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
