
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Trophy, Users, CheckCircle2, Award, Home } from 'lucide-react';

// Questions data provided by the user
const QUESTIONS = [
  { id: 1, q: "¿Cuántas islas tiene HK?", options: ["A) más de 200", "B) más de 300", "C) aproximadamente 260", "D) aproximadamente 160"], correct: "C" },
  { id: 2, q: "¿Cuál es el país con más husos horarios del mundo?", options: ["A) Los Estados Unidos", "B) Francia", "C) España", "D) Rusia"], correct: "B" },
  { id: 3, q: "La isla de los faisanes es una isla que pertenece unos meses a Francia y unos meses a España. ¿De quién es ahora?", options: ["A) España", "B) Francia"], correct: "B" },
  { id: 4, q: "¿Cuál es el único país de Latinoamérica que tiene una frontera con Francia?", options: ["A) Brasil", "B) Venezuela", "C) Colombia", "D) Argentina"], correct: "A" },
  { id: 5, q: "¿Qué famoso conquistador le tenía ailurofobia?", options: ["A) Alejandro Magno", "B) Atila", "C) Tarzán", "D) Napoleón"], correct: "D" },
  { id: 6, q: "¿En cuántos idiomas escribió Phil Collins la banda sonora de Tarzán?", options: ["A) 3", "B) 4", "C) 5", "D) 6"], correct: "C" },
  { id: 7, q: "¿Cuál es el país hispanoparlante con más premios nobel?", options: ["A) España", "B) Argentina", "C) Colombia", "D) Venezuela"], correct: "B" },
  { id: 8, q: "¿Qué premio ha ganado Trump en diciembre?", options: ["A) El premio Nobel de la Paz", "B) El premio FIFA de la Paz", "C) La medalla de Honor", "D) El corazón púrpura"], correct: "B" },
  { id: 9, q: "¿Quién fue la primera mujer que gobernó una potencia mundial pero que, para ser respetada, se vestía de hombre y llevaba una barba postiza?", options: ["A) Cleopatra", "B) Hatshepsut", "C) Nefertiti", "D) Nefertari"], correct: "B" },
  { id: 10, q: "¿Cuántos días ha pasado Zarkozy en la cárcel más cruel de la historia?", options: ["A) 10", "B) 20", "C) 21", "D) 31"], correct: "C" },
  { id: 11, q: "¿Cuál fue el primer ganador de Operación Triunfo?", options: ["A) Rosa de España", "B) Bisbal", "C) Bustamante", "D) Chenoa"], correct: "A" },
  { id: 12, q: "¿Qué grupo de música francés ganó un Grammy por su actuación en lo JJOO?", options: ["A) Aya Nakamura", "B) Paysage", "C) Ultravomit", "D) Gojira"], correct: "D" },
  { id: 13, q: "¿De qué país vienen las galletas de la fortuna?", options: ["A) China", "B) Japón", "C) Los Estados Unidos", "D) Francia, como las croquetas"], correct: "C" },
  { id: 14, q: "¿Con qué fruto seco se puede fabricar dinamita?", options: ["A) Almendra", "B) Nuez", "C) Anacardo", "D) Cacahuete"], correct: "D" },
  { id: 15, q: "¿En qué país es ilegal mascar chicle?", options: ["A) Hong Kong", "B) Singapur", "C) Vietnam", "D) Camboya"], correct: "B" },
  { id: 16, q: "¿En qué país se inventó la fregona?", options: ["A) En Francia, como las croquetas", "B) En España", "C) En China", "D) En Portugal"], correct: "B" },
  { id: 17, q: "¿Quién trabajó en el restaurante más antiguo del mundo “El Sobrino de Botín”?", options: ["A) Francisco de Goya", "B) Salvador Dalí", "C) Pablo Picasso", "D) Diego Velázquez"], correct: "A" },
  { id: 18, q: "¿Cuántas veces se ha pintado la Torre Eiffel?", options: ["A) 5", "B) 10", "C) 15", "D) 20"], correct: "D" },
  { id: 19, q: "¿Cuál era su color original?", options: ["A) Negro noche", "B) Blanco roto", "C) Rojo Venecia", "D) Verde moco"], correct: "C" },
  { id: 20, q: "¿Qué es ilegal hacer en las estaciones de tren de Francia desde 1910?", options: ["A) Hablar", "B) Besarse", "C) Abrazarse", "D) Tirar basura"], correct: "B" }
];

