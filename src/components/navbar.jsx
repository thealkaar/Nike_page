import React from 'react'

const navbar = () => {
  return (
    <div className='nav'>
        <div>
            <img className="logo" src="https://i.pinimg.com/736x/8e/60/08/8e60085f984cd478f4d192e327af39b5.jpg" alt="logo" />
        </div>
        <div className='menus'>
            <h5>MENU</h5>
            <h5>LOCATION</h5>
            <h5>ABOUT</h5>
            <h5>CONTACT</h5>
        </div>
        <div>
          <button className='loginbtn'>Login</button>
        </div>
    </div>
  )
}
export default navbar;
