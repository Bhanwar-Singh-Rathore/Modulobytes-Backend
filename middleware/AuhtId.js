import jwt from "jsonwebtoken";

const jwt_secret = "modulobytest@123seeYouSoon";

const AuthId = (req) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, jwt_secret);
    const userId = decoded.id || decoded._id;
    return userId;
  } catch (error) {
    console.error("Invalid token:", error.message);
    return null;
  }
};

export default AuthId;
