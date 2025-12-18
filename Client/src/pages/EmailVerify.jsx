import React, { useContext, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const EmailVerify = () => {

  axios.defaults.withCredentials = true;

  const { backendUrl, isLoggedIn, userData, getUserData } = useContext(AuthContext);

  const inputRef = React.useRef([]);
  const navigate = useNavigate();

  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRef.current.length - 1) {
      inputRef.current[index + 1].focus();
    }
  }

  const handleBackspace = (e, index) => {
    if (e.key === "Backspace" && e.target.value === '' && index > 0) {
      inputRef.current[index - 1].focus();
    }
  }

  const handlePasteOtp = (e) => {
    const paste = e.clipboardData.getData('text');
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if (inputRef.current[index]) {
        inputRef.current[index].value = char;
      }
    })
  }

  const verifyOTPHandler = async (e) => {
    try {
      e.preventDefault();
      const otpArray = inputRef.current.map(e => e.value);
      const otp = otpArray.join('');

      const { data } = await axios.post(backendUrl + '/api/auth/verify-account', { otp });

      if (data.success) {
        toast.success(data.message);
        getUserData();
        navigate('/');
      }else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log("error in verify otp", error.message);
    }
  }

  useEffect(() => {
    isLoggedIn && userData && userData.isAccountVerified && navigate('/')
  }, [isLoggedIn, userData])


  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-linear-to-br from-blue-200 to-purple-400'>

      <Link to='/'>
        <img src="./logo.png" alt="logo" className='absolute left-5 sm:left-20 top-5 w-28 sm:w-24 cursor-pointer' />
      </Link>

      <form onSubmit={verifyOTPHandler} className='bg-slate-900 p-8 rounded-lg shadow-lg w-98 text-sm'>
        <h1 className='text-white text-xl text-center font-semibold mb-4'>Verify Your Account</h1>
        <p className='text-indigo-300 text-center mb-6 '>Enter the 6-digit OTP send in your email</p>
        
        <div className="flex justify-between mb-8" onPaste={handlePasteOtp}>
          {Array(6).fill(0).map((_, index) => (
            <input type="text" maxLength="1" key={index} className='w-12 h-12 bg-[#333A5C] text-center text-white rounded-md text-xl'
              ref={(e) => inputRef.current[index] = e}
              onInput={(e) => handleInput(e, index)}
              onKeyDown={(e) => handleBackspace(e, index)}
            />
          ))}
        </div>

        <button onSubmit={verifyOTPHandler} className='w-full py-3 bg-linear-to-r from-indigo-500 to bg-indigo-900 text-white rounded-full cursor-pointer'>Verify Email</button>
      </form>
    </div>
  )
}

export default EmailVerify
