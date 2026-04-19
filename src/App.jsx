import React, { useState, useEffect } from 'react';
import { Film, Tv, Gamepad2, Trophy, Clock, ChevronRight, ArrowLeft, Play, RotateCcw, Home, Award, Target, Search, X, Crown, Medal, Sparkles, Zap } from 'lucide-react';

// LORECHECK - Copy this entire file contents into src/App.jsx
// Then make sure to import it in src/main.jsx

export default function Lorecheck() {
  const [screen, setScreen] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('play');

  const [portfolio, setPortfolio] = useState({
    totalScore: 0,
    gamesPlayed: 0,
    categoryStats: {},
    history: []
  });

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTitle, setSelectedTitle] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [gameQuestions, setGameQuestions] = useState([]);
  const [showQuitConfirm, setShowQuitConfirm] = useState(false);

  const otherPlayers = [
    { id: 'p1', name: 'Layla.K', avatar: '🦊', totalScore: 4850, movies: 2100, series: 1650, games: 1100 },
    { id: 'p2', name: 'Fahad99', avatar: '🐺', totalScore: 4200, movies: 1800, series: 1600, games: 800 },
    { id: 'p3', name: 'Nora_Q8', avatar: '🦋', totalScore: 3950, movies: 1500, series: 2000, games: 450 },
    { id: 'p4', name: 'MrNerd', avatar: '🤓', totalScore: 3700, movies: 1200, series: 1400, games: 1100 },
    { id: 'p5', name: 'Saeed.X', avatar: '🦁', totalScore: 3400, movies: 2200, series: 700, games: 500 },
    { id: 'p6', name: 'Dana_M', avatar: '🌸', totalScore: 3100, movies: 900, series: 1600, games: 600 },
    { id: 'p7', name: 'AhmadGamez', avatar: '🎮', totalScore: 2850, movies: 500, series: 800, games: 1550 },
    { id: 'p8', name: 'Reem', avatar: '🌙', totalScore: 2500, movies: 1000, series: 1200, games: 300 },
    { id: 'p9', name: 'Khaled.3', avatar: '🔥', totalScore: 2200, movies: 700, series: 900, games: 600 },
    { id: 'p10', name: 'Aisha', avatar: '🌺', totalScore: 1950, movies: 850, series: 700, games: 400 }
  ];

  // Load portfolio
  useEffect(() => {
    const load = async () => {
      try {
        const res = await window.storage.get('lorecheck_portfolio');
        if (res?.value) setPortfolio(JSON.parse(res.value));
      } catch (e) {}
    };
    load();
  }, []);

  // Save portfolio
  useEffect(() => {
    if (portfolio.gamesPlayed > 0) {
      window.storage.set('lorecheck_portfolio', JSON.stringify(portfolio)).catch(() => {});
    }
  }, [portfolio]);

  // Timer
  useEffect(() => {
    if (screen !== 'game' || showFeedback || showQuitConfirm) return;
    if (timeLeft <= 0) { handleTimeout(); return; }
    const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, screen, showFeedback, showQuitConfirm]);

  const categories = {
    movies: {
      name: 'Movies', icon: Film, gradient: 'from-pink-400 to-rose-500',
      titles: [
        { id: 'hp', name: 'Harry Potter', emoji: '⚡', available: true },
        { id: 'mcu', name: 'Marvel (MCU)', emoji: '🦸', available: false }
      ]
    },
    series: {
      name: 'Series', icon: Tv, gradient: 'from-cyan-400 to-teal-500',
      titles: [
        { id: 'bb', name: 'Breaking Bad', emoji: '💊', available: true },
        { id: 'got', name: 'Game of Thrones', emoji: '🐉', available: false }
      ]
    },
    games: {
      name: 'Popular Games', icon: Gamepad2, gradient: 'from-amber-400 to-orange-500',
      titles: [
        { id: 'witcher', name: 'The Witcher 3', emoji: '⚔️', available: false },
        { id: 'gta', name: 'GTA V', emoji: '🚗', available: false }
      ]
    }
  };

  const difficulties = {
    easy: { name: 'Easy', questions: 20, timer: 45, points: 10, color: 'from-green-400 to-emerald-500', emoji: '🌱' },
    medium: { name: 'Medium', questions: 25, timer: 30, points: 15, color: 'from-yellow-400 to-orange-500', emoji: '🔥' },
    hard: { name: 'Hard', questions: 30, timer: 15, points: 20, color: 'from-red-400 to-pink-500', emoji: '⚡' }
  };

  // Scene illustrations
  const SceneIllustration = ({ scene }) => {
    const scenes = {
      hogwarts: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e3a8a"/><stop offset="1" stopColor="#7c2d12"/></linearGradient>
          </defs>
          <rect width="400" height="240" fill="url(#sky)"/>
          <circle cx="320" cy="60" r="28" fill="#fef3c7"/>
          <circle cx="320" cy="60" r="28" fill="#1e3a8a" opacity="0.15"/>
          <circle cx="50" cy="40" r="1.5" fill="white"/><circle cx="120" cy="25" r="1" fill="white"/><circle cx="200" cy="50" r="1.2" fill="white"/><circle cx="260" cy="30" r="1" fill="white"/>
          <path d="M 0 180 L 50 120 L 90 140 L 120 100 L 150 130 L 200 90 L 250 120 L 300 95 L 340 125 L 400 150 L 400 240 L 0 240 Z" fill="#1e293b"/>
          <rect x="140" y="130" width="20" height="60" fill="#0f172a"/><polygon points="140,130 150,100 160,130" fill="#78350f"/>
          <rect x="180" y="110" width="30" height="80" fill="#0f172a"/><polygon points="180,110 195,75 210,110" fill="#78350f"/>
          <rect x="220" y="120" width="25" height="70" fill="#0f172a"/><polygon points="220,120 232,88 245,120" fill="#78350f"/>
          <rect x="148" y="155" width="5" height="7" fill="#fbbf24"/><rect x="188" y="140" width="5" height="7" fill="#fbbf24"/><rect x="198" y="160" width="5" height="7" fill="#fbbf24"/><rect x="225" y="150" width="4" height="6" fill="#fbbf24"/>
        </svg>
      ),
      wand: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs><radialGradient id="spark" cx="0.5" cy="0.5"><stop offset="0" stopColor="#fde047"/><stop offset="1" stopColor="#f59e0b" stopOpacity="0"/></radialGradient></defs>
          <rect width="400" height="240" fill="#1e1b4b"/>
          <circle cx="280" cy="80" r="60" fill="url(#spark)"/>
          <circle cx="280" cy="80" r="30" fill="url(#spark)"/>
          <g transform="rotate(-25 150 180)"><rect x="50" y="175" width="180" height="10" fill="#78350f" rx="2"/><rect x="220" y="172" width="15" height="16" fill="#451a03" rx="2"/><circle cx="50" cy="180" r="7" fill="#a16207"/></g>
          <circle cx="260" cy="60" r="2" fill="#fde047"/><circle cx="300" cy="70" r="1.5" fill="#fde047"/><circle cx="280" cy="100" r="2" fill="#fde047"/><circle cx="320" cy="90" r="1" fill="#fde047"/>
        </svg>
      ),
      owl: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <rect width="400" height="240" fill="#0c4a6e"/>
          <circle cx="50" cy="40" r="1" fill="white"/><circle cx="100" cy="30" r="1" fill="white"/><circle cx="340" cy="50" r="1" fill="white"/>
          <ellipse cx="200" cy="140" rx="70" ry="80" fill="#f9fafb"/>
          <ellipse cx="200" cy="150" rx="50" ry="60" fill="#e5e7eb"/>
          <circle cx="175" cy="115" r="18" fill="white"/><circle cx="225" cy="115" r="18" fill="white"/>
          <circle cx="175" cy="115" r="10" fill="#fbbf24"/><circle cx="225" cy="115" r="10" fill="#fbbf24"/>
          <circle cx="175" cy="115" r="5" fill="#0f172a"/><circle cx="225" cy="115" r="5" fill="#0f172a"/>
          <polygon points="195,130 205,130 200,142" fill="#f59e0b"/>
        </svg>
      ),
      lion: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <rect width="400" height="240" fill="#7f1d1d"/>
          <rect x="100" y="40" width="200" height="160" fill="#991b1b" rx="8"/>
          <circle cx="200" cy="110" r="55" fill="#ca8a04"/>
          <g>{[0,45,90,135,180,225,270,315].map(a => <polygon key={a} points="200,110 210,70 190,70" fill="#a16207" transform={`rotate(${a} 200 110)`}/>)}</g>
          <circle cx="200" cy="115" r="35" fill="#fbbf24"/>
          <circle cx="185" cy="105" r="4" fill="#0f172a"/><circle cx="215" cy="105" r="4" fill="#0f172a"/>
          <path d="M 185 125 Q 200 135 215 125" stroke="#0f172a" strokeWidth="3" fill="none" strokeLinecap="round"/>
        </svg>
      ),
      serpent: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <rect width="400" height="240" fill="#14532d"/>
          <rect x="100" y="40" width="200" height="160" fill="#166534" rx="8"/>
          <path d="M 120 190 Q 180 120 150 80 Q 200 60 230 100 Q 280 140 270 180" stroke="#10b981" strokeWidth="16" fill="none" strokeLinecap="round"/>
          <circle cx="265" cy="180" r="12" fill="#065f46"/>
          <circle cx="258" cy="174" r="3" fill="#fbbf24"/>
          <path d="M 272 183 L 280 178 L 276 185 L 282 183" stroke="#dc2626" strokeWidth="2" fill="none"/>
        </svg>
      ),
      train: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <rect width="400" height="240" fill="#1e3a8a"/>
          <rect x="0" y="180" width="400" height="60" fill="#44403c"/>
          <rect x="0" y="180" width="400" height="5" fill="#78716c"/>
          <rect x="50" y="120" width="300" height="60" fill="#991b1b" rx="6"/>
          <rect x="80" y="90" width="80" height="40" fill="#991b1b" rx="8"/>
          <rect x="90" y="100" width="60" height="20" fill="#fbbf24"/>
          <rect x="180" y="130" width="30" height="40" fill="#fef3c7" rx="2"/>
          <rect x="220" y="130" width="30" height="40" fill="#fef3c7" rx="2"/>
          <rect x="260" y="130" width="30" height="40" fill="#fef3c7" rx="2"/>
          <rect x="300" y="130" width="30" height="40" fill="#fef3c7" rx="2"/>
          <circle cx="100" cy="195" r="15" fill="#0f172a"/><circle cx="100" cy="195" r="6" fill="#44403c"/>
          <circle cx="200" cy="195" r="15" fill="#0f172a"/><circle cx="200" cy="195" r="6" fill="#44403c"/>
          <circle cx="300" cy="195" r="15" fill="#0f172a"/><circle cx="300" cy="195" r="6" fill="#44403c"/>
          <ellipse cx="120" cy="70" rx="20" ry="15" fill="#f9fafb" opacity="0.8"/>
        </svg>
      ),
      scar: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <rect width="400" height="240" fill="#1e1b4b"/>
          <circle cx="200" cy="120" r="90" fill="#fde68a"/>
          <circle cx="175" cy="110" r="6" fill="#0f172a"/><circle cx="225" cy="110" r="6" fill="#0f172a"/>
          <path d="M 180 140 Q 200 150 220 140" stroke="#0f172a" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M 170 70 L 180 85 L 175 95 L 185 105" stroke="#dc2626" strokeWidth="5" fill="none" strokeLinecap="round"/>
          <rect x="140" y="60" width="120" height="25" fill="#44403c" rx="4"/>
          <rect x="155" y="65" width="90" height="15" fill="#1c1917" rx="2"/>
        </svg>
      ),
      potion: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <rect width="400" height="240" fill="#581c87"/>
          <rect x="100" y="60" width="200" height="160" fill="#1e1b4b" rx="6"/>
          <path d="M 170 100 L 170 140 Q 150 150 150 180 Q 150 210 200 210 Q 250 210 250 180 Q 250 150 230 140 L 230 100 Z" fill="#10b981" opacity="0.7"/>
          <path d="M 170 100 L 170 140 Q 150 150 150 180 Q 150 210 200 210 Q 250 210 250 180 Q 250 150 230 140 L 230 100 Z" stroke="#fef3c7" strokeWidth="2" fill="none"/>
          <rect x="165" y="90" width="70" height="12" fill="#78350f" rx="2"/>
          <circle cx="180" cy="180" r="6" fill="#fef3c7" opacity="0.5"/>
          <circle cx="220" cy="170" r="4" fill="#fef3c7" opacity="0.6"/>
          <circle cx="200" cy="190" r="5" fill="#fef3c7" opacity="0.4"/>
        </svg>
      ),
      castle: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs><linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0369a1"/><stop offset="1" stopColor="#7c3aed"/></linearGradient></defs>
          <rect width="400" height="240" fill="url(#skyC)"/>
          <rect x="0" y="170" width="400" height="70" fill="#166534"/>
          <rect x="80" y="100" width="240" height="80" fill="#57534e"/>
          <rect x="80" y="100" width="240" height="12" fill="#44403c"/>
          {[80,110,140,170,200,230,260,290,320].map(x => <rect key={x} x={x} y="90" width="15" height="20" fill="#57534e"/>)}
          <rect x="180" y="60" width="40" height="120" fill="#78716c"/>
          <polygon points="180,60 200,30 220,60" fill="#dc2626"/>
          <rect x="190" y="120" width="20" height="40" fill="#44403c"/>
          <rect x="120" y="130" width="12" height="18" fill="#fbbf24"/>
          <rect x="160" y="135" width="12" height="18" fill="#fbbf24"/>
          <rect x="230" y="135" width="12" height="18" fill="#fbbf24"/>
          <rect x="270" y="130" width="12" height="18" fill="#fbbf24"/>
        </svg>
      ),
      quidditch: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs><linearGradient id="skyQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0ea5e9"/><stop offset="1" stopColor="#fef3c7"/></linearGradient></defs>
          <rect width="400" height="240" fill="url(#skyQ)"/>
          <rect x="0" y="200" width="400" height="40" fill="#166534"/>
          <g transform="translate(100 80)"><rect x="-3" y="0" width="6" height="80" fill="#78716c"/><circle cx="0" cy="-5" r="18" fill="none" stroke="#78716c" strokeWidth="4"/></g>
          <g transform="translate(200 60)"><rect x="-3" y="0" width="6" height="100" fill="#78716c"/><circle cx="0" cy="-5" r="22" fill="none" stroke="#78716c" strokeWidth="4"/></g>
          <g transform="translate(300 85)"><rect x="-3" y="0" width="6" height="80" fill="#78716c"/><circle cx="0" cy="-5" r="18" fill="none" stroke="#78716c" strokeWidth="4"/></g>
          <g transform="translate(250 120) rotate(-20)"><rect x="0" y="-3" width="60" height="6" fill="#78350f"/><path d="M 55 -8 L 75 0 L 55 8" fill="#a16207"/></g>
          <circle cx="250" cy="120" r="6" fill="#fde047"/>
        </svg>
      ),
      desert: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs><linearGradient id="skyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#60a5fa"/><stop offset="1" stopColor="#fed7aa"/></linearGradient></defs>
          <rect width="400" height="240" fill="url(#skyD)"/>
          <polygon points="0,170 80,130 160,160 240,120 320,150 400,130 400,240 0,240" fill="#d97706"/>
          <polygon points="0,190 100,170 200,190 300,175 400,195 400,240 0,240" fill="#b45309"/>
          <rect x="0" y="220" width="400" height="20" fill="#78350f"/>
          <g transform="translate(150 150)"><rect x="0" y="0" width="80" height="50" fill="#f5f5f4" rx="4"/><rect x="5" y="10" width="20" height="20" fill="#1e293b"/><rect x="55" y="10" width="20" height="20" fill="#1e293b"/><circle cx="20" cy="55" r="8" fill="#0f172a"/><circle cx="65" cy="55" r="8" fill="#0f172a"/><rect x="78" y="15" width="15" height="30" fill="#f5f5f4"/></g>
          <circle cx="340" cy="40" r="20" fill="#fbbf24"/>
        </svg>
      ),
      meth: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <rect width="400" height="240" fill="#0f172a"/>
          <g transform="translate(50 140) rotate(-5)"><polygon points="0,0 30,-15 55,0 45,25 10,25" fill="#0ea5e9"/><polygon points="0,0 30,-15 45,0" fill="#38bdf8" opacity="0.6"/></g>
          <g transform="translate(130 110)"><polygon points="0,0 40,-20 75,0 60,35 15,35" fill="#0284c7"/><polygon points="0,0 40,-20 60,0" fill="#38bdf8" opacity="0.6"/></g>
          <g transform="translate(240 130) rotate(10)"><polygon points="0,0 35,-18 65,0 52,30 12,30" fill="#0ea5e9"/><polygon points="0,0 35,-18 52,0" fill="#38bdf8" opacity="0.6"/></g>
          <g transform="translate(320 150) rotate(-8)"><polygon points="0,0 25,-12 45,0 37,20 8,20" fill="#0284c7"/><polygon points="0,0 25,-12 37,0" fill="#38bdf8" opacity="0.6"/></g>
          <circle cx="100" cy="60" r="2" fill="#38bdf8"/><circle cx="200" cy="40" r="1.5" fill="#38bdf8"/><circle cx="300" cy="70" r="2" fill="#38bdf8"/>
        </svg>
      ),
      hat: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs><radialGradient id="bgH" cx="0.5" cy="0.5"><stop offset="0" stopColor="#eab308"/><stop offset="1" stopColor="#78350f"/></radialGradient></defs>
          <rect width="400" height="240" fill="url(#bgH)"/>
          <ellipse cx="200" cy="170" rx="120" ry="18" fill="#0f172a"/>
          <rect x="130" y="100" width="140" height="65" fill="#0f172a" rx="6"/>
          <rect x="130" y="100" width="140" height="12" fill="#1c1917"/>
          <rect x="128" y="108" width="144" height="6" fill="#292524"/>
          <circle cx="200" cy="50" r="25" fill="#fef3c7" opacity="0.3"/>
          <circle cx="200" cy="50" r="15" fill="#fef3c7" opacity="0.5"/>
        </svg>
      ),
      chemistry: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <rect width="400" height="240" fill="#064e3b"/>
          <rect x="0" y="200" width="400" height="40" fill="#022c22"/>
          <g transform="translate(100 80)"><rect x="-5" y="0" width="10" height="50" fill="#e5e7eb"/><polygon points="-30,50 30,50 20,120 -20,120" fill="#10b981" opacity="0.6" stroke="#e5e7eb" strokeWidth="2"/></g>
          <g transform="translate(220 60)"><rect x="-4" y="0" width="8" height="40" fill="#e5e7eb"/><circle cx="0" cy="80" r="40" fill="#3b82f6" opacity="0.5" stroke="#e5e7eb" strokeWidth="2"/></g>
          <g transform="translate(320 100)"><rect x="-3" y="0" width="6" height="30" fill="#e5e7eb"/><rect x="-15" y="30" width="30" height="60" fill="#f59e0b" opacity="0.5" stroke="#e5e7eb" strokeWidth="2" rx="2"/></g>
          <circle cx="85" cy="130" r="3" fill="#34d399"/><circle cx="110" cy="140" r="2" fill="#34d399"/>
          <circle cx="210" cy="130" r="2" fill="#93c5fd"/><circle cx="230" cy="150" r="3" fill="#93c5fd"/>
        </svg>
      ),
      money: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <rect width="400" height="240" fill="#052e16"/>
          <g transform="translate(80 80) rotate(-15)"><rect width="80" height="35" fill="#16a34a" rx="3"/><circle cx="40" cy="17" r="10" fill="#22c55e"/><text x="40" y="22" fontSize="14" fontWeight="bold" fill="#052e16" textAnchor="middle">$</text></g>
          <g transform="translate(150 110) rotate(5)"><rect width="80" height="35" fill="#22c55e" rx="3"/><circle cx="40" cy="17" r="10" fill="#16a34a"/><text x="40" y="22" fontSize="14" fontWeight="bold" fill="#052e16" textAnchor="middle">$</text></g>
          <g transform="translate(230 90) rotate(-5)"><rect width="80" height="35" fill="#16a34a" rx="3"/><circle cx="40" cy="17" r="10" fill="#22c55e"/><text x="40" y="22" fontSize="14" fontWeight="bold" fill="#052e16" textAnchor="middle">$</text></g>
          <g transform="translate(120 150) rotate(10)"><rect width="80" height="35" fill="#22c55e" rx="3"/><circle cx="40" cy="17" r="10" fill="#16a34a"/><text x="40" y="22" fontSize="14" fontWeight="bold" fill="#052e16" textAnchor="middle">$</text></g>
          <g transform="translate(260 160) rotate(-8)"><rect width="80" height="35" fill="#16a34a" rx="3"/><circle cx="40" cy="17" r="10" fill="#22c55e"/><text x="40" y="22" fontSize="14" fontWeight="bold" fill="#052e16" textAnchor="middle">$</text></g>
        </svg>
      ),
      rv: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs><linearGradient id="skyRV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbbf24"/><stop offset="1" stopColor="#ea580c"/></linearGradient></defs>
          <rect width="400" height="240" fill="url(#skyRV)"/>
          <rect x="0" y="200" width="400" height="40" fill="#78350f"/>
          <rect x="80" y="110" width="220" height="90" fill="#f5f5f4" rx="4"/>
          <rect x="80" y="110" width="220" height="20" fill="#d6d3d1"/>
          <rect x="300" y="130" width="40" height="60" fill="#f5f5f4" rx="4"/>
          <rect x="310" y="140" width="25" height="30" fill="#1e3a8a"/>
          <rect x="100" y="140" width="30" height="25" fill="#1e3a8a"/>
          <rect x="150" y="140" width="30" height="25" fill="#1e3a8a"/>
          <rect x="200" y="140" width="30" height="25" fill="#1e3a8a"/>
          <circle cx="130" cy="205" r="15" fill="#0f172a"/>
          <circle cx="260" cy="205" r="15" fill="#0f172a"/>
          <circle cx="320" cy="205" r="15" fill="#0f172a"/>
        </svg>
      ),
      cityscape: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs><linearGradient id="skyC2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f97316"/><stop offset="1" stopColor="#fbbf24"/></linearGradient></defs>
          <rect width="400" height="240" fill="url(#skyC2)"/>
          <circle cx="320" cy="60" r="30" fill="#fef08a"/>
          <polygon points="0,140 50,100 80,130 140,80 200,120 260,90 320,130 400,110 400,240 0,240" fill="#7c2d12"/>
          <rect x="40" y="150" width="50" height="90" fill="#44403c"/>
          <rect x="110" y="130" width="60" height="110" fill="#57534e"/>
          <rect x="190" y="140" width="45" height="100" fill="#44403c"/>
          <rect x="250" y="110" width="70" height="130" fill="#57534e"/>
          <rect x="340" y="145" width="50" height="95" fill="#44403c"/>
        </svg>
      ),
      book: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs><radialGradient id="bgB" cx="0.5" cy="0.5"><stop offset="0" stopColor="#fde68a"/><stop offset="1" stopColor="#d97706"/></radialGradient></defs>
          <rect width="400" height="240" fill="url(#bgB)"/>
          <g transform="translate(200 120)"><rect x="-80" y="-60" width="160" height="120" fill="#7c2d12" rx="4"/><rect x="-75" y="-55" width="150" height="110" fill="#fef3c7" rx="2"/><line x1="0" y1="-55" x2="0" y2="55" stroke="#78350f" strokeWidth="2"/>{[-40,-20,20,40].map(y => <line key={y} x1="-65" y1={y} x2="-10" y2={y} stroke="#a16207" strokeWidth="1.5"/>)}{[-40,-20,20,40].map(y => <line key={`r${y}`} x1="10" y1={y} x2="65" y2={y} stroke="#a16207" strokeWidth="1.5"/>)}</g>
        </svg>
      ),
      character: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs><radialGradient id="bgCh" cx="0.5" cy="0.5"><stop offset="0" stopColor="#fbbf24"/><stop offset="1" stopColor="#7c2d12"/></radialGradient></defs>
          <rect width="400" height="240" fill="url(#bgCh)"/>
          <circle cx="200" cy="90" r="40" fill="#fde68a"/>
          <circle cx="188" cy="85" r="4" fill="#0f172a"/><circle cx="212" cy="85" r="4" fill="#0f172a"/>
          <path d="M 188 105 Q 200 113 212 105" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <polygon points="160,130 240,130 250,220 150,220" fill="#1e293b"/>
          <rect x="175" y="135" width="50" height="20" fill="#fef3c7"/>
        </svg>
      )
    };
    return scenes[scene] || scenes.character;
  };

  const questionBanks = {
    hp: {
      easy: [
        { type: 'mc', q: 'What is the name of the school Harry attends?', options: ['Hogwarts', 'Durmstrang', 'Beauxbatons', 'Ilvermorny'], answer: 0, scene: 'castle' },
        { type: 'mc', q: 'Which animal represents Gryffindor house?', options: ['Badger', 'Eagle', 'Lion', 'Serpent'], answer: 2, scene: 'lion' },
        { type: 'tf', q: 'Harry Potter has a lightning-shaped scar on his forehead.', answer: true, scene: 'scar' },
        { type: 'mc', q: 'What is the name of Harry\'s pet owl?', options: ['Errol', 'Hedwig', 'Pigwidgeon', 'Fawkes'], answer: 1, scene: 'owl' },
        { type: 'mc', q: 'Who is the headmaster of Hogwarts in the first book?', options: ['Severus Snape', 'Minerva McGonagall', 'Albus Dumbledore', 'Rubeus Hagrid'], answer: 2, scene: 'castle' },
        { type: 'tf', q: 'Hermione Granger is a pure-blood witch.', answer: false, scene: 'character' },
        { type: 'mc', q: 'What sport is played on broomsticks in the wizarding world?', options: ['Quaffle', 'Quidditch', 'Bludger', 'Snitchball'], answer: 1, scene: 'quidditch' },
        { type: 'mc', q: 'What is the name of Harry\'s best male friend?', options: ['Neville Longbottom', 'Draco Malfoy', 'Ron Weasley', 'Seamus Finnigan'], answer: 2, scene: 'character' },
        { type: 'tf', q: 'Voldemort is also known as "He Who Must Not Be Named".', answer: true, scene: 'wand' },
        { type: 'mc', q: 'What platform do students use to board the Hogwarts Express?', options: ['9', '9 3/4', '10', '7 1/2'], answer: 1, scene: 'train' },
        { type: 'mc', q: 'What creature guards the entrance to Gringotts vaults?', options: ['Trolls', 'Goblins', 'House-elves', 'Centaurs'], answer: 1, scene: 'character' },
        { type: 'tf', q: 'Ron Weasley has red hair.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What is the name of Hagrid\'s three-headed dog?', options: ['Fluffy', 'Fang', 'Norbert', 'Buckbeak'], answer: 0, scene: 'character' },
        { type: 'mc', q: 'What color is the Hogwarts Express?', options: ['Blue', 'Red', 'Green', 'Black'], answer: 1, scene: 'train' },
        { type: 'tf', q: 'Harry\'s parents were killed by Voldemort.', answer: true, scene: 'wand' },
        { type: 'mc', q: 'What is the name of the evil snake belonging to Voldemort?', options: ['Basilisk', 'Nagini', 'Aragog', 'Fawkes'], answer: 1, scene: 'serpent' },
        { type: 'mc', q: 'Which house is known for valuing ambition and cunning?', options: ['Hufflepuff', 'Ravenclaw', 'Slytherin', 'Gryffindor'], answer: 2, scene: 'serpent' },
        { type: 'tf', q: 'The Sorting Hat places new students into their Hogwarts houses.', answer: true, scene: 'castle' },
        { type: 'mc', q: 'What shop does Harry buy his wand from?', options: ['Madam Malkin\'s', 'Flourish and Blotts', 'Ollivanders', 'Weasleys\' Wizard Wheezes'], answer: 2, scene: 'wand' },
        { type: 'mc', q: 'What is Harry\'s signature spell?', options: ['Expelliarmus', 'Avada Kedavra', 'Lumos', 'Alohomora'], answer: 0, scene: 'wand' }
      ],
      medium: [
        { type: 'mc', q: 'What is the core of Harry Potter\'s wand?', options: ['Dragon heartstring', 'Unicorn hair', 'Phoenix feather', 'Veela hair'], answer: 2, scene: 'wand' },
        { type: 'mc', q: 'Who kills Dumbledore?', options: ['Bellatrix Lestrange', 'Severus Snape', 'Lord Voldemort', 'Draco Malfoy'], answer: 1, scene: 'hogwarts' },
        { type: 'tf', q: 'Sirius Black is Harry\'s godfather.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What is the name of Hermione\'s cat?', options: ['Mrs. Norris', 'Crookshanks', 'Scabbers', 'Trevor'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'What does "Expecto Patronum" do?', options: ['Stuns an enemy', 'Summons a Patronus', 'Disarms an opponent', 'Kills instantly'], answer: 1, scene: 'wand' },
        { type: 'mc', q: 'What form does Harry\'s Patronus take?', options: ['Otter', 'Stag', 'Doe', 'Jack Russell Terrier'], answer: 1, scene: 'wand' },
        { type: 'tf', q: 'Peter Pettigrew was the Potters\' Secret Keeper, not Sirius Black.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What creature is Buckbeak?', options: ['Thestral', 'Hippogriff', 'Griffin', 'Dragon'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'How many Triwizard Tournament tasks are there?', options: ['Two', 'Three', 'Four', 'Five'], answer: 1, scene: 'hogwarts' },
        { type: 'tf', q: 'The Goblet of Fire is located in the Great Hall during the tournament.', answer: true, scene: 'castle' },
        { type: 'mc', q: 'Who is the author of "Hogwarts: A History"?', options: ['Bathilda Bagshot', 'Gilderoy Lockhart', 'Newt Scamander', 'Miranda Goshawk'], answer: 0, scene: 'book' },
        { type: 'mc', q: 'What is Dumbledore\'s full first name?', options: ['Albus Percival', 'Albus Brian', 'Albus Percival Wulfric Brian', 'Albus Wulfric'], answer: 2, scene: 'character' },
        { type: 'tf', q: 'The Mirror of Erised shows what your heart truly desires.', answer: true, scene: 'hogwarts' },
        { type: 'mc', q: 'What does the spell "Lumos" do?', options: ['Creates fire', 'Creates light from wand', 'Unlocks doors', 'Levitates objects'], answer: 1, scene: 'wand' },
        { type: 'mc', q: 'Who teaches Potions for most of the series?', options: ['Horace Slughorn', 'Severus Snape', 'Minerva McGonagall', 'Remus Lupin'], answer: 1, scene: 'potion' },
        { type: 'tf', q: 'Dobby is a free elf by the end of Chamber of Secrets.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What is Dolores Umbridge\'s favorite color?', options: ['Red', 'Pink', 'Purple', 'Yellow'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'What is the name of the Weasley family\'s home?', options: ['The Nest', 'The Burrow', 'The Den', 'The Hollow'], answer: 1, scene: 'hogwarts' },
        { type: 'tf', q: 'Remus Lupin is a werewolf.', answer: true, scene: 'character' },
        { type: 'mc', q: 'How does Harry destroy Tom Riddle\'s diary?', options: ['Sword of Gryffindor', 'Basilisk fang', 'Fiendfyre', 'Reducto spell'], answer: 1, scene: 'serpent' },
        { type: 'mc', q: 'Who wrote the Half-Blood Prince\'s Potions book?', options: ['James Potter', 'Severus Snape', 'Lily Evans', 'Horace Slughorn'], answer: 1, scene: 'book' },
        { type: 'tf', q: 'Harry uses the Elder Wand to defeat Voldemort in the final battle.', answer: false, scene: 'wand' },
        { type: 'mc', q: 'What are the three Deathly Hallows?', options: ['Wand, Stone, Cloak', 'Wand, Sword, Cloak', 'Stone, Mirror, Cloak', 'Wand, Stone, Cup'], answer: 0, scene: 'wand' },
        { type: 'mc', q: 'Who is the Grey Lady?', options: ['Rowena Ravenclaw', 'Helena Ravenclaw', 'Helga Hufflepuff', 'Moaning Myrtle'], answer: 1, scene: 'hogwarts' },
        { type: 'tf', q: 'Snape was in love with Harry\'s mother, Lily.', answer: true, scene: 'character' }
      ],
      hard: [
        { type: 'mc', q: 'What is the incantation for the Killing Curse?', options: ['Crucio', 'Imperio', 'Avada Kedavra', 'Sectumsempra'], answer: 2, scene: 'wand' },
        { type: 'mc', q: 'What is Nymphadora Tonks\' Patronus after falling in love with Lupin?', options: ['Wolf', 'Rabbit', 'Cat', 'Jack Russell Terrier'], answer: 0, scene: 'wand' },
        { type: 'tf', q: 'Regulus Black destroyed the locket Horcrux before Harry found it.', answer: false, scene: 'character' },
        { type: 'mc', q: 'What is the name of the magical map that shows everyone in Hogwarts?', options: ['Marauder\'s Map', 'Hogwarts Map', 'Wizard\'s Chart', 'Founder\'s Map'], answer: 0, scene: 'book' },
        { type: 'mc', q: 'Which Horcrux is hidden in the Room of Requirement?', options: ['Hufflepuff\'s Cup', 'Slytherin\'s Locket', 'Ravenclaw\'s Diadem', 'Gaunt Ring'], answer: 2, scene: 'castle' },
        { type: 'mc', q: 'What year was Hogwarts founded (approximately)?', options: ['990 AD', '1066 AD', '1200 AD', '800 AD'], answer: 0, scene: 'castle' },
        { type: 'tf', q: 'Fenrir Greyback is the werewolf who bit Remus Lupin as a child.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What is Dumbledore\'s brother\'s name?', options: ['Aberforth', 'Ariana', 'Percival', 'Elphias'], answer: 0, scene: 'character' },
        { type: 'mc', q: 'What curse did Snape invent?', options: ['Sectumsempra', 'Levicorpus', 'Muffliato', 'All of the above'], answer: 3, scene: 'wand' },
        { type: 'tf', q: 'Luna Lovegood\'s father is the editor of The Quibbler.', answer: true, scene: 'book' },
        { type: 'mc', q: 'What is the name of the centaur who teaches Divination?', options: ['Bane', 'Firenze', 'Ronan', 'Magorian'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'How many Horcruxes did Voldemort intend to create?', options: ['Six', 'Seven', 'Eight', 'Nine'], answer: 1, scene: 'wand' },
        { type: 'tf', q: 'Nearly Headless Nick was beheaded with a blunt axe.', answer: true, scene: 'hogwarts' },
        { type: 'mc', q: 'What is the name of Mr. Filch\'s cat?', options: ['Mrs. Norris', 'Mrs. Figg', 'Crookshanks', 'Hermes'], answer: 0, scene: 'character' },
        { type: 'mc', q: 'What does S.P.E.W. stand for?', options: ['Society for Promotion of Elfish Welfare', 'Students Protesting Elfish Wrongs', 'Society for Protection of Elves Worldwide', 'Students\' Protection for Elfish Wishes'], answer: 0, scene: 'book' },
        { type: 'tf', q: 'Voldemort\'s mother was Merope Gaunt.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What is the location of the final battle?', options: ['Ministry of Magic', 'Godric\'s Hollow', 'Hogwarts', 'Diagon Alley'], answer: 2, scene: 'castle' },
        { type: 'mc', q: 'Who kills Bellatrix Lestrange?', options: ['Harry Potter', 'Molly Weasley', 'Neville Longbottom', 'Minerva McGonagall'], answer: 1, scene: 'wand' },
        { type: 'tf', q: 'Harry names one of his sons after Severus Snape.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What does the Unbreakable Vow result in if broken?', options: ['Loss of magic', 'Imprisonment', 'Death', 'Banishment'], answer: 2, scene: 'wand' },
        { type: 'tf', q: 'Hermione\'s parents are dentists.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What magical object does Dumbledore use to extract memories?', options: ['Sneakoscope', 'Pensieve', 'Remembrall', 'Foe-Glass'], answer: 1, scene: 'potion' },
        { type: 'mc', q: 'What creature\'s venom was used to destroy some Horcruxes?', options: ['Acromantula', 'Basilisk', 'Dragon', 'Manticore'], answer: 1, scene: 'serpent' },
        { type: 'tf', q: 'The Fat Lady guards the entrance to Gryffindor Tower.', answer: true, scene: 'hogwarts' },
        { type: 'mc', q: 'What house was Professor McGonagall in as a student?', options: ['Ravenclaw', 'Hufflepuff', 'Gryffindor', 'Slytherin'], answer: 2, scene: 'lion' },
        { type: 'mc', q: 'What is the name of Grawp\'s brother?', options: ['Hagrid', 'Olympe', 'Karkaroff', 'Moody'], answer: 0, scene: 'character' },
        { type: 'tf', q: 'Cedric Diggory was a Hufflepuff.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What color are the robes of Durmstrang students?', options: ['Blue', 'Red', 'Blood-red', 'Black'], answer: 2, scene: 'character' },
        { type: 'mc', q: 'Who taught Defense Against the Dark Arts in Harry\'s third year?', options: ['Gilderoy Lockhart', 'Remus Lupin', 'Mad-Eye Moody', 'Dolores Umbridge'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'What is Harry\'s mother\'s maiden name?', options: ['Evans', 'Prince', 'Potter', 'Granger'], answer: 0, scene: 'character' }
      ]
    },
    bb: {
      easy: [
        { type: 'mc', q: 'What is the main character\'s name?', options: ['Jesse Pinkman', 'Walter White', 'Saul Goodman', 'Mike Ehrmantraut'], answer: 1, scene: 'hat' },
        { type: 'mc', q: 'What is Walter White\'s profession before becoming a drug manufacturer?', options: ['Doctor', 'Chemistry teacher', 'Lawyer', 'Engineer'], answer: 1, scene: 'chemistry' },
        { type: 'tf', q: 'Breaking Bad is set in Albuquerque, New Mexico.', answer: true, scene: 'cityscape' },
        { type: 'mc', q: 'What is Walter\'s street name in the drug world?', options: ['Mr. White', 'Heisenberg', 'The Cook', 'Pollos'], answer: 1, scene: 'hat' },
        { type: 'mc', q: 'Who is Walter\'s partner in the drug business?', options: ['Hank Schrader', 'Saul Goodman', 'Jesse Pinkman', 'Mike Ehrmantraut'], answer: 2, scene: 'character' },
        { type: 'tf', q: 'Walter has cancer in the show.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What color is Walter\'s signature methamphetamine?', options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 1, scene: 'meth' },
        { type: 'mc', q: 'What is the name of Walter\'s wife?', options: ['Marie', 'Skyler', 'Lydia', 'Wendy'], answer: 1, scene: 'character' },
        { type: 'tf', q: 'Jesse Pinkman was Walter\'s former student.', answer: true, scene: 'character' },
        { type: 'mc', q: 'Who is Walter\'s brother-in-law and a DEA agent?', options: ['Gomez', 'Hank Schrader', 'Ted Beneke', 'Mike Ehrmantraut'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'What fast food chain does Gus Fring own as a front?', options: ['Los Pollos Hermanos', 'Pollo Loco', 'Pollo Rico', 'El Pollo'], answer: 0, scene: 'cityscape' },
        { type: 'tf', q: 'Saul Goodman is a criminal lawyer.', answer: true, scene: 'character' },
        { type: 'mc', q: 'Where does Walter initially cook meth?', options: ['RV', 'Lab', 'Basement', 'Warehouse'], answer: 0, scene: 'rv' },
        { type: 'tf', q: 'Walter White has a Ph.D. in chemistry.', answer: true, scene: 'chemistry' },
        { type: 'mc', q: 'What is the name of Walter\'s sister-in-law?', options: ['Marie', 'Skyler', 'Lydia', 'Wendy'], answer: 0, scene: 'character' },
        { type: 'tf', q: 'Walter White dies at the end of the series.', answer: true, scene: 'hat' },
        { type: 'mc', q: 'What car does Walter buy his son for his birthday?', options: ['Mustang', 'Camaro', 'Challenger', 'Corvette'], answer: 2, scene: 'cityscape' },
        { type: 'mc', q: 'What is the color pattern of Walter\'s iconic hat?', options: ['All black', 'Black and white', 'Grey', 'Brown'], answer: 0, scene: 'hat' },
        { type: 'mc', q: 'How many seasons does Breaking Bad have?', options: ['4', '5', '6', '7'], answer: 1, scene: 'hat' },
        { type: 'tf', q: 'The show\'s finale episode is titled "Felina".', answer: true, scene: 'desert' }
      ],
      medium: [
        { type: 'mc', q: 'What type of cancer does Walter White have?', options: ['Brain cancer', 'Lung cancer', 'Liver cancer', 'Pancreatic cancer'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'What is Gus Fring\'s first name?', options: ['Gustavo', 'Gilberto', 'Gabriel', 'Guillermo'], answer: 0, scene: 'character' },
        { type: 'tf', q: 'Jesse\'s girlfriend Jane dies from a heroin overdose.', answer: true, scene: 'character' },
        { type: 'mc', q: 'How does Walter kill Krazy-8?', options: ['Shoots him', 'Strangles him with a bike lock', 'Poisons him', 'Stabs him'], answer: 1, scene: 'desert' },
        { type: 'mc', q: 'What is Mike\'s granddaughter\'s name?', options: ['Kaylee', 'Holly', 'Brooke', 'Stacey'], answer: 0, scene: 'character' },
        { type: 'tf', q: 'Walter Jr. has cerebral palsy.', answer: true, scene: 'character' },
        { type: 'mc', q: 'Who kills Gus Fring?', options: ['Walter White', 'Hector Salamanca', 'Both (combined effort)', 'Jesse Pinkman'], answer: 2, scene: 'character' },
        { type: 'mc', q: 'What is the name of the Mexican cartel boss?', options: ['Hector Salamanca', 'Don Eladio', 'Tuco Salamanca', 'The Cousins'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'What flower does Walter use to poison Brock?', options: ['Foxglove', 'Oleander', 'Lily of the Valley', 'Hemlock'], answer: 2, scene: 'potion' },
        { type: 'tf', q: 'Saul Goodman\'s real name is Saul Goodman.', answer: false, scene: 'character' },
        { type: 'mc', q: 'What is Saul Goodman\'s real name?', options: ['James McGill', 'Jimmy McGill', 'Sol Goodman', 'Saul McGill'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'How does Hector Salamanca communicate?', options: ['Whistling', 'Ringing a bell', 'Blinking', 'Writing'], answer: 1, scene: 'character' },
        { type: 'tf', q: 'The Cousins are Hector Salamanca\'s nephews.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What does Walter buy his wife after making money?', options: ['A house', 'A car wash', 'A diamond ring', 'A new car'], answer: 1, scene: 'money' },
        { type: 'mc', q: 'What is the name of Gus Fring\'s murdered partner?', options: ['Max', 'Miguel', 'Manuel', 'Marco'], answer: 0, scene: 'character' },
        { type: 'tf', q: 'Walter White is a founding member of Gray Matter Technologies.', answer: true, scene: 'chemistry' },
        { type: 'mc', q: 'What song plays when Walter watches Jane die?', options: ['Baby Blue', 'Crystal Blue Persuasion', 'Enchanted', 'Deep Purple'], answer: 2, scene: 'character' },
        { type: 'mc', q: 'How many episodes are in Breaking Bad total?', options: ['52', '62', '72', '82'], answer: 1, scene: 'hat' },
        { type: 'tf', q: 'Todd kills Andrea, Jesse\'s girlfriend.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What organization does Todd\'s uncle lead?', options: ['The Mexican cartel', 'A neo-Nazi gang', 'A biker gang', 'The Salamancas'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'What is Ted Beneke\'s relationship to Skyler?', options: ['Her brother', 'Her boss/affair', 'Her cousin', 'Her old friend'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'Who created Breaking Bad?', options: ['Vince Gilligan', 'David Chase', 'Matthew Weiner', 'Ryan Murphy'], answer: 0, scene: 'character' },
        { type: 'tf', q: 'Hank Schrader is killed by Uncle Jack.', answer: true, scene: 'desert' },
        { type: 'mc', q: 'What year did Breaking Bad first air?', options: ['2006', '2007', '2008', '2009'], answer: 2, scene: 'hat' },
        { type: 'mc', q: 'What is the name of the episode widely considered TV\'s best, featuring a fly?', options: ['The Fly', 'Fly', 'Buzz', 'Pest'], answer: 1, scene: 'chemistry' }
      ],
      hard: [
        { type: 'mc', q: 'What is the chemical name Walter uses that impresses Hank?', options: ['Phenylacetone', 'Methylamine', 'Pseudoephedrine', 'Acetone'], answer: 0, scene: 'chemistry' },
        { type: 'mc', q: 'What is the name of the plane crash disaster caused indirectly by Walter?', options: ['Flight 515', 'Wayfarer 515', 'Sunrise 515', 'Albuquerque 515'], answer: 1, scene: 'cityscape' },
        { type: 'tf', q: 'Jane\'s father is an air traffic controller whose grief causes the plane crash.', answer: true, scene: 'character' },
        { type: 'mc', q: 'How does Walter ultimately kill the neo-Nazis?', options: ['Shootout', 'Remote-controlled M60 machine gun', 'Car bomb', 'Poison'], answer: 1, scene: 'desert' },
        { type: 'mc', q: 'What is the name of the chemistry company Walter co-founded?', options: ['White Matter', 'Gray Matter Technologies', 'Heisenberg Industries', 'Schwartz Chemistry'], answer: 1, scene: 'chemistry' },
        { type: 'tf', q: 'Skyler is pregnant with Holly at the start of the series.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What does Mike\'s "half measures" speech refer to?', options: ['A drug dealer', 'An abusive husband', 'A gang member', 'A cop'], answer: 1, scene: 'character' },
        { type: 'mc', q: 'What is the name of Hank\'s partner in the DEA?', options: ['Gomez', 'Merkert', 'Roberts', 'Kuby'], answer: 0, scene: 'character' },
        { type: 'mc', q: 'What song plays during the final montage of Walter and Jesse cooking?', options: ['Negro y Azul', 'Crystal Blue Persuasion', 'Black and Blue', 'Baby Blue'], answer: 1, scene: 'meth' },
        { type: 'tf', q: 'The final episode ends with Walter dying in the meth lab.', answer: true, scene: 'chemistry' },
        { type: 'mc', q: 'What is Tuco\'s uncle\'s name?', options: ['Hector', 'Eladio', 'Juan', 'Marco'], answer: 0, scene: 'character' },
        { type: 'mc', q: 'What nationality is Lydia\'s character?', options: ['American', 'British', 'Czech', 'Russian'], answer: 1, scene: 'character' },
        { type: 'tf', q: 'Walt kills Lydia by poisoning her stevia packet with ricin.', answer: true, scene: 'potion' },
        { type: 'mc', q: 'What is Jesse\'s brand name in the drug game?', options: ['Captain Cook', 'The Cook', 'Chemistry Jesse', 'Yellow Magic'], answer: 0, scene: 'meth' },
        { type: 'tf', q: 'Jesse escapes the neo-Nazi compound at the end of the series.', answer: true, scene: 'desert' },
        { type: 'mc', q: 'What state does Walter escape to in hiding?', options: ['Maine', 'Vermont', 'New Hampshire', 'Oregon'], answer: 2, scene: 'cityscape' },
        { type: 'mc', q: 'What is the name of Walter and Skyler\'s baby daughter?', options: ['Holly', 'Hope', 'Hazel', 'Heather'], answer: 0, scene: 'character' },
        { type: 'tf', q: 'Gus Fring is killed by a pipe bomb attached to Hector\'s wheelchair.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What alias does Walter take when in hiding?', options: ['Mr. Lambert', 'Mr. Heisenberg', 'Mr. White', 'Mr. Pinkman'], answer: 0, scene: 'hat' },
        { type: 'mc', q: 'What song plays over Walter\'s final death scene?', options: ['Baby Blue', 'Crystal Blue Persuasion', 'Enchanted', 'Truth'], answer: 0, scene: 'chemistry' },
        { type: 'tf', q: 'Saul Goodman gets his own spin-off show called "Better Call Saul".', answer: true, scene: 'character' },
        { type: 'mc', q: 'What is the name of Skyler\'s boss/lover?', options: ['Ted Beneke', 'Ted Bennett', 'Tom Beneke', 'Ted Brown'], answer: 0, scene: 'character' },
        { type: 'mc', q: 'Who killed Combo, Jesse\'s friend?', options: ['A rival gang member', 'A child', 'Tuco', 'The Cousins'], answer: 1, scene: 'cityscape' },
        { type: 'tf', q: 'Breaking Bad aired for 6 years, from 2008 to 2013.', answer: true, scene: 'hat' },
        { type: 'mc', q: 'How many Emmys did Breaking Bad win in total?', options: ['10', '16', '24', '30'], answer: 1, scene: 'money' },
        { type: 'mc', q: 'What is the name of the bar Walt and Skyler meet at?', options: ['Dog House', 'Grove Bar', 'Crossroads Motel', 'Venture Motel'], answer: 0, scene: 'cityscape' },
        { type: 'tf', q: 'Walter\'s son Walter Jr. prefers to be called Flynn.', answer: true, scene: 'character' },
        { type: 'mc', q: 'What does Walter\'s son name his website to raise money?', options: ['SaveWalterWhite.com', 'HelpWalter.com', 'MyDadIsDying.com', 'WalterJrHelps.com'], answer: 0, scene: 'money' },
        { type: 'mc', q: 'What does Saul suggest Walter hire to extract him?', options: ['A lawyer', 'A vacuum repair man', 'A taxi driver', 'A mechanic'], answer: 1, scene: 'character' },
        { type: 'tf', q: 'Gus Fring was a Chilean national before moving to the US.', answer: false, scene: 'character' }
      ]
    }
  };

  const selectCategory = (k) => { setSelectedCategory(k); setScreen('titles'); };
  const selectTitle = (t) => { if (!t.available) return; setSelectedTitle(t); setScreen('difficulty'); };

  const selectDifficulty = (diffKey) => {
    setSelectedDifficulty(diffKey);
    const diff = difficulties[diffKey];
    const bank = questionBanks[selectedTitle.id]?.[diffKey] || [];
    const shuffled = [...bank].sort(() => Math.random() - 0.5).slice(0, diff.questions);
    setGameQuestions(shuffled);
    setCurrentQuestionIndex(0);
    setScore(0);
    setCorrectCount(0);
    setTimeLeft(diff.timer);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScreen('game');
  };

  const handleAnswer = (idx) => {
    if (showFeedback) return;
    const q = gameQuestions[currentQuestionIndex];
    const correctAnswer = q.type === 'tf' ? (q.answer ? 0 : 1) : q.answer;
    const isCorrect = idx === correctAnswer;
    setSelectedAnswer(idx);
    setShowFeedback(true);
    if (isCorrect) {
      setScore(s => s + difficulties[selectedDifficulty].points);
      setCorrectCount(c => c + 1);
    }
    setTimeout(() => nextQuestion(), 1500);
  };

  const handleTimeout = () => {
    if (showFeedback) return;
    setShowFeedback(true);
    setSelectedAnswer(-1);
    setTimeout(() => nextQuestion(), 1500);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex + 1 >= gameQuestions.length) endGame();
    else {
      setCurrentQuestionIndex(i => i + 1);
      setTimeLeft(difficulties[selectedDifficulty].timer);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }
  };

  const endGame = () => {
    const catKey = selectedCategory;
    const newStats = { ...portfolio.categoryStats };
    if (!newStats[catKey]) newStats[catKey] = { score: 0, games: 0 };
    newStats[catKey].score += score;
    newStats[catKey].games += 1;
    const newHistory = [{
      date: new Date().toISOString(),
      category: categories[catKey].name,
      title: selectedTitle.name,
      difficulty: selectedDifficulty,
      score,
      correct: correctCount,
      total: gameQuestions.length
    }, ...portfolio.history].slice(0, 10);
    setPortfolio({
      totalScore: portfolio.totalScore + score,
      gamesPlayed: portfolio.gamesPlayed + 1,
      categoryStats: newStats,
      history: newHistory
    });
    setScreen('results');
  };

  const backToHome = () => {
    setSelectedCategory(null);
    setSelectedTitle(null);
    setSelectedDifficulty(null);
    setScreen('home');
    setActiveTab('play');
  };

  const searchResults = searchQuery.trim() ? (() => {
    const q = searchQuery.toLowerCase();
    const results = [];
    Object.entries(categories).forEach(([catKey, cat]) => {
      if (cat.name.toLowerCase().includes(q)) {
        results.push({ type: 'category', key: catKey, name: cat.name, icon: cat.icon, gradient: cat.gradient });
      }
      cat.titles.forEach(t => {
        if (t.name.toLowerCase().includes(q)) {
          results.push({ type: 'title', categoryKey: catKey, title: t, categoryName: cat.name });
        }
      });
    });
    return results;
  })() : [];

  const Background = ({ children }) => (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-yellow-50 relative overflow-hidden">
      <div className="absolute top-20 -left-20 w-72 h-72 bg-pink-300/40 rounded-full blur-3xl" />
      <div className="absolute top-80 -right-20 w-80 h-80 bg-yellow-300/40 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-cyan-300/30 rounded-full blur-3xl" />
      <div className="relative z-10">{children}</div>
    </div>
  );

  const LogoMark = ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <path d="M32 4 L56 18 L56 46 L32 60 L8 46 L8 18 Z" fill="url(#logoGrad)" />
      <path d="M32 12 L49 22 L49 42 L32 52 L15 42 L15 22 Z" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M22 20 L22 40 L32 40" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M30 36 L36 42 L46 28" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );

  const Logo = ({ size = 'md' }) => (
    <div className="inline-flex items-center gap-2.5 font-bold">
      <LogoMark size={size === 'lg' ? 56 : 36} />
      <span className={`${size === 'lg' ? 'text-4xl' : 'text-xl'} bg-gradient-to-r from-orange-500 via-pink-500 to-amber-500 bg-clip-text text-transparent tracking-tight`}>
        Lorecheck
      </span>
    </div>
  );

  // ============== GAME SCREEN ==============
  if (screen === 'game') {
    const question = gameQuestions[currentQuestionIndex];
    if (!question) return null;
    const diff = difficulties[selectedDifficulty];
    const progress = ((currentQuestionIndex) / gameQuestions.length) * 100;
    const timerPercent = (timeLeft / diff.timer) * 100;
    const options = question.type === 'tf' ? ['True', 'False'] : question.options;
    const correctAnswer = question.type === 'tf' ? (question.answer ? 0 : 1) : question.answer;

    return (
      <Background>
        {showQuitConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border-2 border-orange-100">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Quit game?</h3>
              <p className="text-slate-600 text-sm mb-6">Your progress won't be saved.</p>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => setShowQuitConfirm(false)}
                  className="py-3 bg-orange-50 border-2 border-orange-200 text-orange-700 font-bold rounded-xl hover:bg-orange-100 transition-all">
                  Keep Playing
                </button>
                <button onClick={() => { setShowQuitConfirm(false); backToHome(); }}
                  className="py-3 bg-red-50 border-2 border-red-200 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-all">
                  Quit
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-2xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-4 gap-3">
            <button onClick={() => setShowQuitConfirm(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-white border-2 border-orange-100 rounded-full text-slate-600 hover:text-red-600 hover:border-red-200 transition-all text-sm font-semibold shadow-sm">
              <X className="w-4 h-4" />
              <span>Quit</span>
            </button>
            <div className="text-slate-600 text-sm font-semibold">
              <span className="text-orange-600 font-bold">{currentQuestionIndex + 1}</span>/{gameQuestions.length}
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow-sm">
              <Trophy className="w-4 h-4 text-white" />
              <span className="text-white font-bold text-sm">{score}</span>
            </div>
          </div>

          <div className="h-2 bg-white/60 rounded-full overflow-hidden mb-6 shadow-inner">
            <div className="h-full bg-gradient-to-r from-orange-400 to-pink-500 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>

          <div className="flex items-center gap-3 mb-6">
            <Clock className={`w-5 h-5 ${timeLeft <= 5 ? 'text-red-500' : 'text-slate-600'}`} />
            <div className="flex-1 h-3 bg-white/60 rounded-full overflow-hidden shadow-inner">
              <div className={`h-full transition-all duration-1000 ease-linear ${timeLeft <= 5 ? 'bg-gradient-to-r from-red-400 to-pink-500' : 'bg-gradient-to-r from-green-400 to-emerald-500'}`} style={{ width: `${timerPercent}%` }} />
            </div>
            <span className={`font-bold text-lg tabular-nums ${timeLeft <= 5 ? 'text-red-500' : 'text-slate-700'}`}>{timeLeft}s</span>
          </div>

          <div className="bg-white border-2 border-orange-100 rounded-3xl overflow-hidden mb-6 shadow-xl">
            <div className="relative h-56 overflow-hidden">
              <SceneIllustration scene={question.scene} />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${question.type === 'tf' ? 'bg-cyan-500 text-white' : 'bg-pink-500 text-white'} shadow-lg`}>
                  {question.type === 'tf' ? 'TRUE / FALSE' : 'MULTIPLE CHOICE'}
                </span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 leading-relaxed">{question.q}</h3>
            </div>
          </div>

          <div className={`grid gap-3 ${question.type === 'tf' ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {options.map((option, i) => {
              let bg = 'bg-white border-orange-100 hover:border-orange-300 hover:bg-orange-50';
              let textColor = 'text-slate-900';
              let badgeBg = 'bg-orange-100 text-orange-600';
              if (showFeedback) {
                if (i === correctAnswer) { bg = 'bg-green-50 border-green-400'; textColor = 'text-green-700'; badgeBg = 'bg-green-500 text-white'; }
                else if (i === selectedAnswer && i !== correctAnswer) { bg = 'bg-red-50 border-red-400'; textColor = 'text-red-700'; badgeBg = 'bg-red-500 text-white'; }
                else { bg = 'bg-white border-orange-100 opacity-40'; }
              }
              return (
                <button key={i} onClick={() => handleAnswer(i)} disabled={showFeedback}
                  className={`${bg} border-2 rounded-2xl p-4 text-left font-semibold transition-all disabled:cursor-not-allowed shadow-sm hover:shadow-md`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${badgeBg} transition-colors`}>
                      {question.type === 'tf' ? (i === 0 ? '✓' : '✗') : String.fromCharCode(65 + i)}
                    </div>
                    <span className={`flex-1 ${textColor}`}>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Background>
    );
  }

  // ============== TITLES SCREEN ==============
  if (screen === 'titles') {
    const cat = categories[selectedCategory];
    return (
      <Background>
        <div className="max-w-3xl mx-auto px-6 py-12">
          <button onClick={backToHome} className="flex items-center gap-2 text-slate-600 hover:text-orange-600 mb-6 transition-colors font-semibold">
            <ArrowLeft className="w-4 h-4" /><span className="text-sm">Back</span>
          </button>
          <h2 className="text-3xl font-black text-slate-900 mb-2">{cat.name}</h2>
          <p className="text-slate-600 mb-8 font-medium">Choose a title</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {cat.titles.map((title) => (
              <button key={title.id} onClick={() => selectTitle(title)} disabled={!title.available}
                className={`relative overflow-hidden bg-white border-2 rounded-3xl p-6 text-left transition-all shadow-md ${title.available ? 'border-orange-100 hover:border-orange-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer' : 'border-slate-100 opacity-50 cursor-not-allowed'}`}>
                <div className="text-5xl mb-3">{title.emoji}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{title.name}</h3>
                {title.available ? <p className="text-xs text-green-600 font-bold">✨ Available</p> : <p className="text-xs text-slate-400 font-semibold">Coming soon</p>}
              </button>
            ))}
          </div>
        </div>
      </Background>
    );
  }

  // ============== DIFFICULTY SCREEN ==============
  if (screen === 'difficulty') {
    return (
      <Background>
        <div className="max-w-2xl mx-auto px-6 py-12">
          <button onClick={() => setScreen('titles')} className="flex items-center gap-2 text-slate-600 hover:text-orange-600 mb-6 transition-colors font-semibold">
            <ArrowLeft className="w-4 h-4" /><span className="text-sm">Back</span>
          </button>
          <div className="text-center mb-8">
            <div className="text-7xl mb-3">{selectedTitle.emoji}</div>
            <h2 className="text-3xl font-black text-slate-900 mb-1">{selectedTitle.name}</h2>
            <p className="text-slate-600 font-medium">Select difficulty</p>
          </div>
          <div className="grid gap-4">
            {Object.entries(difficulties).map(([key, diff]) => (
              <button key={key} onClick={() => selectDifficulty(key)}
                className="group relative overflow-hidden bg-white border-2 border-orange-100 rounded-3xl p-6 text-left hover:border-orange-300 transition-all hover:scale-[1.02] shadow-md hover:shadow-xl">
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${diff.color} flex items-center justify-center text-2xl shadow-md`}>
                      {diff.emoji}
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 mb-1">{diff.name}</h3>
                      <div className="flex items-center gap-3 text-sm text-slate-600 font-semibold">
                        <span>{diff.questions} Qs</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{diff.timer}s</span>
                        <span>•</span>
                        <span className="text-orange-600">{diff.points} pts</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-orange-500 transition-colors" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </Background>
    );
  }

  // ============== RESULTS SCREEN ==============
  if (screen === 'results') {
    const accuracy = Math.round((correctCount / gameQuestions.length) * 100);
    let rank = 'Beginner', rankColor = 'text-slate-500', rankEmoji = '🌱';
    if (accuracy >= 90) { rank = 'Legendary'; rankColor = 'text-amber-500'; rankEmoji = '👑'; }
    else if (accuracy >= 75) { rank = 'Expert'; rankColor = 'text-purple-500'; rankEmoji = '🌟'; }
    else if (accuracy >= 60) { rank = 'Skilled'; rankColor = 'text-blue-500'; rankEmoji = '⭐'; }
    else if (accuracy >= 40) { rank = 'Decent'; rankColor = 'text-green-500'; rankEmoji = '✨'; }

    return (
      <Background>
        <div className="max-w-2xl mx-auto px-6 py-12">
          <div className="text-center mb-8">
            <div className="inline-block mb-4">
              <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500 flex items-center justify-center shadow-2xl shadow-orange-300/50">
                <Trophy className="w-12 h-12 text-white" />
              </div>
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-2">Game Complete! 🎉</h2>
            <p className={`text-2xl font-black ${rankColor}`}>{rankEmoji} {rank}</p>
          </div>
          <div className="bg-white border-2 border-orange-100 rounded-3xl p-8 mb-6 shadow-xl">
            <div className="text-center mb-6">
              <p className="text-slate-500 text-sm font-semibold mb-2">Final Score</p>
              <p className="text-7xl font-black bg-gradient-to-r from-orange-500 via-pink-500 to-amber-500 bg-clip-text text-transparent">{score}</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4 text-center">
                <p className="text-xs text-green-700 font-bold mb-1">CORRECT</p>
                <p className="text-2xl font-black text-green-600">{correctCount}</p>
              </div>
              <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 text-center">
                <p className="text-xs text-red-700 font-bold mb-1">WRONG</p>
                <p className="text-2xl font-black text-red-600">{gameQuestions.length - correctCount}</p>
              </div>
              <div className="bg-cyan-50 border-2 border-cyan-200 rounded-2xl p-4 text-center">
                <p className="text-xs text-cyan-700 font-bold mb-1">ACCURACY</p>
                <p className="text-2xl font-black text-cyan-600">{accuracy}%</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => selectDifficulty(selectedDifficulty)}
              className="py-4 bg-white border-2 border-orange-200 text-orange-600 font-bold rounded-2xl hover:bg-orange-50 transition-all flex items-center justify-center gap-2 shadow-md">
              <RotateCcw className="w-4 h-4" />Play Again
            </button>
            <button onClick={backToHome}
              className="py-4 bg-gradient-to-r from-orange-400 via-pink-500 to-amber-500 text-white font-bold rounded-2xl hover:shadow-lg hover:shadow-pink-300/50 transition-all flex items-center justify-center gap-2">
              <Home className="w-4 h-4" />Home
            </button>
          </div>
        </div>
      </Background>
    );
  }

  // ============== HOME SCREEN WITH TABS ==============
  const currentUserStats = {
    id: 'me',
    name: 'You',
    avatar: '🎮',
    totalScore: portfolio.totalScore,
    movies: portfolio.categoryStats.movies?.score || 0,
    series: portfolio.categoryStats.series?.score || 0,
    games: portfolio.categoryStats.games?.score || 0,
    isMe: true
  };

  return (
    <Background>
      <div className="max-w-3xl mx-auto px-4 py-6 pb-24">
        <div className="flex items-center justify-center mb-6">
          <Logo />
        </div>

        {activeTab === 'play' && (
          <>
            <div className="relative mb-6">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search categories or titles..."
                className="w-full pl-12 pr-4 py-3 bg-white border-2 border-orange-100 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-400 transition-colors font-medium shadow-sm" />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {searchQuery.trim() ? (
              <div className="space-y-2">
                <p className="text-sm text-slate-600 mb-2 font-semibold">{searchResults.length} result{searchResults.length !== 1 ? 's' : ''}</p>
                {searchResults.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 font-medium">No results found</div>
                ) : (
                  searchResults.map((r, i) => {
                    if (r.type === 'category') {
                      const Icon = r.icon;
                      return (
                        <button key={i} onClick={() => { setSearchQuery(''); selectCategory(r.key); }}
                          className="w-full flex items-center gap-4 bg-white border-2 border-orange-100 rounded-2xl p-4 hover:border-orange-300 hover:shadow-md transition-all">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${r.gradient} flex items-center justify-center shadow-sm`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="text-left flex-1">
                            <p className="text-slate-900 font-bold">{r.name}</p>
                            <p className="text-xs text-slate-500 font-medium">Category</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-400" />
                        </button>
                      );
                    }
                    return (
                      <button key={i} onClick={() => { setSearchQuery(''); setSelectedCategory(r.categoryKey); selectTitle(r.title); }}
                        disabled={!r.title.available}
                        className={`w-full flex items-center gap-4 bg-white border-2 rounded-2xl p-4 transition-all ${r.title.available ? 'border-orange-100 hover:border-orange-300 hover:shadow-md' : 'border-slate-100 opacity-50 cursor-not-allowed'}`}>
                        <div className="text-3xl">{r.title.emoji}</div>
                        <div className="text-left flex-1">
                          <p className="text-slate-900 font-bold">{r.title.name}</p>
                          <p className="text-xs text-slate-500 font-medium">{r.categoryName} {!r.title.available && '• Coming soon'}</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-400" />
                      </button>
                    );
                  })
                )}
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-br from-orange-400 via-pink-500 to-amber-500 rounded-3xl p-6 mb-6 shadow-xl shadow-pink-200/50 text-center">
                  <div className="text-5xl mb-2">🎯</div>
                  <h2 className="text-2xl font-black text-white mb-1">Ready to play?</h2>
                  <p className="text-white/90 text-sm font-semibold">Pick a category and prove your knowledge</p>
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 justify-center mb-0.5">
                        <Award className="w-3.5 h-3.5 text-white" />
                        <span className="text-xs text-white/90 font-bold">SCORE</span>
                      </div>
                      <p className="text-xl font-black text-white">{portfolio.totalScore}</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 justify-center mb-0.5">
                        <Target className="w-3.5 h-3.5 text-white" />
                        <span className="text-xs text-white/90 font-bold">GAMES</span>
                      </div>
                      <p className="text-xl font-black text-white">{portfolio.gamesPlayed}</p>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-black text-slate-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-orange-500" />Categories
                </h3>
                <div className="grid gap-3 mb-6">
                  {Object.entries(categories).map(([key, cat]) => {
                    const Icon = cat.icon;
                    return (
                      <button key={key} onClick={() => selectCategory(key)}
                        className="group relative overflow-hidden bg-white border-2 border-orange-100 rounded-3xl p-5 text-left hover:border-orange-300 transition-all hover:shadow-lg hover:scale-[1.01]">
                        <div className="relative flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center shadow-md`}>
                              <Icon className="w-7 h-7 text-white" />
                            </div>
                            <div>
                              <h3 className="text-lg font-black text-slate-900">{cat.name}</h3>
                              <p className="text-slate-500 text-xs font-semibold">{cat.titles.length} titles available</p>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-orange-500 transition-colors" />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {portfolio.history.length > 0 && (
                  <div className="bg-white border-2 border-orange-100 rounded-3xl p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-4 h-4 text-orange-500" />
                      <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">Recent Games</span>
                    </div>
                    <div className="space-y-2">
                      {portfolio.history.slice(0, 3).map((game, i) => (
                        <div key={i} className="bg-orange-50 border border-orange-100 rounded-xl px-3 py-2">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-slate-900 font-bold text-sm">{game.title}</span>
                              <span className="text-slate-500 text-xs ml-2 font-semibold">• {game.difficulty}</span>
                            </div>
                            <span className="text-orange-600 font-black">+{game.score}</span>
                          </div>
                          <div className="text-xs text-slate-500 mt-1 font-medium">{game.correct}/{game.total} correct</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {activeTab === 'leaderboard' && (
          <>
            <h2 className="text-3xl font-black text-slate-900 mb-1">Leaderboard 🏆</h2>
            <p className="text-slate-600 text-sm mb-6 font-medium">See where you stand</p>
            {[
              { key: 'totalScore', name: 'Overall', icon: Trophy, gradient: 'from-yellow-400 to-orange-500' },
              { key: 'movies', name: 'Movies', icon: Film, gradient: 'from-pink-400 to-rose-500' },
              { key: 'series', name: 'Series', icon: Tv, gradient: 'from-cyan-400 to-teal-500' },
              { key: 'games', name: 'Games', icon: Gamepad2, gradient: 'from-amber-400 to-orange-500' }
            ].map((board) => {
              const Icon = board.icon;
              const allPlayers = [...otherPlayers, currentUserStats].sort((a, b) => b[board.key] - a[board.key]);
              const top5 = allPlayers.slice(0, 5);
              const myRank = allPlayers.findIndex(p => p.isMe) + 1;
              return (
                <div key={board.key} className="mb-6 bg-white border-2 border-orange-100 rounded-3xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${board.gradient} flex items-center justify-center shadow-md`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-lg font-black text-slate-900">{board.name}</h3>
                    </div>
                    <span className="text-xs text-slate-500 font-semibold">Your rank: <span className="text-orange-600 font-black">#{myRank}</span></span>
                  </div>
                  <div className="space-y-2">
                    {top5.map((player, i) => {
                      const rankIcons = [<Crown key="c" className="w-4 h-4 text-yellow-500" />, <Medal key="s" className="w-4 h-4 text-slate-400" />, <Medal key="b" className="w-4 h-4 text-orange-500" />];
                      return (
                        <div key={player.id}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2 ${player.isMe ? 'bg-gradient-to-r from-orange-100 to-pink-100 border-2 border-orange-300' : 'bg-orange-50 border border-orange-100'}`}>
                          <div className="w-6 flex items-center justify-center">
                            {i < 3 ? rankIcons[i] : <span className="text-sm font-black text-slate-500">{i + 1}</span>}
                          </div>
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-200 to-pink-200 border-2 border-white shadow-sm flex items-center justify-center text-lg">
                            {player.avatar}
                          </div>
                          <span className="flex-1 text-left text-slate-900 font-bold text-sm">{player.name}{player.isMe && ' (You)'}</span>
                          <span className="text-orange-600 font-black text-sm">{player[board.key]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t-2 border-orange-100 z-20 shadow-2xl">
        <div className="max-w-3xl mx-auto px-4 py-2 flex items-center justify-around">
          {[
            { key: 'play', icon: Zap, label: 'Play' },
            { key: 'leaderboard', icon: Trophy, label: 'Ranks' }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={`flex flex-col items-center gap-1 py-2 px-8 rounded-xl transition-all ${isActive ? 'text-orange-600' : 'text-slate-400'}`}>
                <Icon className={`w-5 h-5 ${isActive ? 'text-orange-500' : ''}`} />
                <span className="text-xs font-bold">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </Background>
  );
}