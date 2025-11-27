import React, { useState, useEffect } from 'react';
import { ShoppingCart, Send, Check, Clock, ChevronDown, ChevronUp, FileText, X } from 'lucide-react';

// Simulación de datos del menú
const menuItems = [
  {
    id: 1,
    name: 'Hamburguesa Clásica',
    description: 'Carne 100% vacuna, lechuga, tomate, cebolla y salsa especial',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    name: 'Pizza Margarita',
    description: 'Salsa de tomate, mozzarella fresca, albahaca y aceite de oliva',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    name: 'Ensalada César',
    description: 'Lechuga romana, pollo grillado, croutons, parmesano y aderezo césar',
    price: 7500,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    name: 'Pasta Carbonara',
    description: 'Pasta fresca, panceta, huevo, parmesano y pimienta negra',
    price: 9500,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop'
  }
];

// Componente Cliente
const ClientView = ({ tableNumber, onSubmitOrder }) => {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [orderType, setOrderType] = useState('mesa');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const addToCart = (item) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      setCart(cart.map(i => i.id === item.id ? {...i, quantity: i.quantity + 1} : i));
    } else {
      setCart([...cart, {...item, quantity: 1}]);
    }
  };

  const removeFromCart = (itemId) => {
    const existing = cart.find(i => i.id === itemId);
    if (existing.quantity > 1) {
      setCart(cart.map(i => i.id === itemId ? {...i, quantity: i.quantity - 1} : i));
    } else {
      setCart(cart.filter(i => i.id !== itemId));
    }
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const handleSubmitOrder = () => {
    if (cart.length === 0) return;
    if (orderType === 'llevar' && (!customerName || !customerPhone)) {
      alert('Por favor completa tu nombre y WhatsApp');
      return;
    }

    const order = {
      id: Date.now(),
      items: cart,
      total: getTotal(),
      type: orderType,
      tableNumber: orderType === 'mesa' ? tableNumber : null,
      customerName: orderType === 'llevar' ? customerName : null,
      customerPhone: orderType === 'llevar' ? customerPhone : null,
      status: 'pendiente',
      timestamp: new Date().toISOString()
    };

    onSubmitOrder(order);
    setCart([]);
    setShowCart(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-orange-600">RestauBar</h1>
            <p className="text-sm text-gray-600">
              {orderType === 'mesa' ? `Mesa ${tableNumber}` : 'Para Llevar'}
            </p>
          </div>
          <button 
            onClick={() => setShowCart(!showCart)}
            className="relative bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 transition"
          >
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce">
          ¡Pedido enviado con éxito!
        </div>
      )}

      {/* Order Type Toggle */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 bg-white p-2 rounded-lg shadow-sm">
          <button
            onClick={() => setOrderType('mesa')}
            className={`flex-1 py-2 px-4 rounded transition ${orderType === 'mesa' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-700'}`}
          >
            En Mesa
          </button>
          <button
            onClick={() => setOrderType('llevar')}
            className={`flex-1 py-2 px-4 rounded transition ${orderType === 'llevar' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-700'}`}
          >
            Para Llevar
          </button>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map(item => (
            <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div 
                className="h-48 bg-cover bg-center"
                style={{backgroundImage: `url(${item.image})`}}
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-orange-600">${(item.price/100).toFixed(2)}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end md:items-center justify-center">
          <div className="bg-white w-full md:max-w-2xl md:rounded-t-2xl rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Tu Pedido</h2>
              <button onClick={() => setShowCart(false)} className="text-gray-600 hover:text-gray-800">
                <X size={24} />
              </button>
            </div>

            <div className="p-4">
              {cart.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Tu carrito está vacío</p>
              ) : (
                <>
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center mb-4 pb-4 border-b">
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800">{item.name}</h4>
                        <p className="text-orange-600 font-bold">${(item.price/100).toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="bg-red-100 text-red-600 w-8 h-8 rounded-full hover:bg-red-200"
                        >
                          -
                        </button>
                        <span className="font-bold text-lg">{item.quantity}</span>
                        <button
                          onClick={() => addToCart(item)}
                          className="bg-green-100 text-green-600 w-8 h-8 rounded-full hover:bg-green-200"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}

                  {orderType === 'llevar' && (
                    <div className="mb-4 space-y-3">
                      <input
                        type="text"
                        placeholder="Tu nombre"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      <input
                        type="tel"
                        placeholder="WhatsApp (ej: 1234567890)"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  )}

                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <div className="flex justify-between text-xl font-bold">
                      <span>Total:</span>
                      <span className="text-orange-600">${(getTotal()/100).toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleSubmitOrder}
                    className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition flex items-center justify-center gap-2"
                  >
                    <Send size={20} />
                    Enviar Pedido
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Componente Admin
const AdminView = ({ orders, onMarkReady, onMarkDelivered }) => {
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('pendiente');

  const filteredOrders = orders.filter(o => o.status === filterStatus);

  const sendWhatsApp = (order) => {
    const items = order.items.map(i => `${i.quantity}x ${i.name}`).join(', ');
    const message = encodeURIComponent(
      `¡Hola ${order.customerName}! Tu pedido está listo: ${items}. Total: $${(order.total/100).toFixed(2)}`
    );
    window.open(`https://wa.me/${order.customerPhone}?text=${message}`, '_blank');
  };

  const generateReport = () => {
    const completed = orders.filter(o => o.status === 'entregado');
    const total = completed.reduce((sum, o) => sum + o.total, 0);
    const report = `📊 INFORME DEL DÍA\n\n` +
      `Total de pedidos: ${completed.length}\n` +
      `Ingreso total: $${(total/100).toFixed(2)}\n\n` +
      `Detalle:\n${completed.map(o => 
        `- ${o.type === 'mesa' ? `Mesa ${o.tableNumber}` : o.customerName}: $${(o.total/100).toFixed(2)}`
      ).join('\n')}`;
    
    alert(report);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-orange-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold">Panel de Administración</h1>
          <p className="text-orange-100">Gestión de pedidos</p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setFilterStatus('pendiente')}
            className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap ${filterStatus === 'pendiente' ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700'}`}
          >
            <Clock className="inline mr-2" size={18} />
            Pendientes ({orders.filter(o => o.status === 'pendiente').length})
          </button>
          <button
            onClick={() => setFilterStatus('listo')}
            className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap ${filterStatus === 'listo' ? 'bg-green-500 text-white' : 'bg-white text-gray-700'}`}
          >
            <Check className="inline mr-2" size={18} />
            Listos ({orders.filter(o => o.status === 'listo').length})
          </button>
          <button
            onClick={() => setFilterStatus('entregado')}
            className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap ${filterStatus === 'entregado' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}
          >
            <FileText className="inline mr-2" size={18} />
            Entregados ({orders.filter(o => o.status === 'entregado').length})
          </button>
        </div>

        {filterStatus === 'entregado' && (
          <button
            onClick={generateReport}
            className="mb-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            <FileText className="inline mr-2" size={18} />
            Generar Informe del Día
          </button>
        )}

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="bg-white p-8 rounded-lg text-center text-gray-500">
              No hay pedidos {filterStatus}s
            </div>
          ) : (
            filteredOrders.map(order => (
              <div key={order.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div
                  onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                  className="p-4 cursor-pointer hover:bg-gray-50 transition"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">
                        {order.type === 'mesa' ? `Mesa ${order.tableNumber}` : order.customerName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {new Date(order.timestamp).toLocaleTimeString('es-AR', {hour: '2-digit', minute: '2-digit'})}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xl font-bold text-orange-600">
                        ${(order.total/100).toFixed(2)}
                      </span>
                      {expandedOrder === order.id ? <ChevronUp /> : <ChevronDown />}
                    </div>
                  </div>
                </div>

                {expandedOrder === order.id && (
                  <div className="border-t p-4 bg-gray-50">
                    <div className="mb-4">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between py-2">
                          <span>{item.quantity}x {item.name}</span>
                          <span className="font-semibold">${(item.price * item.quantity / 100).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    {order.type === 'llevar' && (
                      <div className="mb-4 p-3 bg-blue-50 rounded">
                        <p className="font-semibold">📱 {order.customerPhone}</p>
                      </div>
                    )}

                    <div className="flex gap-2">
                      {order.status === 'pendiente' && (
                        <button
                          onClick={() => onMarkReady(order.id)}
                          className="flex-1 bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition"
                        >
                          <Check className="inline mr-2" size={18} />
                          Marcar Listo
                        </button>
                      )}
                      {order.status === 'listo' && (
                        <>
                          {order.type === 'llevar' && (
                            <button
                              onClick={() => sendWhatsApp(order)}
                              className="flex-1 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
                            >
                              <Send className="inline mr-2" size={18} />
                              Enviar WhatsApp
                            </button>
                          )}
                          <button
                            onClick={() => onMarkDelivered(order.id)}
                            className="flex-1 bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
                          >
                            Marcar Entregado
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// App Principal
export default function App() {
  const [view, setView] = useState('client');
  const [tableNumber, setTableNumber] = useState('1');
  const [orders, setOrders] = useState([]);

  // Simular carga de número de mesa desde URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const table = urlParams.get('mesa');
    if (table) setTableNumber(table);
  }, []);

  const handleSubmitOrder = (order) => {
    setOrders([...orders, order]);
  };

  const handleMarkReady = (orderId) => {
    setOrders(orders.map(o => o.id === orderId ? {...o, status: 'listo'} : o));
  };

  const handleMarkDelivered = (orderId) => {
    setOrders(orders.map(o => o.id === orderId ? {...o, status: 'entregado'} : o));
  };

  return (
    <div>
      {/* Toggle View (solo para demo) */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setView(view === 'client' ? 'admin' : 'client')}
          className="bg-purple-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-purple-700 transition font-semibold"
        >
          {view === 'client' ? '👨‍💼 Ver Admin' : '👤 Ver Cliente'}
        </button>
      </div>

      {view === 'client' ? (
        <ClientView 
          tableNumber={tableNumber} 
          onSubmitOrder={handleSubmitOrder}
        />
      ) : (
        <AdminView 
          orders={orders}
          onMarkReady={handleMarkReady}
          onMarkDelivered={handleMarkDelivered}
        />
      )}
    </div>
  );
}