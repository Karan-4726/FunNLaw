import React from 'react'

function Register() {
    return (
        <div className="register-page">
            <h2 className='register-title'>Register</h2>
            <form className='register-form'>
                <div className="form-info">
                    <input type='email' id='email' placeholder='Email' required/>
                    <input type='password' id='rpassword' placeholder='Password' />
                    <input type='password' id='cnf-password' placeholder='Confirm Password' />
                </div>
                <div className="form-btn">
                    <button type='submit' className='btn register-btn'>Register</button>
                </div>
                <div className="existing-user">
                    <a href='/login' className='login-link'>Already have an account?</a>
                </div>
            </form>
            <div className="google-signup">
                <button className='btn google-btn'>
                    <img src="../assets/google-icon.png" alt="Google Icon" className='google-icon' />
                    Sign up with Google
                </button>
            </div>
        </div>
    )
}

export default Register