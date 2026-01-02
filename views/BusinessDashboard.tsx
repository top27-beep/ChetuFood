
import React, { useState, useEffect } from 'react';
import { NeuCard, NeuButton, NeuBadge } from '../components/Neumorphic';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const BusinessDashboard: React.FC = () => {
  const [orders, setOrders] = useState([
    { id: '#1024', customer: 'Juan Pérez', items: '2x Tacos Pastor, 1x Horchata', status: 'recibido', total: 215, time: '12:45' },
    { id: '#1023', customer: 'María Canto', items: '1x Torta Asada', status: 'preparando', total: 65, time: '12:40' },
  ]);

  const [aiMarketingTip, setAiMarketingTip] = useState<string>("Generando sugerencia del día...");

  useEffect(() => {
    const fetchTip = async () => {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: "Como experto en marketing para pequeños restaurantes en Chetumal, México, dame un consejo corto (máximo 150 caracteres) para el dueño de una taquería local para aumentar ventas hoy.",
        });
        setAiMarketingTip(response.text || "¡No olvides tus redes sociales!");
      } catch (e) {
        setAiMarketingTip("Promociona tus combos familiares este fin de semana.");
      }
    };
    fetchTip();
  }, []);

  const updateStatus = (id: string, newStatus: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  return (
    <div className="p-6 pb-32 max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-800">Panel de Control</h2>
          <p className="text-gray-500">El Fogón de Chetumal • <span className="text-green-500 font-bold">Abierto</span></p>
        </div>
        <div className="flex space-x-4">
           <NeuButton className="text-xs px-4">Configurar Tienda</NeuButton>
           <NeuButton variant="secondary" className="text-xs px-4">Ver Menú</NeuButton>
        </div>
      </div>

      <NeuCard className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white border-0">
        <div className="flex items-center space-x-4 mb-4">
          <i className="fas fa-lightbulb text-yellow-300 text-2xl"></i>
          <h4 className="font-bold">Sugerencia Inteligente (IA)</h4>
        </div>
        <p className="text-sm font-medium opacity-90 leading-relaxed italic">
          "{aiMarketingTip}"
        </p>
      </NeuCard>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard title="Ventas Hoy" value="$2,450" icon="fa-wallet" color="text-green-500" />
        <StatCard title="Pedidos" value="28" icon="fa-shopping-cart" color="text-cyan-500" />
        <StatCard title="Ticket Promedio" value="$87" icon="fa-chart-line" color="text-orange-500" />
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold">Pedidos en Curso</h3>
          <span className="text-xs text-cyan-600 font-bold underline cursor-pointer">Historial</span>
        </div>
        
        <div className="space-y-6">
          {orders.map(order => (
            <NeuCard key={order.id} className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-black text-lg">{order.id}</h4>
                  <p className="text-sm font-bold text-gray-700">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">{order.time}</p>
                  <p className="font-black text-cyan-600">${order.total}</p>
                </div>
              </div>
              <div className="p-3 neu-inset rounded-xl text-xs text-gray-600">
                {order.items}
              </div>
              <div className="flex justify-between items-center pt-2">
                <StatusBadge status={order.status} />
                <div className="flex space-x-2">
                  {order.status === 'recibido' && (
                    <NeuButton onClick={() => updateStatus(order.id, 'preparando')} className="text-xs px-4 bg-orange-500 text-white">Preparar</NeuButton>
                  )}
                  {order.status === 'preparando' && (
                    <NeuButton onClick={() => updateStatus(order.id, 'listo')} className="text-xs px-4 bg-green-500 text-white">Listo</NeuButton>
                  )}
                  <NeuButton className="p-3 text-red-500"><i className="fas fa-print"></i></NeuButton>
                </div>
              </div>
            </NeuCard>
          ))}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }: any) => (
  <NeuCard className="flex items-center space-x-4">
    <div className={`w-12 h-12 rounded-full neu-inset flex items-center justify-center ${color}`}>
      <i className={`fas ${icon}`}></i>
    </div>
    <div>
      <p className="text-xs text-gray-500">{title}</p>
      <p className="text-xl font-black">{value}</p>
    </div>
  </NeuCard>
);

const StatusBadge = ({ status }: { status: string }) => {
  const styles: any = {
    recibido: 'text-blue-500 bg-blue-100',
    preparando: 'text-orange-500 bg-orange-100',
    listo: 'text-green-500 bg-green-100',
    entregado: 'text-gray-500 bg-gray-100',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${styles[status]}`}>
      {status}
    </span>
  );
};

export default BusinessDashboard;
