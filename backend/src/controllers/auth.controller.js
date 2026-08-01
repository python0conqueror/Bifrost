import { AuthService } from '../services/auth.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ENV } from '../config/env.js';

// Cookie Options for Refresh Token
const cookieOptions = {
  httpOnly: true,
  secure: ENV.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 Days
};

export const registerController = asyncHandler(async (req, res) => {
  const { name, email, password, role, department, phone } = req.body;
  const { user, tokens } = await AuthService.register({ name, email, password, role, department, phone });

  res.cookie('refreshToken', tokens.refreshToken, cookieOptions);
  return res.status(201).json(
    new ApiResponse(
      201,
      { user, accessToken: tokens.accessToken },
      'User account registered successfully.'
    )
  );
});

export const loginController = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, tokens } = await AuthService.login({ email, password });

  res.cookie('refreshToken', tokens.refreshToken, cookieOptions);
  return res.status(200).json(
    new ApiResponse(
      200,
      { user, accessToken: tokens.accessToken },
      'User authenticated successfully.'
    )
  );
});

export const logoutController = asyncHandler(async (req, res) => {
  res.clearCookie('refreshToken', cookieOptions);
  return res.status(200).json(new ApiResponse(200, null, 'User logged out successfully.'));
});

export const refreshTokenController = asyncHandler(async (req, res) => {
  const tokenFromCookie = req.cookies?.refreshToken;
  const tokenFromBody = req.body?.refreshToken;
  const token = tokenFromCookie || tokenFromBody;

  const { accessToken, refreshToken: newRefreshToken } = await AuthService.refreshToken(token);

  res.cookie('refreshToken', newRefreshToken, cookieOptions);
  return res.status(200).json(
    new ApiResponse(200, { accessToken }, 'Access token refreshed successfully.')
  );
});

export const forgotPasswordController = asyncHandler(async (req, res) => {
  const { email } = req.body;
  // Mock Password Reset Email Dispatch
  console.log(`[Mock Email Service]: Password reset link dispatched to ${email}`);
  return res.status(200).json(
    new ApiResponse(200, { email }, 'Password reset instructions sent to your email.')
  );
});

export const resetPasswordController = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body;
  console.log(`[Mock Auth]: Password reset completed for token: ${token.slice(0, 8)}...`);
  return res.status(200).json(
    new ApiResponse(200, null, 'Password reset successful. You may now login.')
  );
});

export const verifyEmailController = asyncHandler(async (req, res) => {
  const { token } = req.body;
  console.log(`[Mock Auth]: Email verification confirmed for token: ${token}`);
  return res.status(200).json(
    new ApiResponse(200, null, 'Email address verified successfully.')
  );
});

export const getMeController = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const user = await AuthService.getUserById(userId);
  return res.status(200).json(new ApiResponse(200, { user }, 'Current user profile retrieved.'));
});
