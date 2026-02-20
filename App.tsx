
import React, { useState, useEffect } from 'react';
import { User, UserRole, ServiceOrder } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import OrderForm from './components/OrderForm';
import OrderList from './components/OrderList';
import Navbar from './components/Navbar';
import PrintView from './components/PrintView';
import Monitoring from './components/Monitoring';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('os_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [orders, setOrders] = useState<ServiceOrder[]>(() => {
    const saved = localStorage.getItem('os_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [view, setView] = useState<'dashboard' | 'new' | 'list' | 'print' | 'monitor'>('dashboard');
  const [selectedOrder, setSelectedOrder] = useState<ServiceOrder | null>(null);

  useEffect(() => {
    localStorage.setItem('os_orders', JSON.stringify(orders));
  }, [orders]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('os_user', JSON.stringify(userData));
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('os_user');
  };

  const addOrder = (order: ServiceOrder) => {
    setOrders(prev => {
      const studentOrders = prev.filter(o => o.studentId === order.studentId);
      let updatedOrders = [order, ...prev];

      if (studentOrders.length >= 30) {
        const studentOrdersOldestFirst = [...studentOrders].sort((a, b) => 
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        const oldestOrderId = studentOrdersOldestFirst[0].id;
        updatedOrders = updatedOrders.filter(o => o.id !== oldestOrderId);
      }

      return updatedOrders;
    });

    // Redireciona para a tela de impressão (PrintView) imediatamente após criar
    // Isso permite que o aluno envie o WhatsApp ou imprima na hora.
    setSelectedOrder(order);
    setView('print');
  };

  const deleteOrder = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este orçamento?')) {
      setOrders(prev => prev.filter(o => o.id !== id));
    }
  };

  const handlePrint = (order: ServiceOrder) => {
    setSelectedOrder(order);
    setView('print');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        onNavigate={setView} 
        currentView={view}
      />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
        {view === 'dashboard' && (
          <Dashboard 
            user={user} 
            orders={orders} 
            onNewOrder={() => setView('new')} 
            onViewList={() => setView('list')}
            onPrint={handlePrint}
          />
        )}
        
        {view === 'new' && (
          <OrderForm 
            user={user} 
            onSubmit={addOrder} 
            onCancel={() => setView('dashboard')} 
          />
        )}
        
        {view === 'list' && user.role === UserRole.ADMIN && (
          <OrderList 
            user={user} 
            orders={orders} 
            onDelete={deleteOrder} 
            onPrint={handlePrint}
          />
        )}

        {/* Liberado para alunos e admins acessarem os botões de ação */}
        {view === 'print' && selectedOrder && (
          <PrintView 
            order={selectedOrder} 
            onBack={() => setView('dashboard')} 
          />
        )}

        {view === 'monitor' && user.role === UserRole.ADMIN && (
          <Monitoring 
            orders={orders} 
            onViewOrder={handlePrint}
          />
        )}
      </main>

      <footer className="py-6 text-center text-slate-400 text-sm no-print">
        © {new Date().getFullYear()} OS PRO - Professor Maurício Cardoso
      </footer>
    </div>
  );
};

export default App;
