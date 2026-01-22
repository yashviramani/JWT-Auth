import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { PRIVATE_KEY, PUBLIC_KEY } from "../keys/keys";
import { Document } from "mongoose";
import BlacklistToken from "../models/blacklisttoken";

//Public private key
export const authenticateToken = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  const blacklisted = await BlacklistToken.findOne({ token });
  if (blacklisted) return res.sendStatus(403);  
  jwt.verify(token, PUBLIC_KEY, { algorithms: ['RS256'] }, (err: any, decoded: any) => {
    if (err) return res.sendStatus(403);
    (req as any).user = decoded;
    next();
  });
};


// export const authenticateToken = (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   const authHeader = req.headers.authorization;
//   const token = authHeader?.split(" ")[1];

//   if (!token) return res.sendStatus(401);

//   jwt.verify(token, "SecretKey", (err, decoded) => {
//     if (err) return res.sendStatus(403);

//     req.user = decoded;
//     next();
//   });
// };