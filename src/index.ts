// import express, { Request, Response, NextFunction } from "express";
// import jwt from "jsonwebtoken";
// import fs from 'fs';
// import path from 'path';
// import bcrypt from "bcryptjs";
// import User from "../models/model";
// import "../databaseConnection/connect";
// const app = express();
// app.use(express.json());

// const PRIVATE_KEY = fs.readFileSync(path.join('C:\\Users\\YASHVII RAMANI\\Desktop\\brevity\\keys', 'private.key'), 'utf8');
// const PUBLIC_KEY = fs.readFileSync(path.join('C:\\Users\\YASHVII RAMANI\\Desktop\\brevity\\keys', 'public.key'), 'utf8');


// app.post('/register', async (req: Request,res: Response) => {
//   const {Name, Pass, Email, Description} = req.body;

//   const hashedPassword = await bcrypt.hash(Pass, 10);

//    await User.create({
//     Name,
//     Pass: hashedPassword,
//     Email,
//     Description
//   })

//   res.send("Inserted")
// })

// app.post('/login', async (req: Request, res: Response) => {
//     const { Email, Pass } = req.body;

//     const user = await User.findOne({ Email });
//     if (!user) {
//       return res.status(400).send("User not found");
//     }

//     const isMatch = await bcrypt.compare(Pass, user.Pass);
//     if (!isMatch) {
//       return res.status(400).send("Password is not correct");
//     }
//     // ACCESS TOKEN GENERATION

//     const token = jwt.sign(
//       { id: user._id },
//       "SecretKey",
//       { expiresIn: "10m" }
//     );

//     // const token = jwt.sign(
//     //   { id: user._id },
//     //   PRIVATE_KEY,
//     //   { algorithm: "RS256", expiresIn: "15m" }
//     // );

//     res.json({
//       message: "Login successful",
//       token
//     });

//   })

// // ACCESS TOKEN VERIFICATION MIDDLEWARE

// const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
//     const authHeader = req.headers['authorization'];
//     const token = authHeader && authHeader.split(' ')[1];
//     if (token == null) return res.sendStatus(401);

//     jwt.verify(token, "SecretKey", (err: any, user: any) => {     
//       if (err) return res.sendStatus(403);
//       req.user = user;
//       console.log(req.user);
//       next();
//     });
//   } 

// app.get('/profile', authenticateToken, async (req: Request, res: Response) => {
//   const userId = req.user.id;
//     const user = await  User.findById(userId).select('-Pass');
//     res.json(user);
// })


// //Public private key
// // const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
// //     const authHeader = req.headers['authorization'];
// //     const token = authHeader && authHeader.split(' ')[1];

// //     if (!token) return res.sendStatus(401);

// //     // Verify with PUBLIC KEY and specify RS256
// //     jwt.verify(token, PUBLIC_KEY, { algorithms: ["RS256"] }, (err: any, decoded: any) => {     
// //       if (err) return res.status(403).json({ message: "Token expired or invalid" });
      
// //       // Modern practice: Attach user info to req.user, not req.body
// //       (req as any).user = decoded;
// //       next();
// //     });
// // };
// // app.get('/profile', authenticateToken, async (req: Request, res: Response) => {
// //     const userId = (req as any).user.id;
// //     const user = await User.findById(userId).select('-Pass');
// //     res.json(user);
// // });




// app.listen(3000, ()=>{
//     console.log("Serever started")
// })

import express from "express";
import routes from "../routes/route";
import "../databaseConnection/connect";
import seeder from "../seeder";

const app = express();

app.use(express.json());
app.use("/api", routes);

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
export default app;
