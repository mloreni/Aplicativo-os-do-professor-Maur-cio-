
import React, { useState } from 'react';
import { User, UserRole, ServiceOrder, ServiceItem } from '../types';
import { getAITechnicalAdvice } from '../services/geminiService';

interface OrderFormProps {
  user: User;
  onSubmit: (order: ServiceOrder) => void;
  onCancel: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ user, onSubmit, onCancel }) => {
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [equipment, setEquipment] = useState('');
  const [problemDescription, setProblemDescription] = useState('');
  const [technicalReport, setTechnicalReport] = useState('');
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [isAIThinking, setIsAIThinking] = useState(false);

  const isAdmin = user.role === UserRole.ADMIN;

  const addItem = () => {
    const newItem: ServiceItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      unitPrice: 0
    };
    setItems([...items, newItem]);
  };

  const updateItem = (id: string, field: keyof ServiceItem, value: any) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleAISuggest = async () => {
    if (!equipment || !problemDescription) {
      alert("Preencha o equipamento e o problema para a IA ajudar!");
      return;
    }
    setIsAIThinking(true);
    const advice = await getAITechnicalAdvice(equipment, problemDescription);
    if (advice) {
      setTechnicalReport(advice.report);
      if (confirm(`A IA sugeriu alguns itens. Deseja adicioná-los ao orçamento?`)) {
        const newItems: ServiceItem[] = advice.suggestedItems.map((si: any) => ({
          id: `ai_${Math.random()}`,
          description: si.item,
          quantity: 1,
          unitPrice: si.avgPrice
        }));
        setItems([...items, ...newItems]);
      }
    }
    setIsAIThinking(false);
  };

  const calculateTotal = () => {
    return items.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order: ServiceOrder = {
      id: Date.now().toString(),
      orderNumber: `OS-${Math.floor(Math.random() * 9000) + 1000}`,
      studentId: user.id,
      studentName: user.name,
      clientName,
      clientDocument: '',
      clientPhone,
      equipment,
      problemDescription,
      technicalReport,
      items,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
      totalValue: calculateTotal()
    };
    onSubmit(order);
  };

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-slate-900 px-8 py-6 text-white flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">Novo Orçamento Profissional</h2>
            <p className="text-slate-400 text-sm">Preencha os detalhes da ordem de serviço</p>
          </div>
          <button 
            type="button" 
            onClick={onCancel}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <h3 className="md:col-span-2 text-lg font-bold text-slate-800 border-b pb-2">Informações do Cliente</h3>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600">Nome do Cliente</label>
              <input 
                type="text" 
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Ex: João Silva"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600">Telefone / WhatsApp</label>
              <input 
                type="text" 
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="(00) 00000-0000"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <h3 className="md:col-span-2 text-lg font-bold text-slate-800 border-b pb-2">Detalhes do Serviço</h3>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-slate-600">Equipamento / Modelo</label>
              <input 
                type="text" 
                required
                value={equipment}
                onChange={(e) => setEquipment(e.target.value)}
                placeholder="Ex: Notebook Dell Inspiron 15"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-slate-600">Descrição do Defeito</label>
              <textarea 
                required
                value={problemDescription}
                onChange={(e) => setProblemDescription(e.target.value)}
                placeholder="Descreva o que o cliente relatou..."
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
              />
            </div>

            {/* ABA BATER PAPO (IA) - Visível para todos os usuários conforme solicitado */}
            <div className="md:col-span-2 flex items-center gap-4 bg-blue-50 p-4 rounded-xl">
              <button
                type="button"
                onClick={handleAISuggest}
                disabled={isAIThinking}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isAIThinking ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analisando...
                  </span>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Assistente IA (Gerar Laudo)
                  </>
                )}
              </button>
              <p className="text-xs text-blue-800">Use a inteligência artificial para escrever um relatório técnico profissional e sugerir peças.</p>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-slate-600">Laudo Técnico / Solução</label>
              <textarea 
                value={technicalReport}
                onChange={(e) => setTechnicalReport(e.target.value)}
                placeholder="Descrição técnica dos reparos realizados ou necessários..."
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
              />
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="text-lg font-bold text-slate-800">Itens e Serviços</h3>
              <button 
                type="button"
                onClick={addItem}
                className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:text-blue-700"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Adicionar Item
              </button>
            </div>

            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex flex-col md:flex-row gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 group">
                  <div className="flex-1 space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Descrição</label>
                    <input 
                      type="text" 
                      required
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      placeholder="Nome do product ou serviço"
                      className="w-full bg-transparent border-b border-slate-200 focus:border-blue-500 outline-none pb-1"
                    />
                  </div>
                  <div className="w-24 space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Qtd</label>
                    <input 
                      type="number" 
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))}
                      className="w-full bg-transparent border-b border-slate-200 focus:border-blue-500 outline-none pb-1"
                    />
                  </div>
                  <div className="w-32 space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Preço Unit.</label>
                    <input 
                      type="number" 
                      value={item.unitPrice}
                      onChange={(e) => updateItem(item.id, 'unitPrice', Number(e.target.value))}
                      className="w-full bg-transparent border-b border-slate-200 focus:border-blue-500 outline-none pb-1"
                    />
                  </div>
                  <div className="flex items-end pb-1">
                    <button 
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-red-400 hover:text-red-600 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
              {items.length === 0 && (
                <div className="text-center py-6 border-2 border-dashed border-slate-200 rounded-xl text-slate-400">
                  Adicione as peças ou serviços utilizados no orçamento.
                </div>
              )}
            </div>
          </section>

          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t gap-6">
            <div className="text-center md:text-left">
              <span className="text-slate-500 text-sm">Valor Total do Orçamento</span>
              <div className="text-4xl font-black text-slate-900">
                {calculateTotal().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </div>
            </div>
            
            <div className="flex gap-4 w-full md:w-auto">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 md:flex-none px-8 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 md:flex-none px-12 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
              >
                Gerar Orçamento
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;
