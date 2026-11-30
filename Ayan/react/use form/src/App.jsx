import { use, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { useForm } from 'react-hook-form'

function App() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const lubna = (data) => {
   if(data.username=="lubna"&&data.password=="ayan")
   {
    alert("welcome")
   }
   else{
    alert("something is wrong")
   }

  }


  return (
    <>
      <form onSubmit={handleSubmit(lubna)}>
        <h2>Enter user Name </h2>
        <input type="text" placeholder='username' {...register("username", { required: "password is requird" })} />
        <br />
        {errors.username && <span>{errors.username.message}</span>}
        <h2>Enter password</h2>
        <input type="password" placeholder='password' {...register("password")} />
        <br />
        <button>Submit</button>
      </form>
    </>
  )
}

export default App
