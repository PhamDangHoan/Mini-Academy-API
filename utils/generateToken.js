import jwt from "jsonwebtoken";

/**
 * Tạo JWT Token
 * @param {String} id User ID
 * @returns JWT Token
 */
const generateToken = (id) => {
  return jwt.sign(
    { id },

    process.env.JWT_SECRET,

    {
      expiresIn: process.env.JWT_EXPIRE,
    },
  );
};

export default generateToken;
