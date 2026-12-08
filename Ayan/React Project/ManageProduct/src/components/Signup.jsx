import React from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

const Signup = () => {
    const [user,setUser]=useState([])
    const {register, handleSubmit, reset,formState: { errors }, } = useForm()

    const onSubmit=(data)=>{
        setUser([...user,data])
        localStorage.setItem("users", JSON.stringify(user))
        console.log(user)
        reset()
        // reset({name:"",email:"zaid@gmail.com"})
    }

  return (
    <div>
        <div className="form">
            <h1>Register</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input type="text" {...register("name")} placeholder='Enter full name'  />
                <input type="email" {...register("email")} placeholder='Enter email id'  />
                <input type="text" {...register("password")} placeholder='Enter Password'  />
                <button>Submit</button>
            </form>
        </div>
    </div>
  )
}

export default Signup
