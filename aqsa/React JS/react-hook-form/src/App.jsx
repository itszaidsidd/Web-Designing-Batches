import { useForm } from 'react-hook-form'
import './App.css'

function App() {

  const {
    register,
    handleSubmit,
    // formState: { errors },
  } = useForm()

  const abc=(data)=>{
    console.log(data.user)
    console.log(data.pass)
    // alert(data)
  }

  return (
    <>
      <form onSubmit={handleSubmit(abc)}>
        <input type="text" {...register("user")} placeholder='username' />
        <input type="text" {...register("pass")} placeholder='password' />
        <button>Submit</button>
      </form>
    </>
  )
}

export default App
