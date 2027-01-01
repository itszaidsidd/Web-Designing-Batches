import React from 'react'
import { useState } from 'react'

const Add = () => {
    const [productid,setproductid]=useState("")
    const [productname,setname]=useState("")
    const [Price,setprice]=useState("")
    const [qty,setqty]=useState("")


    const handleSubmit=()=>{
        console.log(productid,productname,Price,qty)
    }
  return (
    <div>

      <main className='main-add'>
        <form>
            Product Id <input type='text' value={productid} onChange={()=>{setproductid(event.target.value)}}/>
            Name <input type="text" value={productname} onChange={()=>{setname(event.target.value)}}/>
            Price <input type="number" value={Price} onChange={()=>{setprice(event.target.value)}}/>
            Qty <input type="number" value={qty} onChange={()=>{setqty(event.target.value)}} />
            <button className='add-btn' onClick={handleSubmit}>Add</button>
        </form>
      </main>
    </div>
  )
}

export default Add
