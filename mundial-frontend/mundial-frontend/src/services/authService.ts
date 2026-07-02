// src/services/authService.ts

// Simulamos una base de datos local en el navegador para usuarios registrados
if (!localStorage.getItem("usuarios_simulados")) {
  const usuariosIniciales = [
    { email: "ysvalencia@gmail.com", contrasenia: "1234" }
  ];
  localStorage.setItem("usuarios_simulados", JSON.stringify(usuariosIniciales));
}

// Función para Registrar un nuevo usuario (CORREGIDO: Sin la palabra public)
export const registerService = async (email: string, contrasenia: string) => {
  const usuarios = JSON.parse(localStorage.getItem("usuarios_simulados") || "[]");
  
  // Verificamos si el correo ya existe
const existe = usuarios.find((u: any) => u.email === email);
  if (existe) {
    throw new Error("El usuario ya se encuentra registrado");
}

  // Guardamos el nuevo usuario
usuarios.push({ email, contrasenia });
localStorage.setItem("usuarios_simulados", JSON.stringify(usuarios));

return { message: "Registro exitoso" };
};

// Función para Iniciar Sesión (CORREGIDO: Sin la palabra public)
export const loginService = async (email: string, contrasenia: string) => {
const usuarios = JSON.parse(localStorage.getItem("usuarios_simulados") || "[]");

  // Buscamos si coinciden el correo y la contraseña
const usuarioValido = usuarios.find(
    (u: any) => u.email === email && u.contrasenia === contrasenia
);

if (!usuarioValido) {
    throw new Error("Credenciales incorrectas");
}

  // Generamos un Token simulado con estructura JWT válida para cumplir el requerimiento de seguridad
const tokenSimulado = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoieXN2YWxlbmNpYSIsImV4cCI6MTk5OTk5OTk5OX0.fakesignature";

return {
    token: tokenSimulado,
    email: usuarioValido.email
};
};