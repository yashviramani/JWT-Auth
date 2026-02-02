import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user";
import { PRIVATE_KEY, PUBLIC_KEY } from "../keys/keys";
import RefreshToken from "../models/refreshtoken";
import BlacklistToken from "../models/blacklisttoken";

// REGISTER for user
export const register = async (req: Request, res: Response) => {
  const { Name, Pass, Email, Description, role } = req.body;

  const hashedPassword = await bcrypt.hash(Pass, 10);

  await User.create({
   Name,
  Email,
  Pass: hashedPassword,
  Description,
  role: 'user',
  isActive: true
  });

  res.status(201).json({ message: "User registered" });
};

// REGISTER for admin
 export const registerAdmin = async (req: Request, res: Response) => {
  const { Name, Pass, Email, Description } = req.body; 
  const hashedPassword = await bcrypt.hash(Pass, 10);
  await User.create({
    Name,
    Email,
    Pass: hashedPassword,
    Description,
    role: 'admin',
    isActive: true
  });
  res.status(201).json({ message: "Admin user registered" });
}; 

// LOGIN
export const login = async (req: Request, res: Response) => {
  const { Email, Pass } = req.body;

  const user = await User.findOne({ Email });
  if (!user) return res.status(400).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(Pass, user.Pass);
  if (!isMatch) return res.status(400).json({ message: "Wrong password" });

  // const token = jwt.sign(
  //   { id: user._id },
  //   "SecretKey",
  //   { expiresIn: "10m" }
  // );

  const token = jwt.sign(
      { id: user._id },
      PRIVATE_KEY,
      { algorithm: "RS256", expiresIn: "15m" }
    );

  // Create Refresh Token
  const refreshToken = jwt.sign(
    { id: user._id },
    PRIVATE_KEY,
    { algorithm: "RS256", expiresIn: "7d" }
  );

  // Save Refresh Token in DB
  await RefreshToken.create({
    userId: user._id,
    token: refreshToken,
    expiresAt: new Date(Date.now() + 7*24*60*60*1000) // 7 days
  });
  res.json({ token, refreshToken });
};


export const refreshAccessToken = async (req: Request, res: Response) => {
  const refreshToken = req.headers['refreshtoken'] as string;
  if (!refreshToken) return res.status(401).json({ message: "Refresh token missing" });

  const storedToken = await RefreshToken.findOne({ token: refreshToken });
  if (!storedToken) return res.status(403).json({ message: "Invalid refresh token" });

  jwt.verify(refreshToken, PUBLIC_KEY, { algorithms: ["RS256"] }, async (err: any, decoded: any) => {
    if (err) return res.status(403).json({ message: "Expired or invalid refresh token" });

    // 1. DELETE the used refresh token (Rotation)
    await RefreshToken.deleteOne({ _id: storedToken._id });

    // 2. Generate NEW Access Token
    const newAccessToken = jwt.sign({ id: decoded.id }, PRIVATE_KEY, { algorithm: "RS256", expiresIn: "15m" });

    // 3. Generate NEW Refresh Token
    const newRefreshToken = jwt.sign({ id: decoded.id }, PRIVATE_KEY, { algorithm: "RS256", expiresIn: "7d" });

    // 4. SAVE the new refresh token
    await RefreshToken.create({
      userId: decoded.id,
      token: newRefreshToken,
      expiresAt: new Date(Date.now() + 7*24*60*60*1000)
    });

    res.json({ accessToken: newAccessToken, refreshToken: newRefreshToken });
  });
};

// PROFILE(Acess token)
// export const profile = async (req: Request, res: Response) => {
//   const user = await User.findById(req.user.id).select("-Pass");
//   res.json(user);
// };

export const profile = async (req: Request, res: Response) => { 
  const userId = (req as any).user.id;
    const user = await User.findById(userId).select('-Pass');
    res.json(user);
};

export const logout = async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  const accessToken = authHeader && authHeader.split(" ")[1];
  const { refreshToken } = req.body;

  //Blacklist access token
  if (accessToken) {
    const decoded: any = jwt.decode(accessToken);

    await BlacklistToken.create({
      token: accessToken,
      expiresAt: new Date(decoded.exp * 1000)
    });
  }

  //Remove refresh token from DB
  if (refreshToken) {
    await RefreshToken.deleteOne({ token: refreshToken });
  }

  res.json({ message: "Logged out successfully" });
};

export const getallusers = async (req: Request, res: Response) => {
  try{
     const users = await User.find({role: 'user'}).select("-Pass");
  res.json(users);
  }
  catch(err){
    res.status(500).json({ message: "Server error" });
  }
}

export const getalladmin = async (req: Request, res: Response) =>{
  try{
    const admin = await User.find({role: 'admin'}).select("-Pass");
    res.json(admin);
  }
  catch(err){
    res.status(500).json({message: "Error"});
  }
}
