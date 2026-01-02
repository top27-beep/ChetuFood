
import React, { useState } from 'react';
import { NeuCard, NeuButton, NeuInput, NeuBadge } from '../components/Neumorphic';
import { Business, Product, CartItem } from '../types';

const MOCK_STORES: Business[] = [
  { id: '1', name: 'El Fogón de Chetumal', category: 'Cena/Tacos', rating: 4.8, deliveryTime: '25-35 min', minOrder: 100, logo: 'https://picsum.photos/100/100?random=1' },
  { id: '2', name: 'Café de la Héroes', category: 'Desayunos/Café', rating: 4.5, deliveryTime: '15-20 min', minOrder: 50, logo: 'https://picsum.photos/100/100?random=2' },
  { id: '3', name: 'Mariscos Mahahual', category: 'Mariscos', rating: 4.7, deliveryTime: '40-50 min', minOrder: 200, logo: 'https://picsum.photos/100/100?random=3' },
];

const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', name: 'Orden de Tacos Al Pastor', description: '5 tacos con piña, cebolla y cilantro.', price: 85, category: 'Tacos', image: 'https://picsum.photos/300/200?random=4', stock: true },
  { id: 'p2', name: 'Torta de Asada', description: 'Pan artesanal, frijoles y carne de primera.', price: 65, category: 'Tortas', image: 'https://picsum.photos/300/200?random=5', stock: true },
  { id: 'p3', name: 'Agua de Horchata 1L', description: 'Receta de la casa, bien fría.', price: 45, category: 'Bebidas', image: 'https://picsum.photos/300/200?random=6', stock: true },
];

const CustomerApp: React.FC = () => {
  const [selectedStore, setSelectedStore] = useState<Business | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [view, setView] = useState<'stores' | 'menu' | 'cart'>('stores');

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="max-w-md mx-auto w-full p-4 pb-32 min-h-screen">
      <div className="flex items-center justify-between mb-8 mt-4">
        <h2 className="text-2xl font-black text-gray-800">
          {view === 'stores' ? '¿Qué comeremos hoy?' : selectedStore?.name}
        </h2>
        {view !== 'stores' && (
          <NeuButton onClick={() => setView('stores')} className="p-2 w-10 h-10 rounded-full flex items-center justify-center">
            <i className="fas fa-arrow-left"></i>
          </NeuButton>
        )}
      </div>

      {view === 'stores' && (
        <div className="space-y-6">
          <NeuInput placeholder="Busca tacos, hamburguesas..." />
          <div className="flex space-x-2 overflow-x-auto pb-4 no-scrollbar">
            {['Todos', 'Tacos', 'Pizzas', 'Café', 'Mariscos'].map(cat => (
              <NeuBadge key={cat} color={cat === 'Todos' ? 'text-cyan-600' : 'text-gray-500'}>{cat}</NeuBadge>
            ))}
          </div>
          <div className="space-y-6">
            {MOCK_STORES.map(store => (
              <StoreCard 
                key={store.id} 
                store={store} 
                onClick={() => { setSelectedStore(store); setView('menu'); }} 
              />
            ))}
          </div>
        </div>
      )}

      {view === 'menu' && (
        <div className="space-y-6">
          <div className="flex space-x-4">
            <div className="w-20 h-20 neu-flat rounded-2xl flex-shrink-0">
               <img src={selectedStore?.logo} className="w-full h-full rounded-2xl object-cover" alt="logo" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-500">{selectedStore?.category}</p>
              <div className="flex items-center space-x-2 text-xs mt-1">
                <span className="text-orange-500"><i className="fas fa-star"></i> {selectedStore?.rating}</span>
                <span className="text-gray-400">•</span>
                <span>{selectedStore?.deliveryTime}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-lg">Lo más pedido</h3>
            {MOCK_PRODUCTS.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAdd={() => addToCart(product)} 
              />
            ))}
          </div>

          {cart.length > 0 && (
            <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-40">
              <NeuButton onClick={() => setView('cart')} className="w-full h-14 bg-cyan-600 text-white flex justify-between items-center px-6">
                <span>{cart.length} productos</span>
                <span className="font-bold">Ver Carrito • ${cartTotal}</span>
              </NeuButton>
            </div>
          )}
        </div>
      )}

      {view === 'cart' && (
        <div className="space-y-6">
          <NeuCard className="space-y-4">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b last:border-0">
                <div>
                  <h4 className="font-bold text-sm">{item.name}</h4>
                  <p className="text-xs text-gray-500">${item.price} x {item.quantity}</p>
                </div>
                <div className="flex items-center space-x-3">
                   <button onClick={() => removeFromCart(item.id)} className="text-red-500 text-xs font-bold">Quitar</button>
                   <span className="font-bold">${item.price * item.quantity}</span>
                </div>
              </div>
            ))}
            <div className="pt-4 border-t flex justify-between items-center font-bold text-lg">
              <span>Total</span>
              <span className="text-cyan-600">${cartTotal}</span>
            </div>
          </NeuCard>

          <div className="space-y-4">
            <h4 className="font-bold">Método de Pago</h4>
            <div className="grid grid-cols-2 gap-4">
              <NeuButton className="text-sm">Efectivo</NeuButton>
              <NeuButton className="text-sm text-gray-400">Tarjeta (Próx)</NeuButton>
            </div>
          </div>

          <NeuButton variant="primary" className="w-full py-4 text-xl" onClick={() => alert('¡Pedido enviado exitosamente!')}>
            Realizar Pedido
          </NeuButton>
        </div>
      )}
    </div>
  );
};

