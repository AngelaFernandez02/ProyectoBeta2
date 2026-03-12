const API_URL = "http://127.0.0.1:5000/api";

export const login = async (usuario, password) => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      usuario,
      password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Credenciales incorrectas");
  }

  return data;
};