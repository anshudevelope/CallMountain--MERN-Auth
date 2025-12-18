import express from 'express';
import { isAuthenticated, resetPassword, sendResetOTP, userlogin, userlogout, userRegister, verifyOTP, verifyOTPEmail } from '../controller/authController.js';
import userAuth from '../middleware/userAuth.js';

const authRouter = express.Router();

authRouter.post('/register', userRegister);
authRouter.post('/login', userlogin);
authRouter.post('/logout', userlogout);
authRouter.post('/send-verify-otp', userAuth, verifyOTPEmail);
authRouter.post('/verify-account', userAuth, verifyOTP);
authRouter.get('/is-auth', userAuth, isAuthenticated);
authRouter.post('/send-reset-otp', sendResetOTP);
authRouter.post('/reset-password', resetPassword);


export default authRouter;