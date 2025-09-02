export const isEmailValid = (email) => /\S+@\S+\.[A-Za-z]{2,}$/.test(email);
export const isPasswordStrong = (pwd) => typeof pwd === "string" && pwd.length >= 6;
export const notEmpty = (v) => Boolean(String(v || "").trim());