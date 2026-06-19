import jwt from "jsonwebtoken";
import jwksClient from "jwks-rsa";
import axios from "axios";

const AUTH_SERVER_URL = process.env.AUTH_SERVER_URL || "https://auth.modulobytes.com";
const REALM = process.env.REALM || "modulobytes";
const CLIENT_ID = process.env.CLIENT_ID || "modulobytes";
const CLIENT_SECRET = process.env.CLIENT_SECRET || "u2vDV1OIV6UC76kmQjLQoXahI1mzWZbY";
const JWKS_URI = process.env.JWKS_URI || `${AUTH_SERVER_URL}/realms/${REALM}/protocol/openid-connect/certs`;
const ISSUER = process.env.ISSUER || `${AUTH_SERVER_URL}/realms/${REALM}`;

const client = jwksClient({
    jwksUri: JWKS_URI,
});

function getKey(header, callback) {
    client.getSigningKey(header.kid, (err, key) => {
        if (err) {
            callback(err);
        } else {
            const signingKey = key.getPublicKey();
            callback(null, signingKey);
        }
    });
}

export const verifyToken = (token) => {
    return new Promise((resolve, reject) => {
        jwt.verify(
            token,
            getKey,
            {
                issuer: ISSUER,
                algorithms: ["RS256"],
            },
            (err, decoded) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(decoded);
                }
            }
        );
    });
};

export const loginWithKeycloak = async (username, password) => {
    try {
        const params = new URLSearchParams();
        params.append("grant_type", "password");
        params.append("client_id", CLIENT_ID);
        params.append("client_secret", CLIENT_SECRET);
        params.append("username", username);
        params.append("password", password);
        params.append("scope", "openid");

        const response = await axios.post(
            `${AUTH_SERVER_URL}/realms/${REALM}/protocol/openid-connect/token`,
            params,
            {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
            }
        );

        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.error_description || error.response.data.error || "Keycloak login failed");
        }
        throw error;
    }
};
