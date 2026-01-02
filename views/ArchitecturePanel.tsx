
import React from 'react';
import { NeuCard } from '../components/Neumorphic';

const ArchitecturePanel: React.FC = () => {
  return (
    <div className="p-6 pb-32 max-w-5xl mx-auto space-y-8">
      <h2 className="text-3xl font-black text-gray-800">Planificación del Sistema</h2>
      
      <section className="space-y-4">
        <h3 className="text-xl font-bold text-cyan-600">1. Arquitectura Técnica</h3>
        <NeuCard className="overflow-x-auto">
          <pre className="text-xs text-gray-700 font-mono">
{`
[ CLIENTES / REPARTIDORES ] <--- WebSockets / REST ---> [ API GATEWAY (Node.js) ]
                                                            |
          +-------------------------------------------------+-------------------------+
          |                                                 |                         |
[ REDIS CACHE ]                                    [ POSTGRESQL DB ]           [ FIREBASE / TWILIO ]
(Sesiones, Stocks)                                 (Datos Maestros)            (Notificaciones/SMS)
          |                                                 |
 [ VERCEL EDGE ] <-------------------------------- [ RAILWAY / AWS ]
`}
          </pre>
        </NeuCard>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold text-orange-500">2. Modelo de Base de Datos (Relacional)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <NeuCard className="space-y-2">
            <h4 className="font-bold border-b pb-1">Tablas Principales</h4>
            <ul className="text-sm list-disc pl-4 space-y-1 text-gray-600">
              <li><strong>Users:</strong> ID, name, email, role, phone, location_json.</li>
              <li><strong>Stores:</strong> ID, owner_id, name, logo, banner, color_theme, schedule_json, subscription_id.</li>
              <li><strong>Products:</strong> ID, store_id, name, desc, price, category_id, image_url, is_active, stock_count.</li>
              <li><strong>Orders:</strong> ID, customer_id, store_id, driver_id, status, total, payment_method, delivery_fee.</li>
              <li><strong>Subscriptions:</strong> ID, store_id, plan_type, started_at, expires_at, status.</li>
            </ul>
          </NeuCard>
          <NeuCard className="space-y-2">
            <h4 className="font-bold border-b pb-1">Gestión de Logística</h4>
            <ul className="text-sm list-disc pl-4 space-y-1 text-gray-600">
              <li><strong>Drivers:</strong> ID, user_id, status (online/offline), current_vehicle, rating.</li>
              <li><strong>DriverEarnings:</strong> ID, order_id, amount, commission_platform, timestamp.</li>
              <li><strong>Zones:</strong> ID, store_id, polygon_coords, delivery_price.</li>
            </ul>
          </NeuCard>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold text-green-600">3. Estrategia de MVP</h3>
        <div className="space-y-4">
          <Phase number={1} title="Cimentación (Semanas 1-4)" items={[
            "Registro de negocios y creación de menú básico.",
            "Visualización de menú y carrito para clientes.",
            "Notificaciones via WhatsApp (Básico) y WebSockets para el dashboard.",
            "Pago en efectivo contra entrega."
          ]} />
          <Phase number={2} title="Expansión (Semanas 5-8)" items={[
            "Integración de pasarelas de pago (Mercado Pago / OXXO Pay).",
            "Módulo de repartidores básicos.",
            "Cupones de descuento y gestión de inventario.",
            "Dashboard de métricas de ventas."
          ]} />
          <Phase number={3} title="Optimización (Semanas 9+)" items={[
            "White Label (App propia para negocios Premium).",
            "Programa de lealtad multinegocio.",
            "IA para sugerencias de pedidos y optimización de rutas.",
            "Soporte multi-idioma y expansión a zonas rurales de QR."
          ]} />
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold text-blue-600">4. Plan de Marketing (Primeros 20 Negocios)</h3>
        <NeuCard className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="font-bold text-sm">Adquisición</h4>
              <p className="text-xs text-gray-500 italic">"Guerra a las comisiones"</p>
              <ul className="text-xs space-y-1 text-gray-600 list-disc pl-4">
                <li>Visitas presenciales en Av. Héroes y Mercado Altamirano.</li>
                <li>Primer mes gratis de suscripción Profesional.</li>
                <li>Sesión de fotos profesional de su menú sin costo.</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-sm">Retención</h4>
              <ul className="text-xs space-y-1 text-gray-600 list-disc pl-4">
                <li>Soporte técnico por WhatsApp en menos de 5 min.</li>
                <li>Talleres gratuitos de marketing digital para dueños.</li>
                <li>Destacar negocios destacados en la home de clientes.</li>
              </ul>
            </div>
          </div>
        </NeuCard>
      </section>
    </div>
  );
};

const Phase = ({ number, title, items }: { number: number, title: string, items: string[] }) => (
  <NeuCard className="space-y-2">
    <div className="flex items-center space-x-3">
      <div className="w-8 h-8 rounded-full neu-inset flex items-center justify-center font-bold text-cyan-600">{number}</div>
      <h4 className="font-bold">{title}</h4>
    </div>
    <ul className="text-sm space-y-1 text-gray-600 list-disc pl-12">
      {items.map((item, idx) => <li key={idx}>{item}</li>)}
    </ul>
  </NeuCard>
);

export default ArchitecturePanel;