type GameState = 'START' | 'GROUPS_INTRO' | 'READY' | 'QUESTION' | 'ANSWER' | 'RANKING';

const TrivialApp = () => {
  const [gameState, setGameState] = useState<GameState>('START');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [scores, setScores] = useState<{ [key: number]: number }>({ 1: 0, 2: 0, 3: 0 });
  const [visibleGroups, setVisibleGroups] = useState<number[]>([]);

  // Animation for the 1, 2, 3 sequence
  useEffect(() => {
    if (gameState === 'GROUPS_INTRO') {
      // Fix: Used number[] instead of NodeJS.Timeout[] for browser compatibility
      const timers: any[] = [];
      [1, 2, 3].forEach((num, i) => {
        timers.push(setTimeout(() => {
          setVisibleGroups(prev => [...prev, num]);
        }, (i + 1) * 800));
      });
      
      timers.push(setTimeout(() => {
        setGameState('READY');
      }, 4000));

      return () => timers.forEach(t => clearTimeout(t));
    }
  }, [gameState]);

  const handleStart = () => {
    setGameState('GROUPS_INTRO');
  };

  const nextFromReady = () => {
    setGameState('QUESTION');
  };

  const showAnswer = () => {
    setGameState('ANSWER');
  };

  const assignPoint = (groupId: number | null) => {
    if (groupId !== null) {
      setScores(prev => ({ ...prev, [groupId]: prev[groupId] + 1 }));
    }
    
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setGameState('QUESTION');
    } else {
      setGameState('RANKING');
    }
  };

  const resetGame = () => {
    setGameState('START');
    setCurrentIdx(0);
    setScores({ 1: 0, 2: 0, 3: 0 });
    setVisibleGroups([]);
  };

  const renderContent = () => {
    switch (gameState) {
      case 'START':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-12 animate-in fade-in zoom-in duration-700">
            <h1 className="text-7xl font-black text-indigo-900 tracking-tighter drop-shadow-sm">
              PREGUNTAS EN FAMILIA
            </h1>
            <button 
              onClick={handleStart}
              className="px-12 py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-2xl font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl hover:shadow-indigo-200"
            >
              Comenzar
            </button>
          </div>
        );

      case 'GROUPS_INTRO':
        return (
          <div className="flex flex-col items-center justify-center h-full space-y-12">
            <h2 className="text-4xl font-bold text-indigo-900/60 uppercase tracking-widest">Equipos Participantes</h2>
            <div className="flex gap-16">
              {[1, 2, 3].map(num => (
                <div 
                  key={num} 
                  className={`w-32 h-32 md:w-48 md:h-48 rounded-3xl bg-white shadow-2xl flex items-center justify-center text-7xl font-black text-indigo-600 transition-all duration-500 transform ${visibleGroups.includes(num) ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
                >
                  {num}
                </div>
              ))}
            </div>
          </div>
        );

      case 'READY':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-12 animate-in zoom-in duration-500">
            <h1 className="text-8xl font-black text-rose-500 animate-bounce tracking-tighter">
              ¿PREPARADAS?
            </h1>
            <button 
              onClick={nextFromReady}
              className="group flex items-center gap-3 px-10 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-2xl font-bold transition-all shadow-lg"
            >
              ¡Vamos allá! <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        );

      case 'QUESTION':
      case 'ANSWER':
        const currentQ = QUESTIONS[currentIdx];
        const isAnswerMode = gameState === 'ANSWER';
        
        return (
          <div className="flex flex-col h-full max-w-5xl mx-auto py-8">
            <div className="flex justify-between items-center mb-8">
              <span className="text-indigo-900/40 font-bold text-xl uppercase tracking-widest">Pregunta {currentIdx + 1} de {QUESTIONS.length}</span>
              <div className="flex gap-4">
                {[1, 2, 3].map(id => (
                  <div key={id} className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl shadow-sm flex items-center gap-2">
                    <Users className="w-4 h-4 text-indigo-600" />
                    <span className="font-bold text-indigo-900">G{id}: {scores[id]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[2rem] shadow-2xl p-10 md:p-16 flex-1 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-500" 
                  style={{ width: `${((currentIdx + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>

              <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-12 leading-tight">
                {currentQ.q}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {currentQ.options.map((option) => {
                  const letter = option.charAt(0);
                  const isCorrect = isAnswerMode && letter === currentQ.correct;
                  return (
                    <div 
                      key={option}
                      className={`p-6 rounded-2xl border-4 transition-all text-xl font-medium ${
                        isCorrect 
                          ? 'bg-green-50 border-green-500 text-green-700 shadow-green-100 scale-[1.02]' 
                          : 'bg-slate-50 border-transparent text-slate-600'
                      }`}
                    >
                      {option}
                      {isCorrect && <CheckCircle2 className="inline ml-3 w-6 h-6 text-green-500" />}
                    </div>
                  );
                })}
              </div>

              {!isAnswerMode ? (
                <div className="flex justify-end mt-auto">
                  <button 
                    onClick={showAnswer}
                    className="group flex items-center gap-3 px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-2xl font-bold transition-all shadow-lg hover:shadow-indigo-200"
                  >
                    Ver Respuesta <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              ) : (
                <div className="mt-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-center text-slate-400 font-bold uppercase tracking-wider mb-6">¿Quién ha acertado?</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3].map(id => (
                      <button 
                        key={id}
                        onClick={() => assignPoint(id)}
                        className="py-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg transition-colors border border-indigo-200 flex items-center justify-center gap-2"
                      >
                        <Award className="w-5 h-5" /> Grupo {id}
                      </button>
                    ))}
                    <button 
                      onClick={() => assignPoint(null)}
                      className="py-4 bg-slate-50 hover:bg-slate-100 text-slate-400 rounded-xl font-bold text-lg transition-colors border border-slate-200"
                    >
                      Nadie
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 'RANKING':
        const sortedScores = Object.entries(scores)
          .map(([id, score]) => ({ id: Number(id), score }))
          .sort((a, b) => b.score - a.score);

        return (
          <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-4">
              <Trophy className="w-24 h-24 text-yellow-500 mx-auto animate-bounce" />
              <h1 className="text-6xl font-black text-indigo-900 uppercase">¡Final de la Partida!</h1>
              <p className="text-xl text-indigo-900/60 font-medium">Aquí están los resultados finales</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full px-4">
              {sortedScores.map((item, index) => (
                <div 
                  key={item.id}
                  // Fix: Explicitly cast index to number to ensure arithmetic operation is valid in strict TypeScript environments
                  className={`bg-white rounded-3xl p-8 shadow-xl flex flex-col items-center gap-4 transition-transform duration-700 delay-${(index as number) * 200} ${index === 0 ? 'scale-110 border-4 border-yellow-400 relative' : 'scale-100 opacity-90'}`}
                >
                  {index === 0 && <span className="absolute -top-4 bg-yellow-400 text-white px-4 py-1 rounded-full font-bold uppercase tracking-tighter shadow-sm">Ganador</span>}
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black text-white ${index === 0 ? 'bg-yellow-400' : index === 1 ? 'bg-slate-300' : 'bg-orange-400'}`}>
                    {index + 1}º
                  </div>
                  <div className="text-center">
                    <p className="text-slate-400 font-bold uppercase text-xs tracking-widest mb-1">Grupo</p>
                    <p className="text-4xl font-black text-indigo-900">{item.id}</p>
                  </div>
                  <div className="w-full h-px bg-slate-100 my-2" />
                  <div className="text-center">
                    <p className="text-5xl font-black text-indigo-600">{item.score}</p>
                    <p className="text-indigo-900/40 font-bold text-sm">Puntos</p>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={resetGame}
              className="flex items-center gap-2 px-8 py-4 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 rounded-2xl text-xl font-bold transition-all shadow-sm"
            >
              <Home className="w-6 h-6" /> Volver al Inicio
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFF] font-sans text-slate-900 overflow-hidden relative">
      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-rose-100/50 rounded-full blur-3xl pointer-events-none" />
      
      <main className="relative z-10 h-screen p-6 md:p-12">
        {renderContent()}
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;700;900&display=swap');
        body {
          font-family: 'Outfit', sans-serif;
        }
      `}</style>
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<TrivialApp />);
}
