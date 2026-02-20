
import React, { useEffect } from 'react';
import { ServiceOrder } from '../types';

interface PrintViewProps {
  order: ServiceOrder;
  onBack: () => void;
}

declare global {
  interface Window {
    html2pdf: any;
  }
}

const PrintView: React.FC<PrintViewProps> = ({ order, onBack }) => {
  useEffect(() => {
    // Component setup
  }, []);

  const handlePrint = () => {
    try {
      window.focus();
      window.print();
    } catch (e) {
      console.error('Print error:', e);
      alert('Erro ao abrir a janela de impressão. Tente usar o atalho Ctrl+P.');
    }
  };

  const handleDownloadPDF = () => {
    const element = document.getElementById('order-content');
    if (!element) {
      alert('Erro ao gerar PDF: Conteúdo não encontrado.');
      return;
    }

    // Verifica se a biblioteca foi carregada pelo CDN
    const html2pdf = window.html2pdf;
    if (!html2pdf) {
      alert('Aguarde um momento, a ferramenta de PDF ainda está carregando...');
      return;
    }

    const opt = {
      margin: 10,
      filename: `Orcamento_${order.orderNumber}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true,
        letterRendering: true,
        logging: false
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Ocorreu um erro ao gerar o PDF. Tente usar o botão "Imprimir" e selecione "Salvar como PDF".');
    }
  };

  const handleWhatsApp = () => {
    const cleanPhone = order.clientPhone.replace(/\D/g, '');
    const itemsSummary = order.items
      .map(item => `- ${item.description}: ${item.unitPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`)
      .join('\n');

    const message = encodeURIComponent(
      `*Olá, ${order.clientName}!* 👋\n\n` +
      `Aqui é o técnico *${order.studentName}* da *OS PRO*.\n` +
      `Segue o orçamento para o seu equipamento: *${order.equipment}*\n\n` +
      `*Número da OS:* ${order.orderNumber}\n` +
      `*Resumo dos serviços:*\n${itemsSummary}\n\n` +
      `*Valor Total: ${order.totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}*\n\n` +
      `Fico no aguardo da sua aprovação para iniciar os serviços!`
    );

    window.open(`https://wa.me/${cleanPhone ? '55' + cleanPhone : ''}?text=${message}`, '_blank');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-4 no-print">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-800 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Voltar
        </button>
        
        <div className="flex flex-wrap justify-center gap-3 w-full lg:w-auto">
          <button 
            onClick={handlePrint}
            className="flex-1 sm:flex-none bg-slate-800 text-white px-5 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-900 transition-all shadow-lg shadow-slate-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Imprimir
          </button>
          
          <button 
            onClick={handleDownloadPDF}
            className="flex-1 sm:flex-none bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Baixar PDF
          </button>

          <button 
            onClick={handleWhatsApp}
            className="flex-1 sm:flex-none bg-green-600 text-white px-5 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-all shadow-lg shadow-green-100"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.316 1.592 5.448 0 9.886-4.438 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.818-.981zM10.515 6.911c-.226-.503-.463-.512-.677-.521l-.575-.007c-.198 0-.52.074-.791.372-.272.297-1.038 1.016-1.038 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.672-1.622-.922-2.227z"/>
            </svg>
            WhatsApp
          </button>
        </div>
      </div>

      <div id="order-content" className="bg-white p-12 shadow-sm border border-slate-100 rounded-sm print:shadow-none print:border-0 print:p-0">
        <div className="flex justify-between items-start border-b-2 border-slate-900 pb-8 mb-8">
          <div>
            <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none">Orçamento</h1>
            <p className="text-slate-500 mt-1 font-bold uppercase text-[10px] tracking-widest">OS PRO do Professor Maurício</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-blue-600">{order.orderNumber}</div>
            <div className="text-slate-500 font-bold">{new Date(order.createdAt).toLocaleDateString('pt-BR')}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12 mb-12">
          <div>
            <h3 className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Responsável Técnico</h3>
            <p className="font-bold text-slate-900 text-lg">{order.studentName}</p>
            <p className="text-sm text-slate-600">Instrutor: Professor Maurício Cardoso</p>
          </div>
          <div className="text-right">
            <h3 className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Cliente</h3>
            <p className="font-bold text-slate-900 text-lg">{order.clientName}</p>
            <p className="text-sm text-slate-600 font-medium">{order.clientPhone}</p>
          </div>
        </div>

        <div className="mb-12 bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <h3 className="text-xs font-black uppercase text-slate-900 mb-4 border-b border-slate-200 pb-2 tracking-wider">Informações do Equipamento</h3>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <span className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Equipamento</span>
              <p className="text-sm text-slate-800 font-bold">{order.equipment}</p>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Status Atual</span>
              <p className="text-sm text-slate-800 font-bold">{order.status}</p>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Defeito Relatado</span>
            <p className="text-sm text-slate-600 italic leading-relaxed">"{order.problemDescription}"</p>
          </div>
        </div>

        {order.technicalReport && (
          <div className="mb-12 px-2">
            <h3 className="text-xs font-black uppercase text-slate-900 mb-4 border-b border-slate-200 pb-2 tracking-wider">Parecer Técnico / Serviços Realizados</h3>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
              {order.technicalReport}
            </p>
          </div>
        )}

        <div className="mb-12 overflow-hidden rounded-xl border border-slate-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-6 py-4 text-[10px] uppercase font-black tracking-widest">Item / Descrição</th>
                <th className="px-6 py-4 text-[10px] uppercase font-black tracking-widest text-center">Qtd</th>
                <th className="px-6 py-4 text-[10px] uppercase font-black tracking-widest text-right">Unitário</th>
                <th className="px-6 py-4 text-[10px] uppercase font-black tracking-widest text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {order.items.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">{item.description}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 text-center font-medium">{item.quantity}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 text-right font-medium">
                    {item.unitPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </td>
                  <td className="px-6 py-4 text-sm font-black text-slate-900 text-right">
                    {(item.quantity * item.unitPrice).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end mb-24">
          <div className="w-72">
            <div className="flex justify-between py-2 border-b border-slate-100 px-2">
              <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Subtotal</span>
              <span className="font-bold text-slate-700">{order.totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
            </div>
            <div className="flex justify-between py-5 bg-slate-900 text-white px-6 rounded-b-2xl mt-2 shadow-xl shadow-slate-100">
              <span className="font-black uppercase text-xs tracking-widest">Total Geral</span>
              <span className="font-black text-xl">{order.totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-20 pt-16">
          <div className="border-t-2 border-slate-200 pt-4 text-center">
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Assinatura do Técnico</p>
            <p className="text-sm font-bold text-slate-800 uppercase">{order.studentName}</p>
          </div>
          <div className="border-t-2 border-slate-200 pt-4 text-center">
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Assinatura do Cliente</p>
            <p className="text-sm font-bold text-slate-800 uppercase">{order.clientName}</p>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-slate-100 text-center text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">
          Documento gerado eletronicamente em {new Date().toLocaleString('pt-BR')} • OS PRO
        </div>
      </div>
    </div>
  );
};

export default PrintView;