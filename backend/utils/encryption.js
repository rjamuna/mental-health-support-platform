const crypto = require("crypto");

// In production, set ENCRYPTION_KEY (32 bytes base64/hex) and ENCRYPTION_IV (16 bytes base64/hex)
const key =
  process.env.ENCRYPTION_KEY && process.env.ENCRYPTION_KEY.length >= 32
    ? Buffer.from(process.env.ENCRYPTION_KEY.slice(0, 32))
    : Buffer.from("default_insecure_key_default_inse", "utf-8"); // 32 bytes fallback for development

const iv =
  process.env.ENCRYPTION_IV && process.env.ENCRYPTION_IV.length >= 16
    ? Buffer.from(process.env.ENCRYPTION_IV.slice(0, 16))
    : Buffer.from("default_iv_16_bytes", "utf-8"); // 16 bytes fallback for development

const algorithm = "aes-256-cbc";

const encryptText = (plainText) => {
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(plainText, "utf8", "hex");
  encrypted += cipher.final("hex");
  return encrypted;
};

const decryptText = (cipherText) => {
  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(cipherText, "hex", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
};

module.exports = {
  encryptText,
  decryptText
};

