export const obtenerRegiones = async () => {

  const res = await fetch("http://127.0.0.1:5000/api/regiones");

  if (!res.ok) {
    throw new Error("Error al obtener regiones");
  }

  return await res.json();
};