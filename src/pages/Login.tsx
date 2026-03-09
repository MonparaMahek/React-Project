import React from 'react'
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../auth/loginauthSlice';
import '../styles/login.css';
import { useState } from 'react';

const Login = () => {
    const [isLoading, setIsLoading] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema: Yup.object({
            email: Yup.string().email('Please Enter a Valid Email').required('Required'),
            password: Yup.string().min(8).
                matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{8,}$/, { message: "Please create a stronger password" })
                .required('Required'),
            confirmPassword: Yup.string().oneOf([Yup.ref('password'), 'Password Must Match']).required('Required'),
        }),
        onSubmit: (values) => {
            const payload = {
                email: values.email,
                password: values.password
            }
            console.log(isLoading);
            setIsLoading(true);
            setTimeout(() => {
                dispatch(login(payload));
                navigate('/dashboard')
            }, 2000)
            // dispatch(login(payload));
            // navigate('/dashboard')
        }
    })
    return (
        <div>
            {isLoading ?
                (
                    <div className='loginsection'>
                        <h2>Loading...</h2>
                    </div>
                ) : (
                    <div className='loginformsection'>
                        <form onSubmit={formik.handleSubmit} className='loginform'>
                            <h1>Login Form</h1>
                            <label htmlFor='email'>Email:</label>
                            <input
                                id='email'
                                name='email'
                                type='text'
                                onChange={formik.handleChange}
                                value={formik.values.email}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.email && formik.errors.email ? <div className='error-message'>{formik.errors.email}</div> : null}
                            <label htmlFor='password'>Password:</label>
                            <input
                                id='password'
                                name='password'
                                type='password'
                                onChange={formik.handleChange}
                                value={formik.values.password}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.password && formik.errors.password ? <div className='error-message'>{formik.errors.password}</div> : null}
                            <label htmlFor='confirmPassword'>Confirm Password:</label>
                            <input
                                id='confirmPassword'
                                name='confirmPassword'
                                type='password'
                                onChange={formik.handleChange}
                                value={formik.values.confirmPassword}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.confirmPassword && formik.errors.confirmPassword ? <div className='error-message'>{formik.errors.confirmPassword}</div> : null}
                            <button type='submit'>Login</button>
                        </form>
                    </div>
                )}
        </div>
    )
}

export default Login