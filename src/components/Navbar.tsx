import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { logout } from '../auth/loginauthSlice'
import { useDispatch } from 'react-redux'
import '../styles/navbar.css'

const Navbar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    }
    return (
        <div className='navbar'>
            <ul>
                <NavLink to='/dashboard'><li>Dashbord</li></NavLink>
                <NavLink to='/about'><li>About</li></NavLink>
                <NavLink to='/project'><li>Project</li></NavLink>
            </ul>
            <button onClick={handleLogout}>Logout</button>
        </div>
    )
}

export default Navbar