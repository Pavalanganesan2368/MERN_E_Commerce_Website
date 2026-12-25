import User from "../model/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import redis from "../config/redis.js";

// This part of this to handle the generate the token for authentication of User

const generateToken = (userId) => {
  const accessToken = jwt.sign({ userId }, process.env.ACCESS_TOKEN, {
    expiresIn: "15m",
  });

  const refreshToken = jwt.sign({ userId }, process.env.REFRESH_TOKEN, {
    expiresIn: "7d",
  });

  return { accessToken, refreshToken };
};

const storeRefreshToken = async (userId, refreshToken) => {
  await redis.set(
    `Refresh_Token: ${userId}`,
    refreshToken,
    "EX",
    7 * 24 * 60 * 60,
  ); //7 Days
};

const setCookies = (res, accessToken, refreshToken) => {
  res.cookie("accessToken", accessToken, {
    httpOnly: true, //prevent XSS Attacks Prevent cross site scripting attack,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict", //Prevents CSRF Attack, Cross-site request forgery
    maxAge: 15 * 60 * 1000, //15 Minutes
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true, //prevent XSS Attacks Prevent cross site scripting attack,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict", //Prevents CSRF Attack, Cross-site request forgery
    maxAge: 7 * 24 * 60 * 60 * 1000, //7 Days
  });
};

export const signUpController = async (req, res) => {
  try {
    const { userName, userEmail, userPassword } = req.body;
    if (!userName || !userEmail || !userPassword)
      return res.status(400).json({ message: "All fields are required" });

    const userExists = await User.findOne({ userEmail });
    if (userExists)
      return res.status(400).json({ message: "User Already Exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userPassword, salt);
    const user = await User.create({
      userName,
      userEmail,
      userPassword: hashedPassword,
    });

    // Authenticate
    const { accessToken, refreshToken } = generateToken(user._id);
    await storeRefreshToken(user._id, refreshToken);

    setCookies(res, accessToken, refreshToken);

    res.status(201).json({
      _id: user._id,
      userName: user.userName,
      userEmail: user.userEmail,
      userRoles: user.role,
    });
  } catch (error) {
    res.status(500).json({ message: "Internet Server Error" });
    console.log("Error in signUpController : " + error.message);
  }
};

export const loginController = async (req, res) => {
  try {
    const { userEmail, userPassword } = req.body;
    if (!userEmail || !userPassword)
      return res.status(400).json({ message: "All Fields are required" });

    const user = await User.findOne({ userEmail });
    if (!user)
      return res.status(401).json({ message: "Invalid email or password" });

    const password = await bcrypt.compare(userPassword, user.userPassword);
    if (user && password) {
      console.log("STEP 1: Password verified");
      const { accessToken, refreshToken } = generateToken(user._id);
      console.log("STEP 2: Tokens generated");
      await storeRefreshToken(user._id, refreshToken);
      setCookies(res, accessToken, refreshToken);
      console.log("STEP 4: Cookies configured");

      console.log("STEP 5: Sending login response");
      res.json({
        _id: user._id,
        userName: user.userName,
        userEmail: user.userEmail,
        role: user.role,
      });
    } else {
      return res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    console.log(`Error in loginController : ${error.message}`);
    res.status(500).json({ message: "Internet Server Error" });
  }
};

export const logoutController = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
      const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN);
      await redis.del(`Refresh_Token: ${decoded.userId}`);
    }

    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");

    res.json({ message: "Logged Out Successfully!" });
  } catch (error) {
    console.log(`Error in logoutController : ${error.message}`);
    res.status(500).json({ message: "Internet Server Error" });
  }
};

export const getProfileController = async (req, res) => {
  try {
    res.json(req.user);
  } catch (error) {
    console.log(
      "Error in getProfileController in authController.js " + error.message,
    );
    return res.status(500).json({ message: "Internet Server Error" });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken)
      return res.status(401).json({ message: "No Token Provided" });

    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN);
    const storedToken = await redis.get(`Refresh_Token: ${decoded.userId}`);

    if (storedToken !== refreshToken)
      return res.status(401).json({ message: "Invalid Refresh Token" });

    const accessToken = jwt.sign(
      { userId: decoded.userId },
      process.env.ACCESS_TOKEN,
      {
        expiresIn: "15m",
      },
    );

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });

    res.status(200).json({ message: "Token Refresh Successfully." });
  } catch (error) {
    console.log(
      `Error in RefreshToken Controller in authController : ${error.message}`,
    );
    return res.status(500).json({ message: "Internet Server Error" });
  }
};
