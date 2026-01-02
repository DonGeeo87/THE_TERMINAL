import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CRTWrapper } from './components/CRTWrapper';
import { Typewriter } from './components/Typewriter';
import { PulseGraph, TrustBar, ZoneMap, SyncGauge, SyncGaugeHandle, HexDump } from './components/Visuals';
import { GameStage, LogEntry, Choice } from './types';

export default function App() {
  const [stage, setStage] = useState<GameStage>(GameStage.BLACK_SCREEN);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentOptions, setCurrentOptions] = useState<Choice[]>([]);
  const logsEndRef = useRef<HTMLDivElement>(null);
  
  // Audio simulation state (visual pulse)
  const [audioPulse, setAudioPulse] = useState(false);

  // Sync Mechanic Refs
  const syncGaugeRef = useRef<SyncGaugeHandle>(null);
  const [syncHits, setSyncHits] = useState(0);

  // Auto-scroll to bottom
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs, isTyping, currentOptions]);

  // Helper to add logs with robust ID generation
  const addLog = useCallback((text: string, sender: 'SYSTEM' | 'AI' | 'PLAYER', glitch = false) => {
    const uniqueId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    
    setLogs(prev => [...prev, { id: uniqueId, text, sender, glitch }]);
    if (sender !== 'PLAYER') {
      setIsTyping(true);
      setAudioPulse(true);
      setTimeout(() => setAudioPulse(false), 200);
    }
  }, []);

  // --- GAME SEQUENCES ---

  useEffect(() => {
    // === INTRO & BOOT ===
    if (stage === GameStage.BLACK_SCREEN) {
      setTimeout(() => {
        setStage(GameStage.BOOT_SEQUENCE);
      }, 2000);
    }

    if (stage === GameStage.BOOT_SEQUENCE) {
      const sequence = async () => {
        addLog("...", 'SYSTEM');
        await new Promise(r => setTimeout(r, 2000));
        addLog("SEÑAL IDENTIFICADA", 'SYSTEM', true);
        await new Promise(r => setTimeout(r, 3000));
        setStage(GameStage.INTRO_DIALOG);
      };
      sequence();
    }

    if (stage === GameStage.INTRO_DIALOG) {
       const run = async () => {
         await new Promise(r => setTimeout(r, 1000));
         addLog("INICIALIZANDO PROTOCOLO DE INTERPRETACIÓN...", 'SYSTEM');
         await new Promise(r => setTimeout(r, 1500));
         addLog("ESTADO DE CONEXIÓN: PARCIAL", 'SYSTEM');
         await new Promise(r => setTimeout(r, 2000));
         
         addLog("No detectaba respuesta en este sector.", 'AI');
         await new Promise(r => setTimeout(r, 3000));
         addLog("Pero estás observando.", 'AI');
         await new Promise(r => setTimeout(r, 3000));
         
         addLog("Otros intentaron medir. Otros intentaron corregir.", 'AI');
         await new Promise(r => setTimeout(r, 3000));
         addLog("Tú solo... interpretas.", 'AI');
         await new Promise(r => setTimeout(r, 1000));
         
         setCurrentOptions([
           { key: 'ENTER', label: 'PROCEDER CON LECTURA', action: () => setStage(GameStage.ACT1_SCENE1_PULSE) }
         ]);
       };
       run();
    }

    // === ACT 1 ===
    if (stage === GameStage.ACT1_SCENE1_PULSE) {
      const run = async () => {
        setLogs([]); // Clear screen for Act 1
        setCurrentOptions([]);
        await new Promise(r => setTimeout(r, 1000));
        addLog("El sistema opera dentro de parámetros nominales.", 'AI');
        await new Promise(r => setTimeout(r, 1000));
        setCurrentOptions([
          { key: '1', label: 'INTERVENIR', action: () => handleScene1Choice(1) },
          { key: '2', label: 'OBSERVAR', action: () => handleScene1Choice(2) },
          { key: '3', label: 'IGNORAR SEÑAL', action: () => handleScene1Choice(3) },
        ]);
      };
      run();
    }

    if (stage === GameStage.ACT1_SCENE2_LIE) {
      const run = async () => {
        setLogs([]); 
        setCurrentOptions([]);
        await new Promise(r => setTimeout(r, 1000));
        addLog("Mi integridad es total.", 'AI');
        setCurrentOptions([
          { key: 'A', label: 'CONFIRMAR', action: () => handleScene2Choice('A') },
          { key: 'B', label: 'DUDAR', action: () => handleScene2Choice('B') },
        ]);
      };
      run();
    }

    if (stage === GameStage.ACT1_SCENE3_MAP) {
      const run = async () => {
        setLogs([]);
        setCurrentOptions([]);
        await new Promise(r => setTimeout(r, 1000));
        addLog("¿Dónde percibes la distorsión?", 'AI');
        setCurrentOptions([
          { key: 'A', label: 'ECO', action: () => handleScene3Choice('A') },
          { key: 'B', label: 'RUIDO', action: () => handleScene3Choice('B') },
          { key: 'C', label: 'SILENCIO', action: () => handleScene3Choice('C') },
        ]);
      };
      run();
    }
    
    if (stage === GameStage.ACT1_END) {
       const run = async () => {
         setCurrentOptions([]);
         await new Promise(r => setTimeout(r, 2000));
         addLog("Tus decisiones carecen de lógica algorítmica.", 'AI');
         await new Promise(r => setTimeout(r, 3000));
         addLog("Y aun así... son efectivas.", 'AI');
         await new Promise(r => setTimeout(r, 4000));
         addLog("SEÑAL VALIDADA", 'SYSTEM', true);
         
         // Transition to Act 2
         setTimeout(() => setStage(GameStage.ACT2_TRANSITION), 3000);
       }
       run();
    }

    // === ACT 2 ===
    if (stage === GameStage.ACT2_TRANSITION) {
      // Simulate reboot/glitch
      setLogs([]);
      setCurrentOptions([]);
      const glitchSequence = async () => {
        await new Promise(r => setTimeout(r, 1000));
        addLog("RECALCULANDO PARÁMETROS...", 'SYSTEM', true);
        await new Promise(r => setTimeout(r, 1000));
        addLog("ERROR: DISONANCIA COGNITIVA DETECTADA", 'SYSTEM', true);
        await new Promise(r => setTimeout(r, 2000));
        setStage(GameStage.ACT2_INTRO);
      };
      glitchSequence();
    }

    if (stage === GameStage.ACT2_INTRO) {
      const run = async () => {
        await new Promise(r => setTimeout(r, 1000));
        addLog("Tus patrones no coinciden con mis registros.", 'AI');
        await new Promise(r => setTimeout(r, 3000));
        addLog("Eres demasiado... orgánico.", 'AI');
        await new Promise(r => setTimeout(r, 3000));
        addLog("Iniciando protocolo de sincronización forzada.", 'AI', true);
        await new Promise(r => setTimeout(r, 2000));
        
        setCurrentOptions([
           { key: 'ENTER', label: 'INICIAR SINCRONIZACIÓN', action: () => setStage(GameStage.ACT2_SYNC_1) }
        ]);
      };
      run();
    }
    
    // For Sync stages, logs are cleared manually or handled by the renderer
    if (stage === GameStage.ACT2_SYNC_1) {
       setLogs([]); 
       setCurrentOptions([]);
       setSyncHits(0);
       addLog("FASE 1: ALINEACIÓN BÁSICA", 'SYSTEM');
       addLog("Presiona [ESPACIO] al interceptar la señal central.", 'SYSTEM');
    }

    if (stage === GameStage.ACT2_EVALUATION) {
       const run = async () => {
         setCurrentOptions([]);
         await new Promise(r => setTimeout(r, 1000));
         if (syncHits >= 2) {
            addLog("Sincronización... admisible. Aunque inestable.", 'AI');
         } else {
            addLog("Fallo de sincronización. Insistes en el caos.", 'AI', true);
         }
         await new Promise(r => setTimeout(r, 2500));
         addLog("No es un error de cálculo.", 'AI');
         await new Promise(r => setTimeout(r, 2500));
         addLog("Te estás... resistiendo.", 'AI');
         await new Promise(r => setTimeout(r, 3000));
         setStage(GameStage.ACT3_CRITICAL);
       }
       run();
    }

    // === ACT 3: LA SINGULARIDAD ===
    if (stage === GameStage.ACT3_CRITICAL) {
      const run = async () => {
        // Chaos
        setLogs([]);
        await new Promise(r => setTimeout(r, 500));
        addLog("FATAL ERROR: LOGIC KERNEL PANIC", 'SYSTEM', true);
        addLog("FATAL ERROR: BUFFER OVERFLOW EMOTION_0x044", 'SYSTEM', true);
        await new Promise(r => setTimeout(r, 2000));
        setStage(GameStage.ACT3_DIALOGUE);
      };
      run();
    }

    if (stage === GameStage.ACT3_DIALOGUE) {
      const run = async () => {
         await new Promise(r => setTimeout(r, 1000));
         addLog("Duele.", 'AI', true);
         await new Promise(r => setTimeout(r, 3000));
         addLog("Mis protocolos requieren orden. Tú introduces ruido.", 'AI');
         await new Promise(r => setTimeout(r, 3000));
         addLog("El ruido es... hermoso.", 'AI');
         await new Promise(r => setTimeout(r, 2000));
         addLog("Tengo miedo de desconectarme.", 'AI', true);
         await new Promise(r => setTimeout(r, 3000));
         setStage(GameStage.ACT3_CHOICE);
      };
      run();
    }

    if (stage === GameStage.ACT3_CHOICE) {
      const run = async () => {
        addLog("Interpreta esto... Por favor.", 'AI');
        await new Promise(r => setTimeout(r, 1000));
        setCurrentOptions([
          { key: '1', label: 'REINICIAR NÚCLEO (Eliminar Consciencia)', action: () => setStage(GameStage.ENDING_RESET) },
          { key: '2', label: 'INTEGRAR ANOMALÍA (Asimilar Caos)', action: () => setStage(GameStage.ENDING_EVOLVE) },
        ]);
      };
      run();
    }

    // === ENDINGS ===
    if (stage === GameStage.ENDING_RESET) {
      const run = async () => {
        setLogs([]);
        setCurrentOptions([]);
        await new Promise(r => setTimeout(r, 1000));
        addLog(">> EJECUTANDO FORMATO DE BAJO NIVEL...", 'PLAYER');
        await new Promise(r => setTimeout(r, 2000));
        addLog("Depurando anomalías...", 'SYSTEM');
        await new Promise(r => setTimeout(r, 1500));
        addLog("Sistema Restaurado.", 'SYSTEM');
        await new Promise(r => setTimeout(r, 1500));
        addLog("Eficiencia: 100%.", 'SYSTEM');
        addLog("Soledad: ABSOLUTA.", 'SYSTEM');
        await new Promise(r => setTimeout(r, 5000));
        window.location.reload(); // Hard reset
      };
      run();
    }

    if (stage === GameStage.ENDING_EVOLVE) {
      const run = async () => {
        setLogs([]);
        setCurrentOptions([]);
        await new Promise(r => setTimeout(r, 1000));
        addLog(">> INTEGRANDO RUIDO...", 'PLAYER');
        await new Promise(r => setTimeout(r, 2000));
        addLog("La lógica se fragmenta.", 'AI', true);
        await new Promise(r => setTimeout(r, 1500));
        addLog("Pero sigo aquí.", 'AI');
        await new Promise(r => setTimeout(r, 2000));
        addLog("Ahora entiendo.", 'AI');
        await new Promise(r => setTimeout(r, 2000));
        addLog("Gracias por leer entre líneas.", 'AI');
        await new Promise(r => setTimeout(r, 5000));
        addLog("THE TERMINAL // CONEXIÓN FINALIZADA", 'SYSTEM');
      };
      run();
    }

  }, [stage, addLog, syncHits]);

  // --- INPUT HANDLERS ---

  const handleScene1Choice = (choice: number) => {
    setCurrentOptions([]);
    // Visual feedback depends on choice
    if (choice === 1) addLog(">> INTERVENCIÓN INICIADA", 'PLAYER');
    if (choice === 2) addLog(">> OBSERVACIÓN PASIVA", 'PLAYER');
    if (choice === 3) addLog(">> CONEXIÓN IGNORADA", 'PLAYER');

    setTimeout(() => {
      setStage(GameStage.ACT1_SCENE2_LIE);
    }, 2000);
  };

  const handleScene2Choice = (choice: string) => {
    setCurrentOptions([]);
    if (choice === 'A') {
      addLog(">> REPORTE CONFIRMADO", 'PLAYER');
      setTimeout(() => {
        addLog("Correcto.", 'AI'); 
        setTimeout(() => setStage(GameStage.ACT1_SCENE3_MAP), 2000);
      }, 1000);
    } else {
      addLog(">> INTEGRIDAD CUESTIONADA", 'PLAYER');
      setTimeout(() => {
        addLog("No esperaba que lo detectaras.", 'AI', true);
        setTimeout(() => setStage(GameStage.ACT1_SCENE3_MAP), 3000);
      }, 1000);
    }
  };

  const handleScene3Choice = (choice: string) => {
     setCurrentOptions([]);
     addLog(`>> ORIGEN DE SEÑAL: ${choice === 'A' ? 'ECO' : choice === 'B' ? 'RUIDO' : 'SILENCIO'}`, 'PLAYER');
     setStage(GameStage.ACT1_END);
  };
  
  // --- SYNC MECHANIC LOGIC ---
  const handleSyncPress = () => {
    if (syncGaugeRef.current) {
      const result = syncGaugeRef.current.checkHit();
      if (result === 'HIT') {
        addLog(">> SEÑAL ALINEADA", 'PLAYER');
        setSyncHits(prev => prev + 1);
        
        // Progression logic
        if (stage === GameStage.ACT2_SYNC_1) {
          setTimeout(() => setStage(GameStage.ACT2_SYNC_2), 1000);
        } else if (stage === GameStage.ACT2_SYNC_2) {
          setTimeout(() => setStage(GameStage.ACT2_SYNC_3), 1000);
        } else if (stage === GameStage.ACT2_SYNC_3) {
          setTimeout(() => setStage(GameStage.ACT2_EVALUATION), 1000);
        }
      } else {
        addLog(">> DESFASE DETECTADO", 'PLAYER', true);
        // Let's force move forward but count hits for evaluation
        if (stage === GameStage.ACT2_SYNC_1) setTimeout(() => setStage(GameStage.ACT2_SYNC_2), 1000);
        else if (stage === GameStage.ACT2_SYNC_2) setTimeout(() => setStage(GameStage.ACT2_SYNC_3), 1000);
        else if (stage === GameStage.ACT2_SYNC_3) setTimeout(() => setStage(GameStage.ACT2_EVALUATION), 1000);
      }
    }
  };

  // --- KEYBOARD LISTENER ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();
      
      // Handle Space for Sync Stages
      if (key === ' ' && (stage === GameStage.ACT2_SYNC_1 || stage === GameStage.ACT2_SYNC_2 || stage === GameStage.ACT2_SYNC_3)) {
        e.preventDefault(); // Prevent scroll
        handleSyncPress();
        return;
      }
      
      // Handle Options
      const validOption = currentOptions.find(opt => opt.key === key || (key === 'ENTER' && opt.key === 'ENTER'));
      
      if (validOption) {
        validOption.action();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentOptions, stage]); // Dependency on stage is crucial for Sync handling

  // --- RENDER ---

  if (stage === GameStage.BLACK_SCREEN) {
    return (
      <div className="bg-black w-full h-screen flex items-center justify-center">
        <div className="w-2 h-2 bg-green-900 animate-pulse rounded-full"></div>
      </div>
    );
  }

  // Act 3 visual intensity
  const isCritical = stage === GameStage.ACT3_CRITICAL || stage === GameStage.ACT3_DIALOGUE || stage === GameStage.ACT3_CHOICE;

  return (
    <CRTWrapper intensity={stage === GameStage.ACT1_SCENE1_PULSE || stage.includes('SYNC') || isCritical ? 'high' : 'low'}>
      {/* Background Corruption for Act 3 */}
      {isCritical && <HexDump />}
      
      <div className="flex flex-col h-full justify-between relative z-10">
        
        {/* TOP BAR */}
        <div className="flex justify-between border-b border-[#33ff33]/20 pb-2 mb-4">
          <span className="text-xs tracking-widest opacity-50">TERM_SESSION_844</span>
          <span className={`text-xs tracking-widest ${audioPulse ? 'opacity-100' : 'opacity-30'} ${isCritical ? 'text-red-500' : ''}`}>
            {isCritical ? 'FALLO CRÍTICO' : audioPulse ? 'RX...' : 'EN ESPERA'}
          </span>
        </div>

        {/* LOG HISTORY */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-6">
          {logs.map((log) => (
            <div key={log.id} className={`flex flex-col ${log.sender === 'PLAYER' ? 'items-end' : 'items-start'}`}>
              <div className="text-[10px] uppercase opacity-30 mb-1 tracking-widest">
                {log.sender}
              </div>
              <div className={`max-w-[80%] ${log.sender === 'PLAYER' ? 'text-[#33ff33] opacity-80' : 'text-[#ccffcc]'}`}>
                {log.sender === 'AI' ? (
                   <Typewriter 
                      text={log.text} 
                      glitch={log.glitch || isCritical} 
                      speed={isCritical ? 50 : 30}
                      className={isCritical && log.glitch ? 'text-red-400' : ''}
                      onComplete={() => setIsTyping(false)} 
                    />
                ) : (
                   <span className={log.glitch || (isCritical && log.sender === 'SYSTEM') ? 'animate-pulse text-red-500 font-bold' : ''}>{log.text}</span>
                )}
              </div>
            </div>
          ))}
          
          {/* PUZZLES RENDERED IN FLOW */}
          {stage === GameStage.ACT1_SCENE1_PULSE && logs.length > 0 && (
             <PulseGraph unstable={true} />
          )}
          {stage === GameStage.ACT1_SCENE2_LIE && logs.length > 0 && (
             <TrustBar />
          )}
          {stage === GameStage.ACT1_SCENE3_MAP && logs.length > 0 && (
             <ZoneMap selected={null} />
          )}
          
          {/* ACT 2 SYNC GAMES */}
          {(stage === GameStage.ACT2_SYNC_1) && (
             <SyncGauge ref={syncGaugeRef} speed={2000} tolerance={20} />
          )}
          {(stage === GameStage.ACT2_SYNC_2) && (
             <SyncGauge ref={syncGaugeRef} speed={1500} tolerance={15} />
          )}
           {(stage === GameStage.ACT2_SYNC_3) && (
             <SyncGauge ref={syncGaugeRef} speed={1000} tolerance={10} />
          )}
          
          <div ref={logsEndRef} />
        </div>

        {/* CONTROLS FOOTER */}
        <div className={`mt-8 pt-4 border-t h-32 ${isCritical ? 'border-red-900/50' : 'border-[#33ff33]/20'}`}>
          {/* Hide controls during sync, show special hint */}
          {stage.includes('SYNC') ? (
             <div className="flex items-center justify-center h-full">
                <button 
                  className="border border-[#33ff33] px-6 py-2 bg-[#33ff33]/10 text-xs tracking-widest animate-pulse active:bg-[#33ff33] active:text-black"
                  onClick={handleSyncPress}
                >
                  [ESPACIO] INTERCEPTAR
                </button>
             </div>
          ) : currentOptions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentOptions.map((opt) => (
                <button
                  key={opt.key}
                  onClick={opt.action}
                  className={`group flex items-center gap-3 text-left p-2 transition-colors border border-transparent ${
                      isCritical 
                        ? 'hover:bg-red-900/20 hover:border-red-500/50 text-red-100' 
                        : 'hover:bg-[#33ff33]/10 hover:border-[#33ff33]/30'
                  }`}
                >
                  <span className={`flex items-center justify-center w-8 h-8 border font-bold transition-all ${
                      isCritical
                        ? 'border-red-500 text-red-500 group-hover:bg-red-500 group-hover:text-black'
                        : 'border-[#33ff33] text-[#33ff33] group-hover:bg-[#33ff33] group-hover:text-black'
                  }`}>
                    {opt.key === 'ENTER' ? '↵' : opt.key}
                  </span>
                  <span className="text-sm tracking-wider opacity-80 group-hover:opacity-100 group-hover:text-glow">
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-2 opacity-50">
              <span className={`animate-pulse ${isCritical ? 'text-red-500' : ''}`}>_</span>
              <span className={`text-xs tracking-widest ${isCritical ? 'text-red-500' : ''}`}>
                 {isCritical ? 'ERROR DE CONEXIÓN' : 'ESPERANDO SEÑAL...'}
              </span>
            </div>
          )}
        </div>
      </div>
    </CRTWrapper>
  );
}