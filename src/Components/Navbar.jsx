import React from 'react'
import './Navbar.css'
function Navbar() {
    return (
        <div>
            <div className='box'>
                <h1 className='logo'>cinema</h1>
                <nav>

                    <ul className='movies'>
                        <li> Home</li>
                        <li>Movies</li>
                        <li>About</li>
                        <li>Contact us</li>
                    </ul>
                </nav>
            </div>
        </div>
    )
}

export default Navbar
