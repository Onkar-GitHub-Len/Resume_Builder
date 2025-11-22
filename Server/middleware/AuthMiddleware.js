import jwt from "jsonwebtoken";

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }

  const token =
    authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id; // IMPORTANT FIX

    if (!req.userId) {
      return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized: Token invalid" });
  }
};
