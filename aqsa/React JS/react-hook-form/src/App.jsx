import { useForm } from 'react-hook-form'
import './App.css'

function App() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()


  const abc = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 5000))
    console.log(data)
  }


  return (
    <>
      <form onSubmit={handleSubmit(abc)}>
        {isSubmitting && <span>Loding..........</span>}
        <input type="text" {...register("user", { required: "Username likho bhai" })} placeholder='username' />
        {errors.user && <span className='err'>{errors.user.message}</span>}
        <input type="text" {...register("pass", { required: "password likho bhai", minLength: { value: 3, message: "Minumum three charactor required" } })} placeholder='password' />
        {errors.pass && <span className='err'>{errors.pass.message}</span>}
        <button disabled={isSubmitting}>
          {
            isSubmitting ? "Submitting...." : "Submit"
          }
        </button>
      </form>
    </>
  ) 
}

export default App
