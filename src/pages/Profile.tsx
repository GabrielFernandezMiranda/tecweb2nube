import { getUser } from "../utils/auth";

export default function Profile() {
  const user = getUser();

  return (
    <div>
      <h1>Mi Perfil</h1>
      <div>
        <h2>Información Personal</h2>
        <p><strong>Usuario:</strong> {user?.usuario}</p>
        <p><strong>Rol:</strong> {user?.rol}</p>
      </div>
      <div>
        <h2>Detalles de la Cuenta</h2>
        <p>Aquí puedes ver toda tu información personal</p>
      </div>
    </div>
  );
}
