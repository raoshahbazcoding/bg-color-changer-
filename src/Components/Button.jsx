import React from 'react'

const Button = ({value , bgcolor , textcolor}) => {
  return (
    < >
        
    <button className='text-2xl px-8 py-2 rounded ' style={{backgroundColor : bgcolor , color : textcolor}}>
        {value}
    </button>
    
    </>
  )
}

export default Button
    

