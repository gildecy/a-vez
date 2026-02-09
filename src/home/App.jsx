import React, { useState, useEffect, useRef } from 'react';
import { Bike, ArrowRight, Plus, Clock, Lock, CircleCheck } from 'lucide-react';


function App() {
  const [fila, setFila] = useState(() => {
    const salvo = localStorage.getItem('filaMotos');
    return salvo ? JSON.parse(salvo) : [];
  });
  const [placaInput, setPlacaInput] = useState('');
  const [agora, setAgora] = useState(() => Date.now());
  const inputRef = useRef(null);

  // Atualiza o tempo a cada segundo
  useEffect(() => {
    const interval = setInterval(() => setAgora(Date.now()), 1000);
    inputRef.current?.focus();
    return () => clearInterval(interval);
  }, []);

  // Salva no LocalStorage sempre que a fila mudar
  useEffect(() => {
    localStorage.setItem('filaMotos', JSON.stringify(fila));
  }, [fila]);

  const adicionarMoto = (e) => {
    e?.preventDefault();
    if (!placaInput || !placaInput.trim()) return;

    const novaMoto = { 
      id: Date.now() + Math.random(), 
      placa: placaInput.toUpperCase(), 
      entrada: Date.now() 
    };

    setFila(prev => [...prev, novaMoto]);
    setPlacaInput('');
    inputRef.current?.focus();
  };

  const calcularTempo = (entrada) => {
    const segundosTotal = Math.floor((agora - entrada) / 1000);
    const m = Math.floor(segundosTotal / 60);
    const s = segundosTotal % 60;
    return `${m}m ${s}s`;
  };

  return (
    /* FUNDO ANIMADO: Usando gradiente dinâmico com animação personalizada */
    <div className="min-h-screen w-full flex flex-col items-center p-4 md:p-8 font-sans text-slate-200 selection:bg-indigo-500/30 animate-gradient-x bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 bg-[length:400%_400%]">
      
      <div className="w-full max-w-xl space-y-6">
        
        {/* CARD DE ATENDIMENTO ATUAL (A VEZ) */}
        <div className="bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem] border border-slate-800 p-8 shadow-2xl relative overflow-hidden transition-all">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Bike size={75} className="text-indigo-500" />
          </div>
          
          <div className="relative z-10 text-center">
            <div className="flex justify-center mb-4">
              <span className="flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 rounded-full text-emerald-400 text-[10px] font-black tracking-widest uppercase border border-emerald-500/20">
                <CircleCheck size={14} /> Aguardando::
              </span>
            </div>
            
            <h1 className="text-xl md:text-3xl font-black tracking-tighter mb-2">
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">
    
  </span>
  <span className="text-white color-white">
   Next Grid...
  </span>
</h1>
            
            <h1 className="text-4xl md:text-8xl font-black text-white tracking-tighter mb-4 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">
              {fila.length > 0 ? fila[0].placa : "---"}
            </h1>

            {fila.length > 0 && (
              <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 px-6 py-2 rounded-full border border-indigo-500/30 font-mono font-bold animate-pulse">
                <Clock size={16} /> {calcularTempo(fila[0].entrada)}
              </div>
            )}
            
            <button 
              onClick={() => setFila(fila.slice(1))}
              disabled={fila.length === 0}
              className="mt-8 w-full bg-white hover:bg-indigo-50 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-black py-5 rounded-3xl transition-all active:scale-95 flex items-center justify-center gap-3 text-xl uppercase tracking-tighter shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            >
              Concluir Atendimento <ArrowRight size={11} />
            </button>
          </div>
        </div>

        {/* INPUT DE CADASTRO */}
        <form onSubmit={adicionarMoto} className="flex flex-col gap-3 group">
          <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] ml-6 group-focus-within:text-indigo-400 transition-colors">
            Registrar Entrada
          </label>
          <div className="relative flex items-center">
            <input 
              ref={inputRef}
              type="text" 
              placeholder="Nome"
              value={placaInput}
              onChange={(e) => setPlacaInput(e.target.value)}
              className="w-full bg-slate-900/90 border-3 border-slate-800 rounded-[2rem] px-10 py-8 text-4xl md:text-5xl font-black text-white placeholder:text-slate-800 outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/20 transition-all uppercase tracking-widest"
            />
            <button 
              type="submit"
              className="absolute right-4 h-16 w-16 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl flex items-center justify-center shadow-xl transition-all active:scale-90 hover:rotate-90"
            >
              <Plus size={32} strokeWidth={4} />
            </button>
          </div>
        </form>

        {/* LISTA DE ESPERA */}
        <div className="bg-slate-900/60 backdrop-blur-md rounded-[2.5rem] border border-slate-800/50 p-8">
          <div className="flex justify-between items-center mb-6 px-2">
            <h3 className="text-slate-500 font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-2">
              <Lock size={14} className="text-indigo-500/50" /> PRÓXIMOS DA FILA
            </h3>
            <span className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-lg font-mono text-xs font-bold uppercase">
              {fila.length > 1 ? `${fila.length - 1} aguardando` : 'Fila Vazia'}
            </span>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
            {fila.slice(1).map((moto, index) => (
              <div key={moto.id} className="flex justify-between items-center bg-slate-950/50 p-6 rounded-[1.5rem] border border-white/5 group hover:border-indigo-500/30 transition-all">
                <div className="flex items-center gap-6">
                  <span className="text-slate-800 font-black italic text-2xl group-hover:text-indigo-500/20 transition-colors">#{index + 2}</span>
                  <div>
                    <p className="text-3xl font-black text-slate-300 tracking-tight group-hover:text-white transition-colors">{moto.placa}</p>
                    <p className="text-[10px] font-mono text-indigo-500/70 font-bold uppercase tracking-widest flex items-center gap-1 mt-1">
                      <Clock size={12} /> {calcularTempo(moto.entrada)}
                    </p>
                  </div>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-white/5 opacity-50">
                  <Lock size={18} className="text-slate-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CSS INJECTOR PARA ANIMAÇÕES QUE O TAILWIND PRECISA NO CONFIG (SIMULADO AQUI) */}
      <style>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          animation: gradient-x 15s ease infinite;
        }
        /* Custom Scrollbar */
        .scrollbar-thin::-webkit-scrollbar { width: 6px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
      `}</style>
    </div>
  );
}

export default App;
