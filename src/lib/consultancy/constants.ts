export const TARGET_AUDIENCES = [
  "Mujeres / Damas",
  "Hombres / Barbería",
  "Clientes VIP / Premium",
  "Público Juvenil / Tendencias",
  "Familias y Niños",
  "Novias y Eventos Especiales",
] as const;

export const BRAND_TONES = [
  "Tradicional / Formal",
  "Moderno / Cercano",
  "Técnico / Experto",
  "Cálido / Consultivo",
] as const;

export const SPECIALTIES = [
  { label: "Peluquería y Colorimetría (Balayage/Tintes)", category: "Peluquería" },
  { label: "Barbería Tradicional y Corte Masculino", category: "Barbería" },
  { label: "Estética Facial y Corporal", category: "Estética" },
  { label: "Manicure, Pedicure y Nail Art", category: "Manicure" },
  { label: "Maquillaje Profesional y Novias", category: "Maquillaje" },
  { label: "Spa, Masajes y Depilación", category: "Spa" },
] as const;

export const WEB_ADDONS = [
  "Sistema de Agendamiento y Reservas Online",
  "Catálogo Digital de Servicios con Galería (Antes/Después)",
  "Cotizador de Servicios Personalizados (Novias/Color)",
  "Programa de Fidelización (Puntos por Visita)",
  "Recordatorios de Cita por WhatsApp",
] as const;

export const PAYMENT_GATEWAYS = [
  "Webpay Plus (Transbank)",
  "Mercado Pago",
  "Flow",
  "Transbank POS Direct",
] as const;

export const AI_MODULES = [
  "Chatbot Recepcionista en WhatsApp (Agendamiento e Info)",
  "Generador IA de Respuestas a Reseñas (Google/Instagram)",
  "IA de Recomendación de Tratamientos y Productos",
  "IA de Proyección de Insumos y Stock",
] as const;

export const AUTOMATION_PROCESSES = [
  "Emisión Automática de Boletas Electrónicas SII (Integrado a caja/agendamiento)",
  "Cálculo y Liquidación Automática de Comisiones a Estilistas/Barberos",
  "Conciliación Bancaria Automática (Fintoc + Transbank/MercadoPago)",
  "Control Digital de Inventario de Productos e Insumos Capilares/Estéticos",
  "Recepción OCR Automática de Facturas de Proveedores (Marcas de belleza)",
  "Gestión Automatizada de Turnos, Bloqueos de Agenda y Nómina (Previred)",
] as const;

export const STEP_LABELS = [
  "Contacto",
  "Negocio",
  "Presencia digital",
  "Especialidades",
  "Features web",
  "Automatización",
];
