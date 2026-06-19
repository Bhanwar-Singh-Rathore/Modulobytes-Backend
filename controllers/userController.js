import { loginWithKeycloak } from "../utils/keycloak.js";

export const signin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const keycloakResponse = await loginWithKeycloak(email, password);

    res.status(200).json({
      message: "User signed in successfully via Keycloak",
      success: true,
      token: keycloakResponse.access_token,
      refresh_token: keycloakResponse.refresh_token,
      expires_in: keycloakResponse.expires_in
    });
  } catch (error) {
    console.error("Signin error:", error.message);
    res.status(401).json({
      message: error.message || "Invalid credentials",
      success: false,
    });
  }
};
