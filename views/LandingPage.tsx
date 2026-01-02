
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { NeuCard, NeuButton } from '../components/Neumorphic';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-12 pb-24 max-w-4xl mx-auto">
      <header className="text-center space-y-4 mt-12">
        <div className="w-24 h-24 mx-auto neu-flat rounded-full flex items-center justify-center text-cyan-600 text-4xl mb-6">
          <i className="fas fa-hamburger"></i>
        </div>
        <h1 className="text-5xl font-black text-gray-800 tracking-tight">ChetuFood</h1>
        <p className="text-xl text-gray-500 font-medium">Digitaliza tu negocio en Chetumal sin pagar comisiones por pedido.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        <NeuCard className="flex flex-col items-center text-center space-y-4">
          <i className="fas fa-store text-4xl text-orange-500"></i>
          <h3 className="text-2xl font-bold">Soy Negocio</h3>
          <p className="text-gray-500">Gestiona tu menú, pedidos y entregas con suscripción fija desde $299 MXN/mes.</p>
          <NeuButton onClick={() => navigate('/business')} className="w-full">
            Entrar al Panel
          </NeuButton>
        </NeuCard>

        <NeuCard className="flex flex-col items-center text-center space-y-4">
          <i className="fas fa-shopping-bag text-4xl text-cyan-600"></i>
          <h3 className="text-2xl font-bold">Quiero Ordenar</h3>
          <p className="text-gray-500">Descubre los mejores sabores de Chetumal y apoya el comercio local directamente.</p>
          <NeuButton onClick={() => navigate('/customer')} className="w-full">
            Ver Restaurantes
          </NeuButton>
        </NeuCard>
      </div>

      <NeuCard className="w-full space-y-6">
        <h3 className="text-xl font-bold text-center">¿Por qué ChetuFood?</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Feature icon="fa-percentage" title="0% Comisiones" desc="Todo el dinero del pedido es para ti." />
          <Feature icon="fa-bolt" title="Onboarding Rápido" desc="Tu tienda lista en 15 minutos." />
          <Feature icon="fa-map-marker-alt" title="100% Chetumaleño" desc="Diseñado para nuestra ciudad." />
        </div>
      </NeuCard>

      <NeuButton variant="secondary" onClick={() => navigate('/architecture')} className="px-8">
        <i className="fas fa-book-open mr-2"></i> Ver Planificación Estratégica
      </NeuButton>
    </div>
  );
};

const Feature = ({ icon, title, desc }: { icon: string, title: string, desc: string }) => (
  <div className="text-center space-y-2">
    <div className="w-12 h-12 mx-auto neu-inset rounded-full flex items-center justify-center text-cyan-600">
      <i className={`fas ${icon}`}></i>
    </div>
    <h4 className="font-bold text-sm">{title}</h4>
    <p className="text-xs text-gray-500">{desc}</p>
  </div>
);

export default LandingPage;
