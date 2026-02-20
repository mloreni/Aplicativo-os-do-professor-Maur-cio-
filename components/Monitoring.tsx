
import React, { useState } from 'react';
import { ServiceOrder } from '../types';

interface MonitoringProps {
  orders: ServiceOrder[];
  onViewOrder: (order: ServiceOrder) => void;
}

const Monitoring: React.FC<MonitoringProps> = ({ orders, onViewOrder }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Group orders by student
  const studentData = orders.reduce((acc, order) => {
    if (!acc[order.studentId]) {
      acc[order.studentId] = {
        name: order.studentName,
        totalOrders: 0,
        totalValue: 0,
        orders: []
      };
    }
    acc[order.studentId].totalOrders += 1;
    acc[order.studentId].totalValue += order.totalValue;
    acc[order.studentId].orders.push(order);
    return acc;
  }, {} as Record<string, { name: string; totalOrders: number; totalValue: number; orders: ServiceOrder[] }>);

  // Fix: Explicitly type the mapped data to resolve 'unknown' property access errors (lines 33-36)
  const students = Object.entries(studentData)
    .map(([id, data]: [string, { name: string; totalOrders: number; totalValue: number; orders: ServiceOrder[] }]) => ({
      id,
      name: data.name,
      totalOrders: data.totalOrders,
      totalValue: data.totalValue,
      orders: data.orders
    }))
    .filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => b.totalValue - a.totalValue);

  const globalTotalValue = orders.reduce((acc, o) => acc + o.totalValue, 0);
  const averageTicket = students.length > 0 ? globalTotalValue / orders.length : 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Painel de Monitoramento</h2>
        <p className="text-slate-500">Acompanhe o crescimento e histórico técnico de cada aluno.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-600 p-6 rounded-2xl shadow-lg shadow-emerald-100 text-white">
          <p className="text-emerald-100 text-xs font-bold uppercase tracking-widest mb-1">Faturamento Global</p>
          <p className="text-3xl font-black">{globalTotalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
          <div className="mt-4 flex items-center gap-2 text-emerald-200 text-xs font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            Soma de todos os orçamentos da rede
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Alunos Ativos</p>
          <p className="text-3xl font-black text-slate-800">{students.length}</p>
          <div className="mt-4 text-slate-400 text-xs font-medium">
            Alunos com pelo menos 1 orçamento gerado
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Ticket Médio Geral</p>
          <p className="text-3xl font-black text-slate-800">{averageTicket.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
          <div className="mt-4 text-slate-400 text-xs font-medium">
            Valor médio por serviço realizado
          </div>
        </div>
      </div>

      <div className="relative">
        <input 
          type="text"
          placeholder="Buscar aluno pelo nome..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border border-slate-200 rounded-2xl px-12 py-4 shadow-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
        <svg className="w-6 h-6 text-slate-300 absolute left-4 top-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <div className="space-y-4">
        {students.map(student => (
          <div key={student.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all group">
            <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center font-black text-lg">
                  {student.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">{student.name}</h3>
                  <p className="text-xs text-slate-400 uppercase font-black tracking-widest">
                    ID: {student.id.split('_')[1] || 'ADMIN'}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-8">
                <div className="text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Orçamentos</p>
                  <p className="font-black text-slate-800">{student.totalOrders}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Produzido</p>
                  <p className="font-black text-emerald-600">{student.totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border-t border-slate-100">
              <div className="px-6 py-4 flex items-center justify-between">
                <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Histórico Recente (Últimos 30)
                </h4>
              </div>
              <div className="overflow-x-auto max-h-64 overflow-y-auto">
                <table className="w-full text-left">
                  <thead className="text-[9px] uppercase font-black text-slate-400 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-2">Data</th>
                      <th className="px-6 py-2">OS</th>
                      <th className="px-6 py-2">Equipamento</th>
                      <th className="px-6 py-2 text-right">Valor</th>
                      <th className="px-6 py-2"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {student.orders.slice(0, 30).map(order => (
                      <tr key={order.id} className="text-xs hover:bg-white transition-colors">
                        <td className="px-6 py-3 text-slate-500">{new Date(order.createdAt).toLocaleDateString('pt-BR')}</td>
                        <td className="px-6 py-3 font-bold text-slate-700">{order.orderNumber}</td>
                        <td className="px-6 py-3 text-slate-600">{order.equipment}</td>
                        <td className="px-6 py-3 text-right font-black text-slate-800">
                          {order.totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </td>
                        <td className="px-6 py-3 text-right">
                          <button 
                            onClick={() => onViewOrder(order)}
                            className="text-blue-600 font-bold hover:underline"
                          >
                            Ver
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Monitoring;
