import jwt from "jsonwebtoken";
import prisma from "../src/config/db.js";

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      const user = await prisma.user.findUnique({
        where: { id: decoded.id },
        select: { id: true, name: true, email: true, role: true },
      });
      
      if (!user) {
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      req.user = user; 

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'Not authorized, invalid token' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

export const teacherProtect = (req, res, next) => {
  if (req.user && req.user.role === 'TEACHER') {
    next();
  } else {
    res.status(403).json({ 
        message: 'Forbidden: Only users with the TEACHER role can perform this action' 
    });
  }
};

export const studentProtect = (req, res, next) => {
  if (req.user && req.user.role === 'STUDENT') {
    next();
  } else {
    res.status(403).json({ 
        message: 'Forbidden: Only users with the STUDENT role can perform this action' 
    });
  }
};