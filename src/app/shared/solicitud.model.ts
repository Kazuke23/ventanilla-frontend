export type EstadoSolicitud = 'pendiente' | 'en_revision' | 'aprobada' | 'rechazada';
export type Rol = 'estudiante' | 'funcionario';

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  codigo: string;
  rol: Rol;
}

export interface TipoSolicitud {
  id: number;
  nombre: string;
  descripcion: string;
  dias_respuesta: number;
}

export interface Solicitud {
  id: string;
  usuario_id: string;
  usuario_nombre: string;
  tipo_id: number;
  tipo_nombre: string;
  estado: EstadoSolicitud;
  motivo: string | null;
  respuesta: string | null;
  archivo_url: string | null;
  created_at: string;
  updated_at: string;
}
