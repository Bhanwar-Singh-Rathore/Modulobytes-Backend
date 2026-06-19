import { verifyToken } from "../utils/keycloak.js";

const AuthId = async (req) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = await verifyToken(token);
    return decoded.sub || decoded.id || decoded._id;
  } catch (error) {
    console.error("Invalid token:", error.message);
    return null;
  }
};

export default AuthId;