// Fix: Explicitly define StoreCard as a React.FC to allow 'key' prop in list mapping.
const StoreCard: React.FC<{ store: Business, onClick: () => void }> = ({ store, onClick }) => (
  <NeuCard onClick={onClick} className="cursor-pointer overflow-hidden p-0">
    <div className="h-28 bg-gray-200 relative">
      <img src={`https://picsum.photos/400/200?random=${store.id}`} className="w-full h-full object-cover" alt="store" />
      <div className="absolute -bottom-6 right-6 w-16 h-16 neu-flat rounded-2xl overflow-hidden p-1 bg-white">
        <img src={store.logo} className="w-full h-full object-cover rounded-xl" alt="logo" />
      </div>
    </div>
    <div className="p-6 pt-2 space-y-1">
      <h3 className="text-lg font-bold">{store.name}</h3>
      <p className="text-xs text-gray-500">{store.category}</p>
      <div className="flex items-center space-x-4 text-xs font-medium pt-2">
        <span className="text-orange-500"><i className="fas fa-star mr-1"></i>{store.rating}</span>
        <span className="text-cyan-600"><i className="fas fa-truck mr-1"></i>{store.deliveryTime}</span>
        <span className="text-gray-400">Min: ${store.minOrder}</span>
      </div>
    </div>
  </NeuCard>
);

// Fix: Explicitly define ProductCard as a React.FC to allow 'key' prop in list mapping.
const ProductCard: React.FC<{ product: Product, onAdd: () => void }> = ({ product, onAdd }) => (
  <NeuCard className="flex space-x-4 p-4 items-center">
    <div className="w-20 h-20 neu-inset rounded-xl overflow-hidden flex-shrink-0">
      <img src={product.image} className="w-full h-full object-cover" alt="product" />
    </div>
    <div className="flex-1 space-y-1">
      <h4 className="font-bold text-sm">{product.name}</h4>
      <p className="text-xs text-gray-500 line-clamp-1">{product.description}</p>
      <p className="font-bold text-cyan-600">${product.price}</p>
    </div>
    <NeuButton onClick={onAdd} className="w-10 h-10 p-0 rounded-full flex items-center justify-center text-xl">
      +
    </NeuButton>
  </NeuCard>
);

export default CustomerApp;
