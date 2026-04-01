// src/auth/auth.js

export function getToken() {
  return localStorage.getItem("token");
}

export function getRoles() {
  return JSON.parse(localStorage.getItem("roles") || "[]");
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("roles");
  window.location.href = "/auth";
}

export function decodeToken(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}
