import React, { useContext, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AuthContext } from '../context/AuthContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const ResetPassword = () => {

  const { backendUrl } = useContext(AuthContext);
  axios.defaults.withCredentials = true;

  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isEmailSent, setIsEmailSent] = useState('');
  const [otp, setOtp] = useState(0);
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);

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

  const sendResetEmail = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(backendUrl + '/api/auth/send-reset-otp', { email });
      data.success ? toast.success(data.message) : toast.error(data.message);
      data.success && setIsEmailSent(true);
    } catch (error) {
      toast.error(error.message)
    }
  }

  const handleSubmitOTP = (e) => {
    e.preventDefault();
    const otpArray = inputRef.current.map(e => e.value);
    setOtp(otpArray.join(''));
    setIsOtpSubmitted(true);
  }

  const handleNewPassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(backendUrl + '/api/auth/reset-password', {email, otp, newPassword });
      data.success ? toast.success(data.message) : toast.error(data.message);
      data.success && navigate('/login');
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-linear-to-br from-blue-200 to-purple-400'>

      <Link to='/'>
        <img src="./logo.png" alt="logo" className='absolute left-5 sm:left-20 top-5 w-28 sm:w-24 cursor-pointer' />
      </Link>

      {/* Email Input form */}
      {!isEmailSent &&
        <form onSubmit={sendResetEmail} className='bg-slate-900 p-8 rounded-lg shadow-lg w-98 text-sm'>
          <h1 className='text-white text-xl text-center font-semibold mb-4'>Reset Your Password</h1>
          <p className='text-indigo-300 text-center mb-6 '>Enter the registered email address</p>

          <div className='mb-4 flex item-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <img src={assets.mail_icon} alt="" />
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className='bg-tranparent w-full outline-none text-white'
              type="email"
              placeholder='Enter your email'
              required
            />
          </div>
          <button className='w-full py-3 bg-linear-to-r from-indigo-500 to bg-indigo-900 text-white rounded-full cursor-pointer'>Reset Password</button>
        </form>
      }

      {/* OTP Input Form */}

      {!isOtpSubmitted && isEmailSent &&
        <form onSubmit={handleSubmitOTP} className='bg-slate-900 p-8 rounded-lg shadow-lg w-98 text-sm'>
          <h1 className='text-white text-xl text-center font-semibold mb-4'>Reset Your Password</h1>
          <p className='text-indigo-300 text-center mb-6 '>Enter the 6-digit OTP sent in your email</p>


          <div className="flex justify-between mb-8" onPaste={handlePasteOtp}>
            {Array(6).fill(0).map((_, index) => (
              <input type="text" maxLength="1" key={index} className='w-12 h-12 bg-[#333A5C] text-center text-white rounded-md text-xl'
                ref={(e) => inputRef.current[index] = e}
                onInput={(e) => handleInput(e, index)}
                onKeyDown={(e) => handleBackspace(e, index)}
              />
            ))}
          </div>

          <button className='w-full py-3 bg-linear-to-r from-indigo-500 to bg-indigo-900 text-white rounded-full cursor-pointer'>Submit</button>
        </form>
      }

      {/* Enter New Password Form */}
      {isOtpSubmitted && isEmailSent &&
        <form onSubmit={handleNewPassword} className='bg-slate-900 p-8 rounded-lg shadow-lg w-98 text-sm'>
          <h1 className='text-white text-xl text-center font-semibold mb-4'>Reset Your Password</h1>
          <p className='text-indigo-300 text-center mb-6 '>Enter the new  password</p>

          <div className='mb-4 flex item-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <img src={assets.lock_icon} alt="" />
            <input
              onChange={(e) => setNewPassword(e.target.value)}
              value={newPassword}
              className='bg-tranparent w-full outline-none text-white'
              type="password"
              placeholder='Enter new password'
              required
            />
          </div>
          <button className='w-full py-3 bg-linear-to-r from-indigo-500 to bg-indigo-900 text-white rounded-full cursor-pointer'>Reset Password</button>
        </form>
      }

    </div>
  )
}

export default ResetPassword
