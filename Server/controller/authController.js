import userModel from "../model/userModel.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import transporter from "../config/nodeMailer.js";

export const userRegister = async (req, res) => {

    const { name, email, password } = req.body;

    if (!name, !email, !password) {
        return res.json({ success: false, message: "Missing Details" })
    }

    try {
        const existingUser = await userModel.findOne({ email })

        if (existingUser) {
            return res.json({ success: false, message: "Email already exist" })
        }

        const hashedpass = await bcrypt.hash(password, 10);

        const user = new userModel({ name, email, password: hashedpass });
        await user.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV || "production",
            sameSite: process.env.NODE_ENV || "production" ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        // Send regestraion confirmation email
        const sendMail = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: "Welcome to Ansh Auth — Your Account is Ready!",
            html: `
  <div style="font-family: Arial, sans-serif; background-color: #f4f4f7; padding: 40px;">
    <div style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">

      <!-- Header -->
      <div style="background: linear-gradient(135deg, #0066ff, #0033cc); padding: 20px; text-align: center; color: white;">
        <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" width="80" style="border-radius: 50%; margin-bottom: 15px;" />
        <h2 style="margin: 0;">Welcome to Ansh Auth!</h2>
        <p style="margin: 5px 0 0;">Glad to have you onboard</p>
      </div>

      <!-- Body -->
      <div style="padding: 30px;">
        <h3 style="font-weight: normal; color: #333;">Hello ${name},</h3>

        <p style="color: #555; line-height: 1.6; font-size: 15px;">
          Your account has been successfully created using the email:
          <strong>${email}</strong>.
        </p>

        <p style="color: #555; line-height: 1.6; font-size: 15px;">
          You can now log in and start exploring all features instantly.
        </p>

        <!-- Button -->
        <div style="text-align: center; margin: 35px 0;">
          <a href="https://yourwebsite.com/login"
            style="background: #0066ff; padding: 14px 28px; color: white; text-decoration: none; border-radius: 6px; font-size: 16px; display: inline-block;">
            Login to Your Account
          </a>
        </div>

        <p style="color: #777; font-size: 14px;">
          If you didn't create this account, please ignore this email or contact support immediately.
        </p>

        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 25px 0;" />

        <!-- Signature -->
        <p style="font-size: 14px; color: #333;">
          Regards, <br/>
          <strong>Ansh Maurya</strong><br/>
          Founder — Ansh Auth Project
        </p>
      </div>

      <!-- Footer -->
      <div style="background: #f0f0f0; padding: 18px; text-align: center; font-size: 12px; color: #666;">
        © 2025 Ansh Auth. All rights reserved.
      </div>
    </div>
  </div>
  `
        };

        await transporter.sendMail(sendMail)

        return res.json({ success: true })

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}


export const userlogin = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.json({ success: false, message: "email and password required" });
    }

    try {
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "email invalid" })
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ success: false, message: "invalid password" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV || "production",
            sameSite: process.env.NODE_ENV || "production" ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.json({ success: true, message: "Logged In Successfully" });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}


export const userlogout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV || "production",
            sameSite: process.env.NODE_ENV || "production" ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.json({ success: true, message: "logged out" })
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}

// Send verification otp to the user
export const verifyOTPEmail = async (req, res) => {
    try {
        // const {userId} = req.body;
        const userId = req.userId;

        const user = await userModel.findById(userId);

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        if (user.isAccountVerified) {
            return res.json({ success: false, message: "Account already verified" });
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.verifyOTP = otp;
        user.verifyOTPExpireAt = Date.now() + 24 * 60 * 60 * 1000;

        await user.save();

        const verifyMail = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Account verification OTP",
            html: `
              <h3>Account Verification</h3>
              <p>Your OTP is:</p>
              <h2>${otp}</h2>
              <p>This OTP is valid for 24 hours.</p>
            `
        };

        await transporter.sendMail(verifyMail);

        res.json({ success: true, message: "OTP sent successfully" });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};

// verify user using the email otp
export const verifyOTP = async (req, res) => {
    try {
        const { otp } = req.body;
        const userId = req.userId;

        if (!userId || !otp) {
            return res.json({ success: false, message: "Missing Details" });
        }

        const user = await userModel.findById(userId);

        if (!user) {
            return res.json({ success: false, message: "user not found" });
        }

        if (user.verifyOTP === "" || user.verifyOTP !== otp) {
            return res.json({ success: false, messgae: "OTP Invalid" });
        }

        if (user.verifyOTPExpireAt < Date.now()) {
            return res.json({ success: false, messgae: "OTP Expired" });
        }

        user.isAccountVerified = true;
        user.verifyOTP = "";
        user.verifyOTPExpireAt = 0;

        await user.save();

        return res.json({ success: true, message: "email verified successfully" });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }

}

// check if user is authenticated
export const isAuthenticated = async (req, res) => {
    try {
        return res.json({ success: true })
    } catch (error) {
        return res.json({ success: true, message: error.message })
    }
}

// send password reset otp
export const sendResetOTP = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.json({ success: false, message: "Email required" });
    }

    try {
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "user not exist" })
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.resetOTP = otp;
        user.resetOTPExpireAt = Date.now() + 15 * 60 * 1000;

        await user.save();

        const resetOTPEmail = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Password reset OTP",
            text: `Your reset password OTP is ${otp}. OTP Valid for 15 min. Use this OTP to reset your password.`
        }

        await transporter.sendMail(resetOTPEmail);

        return res.json({ success: true, message: "OTP sent to your email" })

    } catch (error) {
        return res.json({ success: true, message: error.message })
    }
}

// reset password
export const resetPassword = async (req, res) => {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
        return res.json({ success: false, message: "Email, otp, & new password is rquired" });
    }

    try {
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        if (user.resetOTP === "" || user.resetOTP !== otp) {
            return res.json({ success: true, message: "Invalid Otp" });
        }

        if (user.resetOTPExpireAt < Date.now()) {
            return res.json({ success: true, message: "OTP Expired" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetOTP = "";
        user.resetOTPExpireAt = 0;

        await user.save();

        return res.json({ success: true, message: "Password reset successfully" });

    } catch (error) {
        return res.json({ success: true, message: error.message })
    }
}