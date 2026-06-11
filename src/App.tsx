import React, { useState, useEffect } from 'react';
import { 
  Scale, 
  ShieldAlert, 
  HeartHandshake, 
  TrendingDown, 
  MapPin, 
  Phone, 
  Mail, 
  Printer, 
  Clock, 
  Lock, 
  AlertTriangle, 
  Calendar, 
  User, 
  FileText, 
  CheckCircle2, 
  Trash2, 
  Menu, 
  X, 
  RefreshCw, 
  Bell, 
  BookOpen, 
  ArrowRight, 
  ChevronRight,
  Database,
  Sliders,
  AlertCircle,
  MessageSquare,
  GraduationCap,
  Bus,
  Train,
  Landmark
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reservation, NotificationLog, PracticeArea, SuccessCase, Lawyer } from './types';
import { practiceAreas, successCases, lawyers, defaultReservations, timeSlots } from './data';
import localLawyerSonProfileImg from './assets/images/regenerated_image_1780027421417.png';
const FALLBACK_PROFILE_IMG = "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800";
const yulinBusanMapImg = "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800";

// ----------------------------------------------------------------------
// Elegant SVG Logo of Law Firm YOOLIN
// ----------------------------------------------------------------------
export function YulinLogo({ className = "h-10 md:h-12 w-auto", iconColor = "text-white", textColor = "text-slate-100" }) {
  return (
    <svg viewBox="0 0 220 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <g className={iconColor} stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="20" y="15" width="80" height="120" rx="4" />
        <circle cx="60" cy="48" r="19" />
        <line x1="20" y1="80" x2="100" y2="80" />
        <line x1="45" y1="80" x2="45" y2="98" />
        <line x1="75" y1="80" x2="75" y2="98" />
        <line x1="20" y1="98" x2="100" y2="98" />
        <line x1="20" y1="114" x2="82" y2="114" />
        <line x1="38" y1="126" x2="100" y2="126" />
        <circle cx="148" cy="48" r="19" />
        <path d="M 183,15 L 183,105 A 35,35 0 0,1 148,135 L 110,135" />
      </g>
      <text x="114" y="110" fontFamily="Georgia, 'Times New Roman', serif" fontSize="10" fontWeight="800" fontStyle="italic" className={textColor} fill="currentColor" letterSpacing="-0.2">
        Law <tspan className="text-brand-gold" fill="currentColor">&amp;</tspan> People
      </text>
      <text x="110" y="185" fontFamily='"Noto Sans KR", sans-serif' fontWeight="900" fontSize="25" letterSpacing="1" className={textColor} fill="currentColor" textAnchor="middle">
        법무법인 율인
      </text>
    </svg>
  );
}

// ----------------------------------------------------------------------
// Main Application State & Component Entry
// ----------------------------------------------------------------------
export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [bookingSelectedArea, setBookingSelectedArea] = useState<string>('');

  // Local storage reservations list
  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const cached = localStorage.getItem('yulin_reservations_data');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (err) {
        console.error('Failed to parse cached reservations data:', err);
      }
    }
    return defaultReservations;
  });

  // Save to localStorage when reservations state updates
  useEffect(() => {
    localStorage.setItem('yulin_reservations_data', JSON.stringify(reservations));
  }, [reservations]);

  const addReservation = (rev: Reservation) => {
    const newReservation = {
      ...rev,
      id: `res_${Math.floor(Math.random() * 900000 + 100000)}`,
      createdAt: new Date().toISOString()
    };
    setReservations(prev => [newReservation, ...prev]);
  };

  const updateReservation = (updated: Reservation) => {
    setReservations(prev => prev.map(r => r.id === updated.id ? updated : r));
  };

  const deleteReservation = (id: string) => {
    setReservations(prev => prev.filter(r => r.id !== id));
  };

  const clearAllReservations = () => {
    if (window.confirm('경고: 전체 예약 DB 원장 기록을 지참 백업 없이 전격 파기 처리하시겠습니까? 데이터는 영구 삭제됩니다.')) {
      setReservations([]);
    }
  };

  const scrollToSection = (sectionId: string, isMobile: boolean = false) => {
    const delay = isMobile ? 320 : 100;
    if (currentTab !== 'home') {
      setCurrentTab('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, delay);
    } else {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, isMobile ? 260 : 10);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased text-sm cursor-default">
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-brand-navy/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo Brand */}
          <button 
            onClick={() => {
              setCurrentTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center text-left focus:outline-none cursor-pointer"
          >
            <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-brand-gold">
              법무법인 율인 <span className="font-sans text-xs md:text-sm font-medium text-slate-400 ml-1.5 border-l border-slate-700 pl-1.5 group-hover:text-slate-300">부산분사무소</span>
            </span>
          </button>


          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-8 md:flex">
            {[
              { label: '변호사 소개', sectionId: 'lawyers' },
              { label: '전문분야', sectionId: 'practice-areas' },
              { label: '해결사례', sectionId: 'success-cases' },
              { label: '오시는 길', sectionId: 'directions' }
            ].map((nav) => (
              <button
                key={nav.sectionId}
                onClick={() => scrollToSection(nav.sectionId)}
                className="text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-brand-gold focus:outline-none cursor-pointer"
              >
                {nav.label}
              </button>
            ))}
            
            <button
              onClick={() => {
                setCurrentTab('booking');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`rounded-sm px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
                currentTab === 'booking' 
                  ? 'bg-brand-gold text-brand-navy font-bold' 
                  : 'border border-brand-gold/60 text-brand-gold hover:bg-brand-gold hover:text-brand-navy'
              }`}
            >
              실시간 상담예약
            </button>
            
            <div className="h-4 w-[1px] bg-slate-800"></div>

            <button
              onClick={() => {
                setCurrentTab('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex items-center space-x-1 rounded px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                currentTab === 'admin'
                  ? 'bg-slate-700 text-brand-gold border border-brand-gold'
                  : 'text-slate-500 hover:text-brand-gold hover:bg-slate-900/60'
              }`}
            >
              <Database className="h-3 w-3" />
              <span>관리자</span>
            </button>
          </nav>

          {/* Mobile Navigation controls */}
          <div className="flex items-center space-x-3 md:hidden">
            <button
              onClick={() => {
                setCurrentTab('booking');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-sm bg-brand-gold px-3.5 py-1.5 text-xs font-semibold text-brand-navy active:scale-95 cursor-pointer"
            >
              예약신청
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 text-slate-400 hover:text-brand-gold focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-slate-800 bg-brand-navy px-4 py-6 md:hidden overflow-hidden"
            >
              <div className="flex flex-col space-y-4">
                {[
                  { label: '변호사 소개', sectionId: 'lawyers' },
                  { label: '전문분야', sectionId: 'practice-areas' },
                  { label: '해결사례', sectionId: 'success-cases' },
                  { label: '오시는 길', sectionId: 'directions' }
                ].map((nav) => (
                  <button
                    key={nav.sectionId}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      scrollToSection(nav.sectionId, true);
                    }}
                    className="w-full text-left font-serif text-lg py-2 pl-2 text-slate-300 border-l border-slate-800 hover:border-brand-gold hover:text-brand-gold focus:outline-none cursor-pointer"
                  >
                    {nav.label}
                  </button>
                ))}
                
                <div className="h-[1px] bg-slate-800 my-2"></div>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCurrentTab('booking');
                    window.scrollTo({ top: 0 });
                  }}
                  className={`w-full text-left font-serif text-lg py-2 pl-2 border-l ${
                    currentTab === 'booking'
                      ? 'border-brand-gold text-brand-gold font-bold'
                      : 'border-slate-800 text-slate-300 hover:text-brand-gold hover:border-brand-gold'
                  } focus:outline-none cursor-pointer`}
                >
                  실시간 상담예약
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCurrentTab('admin');
                    window.scrollTo({ top: 0 });
                  }}
                  className={`w-full text-left font-serif text-lg py-2 pl-2 border-l ${
                    currentTab === 'admin'
                      ? 'border-brand-gold text-brand-gold font-bold'
                      : 'border-slate-800 text-slate-300 hover:text-brand-gold hover:border-brand-gold'
                  } focus:outline-none cursor-pointer`}
                >
                  관리자 현황판
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* VIEW SWITCHER */}
      <main>
        {currentTab === 'home' && (
          <HomeView setActiveTab={setCurrentTab} setBookingSelectedArea={setBookingSelectedArea} />
        )}
        {currentTab === 'booking' && (
          <BookingView 
            reservations={reservations} 
            addReservation={addReservation} 
            selectedArea={bookingSelectedArea} 
            setSelectedArea={setBookingSelectedArea} 
          />
        )}
        {currentTab === 'admin' && (
          <AdminView 
            reservations={reservations} 
            updateReservation={updateReservation} 
            deleteReservation={deleteReservation} 
            clearAllReservations={clearAllReservations} 
          />
        )}
      </main>

      {/* FOOTER SECTION */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-white">
                법무법인 율인 <span className="font-sans text-xs md:text-sm font-medium text-slate-400 ml-1.5 border-l border-slate-800 pl-1.5">부산분사무소</span>
              </span>
            </div>
            <p className="leading-relaxed leading-normal text-slate-500 max-w-md">
              의뢰인의 아픔을 방관하지 않고, 권리를 사수하기 위해 시작부터 종결까지 책임있는 동행을 제공합니다. 대한변호사협회 등록 수임 전문가의 차별화된 결과를 체험해 보십시오.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-white font-serif tracking-wider font-semibold">법무법인 율인 부산분사무소 주재 정보</h4>
            <div className="space-y-1.5 text-[11px] text-slate-500">
              <p className="flex items-start">
                <MapPin className="mr-1.5 h-3.5 w-3.5 text-brand-gold shrink-0 mt-0.5" />
                <span>부산광역시 동래구 금강공원로 2, 209호 (온천교 사거리 앞)</span>
              </p>
              <p className="flex items-center">
                <Phone className="mr-1.5 h-3.5 w-3.5 text-brand-gold shrink-0" />
                <span>대표전화: 051-711-4509</span>
              </p>
              <p className="flex items-center">
                <Printer className="mr-1.5 h-3.5 w-3.5 text-brand-gold shrink-0" />
                <span>팩스번호: 051-980-6509</span>
              </p>
              <p className="flex items-center">
                <Mail className="mr-1.5 h-3.5 w-3.5 text-brand-gold shrink-0" />
                <span>대표이메일 주소: lawprofessional@naver.com</span>
              </p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <h4 className="text-white font-serif tracking-wider font-semibold">업무 보호 조항</h4>
              <p className="text-[10px] leading-relaxed leading-normal text-slate-500">
                법무법인 율인은 변호사법 제26조 비밀 엄수권에 근거해 상담 예약인의 모든 면제 정보를 제3자에 사전동의 없이 절대 공개하지 않습니다.
              </p>
            </div>
            
            <button
              onClick={() => {
                setCurrentTab('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex w-full items-center justify-center space-x-1.5 rounded bg-slate-900 border border-slate-850 py-2 text-center text-[10px] font-bold text-slate-400 hover:text-brand-gold hover:border-brand-gold-light tracking-wide uppercase cursor-pointer"
            >
              <Sliders className="h-3 w-3 text-brand-gold" />
              <span>대표 변호사 상담 현황판 (관리자 전용)</span>
            </button>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-900/60 text-center text-[10px] text-slate-600 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 법무법인 율인 Yulin Law Firm. All Rights Reserved. 대표담당 손혁준 대표변호사.</p>
          <div className="flex space-x-4 items-center">
            <span className="hover:text-slate-500 cursor-pointer">개인정보보호방침</span>
            <span>|</span>
            <span className="hover:text-slate-500 cursor-pointer">변호사법 제26조 수지선언</span>
            <span>|</span>
            <span className="hover:text-slate-500 cursor-pointer" onClick={() => { setCurrentTab('admin'); window.scrollTo({ top: 0 }); }}>상담 현황 관리</span>
          </div>
        </div>
      </footer>

      {/* PC WIDESCREEN FLOATING QUICK ACTIONS DESK (PC VERSION EXCLUSIVE COMFORT) */}
      <div className="hidden md:flex fixed right-6 bottom-6 z-40 flex-col items-end space-y-3.5 select-none animate-fade-in pointer-events-auto">
        {/* Call card */}
        <div className="bg-slate-950/95 border border-slate-850 p-4 rounded-sm shadow-2xl backdrop-blur-md flex items-center space-x-3.5 text-white max-w-sm hover:border-brand-gold transition-all duration-300">
          <div className="h-10 w-10 flex items-center justify-center bg-brand-navy rounded-full border border-brand-gold text-brand-gold shrink-0">
            <Phone className="h-4.5 w-4.5 animate-bounce" />
          </div>
          <div className="text-left">
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-none">URGENT CALL</p>
            <p className="text-xs font-serif font-black text-slate-100 mt-1">직통 상담수임 문의</p>
            <a href="tel:051-711-4509" className="text-sm font-black font-mono text-brand-gold hover:underline">051-711-4509</a>
          </div>
        </div>

        {/* Schedule button */}
        <button 
          onClick={() => {
            setCurrentTab('booking');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-black text-xs px-5 py-4 rounded-sm shadow-xl shadow-brand-gold/15 flex items-center space-x-2 border border-brand-gold uppercase tracking-wider cursor-pointer active:scale-95 transition-all outline-none"
        >
          <Calendar className="h-4 w-4 shrink-0 text-brand-navy" />
          <span>즉시 실시간 예약 개시</span>
        </button>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// 1. HOME VIEW (Landing, Practice, Success, Lawyers, Directions)
// ----------------------------------------------------------------------
interface HomeViewProps {
  setActiveTab: (tab: string) => void;
  setBookingSelectedArea: (area: string) => void;
}

function HomeView({ setActiveTab, setBookingSelectedArea }: HomeViewProps) {
  const [selectedPractice, setSelectedPractice] = useState<string>('civil');
  const [activeCase, setActiveCase] = useState<string>('case_01');
  const [activeCaseCategory, setActiveCaseCategory] = useState<string>('all');
  const [mobilePracticeModalOpen, setMobilePracticeModalOpen] = useState<boolean>(false);
  const [mobileCaseModalOpen, setMobileCaseModalOpen] = useState<boolean>(false);
  const [mobileLawyerModalOpen, setMobileLawyerModalOpen] = useState<boolean>(false);
  const [mapMode, setMapMode] = useState<'custom' | 'google'>('custom');
  const [lawyerSonImg, setLawyerSonImg] = useState<string>(localLawyerSonProfileImg);

  const getPracticeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scale':
        return <Scale className="h-5 w-5" />;
      case 'ShieldAlert':
        return <ShieldAlert className="h-5 w-5" />;
      case 'HeartHandshake':
        return <HeartHandshake className="h-5 w-5" />;
      case 'TrendingDown':
        return <TrendingDown className="h-5 w-5" />;
      default:
        return <Scale className="h-5 w-5" />;
    }
  };

  const currentPractice = practiceAreas.find(p => p.id === selectedPractice) || practiceAreas[0];

  const filteredCases = activeCaseCategory === 'all'
    ? successCases
    : successCases.filter(c => c.area === activeCaseCategory);

  const handleBookingShortcut = (areaTitle: string) => {
    let mappingKey = '민사';
    if (areaTitle.includes('형사')) mappingKey = '형사';
    if (areaTitle.includes('가사') || areaTitle.includes('이혼')) mappingKey = '가사';
    if (areaTitle.includes('회생') || areaTitle.includes('파산')) mappingKey = '회생·파산';

    setBookingSelectedArea(mappingKey);
    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-900 text-slate-100 flex flex-col">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-navy to-slate-900 py-20 px-4 sm:px-6 lg:px-8 order-1">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(200,169,107,0.04),transparent_50%)]"></div>
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          <div className="max-w-2xl text-left space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#caa76b] bg-[#caa76b]/10 px-3 py-1.5 rounded-sm border border-[#caa76b]/20 inline-block">
              대표변호사의 1:1 면밀한 상담
            </span>
            <h1 className="font-serif text-3xl font-extrabold tracking-tight sm:text-5xl leading-tight">
              법률 문제, <br />
              <span className="text-brand-gold underline decoration-brand-gold/30 decoration-wavy underline-offset-8">늦기 전에</span> 대응해야 합니다.
            </h1>
            <p className="text-base text-slate-300 leading-relaxed font-semibold max-w-lg">
              법무법인 율인 부산부사무소는 민사·형사·가사·회생파산 사건에서 의뢰인과 끝까지 함께합니다.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => {
                  setActiveTab('booking');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center justify-center space-x-2 rounded-sm bg-brand-gold px-6 py-4 text-sm font-bold text-brand-navy shadow-xl shadow-brand-gold/5 transition duration-200 hover:bg-brand-gold-light active:scale-95 cursor-pointer"
              >
                <Calendar className="h-4.5 w-4.5" />
                <span>방문/전화 상담 예약하기</span>
              </button>
              
              <a
                href="tel:051-711-4509"
                className="flex items-center justify-center space-x-2 rounded-sm border border-slate-700 bg-slate-900/60 px-6 py-4 text-sm font-bold text-slate-200 transition duration-200 hover:bg-slate-900 hover:text-white hover:border-brand-gold active:scale-95"
              >
                <Phone className="h-4 w-4 text-brand-gold animate-bounce" />
                <span>051-711-4509 (직통 전화)</span>
              </a>
            </div>

            {/* Core Values badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 border-t border-slate-800/80 pt-8 mt-4">
              <div className="border-l-2 border-brand-gold/80 pl-4 py-1 flex flex-col justify-between">
                <h4 className="text-white font-bold text-sm sm:text-base tracking-tight leading-snug">
                  대표변호사 직접 상담<br />
                  맞춤형 솔루션
                </h4>
                <p className="text-slate-400 text-[11px] sm:text-xs mt-2 font-medium">
                  신속한 상담 진행
                </p>
              </div>
              <div className="border-l-2 border-brand-gold/80 pl-4 py-1 flex flex-col justify-between">
                <h4 className="text-white font-bold text-sm sm:text-base tracking-tight leading-snug">
                  실시간 예약제
                </h4>
                <p className="text-slate-400 text-[11px] sm:text-xs mt-2 font-medium">
                  불필요한 대기 원천 차단
                </p>
              </div>
              <div className="border-l-2 border-brand-gold/80 pl-4 py-1 flex flex-col justify-between">
                <h4 className="text-white font-bold text-sm sm:text-base tracking-tight leading-snug">
                  비밀보장 원칙
                </h4>
                <p className="text-slate-400 text-[11px] sm:text-xs mt-2 font-medium">
                  의뢰 사항 철저 보안 엄수
                </p>
              </div>
            </div>
          </div>

          {/* Core Banner image placeholder / graphic */}
          <div className="w-full max-w-md bg-slate-950/60 p-6 rounded-sm border border-slate-800 relative">
            <Landmark className="h-7 w-7 text-[#caa76b] mb-3" />
            <h3 className="font-serif text-lg font-bold text-white mb-2">결과를 넘어, 의뢰인의 일상 회복까지.</h3>
            <p className="text-xs text-slate-400 leading-normal leading-relaxed mb-4">
              첫 상담부터 사건 종결까지 1:1 전담 변호인 체계로, 의뢰인이 끝까지 믿고 기댈 수 있도록 함께합니다.
            </p>
            <div className="flex bg-slate-900 border border-slate-800 rounded p-3 gap-3">
              <AlertTriangle className="h-5 w-5 text-brand-gold shrink-0 mt-0.5 animate-pulse" />
              <div className="text-[11px] text-slate-400">
                <p className="font-bold text-slate-250">인터넷 법률 정보의 치명적인 한계</p>
                <p className="text-[10px] mt-0.5">동일해 보이나 세부 처분, 관할 재판 재량, 변호 기술에 따라 실질 결과는 완전히 천차가 달라집니다.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section id="practice-areas" className="bg-slate-50 py-20 text-slate-900 scroll-mt-20 order-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-[#caa76b] bg-white border border-[#caa76b]/20 px-4 py-2 rounded-sm inline-block uppercase shadow-sm font-semibold">
              법무법인 율인 부산분사무소
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f172a] mt-4">
              전문분야 및 솔루션
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[13px] sm:text-sm leading-relaxed text-slate-600 font-semibold">
              철저한 법리 검토와 입증 자료 전략으로 의뢰인을 위한 합리적이고 안전한 소송 결과를 구축합니다.
            </p>
            <div className="mx-auto mt-5 h-[2px] w-12 bg-[#caa76b]"></div>
          </div>

          {/* Desktop Selector Grid */}
          <div className="mt-12 hidden md:block">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:gap-4">
              {practiceAreas.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPractice(p.id)}
                  className={`flex flex-col items-center justify-center rounded-sm p-5 text-center border transition-all duration-200 cursor-pointer ${
                    selectedPractice === p.id
                      ? 'border-[#caa76b] bg-[#0a0f1d] text-white shadow-md'
                      : 'border-slate-200 bg-white hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-full ${
                    selectedPractice === p.id ? 'bg-[#caa76b] text-[#0a0f1d]' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {getPracticeIcon(p.iconName)}
                  </div>
                  <span className="font-serif text-base font-bold sm:text-lg">
                    {p.title}
                  </span>
                  <span className={`hidden text-xs mt-1 sm:block ${
                    selectedPractice === p.id ? 'text-slate-300' : 'text-slate-500'
                  }`}>
                    {p.description}
                  </span>
                </button>
              ))}
            </div>

            {/* Select Detailed Layout Display */}
            {currentPractice && (
              <div className="mt-8 rounded-sm border border-slate-200 bg-white p-8 md:p-10 shadow-sm animate-fade-in">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7 space-y-5">
                    <span className="inline-block bg-[#caa76b]/10 border border-[#caa76b]/20 text-[#caa76b] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-sm">
                      SPECIALTY STATEMENT — {currentPractice.title} 전문
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-extrabold text-[#0f172a] leading-snug mt-1">
                      {currentPractice.description}
                    </h3>
                    <p className="text-[13px] sm:text-sm leading-relaxed text-slate-600">
                      {currentPractice.detailedIntro}
                    </p>

                    <div className="border-t border-slate-100 pt-5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 font-semibold">주요 중점 취급분야</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {currentPractice.subfields.map((sub, i) => (
                          <div key={i} className="flex items-center text-xs sm:text-sm font-semibold text-slate-700">
                            <span className="w-1.5 h-1.5 bg-[#caa76b] rounded-full mr-2"></span>
                            <span>{sub}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between border-slate-200 xl:border-l xl:pl-8">
                    <div className="rounded-sm bg-slate-50 p-6 border border-slate-100 shadow-inner">
                      <span className="inline-block rounded bg-red-50 px-2.5 py-1 text-[10px] font-bold text-red-700 mb-3">
                        율인의 대응 전략
                      </span>
                      <h4 className="font-serif text-base sm:text-lg font-extrabold text-[#0f172a]">
                        객관적 승소 방향 수립
                      </h4>
                      <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-800 font-medium">
                        {currentPractice.strategy}
                      </p>
                      
                      <div className="mt-4 rounded bg-slate-100 border border-slate-200/60 p-4 text-xs text-slate-500 leading-normal font-medium">
                        <p className="font-extrabold text-slate-800 font-sans">💡 의뢰인 지참 권장 사항 안내</p>
                        <p className="mt-1 leading-relaxed text-[11px] text-slate-600 font-semibold font-sans">
                          상담 시 관련 계약서, 통장 거래 내역, 통화 녹취, 카카오톡 또는 대화 문자 내역을 지참해 주시면 즉각적인 법률 구성 및 실질 가용 분석이 완료됩니다.
                        </p>
                      </div>
                    </div>

                    <div className="mt-6">
                      <button
                        onClick={() => handleBookingShortcut(currentPractice.title)}
                        className="flex w-full items-center justify-center space-x-2 rounded-sm bg-[#0a0f1d] hover:bg-[#0f172a] py-4 text-center text-sm font-bold text-white transition duration-200 cursor-pointer active:scale-95 border border-[#caa76b]/20"
                      >
                        <span>{currentPractice.title} 법률 상담 바로 예약하기</span>
                        <ArrowRight className="h-4 w-4 text-[#caa76b]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Selector Cards - New, Clean, Non-Accordion */}
          <div className="mt-8 block md:hidden">
            <div className="grid grid-cols-2 gap-3">
              {practiceAreas.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedPractice(p.id);
                    setTimeout(() => {
                      const el = document.getElementById('mobile-practice-inline-detail');
                      if (el) {
                        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }, 80);
                  }}
                  className={`flex flex-col items-center justify-center rounded-sm p-4 text-center border transition-all duration-200 active:scale-95 cursor-pointer shadow-xs min-h-[110px] ${
                    selectedPractice === p.id
                      ? 'border-[#caa76b] bg-slate-950 text-white shadow-md'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <div className={`mb-2 flex h-10 w-10 items-center justify-center rounded-full border ${
                    selectedPractice === p.id 
                      ? 'bg-[#caa76b] text-slate-950 border-[#caa76b]' 
                      : 'bg-slate-50 text-[#caa76b] border-[#caa76b]/15'
                  }`}>
                    {getPracticeIcon(p.iconName)}
                  </div>
                  <span className={`font-serif text-sm font-bold ${selectedPractice === p.id ? 'text-white' : 'text-slate-900'}`}>
                    {p.title}
                  </span>
                  <span className={`text-[10px] mt-1 font-semibold ${selectedPractice === p.id ? 'text-[#caa76b]' : 'text-slate-400'}`}>
                    상세보기 ↓
                  </span>
                </button>
              ))}
            </div>

            {/* Mobile Practice Area Inline Detail Display (Provides seamless Scroll screen transition) */}
            {currentPractice && (
              <div 
                id="mobile-practice-inline-detail" 
                className="mt-6 rounded-sm border border-slate-200 bg-white p-5 shadow-sm scroll-mt-24 animate-fade-in text-slate-900"
              >
                <div className="space-y-4">
                  <span className="inline-block bg-[#caa76b]/10 border border-[#caa76b]/20 text-[#caa76b] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm">
                    SPECIALTY — {currentPractice.title} 분야 솔루션
                  </span>
                  <h3 className="font-serif text-base font-extrabold text-[#0f172a] leading-snug">
                    {currentPractice.description}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 font-semibold">
                    {currentPractice.detailedIntro}
                  </p>

                  <div className="border-t border-slate-100 pt-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 font-semibold">주요 중점 취급분야</h4>
                    <div className="grid grid-cols-1 gap-1.5">
                      {currentPractice.subfields.map((sub, i) => (
                        <div key={i} className="flex items-center text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-100/40 px-3 py-2 rounded-sm">
                          <span className="w-1.5 h-1.5 bg-[#caa76b] rounded-full mr-2 shrink-0"></span>
                          <span>{sub}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-sm bg-[#fdfbf6] p-4.5 border border-[#caa76b]/10">
                    <span className="inline-block rounded bg-red-50 text-red-700 px-2.5 py-1 text-[10px] font-bold mb-2">
                      율인의 대응 전략
                    </span>
                    <h4 className="font-serif text-xs font-extrabold text-[#0f172a]">
                      객관적 승소 방향 수립
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 font-semibold">
                      {currentPractice.strategy}
                    </p>
                  </div>

                  <div className="rounded bg-slate-100 border border-slate-200/60 p-4 text-xs text-slate-500 leading-normal font-semibold">
                    <p className="font-extrabold text-slate-800 font-sans">💡 의뢰인 지참 권장 사항</p>
                    <p className="mt-1 leading-relaxed text-[10px] text-slate-600 font-semibold font-sans">
                      상담 시 관련 계약서, 통장 거래 내역, 통화 녹취, 카카오톡 또는 대화 문자 내역을 지참해 주시면 즉각적인 법률 구성 분석이 완료됩니다.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => handleBookingShortcut(currentPractice.title)}
                      className="flex w-full items-center justify-center space-x-2 rounded-sm bg-[#0a0f1d] hover:bg-[#0f172a] py-3.5 text-center text-xs font-bold text-white transition duration-200 cursor-pointer active:scale-95 border border-[#caa76b]/20"
                    >
                      <span>{currentPractice.title} 법률 상담 예약하기</span>
                      <ArrowRight className="h-4 w-4 text-[#caa76b]" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 text-center bg-white p-4 rounded border border-slate-200">
            <span className="text-[11px] text-slate-500 leading-relaxed font-semibold">
              ※ 대한변호사협회(KBA)의 공식 심사를 거쳐 등록된 공식 인증 전문 사건 범주를 충실히 다룹니다.
            </span>
          </div>
        </div>
      </section>

      {/* LAWYERS SECTION */}
      <section id="lawyers" className="bg-slate-50 py-20 text-slate-900 scroll-mt-20 border-b border-slate-200/60 order-3">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest text-[#caa76b] uppercase">
              OUR ADVOCACY PHILOSOPHY
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f172a] mt-3">
              의뢰인의 이야기를 끝까지 듣겠습니다
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-12 bg-[#caa76b]"></div>
            <p className="mx-auto mt-4 max-w-2xl text-[13px] sm:text-sm leading-relaxed text-slate-600 font-semibold">
              법무법인 율인은 사건 해결을 넘어, 의뢰인의 일상 회복과 이후의 삶까지 함께 고려합니다.
            </p>
          </div>

          {/* PC Version: Full Biography Card */}
          <div className="hidden md:block mt-12 bg-white rounded-sm border border-slate-200 overflow-hidden shadow-xl max-w-5xl mx-auto">
            <div className="grid grid-cols-12">
              {/* Left Column: Image with Representative Attorney Header */}
              <div className="col-span-12 lg:col-span-5 relative flex bg-white overflow-hidden select-none border-r border-slate-200">
                {/* Image container */}
                <div className="flex-1 relative min-h-[480px] lg:min-h-[580px] w-full bg-white">
                  <img 
                    src={lawyerSonImg}
                    alt="손혁준 대표변호사"
                    className="w-full h-full object-cover object-[center_14%] block absolute inset-0 select-none"
                    referrerPolicy="no-referrer"
                    onError={() => setLawyerSonImg(FALLBACK_PROFILE_IMG)}
                  />
                </div>
              </div>

              {/* Right Column: Information details */}
              <div className="col-span-12 lg:col-span-7 p-6 sm:p-10 flex flex-col justify-start">
                <p className="text-slate-500 text-sm font-bold tracking-tight">
                  법무법인 율인 부산분사무소
                </p>
                
                <h3 className="text-3xl font-extrabold text-[#0f172a] mt-1.5 flex items-baseline gap-2">
                  손혁준
                  <span className="text-[17px] font-bold text-[#caa76b] tracking-wider ml-1.5">
                    대표변호사
                  </span>
                </h3>

                {/* Quote Space Block */}
                <div className="mt-5 border-l-2 border-[#caa76b] bg-[#fdfbf6]/60 p-5 rounded-r-sm relative overflow-hidden flex items-start gap-4">
                  <div className="flex-1">
                    <p className="font-serif text-sm sm:text-[15px] leading-[1.75] text-[#0f172a] font-black relative z-10 italic">
                      "의뢰인의 아픔을 방관하지 않고,<br />
                      권리를 사수하기 위해 끝까지 발로 뛰겠습니다."
                    </p>
                  </div>
                  <div className="text-[#caa76b]/15 text-6xl font-serif select-none pointer-events-none font-bold shrink-0 self-center">
                    ”
                  </div>
                </div>

                {/* Badges */}
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="bg-slate-100/80 border border-slate-200/50 text-[#334e68] text-xs sm:text-[12.5px] font-bold px-3.5 py-1.5 rounded-full shadow-2xs hover:bg-slate-150 transition">
                    대한변호사협회 인증 형사전문변호사
                  </span>
                  <span className="bg-slate-100/80 border border-slate-200/50 text-[#334e68] text-xs sm:text-[12.5px] font-bold px-3.5 py-1.5 rounded-full shadow-2xs hover:bg-slate-150 transition">
                    대한변호사협회 인증 민사전문변호사
                  </span>
                </div>

                {/* Careers / Credentials Profile List */}
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-250 pb-2.5">
                    <GraduationCap className="h-5 w-5 text-[#caa76b]" />
                    <h4 className="text-[14.5px] font-extrabold text-[#0f172a] uppercase flex items-center">
                      대표변호사 주요 약력
                    </h4>
                  </div>

                  <ul className="flex flex-col space-y-2.5 text-xs sm:text-[13.5px] text-slate-700 font-bold leading-relaxed">
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>제5회 변호사시험 합격</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>전) 사법연수원 실무수습</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>전) 법무법인 평원 거제분사무소 소속변호사</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>전) 창원지방법원 통영지원 무료법률상담</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>전) 거제시청 법률상담</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>전) 부산지방법원 동부지원 국선변호인</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>전) 부산 연합뉴스 컨텐츠자문위원</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>현) 부산도시공사 소청심사위원</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>현) 동서프로파일 대영프로파일 자문</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>현) 기장군청 아동복지심의위원 사례결정위원</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>전) 변호사 손혁준 법률사무소 대표변호사</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#caa76b] mt-[7px] mr-2.5 shrink-0 select-none"></span>
                      <span>현) 법무법인 율인 부산분사무소 대표변호사</span>
                    </li>
                  </ul>
                </div>

                {/* Direct Consultation Note Footer */}
                <div className="mt-8 pt-5 border-t border-slate-200 flex gap-3 text-xs sm:text-[13px] text-slate-600 leading-relaxed font-bold">
                  <div className="shrink-0 mt-0.5 p-1 bg-[#caa76b]/10 rounded border border-[#caa76b]/20 text-[#caa76b] h-fit">
                    <Scale className="h-4 w-4" />
                  </div>
                  <p>
                    <span className="font-extrabold text-[#0f172a]">변호사 직접 상담:</span> 율인 부산분사무소는 사무장이 임의로 사건을 검토하지 않고, 대한변호사협회 등록 전문 변호사인 손혁준 대표변호사가 모든 심층 법리 분석 및 소송 과정을 의뢰인과 일대일로 진행합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Version: Compact Tactile Card Triggering Modal */}
          <div className="block md:hidden mt-8">
            <button
              onClick={() => setMobileLawyerModalOpen(true)}
              className="w-full text-left bg-white border border-slate-200 shadow-md rounded-sm overflow-hidden flex flex-col p-5 hover:bg-slate-50 active:scale-98 transition duration-200 cursor-pointer"
            >
              <div className="flex gap-4 items-center">
                <div className="h-20 w-20 bg-[#0a0f1d] rounded-full border-2 border-[#caa76b]/30 overflow-hidden shrink-0 shadow-sm flex items-center justify-center">
                  {lawyerSonImg ? (
                    <img 
                      src={lawyerSonImg}
                      alt="손혁준 대표변호사"
                      className="w-full h-full object-cover object-[center_14%] block select-none"
                      referrerPolicy="no-referrer"
                      onError={() => setLawyerSonImg(FALLBACK_PROFILE_IMG)}
                    />
                  ) : (
                    <div className="w-full h-full bg-[#0d1425] flex items-center justify-center select-none">
                      <User className="h-8 w-8 text-[#caa76b]" />
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <span className="text-slate-500 text-xs font-bold tracking-tight block">법무법인 율인 부산분사무소</span>
                  <h3 className="text-lg font-extrabold text-[#0f172a] leading-none flex items-baseline gap-2">
                    손혁준 <span className="text-sm font-bold text-[#caa76b]">대표변호사</span>
                  </h3>
                  <span className="inline-block bg-sky-50 text-sky-850 px-2.5 py-1 text-xs font-black rounded-sm mt-1.5">
                    대한변협 형사·민사 전문인증
                  </span>
                </div>
              </div>
              <div className="mt-4 border-l-2 border-[#caa76b] bg-[#fdfbf7] p-4 text-xs sm:text-sm leading-relaxed text-[#0f172a] italic font-semibold shadow-2xs">
                "의뢰인의 아픔을 방관하지 않고, 권리를 사수하기 위해 끝까지 발로 뛰겠습니다."
              </div>
              <div className="mt-4 pt-3.5 border-t border-slate-150 flex items-center justify-between text-sm text-[#caa76b] font-bold w-full">
                <span>세부 약력 및 전문 소개 보기</span>
                <ChevronRight className="h-5 w-5" />
              </div>
            </button>
          </div>

          {/* Mobile Lawyer Bio Detail Modal */}
          <AnimatePresence>
            {mobileLawyerModalOpen && (
              <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-0 bg-slate-950/75 backdrop-blur-xs">
                {/* Backdrop Click Close */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-transparent cursor-pointer"
                  onClick={() => setMobileLawyerModalOpen(false)}
                />
                
                <motion.div 
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 24, stiffness: 220 }}
                  className="relative w-full max-h-[85vh] bg-white rounded-t-lg shadow-2xl overflow-y-auto z-10 flex flex-col text-slate-700"
                >
                  {/* Top Header */}
                  <div className="sticky top-0 bg-white px-5 py-4.5 border-b border-slate-200 flex items-center justify-between z-10 shadow-xs">
                    <div className="space-y-0.5 pr-2">
                      <span className="text-[11px] uppercase font-bold tracking-wider text-[#caa76b]">REPRESENTATIVE PROFILE</span>
                      <h3 className="font-serif text-base font-extrabold text-[#0f172a]">손혁준 대표변호사 약력</h3>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setMobileLawyerModalOpen(false)}
                      className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>
                  
                  <div className="p-5 space-y-6 overflow-y-auto">
                    {/* Centered Profile Card */}
                    <div className="flex flex-col items-center text-center space-y-4 pb-5 border-b border-slate-100">
                      <div className="h-32 w-32 bg-[#0a0f1d] rounded-full border-2 border-[#caa76b] overflow-hidden shadow-lg select-none flex items-center justify-center">
                        {lawyerSonImg ? (
                          <img 
                            src={lawyerSonImg}
                            alt="손혁준 대표변호사"
                            className="w-full h-full object-cover object-[center_14%] block select-none"
                            referrerPolicy="no-referrer"
                            onError={() => setLawyerSonImg(FALLBACK_PROFILE_IMG)}
                          />
                        ) : (
                          <div className="w-full h-full bg-[#0d1425] flex items-center justify-center select-none">
                            <User className="h-14 w-14 text-[#caa76b]" />
                          </div>
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="text-slate-500 text-xs font-bold tracking-wider">법무법인 율인 부산분사무소</p>
                        <h2 className="text-xl font-extrabold text-[#0f172a]">손 혁 준</h2>
                        <span className="inline-block bg-[#caa76b]/10 border border-[#caa76b]/25 text-[#caa76b] text-xs font-bold px-3 py-1 rounded-sm">
                          REPRESENTATIVE ATTORNEY
                        </span>
                      </div>
                    </div>

                    {/* Philosophy Quote */}
                    <div className="border-l-4 border-[#caa76b] bg-[#fdfbf6] p-4.5 rounded-r-sm relative overflow-hidden">
                      <div className="absolute right-3 bottom-0 text-[#caa76b]/10 text-6xl font-serif select-none pointer-events-none font-bold">
                        ”
                      </div>
                      <p className="font-serif text-[13px] sm:text-sm leading-relaxed text-[#0f172a] font-bold italic relative z-10 whitespace-pre-line">
                        "의뢰인의 아픔을 방관하지 않고,&#13;
                        권리를 사수하기 위해 끝까지 발로 뛰겠습니다."
                      </p>
                    </div>

                    {/* Badges */}
                    <div className="grid grid-cols-1 gap-2.5">
                      <span className="bg-slate-50 border border-slate-200 text-[#334e68] text-xs sm:text-sm font-semibold px-3.5 py-2.5 rounded-sm shadow-xs flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></span>
                        대한변호사협회 인증 형사전문변호사
                      </span>
                      <span className="bg-slate-50 border border-slate-200 text-[#334e68] text-xs sm:text-sm font-semibold px-3.5 py-2.5 rounded-sm shadow-xs flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></span>
                        대한변호사협회 인증 민사전문변호사
                      </span>
                    </div>

                    {/* Full Careers List */}
                    <div className="space-y-3.5 pt-1">
                      <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
                        <GraduationCap className="h-5 w-5 text-[#caa76b]" />
                        <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">대표변호사 세부 약력</h4>
                      </div>
                      <ul className="space-y-3 text-xs sm:text-sm text-slate-700 font-semibold pl-1 leading-relaxed">
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>제5회 변호사시험 합격</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>전) 사법연수원 실무수습</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>전) 법무법인 평원 거제분사무소 소속변호사</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>전) 창원지방법원 통영지원 무료법률상담</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>전) 거제시청 법률상담</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>전) 부산지방법원 동부지원 국선변호인</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>전) 부산 연합뉴스 컨텐츠자문위원</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>현) 부산도시공사 소청심사위원</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>현) 동서프로파일 대영프로파일 자문</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>현) 기장군청 아동복지심의위원회 사례결정위원</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>전) 변호사 손혁준 법률사무소 대표변호사</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#caa76b] font-black mr-2">•</span>
                          <span>현) 법무법인 율인 부산분사무소 대표변호사</span>
                        </li>
                      </ul>
                    </div>

                    {/* Direct Consultation Note */}
                    <div className="bg-[#fcfbf7] border border-[#caa76b]/15 p-4.5 rounded-sm flex gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed font-semibold">
                      <div className="shrink-0 p-1 bg-[#caa76b]/10 rounded text-[#caa76b] h-fit">
                        <Scale className="h-4.5 w-4.5" />
                      </div>
                      <p>
                        <span className="font-extrabold text-[#0f172a]">변호사 1:1 직접 상담:</span> 사무장 대리 상담을 완벽히 지양하며, 손혁준 대표변호사와 직접 소통하며 전략을 수립합니다.
                      </p>
                    </div>
                  </div>
                  
                  {/* Modal footer with action button */}
                  <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 p-4">
                    <button
                      onClick={() => {
                        setMobileLawyerModalOpen(false);
                        setActiveTab('booking');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex w-full items-center justify-center space-x-2 rounded bg-[#0a0f1d] py-4 text-center text-sm font-bold text-white transition duration-200 cursor-pointer border border-[#caa76b]/20 hover:bg-[#0f172a]"
                    >
                      <span>손혁준 대표변호사 1:1 대화 상담하기</span>
                      <ArrowRight className="h-5 w-5 text-[#caa76b]" />
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* SUCCESS CASES */}
      <section id="success-cases" className="bg-[#0a0f1d] py-20 text-slate-150 scroll-mt-20 border-b border-slate-900 order-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-[#caa76b] uppercase">
              REAL ADVOCATE TRACK RECORD
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white lg:text-4xl mt-3">
              결과로 입증하는 율인의 해결 사례
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400 font-semibold text-xs sm:text-sm leading-relaxed">
              과장된 홍보가 아닌, 사건 해결을 위해 직접 뛰며 입증해낸 율인의 실전 성공사례입니다.
            </p>
            <div className="mx-auto mt-5 h-[2px] w-12 bg-[#caa76b]"></div>
          </div>

          {/* Category Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3 px-2">
            {[
              { id: 'all', label: '전체 사례', count: successCases.length },
              { id: '민사', label: '민사 사건', count: successCases.filter(c => c.area === '민사').length },
              { id: '형사', label: '형사 사건', count: successCases.filter(c => c.area === '형사').length },
              { id: '가사', label: '가사·이혼', count: successCases.filter(c => c.area === '가사').length },
            ].map((tab) => {
              const isActive = activeCaseCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveCaseCategory(tab.id);
                    const filtered = tab.id === 'all' 
                      ? successCases 
                      : successCases.filter(c => c.area === tab.id);
                    if (filtered.length > 0) {
                      setActiveCase(filtered[0].id);
                    }
                  }}
                  className={`flex items-center gap-2 rounded-sm border px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 border-[#caa76b] text-white shadow-xl shadow-[#caa76b]/5 font-bold'
                      : 'bg-slate-900/30 border-slate-800 text-slate-400 hover:bg-slate-900/60 hover:text-white hover:border-slate-700'
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-12 hidden lg:grid lg:grid-cols-12 gap-8">
            {/* Sidebar List Links */}
            <div className="lg:col-span-4 flex flex-col space-y-3 max-h-[660px] overflow-y-auto pr-1 select-none">
              {filteredCases.map((cs) => (
                <button
                  key={cs.id}
                  onClick={() => setActiveCase(cs.id)}
                  className={`w-full text-left rounded-sm border p-5 transition-all duration-300 cursor-pointer ${
                    activeCase === cs.id
                      ? 'bg-slate-900 border-[#caa76b] shadow-lg shadow-[#caa76b]/5'
                      : 'bg-slate-900/30 border-slate-800 hover:bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <span className="inline-block rounded bg-[#caa76b]/10 border border-[#caa76b]/20 text-[#caa76b] text-[10px] font-bold px-2 py-0.5 rounded-sm">
                        {cs.area} 전문
                      </span>
                      <span className="text-[10px] text-slate-500 font-semibold">사건 번호 보호대책 필</span>
                    </div>
                    <ChevronRight className={`h-4 w-4 text-[#caa76b] transition-transform duration-200 ${
                      activeCase === cs.id ? 'rotate-90' : 'rotate-0'
                    }`} />
                  </div>
                  <h3 className="font-serif text-[15px] font-bold text-white mt-3 leading-snug">
                    {cs.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#caa76b] font-semibold leading-none">
                    {cs.resultBadge}
                  </p>
                </button>
              ))}

              <div className="rounded-sm bg-slate-900/20 p-5 border border-slate-800 text-left">
                <p className="text-[11px] text-slate-500 leading-normal font-semibold">
                  ※ 의뢰인 신원과 사건 안전을 지키기 위하여 일부 사칭이 유발되지 않도록 구체 명칭은 익명 및 약어화 되었으나, 모든 선례 판례 번호는 부산지방법원 정식 승소 원본 사건에 기초합니다.
                </p>
              </div>
            </div>

            {/* Detailed view of active Case */}
            <div className="lg:col-span-8 bg-slate-900/90 rounded-sm border border-slate-800 p-8 space-y-6 relative overflow-hidden shadow-2xl">
              {(() => {
                const target = successCases.find(c => c.id === activeCase);
                if (!target) return null;
                return (
                  <div className="space-y-6 animate-fade-in text-sm">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#caa76b]">CASE HISTORY SPECIFICATION</span>
                        <h3 className="font-serif text-lg font-bold text-white mt-1">[{target.area}] {target.title}</h3>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="inline-block rounded bg-[#caa76b]/10 border border-[#caa76b]/30 text-[#caa76b] px-3.5 py-1.5 text-xs font-bold shadow-sm">
                          {target.resultBadge}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-6 leading-relaxed text-slate-300">
                      <div>
                        <h4 className="font-sans font-bold text-[14.5px] lg:text-[15.5px] text-red-400 flex items-center gap-2">
                          <AlertCircle className="h-4.5 w-4.5 text-red-500 shrink-0" />
                          <span>사건 내용</span>
                        </h4>
                        <p className="mt-3 text-[13.5px] lg:text-[14.5px] text-slate-300 pl-6 border-l-2 border-red-500/20 leading-relaxed lg:leading-loose whitespace-pre-line">
                          {target.caseContent}
                        </p>
                      </div>

                      <div className="border-t border-slate-800/50 pt-5">
                        <h4 className="font-sans font-bold text-[14.5px] lg:text-[15.5px] text-[#caa76b] flex items-center gap-2">
                          <MessageSquare className="h-4.5 w-4.5 text-[#caa76b] shrink-0" />
                          <span>변론 내용</span>
                        </h4>
                        <p className="mt-3 text-[13.5px] lg:text-[14.5px] text-slate-300 pl-6 border-l-2 border-[#caa76b]/20 leading-relaxed lg:leading-loose whitespace-pre-line">
                          {target.defenseContent}
                        </p>
                      </div>

                      <div className="border-t border-slate-800/50 pt-5">
                        <h4 className="font-sans font-bold text-[14.5px] lg:text-[15.5px] text-emerald-400 flex items-center gap-2">
                          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                          <span>판결 결과</span>
                        </h4>
                        <div className="mt-3 bg-slate-950/70 border border-emerald-500/10 p-5 rounded-sm text-[13.5px] lg:text-[14.5px] text-emerald-50/90 pl-6 border-l-2 border-l-emerald-400 leading-relaxed lg:leading-loose font-bold">
                          {target.resultContent}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Mobile Success Cases - Modern Clean List of Cards */}
          <div className="mt-8 block lg:hidden space-y-4 font-sans">
            {filteredCases.map((cs) => (
              <button
                key={cs.id}
                type="button"
                onClick={() => {
                  setActiveCase(cs.id);
                  setMobileCaseModalOpen(true);
                }}
                className="w-full text-left bg-gradient-to-r from-slate-900 to-[#0e1424] border border-slate-800 hover:border-[#caa76b]/40 rounded-sm p-5 flex flex-col justify-between cursor-pointer transition duration-200 active:scale-[0.99] relative overflow-hidden shadow-xl"
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-[#caa76b]/10 border border-[#caa76b]/30 px-2.5 py-0.5 text-[#caa76b] rounded-sm font-bold tracking-wider">
                      {cs.area} 전문
                    </span>
                    <span className="inline-flex items-center text-[9px] text-slate-500 font-bold bg-slate-950/40 px-1.5 py-0.5 rounded-sm">
                      <Lock className="h-2.5 w-2.5 text-slate-600 mr-0.5" />
                      사건 보안필
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-bold tracking-tight">부산사무소 선례</span>
                </div>
                
                <h4 className="font-serif font-bold text-white text-[15.5px] mt-3.5 leading-relaxed tracking-tight">
                  {cs.title}
                </h4>

                <div className="mt-4 p-3 bg-slate-950/70 rounded-xs border border-slate-850">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[9px] font-bold text-[#caa76b] uppercase tracking-wider">최종 결과</span>
                  </div>
                  <p className="text-xs text-slate-100 font-black leading-snug">
                    {cs.resultBadge}
                  </p>
                </div>
                
                <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-slate-800/40 w-full text-[11px]">
                  <span className="text-[10px] text-slate-500 font-medium">※ 본 판결은 법무법인 율인 선고완료본입니다.</span>
                  <span className="text-[#caa76b] font-bold flex items-center gap-0.5 shrink-0 hover:underline">
                    심층 분석 보기 <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
            
            <div className="rounded-sm bg-slate-900/20 p-4 border border-slate-800 text-left">
              <p className="text-[11px] text-slate-500 leading-normal font-semibold">
                ※ 의뢰인 신원과 사건 안전을 지키기 위하여 일부 사칭이 유발되지 않도록 구체 명칭은 익명 및 약어화 되었으나, 모든 선례 판례 번호는 부산지방법원 정식 승소 원본 사건에 기초합니다.
              </p>
            </div>
          </div>

          {/* Success Case Mobile Detail Modal */}
          <AnimatePresence>
            {mobileCaseModalOpen && (
              <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-0 sm:p-4 bg-slate-950/80 backdrop-blur-xs">
                {/* Backdrop Click Close */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-transparent cursor-pointer"
                  onClick={() => setMobileCaseModalOpen(false)}
                />
                
                {(() => {
                  const target = successCases.find(c => c.id === activeCase);
                  if (!target) return null;
                  return (
                    <motion.div 
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '100%' }}
                      transition={{ type: 'spring', damping: 24, stiffness: 220 }}
                      className="relative w-full max-h-[85vh] sm:max-w-lg bg-[#0e1424] text-slate-150 rounded-t-lg sm:rounded-sm border border-slate-800 shadow-2xl overflow-y-auto z-10 flex flex-col"
                    >
                      {/* Top Header */}
                      <div className="sticky top-0 bg-[#0e1424] px-5 py-4 border-b border-slate-800 flex items-center justify-between z-10 shadow-md">
                        <div className="space-y-1 pr-2">
                          <span className="text-[9px] uppercase font-black tracking-widest text-[#caa76b]">SUCCESS CASE BRIEFING</span>
                          <h3 className="font-serif text-[15px] sm:text-base font-black text-white leading-snug">[{target.area}] {target.title}</h3>
                        </div>
                        <button 
                          type="button"
                          onClick={() => setMobileCaseModalOpen(false)}
                          className="p-1.5 rounded-full hover:bg-slate-850 text-slate-400 hover:text-white transition shrink-0 cursor-pointer"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      
                      <div className="p-5 sm:p-6 space-y-5 overflow-y-auto text-xs">
                        <div className="flex items-center justify-between bg-slate-950/70 p-3 w-full border border-slate-800 rounded-sm">
                          <span className="text-[11px] text-slate-400 font-bold">최종 판결 내용</span>
                          <span className="bg-[#caa76b]/15 border border-[#caa76b]/30 text-[#caa76b] px-2.5 py-1 text-[10px] font-bold rounded-xs">
                            {target.resultBadge}
                          </span>
                        </div>

                        <div className="space-y-5 text-slate-300">
                          <div className="space-y-2">
                            <h4 className="font-sans font-bold text-[13px] text-red-400 flex items-center gap-1.5">
                              <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                              <span>사건 내용</span>
                            </h4>
                            <p className="text-[12px] sm:text-[13px] text-slate-300 pl-4 border-l-2 border-red-500/20 leading-relaxed whitespace-pre-line font-medium">
                              {target.caseContent}
                            </p>
                          </div>

                          <div className="border-t border-slate-800/45 pt-4 space-y-2">
                            <h4 className="font-sans font-bold text-[13px] text-[#caa76b] flex items-center gap-1.5">
                              <MessageSquare className="h-4 w-4 text-[#caa76b] shrink-0" />
                              <span>변론 내용</span>
                            </h4>
                            <p className="text-[12px] sm:text-[13px] text-slate-300 pl-4 border-l-2 border-[#caa76b]/20 leading-relaxed whitespace-pre-line font-medium">
                              {target.defenseContent}
                            </p>
                          </div>

                          <div className="border-t border-slate-800/45 pt-4 space-y-2">
                            <h4 className="font-sans font-bold text-[13px] text-emerald-400 flex items-center gap-1.5">
                              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                              <span>판결 결과</span>
                            </h4>
                            <div className="bg-slate-950/80 border border-emerald-500/10 p-4 rounded-xs text-[12px] sm:text-[13px] text-emerald-50/95 pl-4 border-l-2 border-l-emerald-400 leading-relaxed font-bold">
                              {target.resultContent}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Modal footer with action button */}
                      <div className="sticky bottom-0 bg-[#0a0f1d] border-t border-slate-800 p-4">
                        <button
                          onClick={() => {
                            setMobileCaseModalOpen(false);
                            setActiveTab('booking');
                            setBookingSelectedArea(target.area.includes('민사') ? '민사' : target.area.includes('형사') ? '형사' : target.area.includes('가사') ? '가사' : '회생·파산');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="w-full bg-[#caa76b] hover:bg-[#b8955a] text-[#0a0f1d] py-3.5 text-center text-xs font-black transition duration-200 rounded-sm cursor-pointer"
                        >
                          유사사례 1:1 심층상담 예약하기
                        </button>
                      </div>
                    </motion.div>
                  );
                })()}
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* YULIN ANXIETY CARE */}
      <section className="bg-slate-50 py-20 text-slate-900 scroll-mt-20 border-b border-slate-200/60 relative order-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-[#caa76b] uppercase">
              YULIN ANXIETY CARE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy mt-4">
              지금 가장 필요한 건, 혼자 고민하지 않는 것입니다
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-10 bg-brand-gold"></div>
            <p className="mx-auto mt-4 max-w-2xl text-[13px] sm:text-sm leading-relaxed text-slate-500 font-bold">
              처음 겪는 법률 분쟁, 초기 대응의 작은 차이가 결과를 바꿉니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {/* Card 1 */}
            <div className="bg-white border border-slate-200/80 rounded-sm p-6 sm:p-8 shadow-sm flex flex-col justify-start">
              <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-sm inline-block mb-5 text-brand-gold w-fit h-fit flex items-center justify-center">
                <Clock className="h-6 w-6 text-brand-gold" />
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 mb-3 block">
                법률 골든타임 확보
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                초기 진술과 초동 증거 확보는 사건의 결과를 좌우하지만, 많은 이들이 당황 속에 실수를 겪습니다.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-slate-200/80 rounded-sm p-6 sm:p-8 shadow-sm flex flex-col justify-start">
              <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-sm inline-block mb-5 text-brand-gold w-fit h-fit flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-brand-gold" />
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 mb-3 block">
                인터넷 정보의 한계
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                같아 보이는 사건도 처분·재판 성향·세부 판례에 따라 대응 전략은 달라집니다.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-slate-200/80 rounded-sm p-6 sm:p-8 shadow-sm flex flex-col justify-start">
              <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-sm inline-block mb-5 text-brand-gold w-fit h-fit flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-brand-gold" />
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 mb-3 block">
                가장 든든한 조력자
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                전담 법률대리인의 존재만으로도 수사기관이나 상대방의 강압적 대응을 효과적으로 견제할 수 있습니다.
              </p>
            </div>
          </div>

          {/* Bottom Dark Banner */}
          <div className="mt-12 bg-slate-950 p-6 sm:p-8 rounded-sm border border-slate-800 relative overflow-hidden flex flex-col items-center justify-center text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,169,107,0.06),transparent_50%)]"></div>
            <p className="text-sm sm:text-base text-slate-100 font-bold leading-relaxed relative z-10 select-none">
              “현재 본인이 서있는 처지를 정확히 정리하고, 가장 현실적인 승소 가이드라인을 수립해 드립니다.”
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 mt-6 text-xs sm:text-sm text-slate-300 font-semibold relative z-10">
              <div className="flex items-center">
                <CheckCircle2 className="h-4 w-4 text-brand-gold shrink-0 mr-1.5" />
                <span>1:1 비밀 밀착 보장</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="h-4 w-4 text-brand-gold shrink-0 mr-1.5" />
                <span>대한변호사협회 등록 소속 직접 책임제</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="h-4 w-4 text-brand-gold shrink-0 mr-1.5" />
                <span>선임 강요 없는 프리미엄 분석 상담</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTIONS & HOURS */}
      <section id="directions" className="bg-[#f8fafc] py-20 text-slate-900 scroll-mt-20 border-b border-slate-200 order-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-[#caa76b] uppercase">
              OFFICE DIRECTIONS & INFORMATION
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f172a] mt-3">
              법무법인 율인 부산분사무소 오시는 길 안내
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-12 bg-[#caa76b]"></div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 max-w-5xl mx-auto">
            {/* Visual map illustration */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
              <div className="border border-slate-200 bg-white rounded-sm overflow-hidden shadow-md relative aspect-[16/10] sm:aspect-[16/9] min-h-[300px] w-full flex flex-col">
                {/* Mode toggle tabs */}
                <div className="flex border-b border-slate-100 bg-slate-50 px-3 py-2 justify-between items-center shrink-0 z-10">
                  <span className="text-[11px] text-slate-500 font-bold tracking-tight">위치 안내도</span>
                  <div className="flex gap-1">
                    <button 
                      onClick={() => setMapMode('custom')}
                      className={`text-[10.5px] font-extrabold px-3 py-0.5 rounded transition whitespace-nowrap ${mapMode === 'custom' ? 'bg-[#caa76b] text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
                      id="btn-map-custom"
                    >
                      상세 약도
                    </button>
                    <button 
                      onClick={() => setMapMode('google')}
                      className={`text-[10.5px] font-extrabold px-3 py-0.5 rounded transition whitespace-nowrap ${mapMode === 'google' ? 'bg-[#caa76b] text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
                      id="btn-map-google"
                    >
                      실시간 구글 지도
                    </button>
                  </div>
                </div>

                <div className="flex-1 relative w-full h-full min-h-[260px]">
                  {mapMode === 'custom' ? (
                    <div className="absolute inset-0 w-full h-full bg-[#f8fafc] flex flex-col justify-between overflow-hidden select-none" id="custom-map-svg-container">
                      <svg viewBox="0 0 1000 600" className="w-full h-full object-cover">
                        <rect width="1000" height="600" fill="#fcfcfd" />
                        
                        {/* Soft grid backdrop */}
                        <g stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5 5" opacity="0.6">
                          <line x1="0" y1="100" x2="1000" y2="100" />
                          <line x1="0" y1="200" x2="1000" y2="200" />
                          <line x1="0" y1="300" x2="1000" y2="300" />
                          <line x1="0" y1="400" x2="1000" y2="400" />
                          <line x1="0" y1="500" x2="1000" y2="500" />
                          <line x1="200" y1="0" x2="200" y2="600" />
                          <line x1="400" y1="0" x2="400" y2="600" />
                          <line x1="600" y1="0" x2="600" y2="600" />
                          <line x1="800" y1="0" x2="800" y2="600" />
                        </g>

                        {/* Roads Layout */}
                        <g strokeLinecap="round" strokeLinejoin="round">
                          {/* Borders/Outlines */}
                          <path d="M 50 200 L 950 200" stroke="#cbd5e1" strokeWidth="54" />
                          <path d="M 50 420 L 950 420" stroke="#cbd5e1" strokeWidth="54" />
                          <path d="M 280 180 L 220 480 M 220 420 L 190 560" stroke="#cbd5e1" strokeWidth="54" />
                          <path d="M 850 120 L 780 550" stroke="#cbd5e1" strokeWidth="54" />
                          <path d="M 540 420 L 500 560" stroke="#cbd5e1" strokeWidth="54" />

                          {/* Asphalt Surface */}
                          <path d="M 50 200 L 950 200" stroke="#2a3547" strokeWidth="46" />
                          <path d="M 50 420 L 950 420" stroke="#2a3547" strokeWidth="46" />
                          <path d="M 280 180 L 220 480 M 220 420 L 190 560" stroke="#2a3547" strokeWidth="46" />
                          <path d="M 850 120 L 780 550" stroke="#2a3547" strokeWidth="46" />
                          <path d="M 540 420 L 500 560" stroke="#2a3547" strokeWidth="46" />
                        </g>

                        {/* Lane markings */}
                        <g stroke="#ffffff" strokeWidth="2" strokeDasharray="14 14" opacity="0.6">
                          <path d="M 70 200 L 930 200" />
                          <path d="M 70 420 L 930 420" />
                          <path d="M 275 200 L 225 450" />
                          <path d="M 215 450 L 195 540" />
                          <path d="M 845 150 L 785 520" />
                          <path d="M 535 440 L 505 540" />
                        </g>

                        {/* Blue Landmark Blocks (representing buildings on the original map sketch) */}
                        <g stroke="#1d4ed8" strokeWidth="1" opacity="0.9">
                          {/* Bottom Left Landmark */}
                          <g transform="translate(145, 470)">
                            <polygon points="0,25 0,55 25,70 25,40" fill="#1e40af" />
                            <polygon points="25,40 25,70 50,55 50,25" fill="#3b82f6" />
                            <polygon points="0,25 25,40 50,25 25,10" fill="#93c5fd" />
                            <line x1="6" y1="34" x2="18" y2="42" stroke="#ffffff" strokeWidth="1.5" opacity="0.5" />
                          </g>

                          {/* Bottom Middle Landmark 1 */}
                          <g transform="translate(560, 480)">
                            <polygon points="0,25 0,55 25,70 25,40" fill="#1e40af" />
                            <polygon points="25,40 25,70 50,55 50,25" fill="#3b82f6" />
                            <polygon points="0,25 25,40 50,25 25,10" fill="#93c5fd" />
                            <line x1="6" y1="34" x2="18" y2="42" stroke="#ffffff" strokeWidth="1.5" opacity="0.5" />
                          </g>

                          {/* Bottom Middle Landmark 2 */}
                          <g transform="translate(680, 480)">
                            <polygon points="0,25 0,55 25,70 25,40" fill="#1e40af" />
                            <polygon points="25,40 25,70 50,55 50,25" fill="#3b82f6" />
                            <polygon points="0,25 25,40 50,25 25,10" fill="#93c5fd" />
                            <line x1="6" y1="34" x2="18" y2="42" stroke="#ffffff" strokeWidth="1.5" opacity="0.5" />
                          </g>
                        </g>

                        {/* Law Firm Yoolin Office - Styled brown-wooden and golden building from layout sketch */}
                        <g stroke="#7c2d12" strokeWidth="1.5" transform="translate(640, 230)">
                          {/* Base building shadow */}
                          <polygon points="-10,165 50,195 110,165 50,140" fill="#000000" fillOpacity="0.08" stroke="none" />
                          
                          {/* Facades */}
                          <polygon points="0,50 0,160 50,185 50,75" fill="#5c240c" />
                          <polygon points="50,75 50,185 100,160 100,50" fill="#caa76b" />
                          <polygon points="0,50 50,75 100,50 50,25" fill="#eab308" />
                          
                          {/* Window bands left side */}
                          <line x1="12" y1="72" x2="38" y2="85" stroke="#fef08a" strokeWidth="3" opacity="0.8" />
                          <line x1="12" y1="92" x2="38" y2="105" stroke="#fef08a" strokeWidth="3" opacity="0.8" />
                          <line x1="12" y1="112" x2="38" y2="125" stroke="#fef08a" strokeWidth="3" opacity="0.8" />
                          <line x1="12" y1="132" x2="38" y2="145" stroke="#fef08a" strokeWidth="3" opacity="0.8" />
                          <line x1="12" y1="152" x2="38" y2="165" stroke="#fef08a" strokeWidth="3" opacity="0.8" />

                          {/* Window bands right side */}
                          <line x1="62" y1="85" x2="88" y2="72" stroke="#ffffff" strokeWidth="3" opacity="0.9" />
                          <line x1="62" y1="105" x2="88" y2="92" stroke="#ffffff" strokeWidth="3" opacity="0.9" />
                          <line x1="62" y1="125" x2="88" y2="112" stroke="#ffffff" strokeWidth="3" opacity="0.9" />
                          <line x1="62" y1="145" x2="88" y2="132" stroke="#ffffff" strokeWidth="3" opacity="0.9" />
                          <line x1="62" y1="165" x2="88" y2="152" stroke="#ffffff" strokeWidth="3" opacity="0.9" />
                        </g>

                        {/* Beautiful Speech Bubble pointing to the destination core */}
                        <g transform="translate(250, 40)">
                          {/* Anchor pointer */}
                          <path d="M 370,110 L 440,190 L 400,110 Z" fill="#0f172a" stroke="#caa76b" strokeWidth="2.5" />
                          
                          {/* Main Bubble Body */}
                          <rect x="150" y="20" width="300" height="92" rx="14" fill="#0f172a" stroke="#caa76b" strokeWidth="3" className="shadow-lg" />
                          
                          {/* Bubble Core Labels */}
                          <text x="300" y="55" fill="#ffffff" fontFamily="-apple-system, BlinkMacSystemFont, 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif" fontWeight="900" fontSize="21" textAnchor="middle" letterSpacing="0.5">
                            법무법인 율인
                          </text>
                          <text x="300" y="86" fill="#caa76b" fontFamily="-apple-system, BlinkMacSystemFont, 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif" fontWeight="800" fontSize="16" textAnchor="middle" letterSpacing="1">
                            부산분사무소
                          </text>
                        </g>

                        {/* Oncheon Intersection Core pill label */}
                        <g transform="translate(730, 440)">
                          <rect x="-10" y="-12" width="130" height="34" rx="6" fill="#1e293b" fillOpacity="0.95" stroke="#caa76b" strokeWidth="1" />
                          <text x="55" y="10" fill="#ffffff" fontFamily="-apple-system, BlinkMacSystemFont, 'Malgun Gothic', sans-serif" fontWeight="bold" fontSize="13" textAnchor="middle">
                            온천교 사거리
                          </text>
                        </g>

                        {/* Entrance red drop-indicator pin */}
                        <g transform="translate(690, 395)">
                          <polygon points="0,0 -8,-24 8,-24" fill="#ef4444" opacity="0.9" />
                          <circle cx="0" cy="-28" r="4" fill="#ef4444" />
                        </g>
                      </svg>
                      
                      <div className="absolute bottom-3 left-3 bg-white/95 border border-slate-200/60 shadow p-1.5 px-3 rounded-full text-[10px] text-slate-500 font-extrabold flex items-center gap-1.5 backdrop-blur-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#caa76b] animate-ping" />
                        <span>법무법인 율인 약도안내</span>
                      </div>
                    </div>
                  ) : (
                    <iframe 
                      src="https://maps.google.com/maps?q=%EB%B6%80%EC%82%B0%EA%B4%91%EC%97%AD%EC%8B%9C%20%EB%8F%99%EB%9E%98%EA%B5%AC%20%EA%B8%88%EA%B0%95%EA%B3%B5%EC%9B%90%EB%A1%9C%202&t=&z=17&ie=UTF8&iwloc=&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={true}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      title="법무법인 율인 부산분사무소 지도"
                      className="absolute inset-0 w-full h-full grayscale-[15%] contrast-[110%]"
                    />
                  )}
                </div>
              </div>
              
              <div className="bg-[#f8fafc] border border-slate-200 px-4 py-3 rounded-sm shadow-sm flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#caa76b] shrink-0" />
                <span className="text-xs sm:text-sm text-slate-800 font-extrabold">
                  📍 부산광역시 동래구 금강공원로 2, 209호 (2층)
                </span>
              </div>

              <div className="rounded-sm border border-amber-100 bg-amber-50/40 p-4.5 font-semibold text-xs sm:text-sm">
                <p className="leading-relaxed text-xs text-slate-600">
                  <span className="font-extrabold text-amber-900 text-sm">🚗 주차 안내</span>
                  <br />
                  상가 전용 지하주차장을 이용하시면 무료 주차 지원도 함께 제공됩니다.
                </p>
              </div>
            </div>

            {/* Public Transport & Timing Info Cards */}
            <div className="lg:col-span-5 flex flex-col space-y-6 justify-between">
              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                <h3 className="text-sm sm:text-base font-extrabold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <Bus className="h-4.5 w-4.5 text-[#caa76b] shrink-0" />
                  <span>대중교통 이용 안내</span>
                </h3>

                <ul className="space-y-4.5">
                  <li className="flex items-start">
                    <div className="mt-0.5 rounded-full bg-orange-100/90 p-0.5 text-orange-700 shrink-0 h-5 w-5 flex items-center justify-center">
                      <span className="text-xs font-black">1</span>
                    </div>
                    <div className="ml-3.5 space-y-0.5">
                      <p className="text-xs sm:text-sm font-extrabold text-[#1e293b]">도시철도 1호선 온천장역 1번 출구</p>
                      <p className="text-[11px] text-slate-500 leading-normal leading-relaxed font-semibold">
                        온천장역 1번 출구에서 나와 신정 사거리/온천교 방향으로 약 250m 도보 직진
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start border-t border-slate-50 pt-3.5">
                    <div className="mt-0.5 rounded-full bg-slate-100 p-1 text-slate-500 shrink-0 h-5 w-5 flex items-center justify-center animate-pulse">
                      <Bus className="h-3 w-3" />
                    </div>
                    <div className="ml-3.5 space-y-0.5">
                      <p className="text-xs sm:text-sm font-extrabold text-[#1e293b]">온천교사거리 / 온천장역 버스정류장</p>
                      <p className="text-[11px] text-slate-500 leading-normal leading-relaxed font-semibold">
                        시내 버스: 80번, 110-1번, 121번, 131번, 144번 노선 다수 하차 후 온천교 사거리 방면 도보 2-3분
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                <h3 className="text-sm sm:text-base font-extrabold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2 font-black">
                  <Clock className="h-4.5 w-4.5 text-[#caa76b]" />
                  <span>율인 상담 가능 시간</span>
                </h3>

                <div className="flex justify-between items-baseline text-xs sm:text-sm border-b border-slate-50 pb-3 font-semibold">
                  <span className="text-slate-500 font-extrabold">평일 상담 운영</span>
                  <span className="text-base font-black text-[#0f172a]">09:00 - 18:00</span>
                </div>

                <div className="rounded border border-amber-100 bg-amber-50/30 p-3.5 text-[11px] sm:text-xs text-slate-600 leading-relaxed font-semibold">
                  ⚠️ 형사 긴급 영장 발부, 긴급 수색 대응이 필요한 긴박한 정황 시에는 실시간 온라인 예약을 통해 비상 접수 대기 조치가 가동됩니다.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ----------------------------------------------------------------------
// Premium PC-only Grid-based Interactive Calendar Component
// ----------------------------------------------------------------------
interface DesktopCalendarProps {
  selectedDate: string;
  onSelectDate: (date: string) => void;
  minDate: string;
}

function DesktopCalendar({ selectedDate, onSelectDate, minDate }: DesktopCalendarProps) {
  const parsedMin = minDate.split('-');
  const minYear = parseInt(parsedMin[0], 10);
  const minMonth = parseInt(parsedMin[1], 10) - 1; // 0-indexed
  const minDay = parseInt(parsedMin[2], 10);

  // Parse currently selected date if available or default to min
  const [viewYear, setViewYear] = useState<number>(() => {
    if (selectedDate) return parseInt(selectedDate.split('-')[0], 10);
    return minYear;
  });

  const [viewMonth, setViewMonth] = useState<number>(() => {
    if (selectedDate) return parseInt(selectedDate.split('-')[1], 10) - 1;
    return minMonth;
  });

  const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayIndex = new Date(viewYear, viewMonth, 1).getDay(); // Sunday=0, Saturday=6

  const handlePrevMonth = () => {
    if (viewYear <= minYear && viewMonth <= minMonth) return; // Block going to past simulation limits
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const monthNames = [
    '1월 (January)', '2월 (February)', '3월 (March)', '4월 (April)',
    '5월 (May)', '6월 (June)', '7월 (July)', '8월 (August)',
    '9월 (September)', '10월 (October)', '11월 (November)', '12월 (December)'
  ];

  const weekDays = ['일', '월', '화', '수', '목', '금', '토'];

  const cells = [];
  // Fillers
  for (let i = 0; i < firstDayIndex; i++) {
    cells.push({ dayNum: 0, key: `empty-${i}` });
  }
  // Days
  for (let i = 1; i <= totalDays; i++) {
    cells.push({ dayNum: i, key: `day-${i}` });
  }

  return (
    <div className="bg-slate-50 border border-slate-200 rounded p-4 font-sans select-none shadow-sm class-pc-calendar">
      <div className="flex items-center justify-between mb-4 border-b border-rose-100/40 pb-2">
        <button
          type="button"
          onClick={handlePrevMonth}
          disabled={viewYear <= minYear && viewMonth <= minMonth}
          className="p-1 px-3 text-[11px] font-bold text-slate-500 rounded hover:bg-slate-200/60 disabled:opacity-25 cursor-pointer select-none transition"
        >
          &lt; 이전달
        </button>
        <span className="font-serif font-black text-xs text-brand-navy uppercase tracking-wider">
          {viewYear}년 {monthNames[viewMonth]}
        </span>
        <button
          type="button"
          onClick={handleNextMonth}
          className="p-1 px-3 text-[11px] font-bold text-slate-500 rounded hover:bg-slate-200/60 cursor-pointer select-none transition"
        >
          다음달 &gt;
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 mb-2">
        {weekDays.map((d, idx) => (
          <div key={idx} className={idx === 0 ? 'text-red-500' : idx === 6 ? 'text-blue-500' : ''}>
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell) => {
          if (cell.dayNum === 0) {
            return <div key={cell.key} className="h-9"></div>;
          }

          const dayNum = cell.dayNum;
          const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;

          const isPast =
            viewYear < minYear ||
            (viewYear === minYear && viewMonth < minMonth) ||
            (viewYear === minYear && viewMonth === minMonth && dayNum < minDay);

          const isSelected = selectedDate === dateStr;

          return (
            <button
              key={cell.key}
              type="button"
              disabled={isPast}
              onClick={() => onSelectDate(dateStr)}
              className={`h-9 flex flex-col items-center justify-center rounded text-xs font-bold transition-all duration-150 cursor-pointer ${
                isPast
                  ? 'text-slate-200 bg-transparent line-through cursor-not-allowed border border-transparent'
                  : isSelected
                    ? 'bg-brand-navy text-brand-gold ring-2 ring-brand-gold shadow-md scale-103 border border-brand-navy'
                    : 'bg-white hover:bg-slate-100/80 text-slate-800 border border-slate-200/60'
              }`}
            >
              <span>{dayNum}</span>
              {!isPast && (
                <span className={`w-1.5 h-1.5 rounded-full mt-0.5 ${isSelected ? 'bg-brand-gold' : 'bg-brand-gold/30'}`}></span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// 2. COUNSEL BOOKING VIEW (Date, Clock, Fields, Form Controls)
// ----------------------------------------------------------------------
interface BookingViewProps {
  reservations: Reservation[];
  addReservation: (rev: Reservation) => void;
  selectedArea: string;
  setSelectedArea: (area: string) => void;
}

function BookingView({ reservations, addReservation, selectedArea, setSelectedArea }: BookingViewProps) {
  // Date constraints: from today onwards (dynamically matched to current day in KST timezone)
  const todayStr = (() => {
    const d = new Date();
    const kstOffset = 9 * 60; // 9 hours in minutes
    const kstDate = new Date(d.getTime() + (d.getTimezoneOffset() * 60000) + (kstOffset * 60000));
    const yyyy = kstDate.getFullYear();
    const mm = String(kstDate.getMonth() + 1).padStart(2, '0');
    const dd = String(kstDate.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  })();

  // Current KST Hour & Minute for disabling elapsed time slots today
  const { currentKstHour, currentKstMinute } = (() => {
    const d = new Date();
    const kstOffset = 9 * 60;
    const kstDate = new Date(d.getTime() + (d.getTimezoneOffset() * 60000) + (kstOffset * 60000));
    return {
      currentKstHour: kstDate.getHours(),
      currentKstMinute: kstDate.getMinutes()
    };
  })();

  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedDomain, setSelectedDomain] = useState<string>('민사');
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [caseDescription, setCaseDescription] = useState<string>('');
  const [agreePrivacy, setAgreePrivacy] = useState<boolean>(false);
  
  // Custom successful states
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [ticketDetails, setTicketDetails] = useState<any>(null);

  // Sync shortcut from landing card-clicks
  useEffect(() => {
    if (selectedArea) {
      setSelectedDomain(selectedArea);
    }
  }, [selectedArea]);

  // Masking of client phone formatting: 010-XXXX-XXXX
  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    let formatted = raw;
    if (raw.length > 3 && raw.length <= 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3)}`;
    } else if (raw.length > 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3, 7)}-${raw.slice(7, 11)}`;
    }
    setClientPhone(formatted);
  };

  // Extract unavailable times on the selected date
  const reservedTimesForSelectedDate = reservations
    .filter(res => res.date === selectedDate && res.status !== '취소')
    .map(res => res.time);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDate) return alert('상담 희망 날짜를 선택해 주세요.');
    if (!selectedTime) return alert('상담 희망 시간대를 선택해 주세요.');
    if (!clientName.trim()) return alert('상담을 받으실 분의 성함을 입력해 주세요.');
    if (!clientPhone.trim() || clientPhone.length < 10) return alert('올바른 한국 연락처(- 표식 자동 삽입 장치)를 입력해 주세요.');
    if (!caseDescription.trim()) return alert('사건을 심사하는 밑거름이 됩니다. 대략적인 사실관계 갈등 내용을 자세히 기재해 주십시오.');
    if (!agreePrivacy) return alert('개인정보 비밀 보장 엄수의 수집 활용 동의서가 완료되어야 정상 예약이 처리됩니다.');

    const reservationData: Reservation = {
      date: selectedDate,
      time: selectedTime,
      name: clientName,
      phone: clientPhone,
      area: selectedDomain,
      details: caseDescription,
      status: '접수',
      memo: ''
    };

    // Save in Local database
    addReservation(reservationData);

    // Sync to Express Backend Server API
    fetch('/api/notify-reservation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reservationData)
    })
      .then(res => res.json())
      .then(data => {
        console.log('Real-time notification triggered successfully:', data);
      })
      .catch(err => {
        console.error('Failed to dispatch notification to server API:', err);
      });

    // Load Success ticket popup details
    setTicketDetails({
      ...reservationData,
      ticketNumber: `YLN-${Math.floor(Math.random() * 900000 + 100000)}`
    });
    
    setShowSuccessModal(true);

    // Reset Form Fields Safely
    setClientName('');
    setClientPhone('');
    setCaseDescription('');
    setSelectedTime('');
    setAgreePrivacy(false);
    setSelectedArea(''); // clear card-click triggers
  };

  return (
    <div className="bg-slate-50 py-16 text-slate-950">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* VIEW HEADER */}
        <div className="text-center mb-10">
          <span className="text-sm font-bold tracking-widest text-brand-gold bg-brand-navy border border-brand-navy/10 px-4 py-2 rounded-sm inline-block uppercase shadow-sm">
            ONLINE SCHEDULING PLATFORM
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-brand-navy mt-4">
            법무법인 율인 부산분사무소 방문 상담 예약
          </h2>
          <div className="mx-auto mt-3.5 h-[2px] w-12 bg-brand-gold"></div>
          <p className="mx-auto mt-4 max-w-2xl text-xs sm:text-sm text-slate-500 leading-normal leading-relaxed font-semibold">
            모든 예약은 사전 검토 후 순차 안내됩니다.
          </p>
        </div>

        {/* COMPILATION AND SUCCESS TICKET VIEW */}
        <AnimatePresence>
          {showSuccessModal ? (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="rounded-sm border-2 border-brand-gold bg-white p-6 md:p-12 text-center shadow-2xl animate-fade-in text-slate-900"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-950 border-2 border-brand-gold text-brand-gold mb-6 shadow-md">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-brand-navy">상담 예약 신청서 전달 완료</h3>
              <p className="text-sm font-bold text-slate-400 mt-1">보안 수임 원장 관리번호: {ticketDetails?.ticketNumber}</p>

              <div className="mt-8 mx-auto max-w-md rounded border border-slate-200 bg-slate-50 p-6 text-left space-y-4">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">RESERVATION TICKET</span>
                  <span className="text-xs font-bold text-brand-navy">접수 승인대기중</span>
                </div>

                <table className="w-full text-xs sm:text-sm space-y-2 font-semibold">
                  <tbody>
                    <tr className="border-b border-rose-100/50">
                      <th className="py-2.5 text-slate-500 font-medium text-left">상담 의뢰인</th>
                      <td className="py-2.5 text-right font-bold text-brand-navy">{ticketDetails?.name} 고객님</td>
                    </tr>
                    <tr className="border-b border-rose-100/50">
                      <th className="py-2.5 text-slate-500 font-medium text-left">소송 상담 분야</th>
                      <td className="py-2.5 text-right font-bold text-slate-700">{ticketDetails?.area} 전문부서</td>
                    </tr>
                    <tr className="border-b border-rose-100/50">
                      <th className="py-2.5 text-slate-500 font-medium text-left">기성 희망 일시</th>
                      <td className="py-2.5 text-right font-bold text-slate-700">{ticketDetails?.date} ({ticketDetails?.time})</td>
                    </tr>
                    <tr>
                      <th className="py-2.5 text-slate-500 font-medium text-left">전화 예약 상태</th>
                      <td className="py-2.5 text-right font-bold text-amber-600">심사 진행중 (대기처분)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Informational Guidance */}
              <div className="mt-8 max-w-xl mx-auto bg-brand-navy/[0.02] p-5 rounded text-sm text-slate-700 text-left space-y-3.5 border border-slate-200">
                <p className="font-bold text-brand-navy flex items-center gap-1">
                  <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                  <span>💡 율인 예약 접수처 심층 대응 조치사항 안내</span>
                </p>
                <div className="leading-relaxed text-xs text-slate-600 space-y-2 pl-3">
                  <p>• 율인의 법무 수석 비서가 심사 후 영업일 기준 3시간 이내에 전송하신 사건 내용을 정밀히 검증하고, 기재하신 연락처로 변호사 직할 보이스 상담 전화를 발송해 구체적인 대동 및 법률 자문 일시를 확정하겠습니다.</p>
                  <p>• 긴급 대동 주치의를 기물 발탁하거나 수사기관 체포 동행이 당장 필요하신 정황이라면 <span className="font-extrabold text-brand-navy underline decoration-brand-gold">051-711-4509</span> 대표전화로 유선 다이렉트 소싱도 하실 수 있습니다.</p>
                </div>
                
                {/* Integration warnings */}
                <div className="mt-3 pt-3.5 border-t border-slate-200 text-xs text-slate-600 bg-amber-50/50 p-3.5 rounded border border-amber-200/60 leading-normal">
                  <p className="font-bold text-amber-900 flex items-center gap-1">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>⚠️ 실제 이메일 및 핸드폰 소통 연동 안내</span>
                  </p>
                  <p className="mt-1 text-[11px]">
                    현재 이 예약 접수는 내부 DB에 기록되는 동시에 <strong>시뮬레이션 가상 송출</strong>로 안전하게 시뮬레이션 기록되었습니다. 실제 휴대폰 번호나 이메일 수신을 확인하시고자 하신다면 AI Studio 메인 우측 상단의 <strong>[Settings]</strong> 패널에 SMTP 계정/비밀번호 및 Twilio 계정 SID 등을 환경 변수로 입력하시면 현장 실물 연동이 완료됩니다! (제어센터 관리실에서 누적 로그 현황을 점검해 보세요)
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                className="mt-8 rounded bg-brand-navy hover:bg-slate-800 px-8 py-4 text-sm font-bold text-white transition cursor-pointer active:scale-95"
              >
                새로운 상담 추가 신청하기
              </button>
            </motion.div>
          ) : (
            
            // BOOKING INPUT FORM
            <form onSubmit={handleSubmit} className="bg-white rounded-sm border border-slate-200 p-6 md:p-10 shadow-lg space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Left controls Column */}
                <div className="space-y-6">
                  {/* DATE PICKER (PC vs MOBILE HYBRID SCHEDULING INTERFACES) */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 flex-wrap gap-2 text-slate-800 font-bold">
                      <label className="flex items-center text-sm font-black tracking-wider uppercase">
                        <Calendar className="mr-1.5 h-4 w-4 text-brand-gold shrink-0 mb-0.5" />
                        <span>1. 희망 방문 상담일 선택</span>
                      </label>
                      <span className="text-[9px] bg-brand-navy text-brand-gold px-2 py-0.5 rounded-sm font-semibold hidden md:inline-block">
                        PC 마스터 대화형 달력 동기화
                      </span>
                    </div>

                    {/* Touch device optimized Native HTML5 Select input (Mobile View) */}
                    <div className="block md:hidden">
                      <input 
                        type="date"
                        min={todayStr}
                        value={selectedDate}
                        onChange={(e) => {
                          setSelectedDate(e.target.value);
                          setSelectedTime(''); // Reset selected time slots
                        }}
                        className="w-full rounded border border-slate-200 bg-slate-50 hover:bg-white p-3.5 text-xs font-bold text-slate-800 focus:border-brand-gold focus:outline-none transition"
                        required
                      />
                    </div>

                    {/* Highly polished interactive responsive grid widget (PC View) */}
                    <div className="hidden md:block">
                      <DesktopCalendar 
                        selectedDate={selectedDate} 
                        onSelectDate={(dateValue) => {
                          setSelectedDate(dateValue);
                          setSelectedTime(''); // Reset slots
                        }} 
                        minDate={todayStr} 
                      />
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded border border-slate-150 text-[10px] text-slate-500 font-bold leading-relaxed flex items-start gap-1.5">
                      <span className="text-brand-navy font-black shrink-0">■ 자문안내:</span>
                      <span>희망일이 토요일/일요일인 사적 자문의 경우 사전 대동이나 소송 검토가 밀린 정황에 대응하여 법무 비서실의 확인 직통 보이스콜로 일정 조율이 행해집니다.</span>
                    </div>
                  </div>

                  {/* DOMAIN CATEGORY */}
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-bold tracking-wider text-slate-700 uppercase">
                      <Scale className="mr-1.5 h-4 w-4 text-brand-gold" />
                      <span>2. 소송 상담 및 변호분야</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['민사', '형사', '가사', '회생·파산'].map((dom) => (
                        <button
                          key={dom}
                          type="button"
                          onClick={() => setSelectedDomain(dom)}
                          className={`py-3 px-4 text-xs font-bold rounded border transition text-center cursor-pointer ${
                            selectedDomain === dom
                              ? 'border-brand-gold bg-brand-navy text-white'
                              : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                          }`}
                        >
                          {dom}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* TIME SLOT SELECTOR */}
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-bold tracking-wider text-slate-700 uppercase">
                      <Clock className="mr-1.5 h-4 w-4 text-brand-gold" />
                      <span>3. 상세 희망 시간대 선택</span>
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {timeSlots.map((ts) => {
                        const isReserved = reservedTimesForSelectedDate.includes(ts);
                        
                        // Check if selected date is today, and if the time slot has already passed
                        let isPast = false;
                        if (selectedDate === todayStr) {
                          const [slotHour, slotMin] = ts.split(':').map(Number);
                          if (slotHour < currentKstHour || (slotHour === currentKstHour && slotMin <= currentKstMinute)) {
                            isPast = true;
                          }
                        }
                        
                        const isDisabled = isReserved || isPast;

                        return (
                          <button
                            key={ts}
                            type="button"
                            disabled={isDisabled}
                            onClick={() => setSelectedTime(ts)}
                            className={`py-2 px-1 text-[11px] font-bold rounded border transition text-center cursor-pointer ${
                              isDisabled
                                ? 'bg-slate-100 text-slate-300 border-slate-200 line-through cursor-not-allowed'
                                : selectedTime === ts
                                  ? 'border-brand-gold bg-brand-navy text-white font-extrabold'
                                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                            }`}
                          >
                            <span>{ts}</span>
                            <span className="block text-[8px] mt-0.5 font-bold">
                              {isReserved ? '마감' : isPast ? '시간 경과' : '신청가능'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal">중점 및 긴급 점검대상의 경우 오찬휴식(12:00-13:00) 타임은 정기 휴무선택 비활성화됩니다.</p>
                  </div>
                </div>

                {/* Right Inputs Column */}
                <div className="space-y-6">
                  {/* CLIENT NAME */}
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-bold tracking-wider text-slate-700 uppercase">
                      <User className="mr-1.5 h-4 w-4 text-brand-gold" />
                      <span>4. 의뢰인 신원 성함 기재</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="상담 대상자의 성함을 정확히 적어주세요."
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full rounded border border-slate-200 p-3.5 text-xs font-semibold text-slate-800 bg-slate-50 focus:bg-white focus:border-brand-gold focus:outline-none transition"
                      required
                    />
                  </div>

                  {/* CLIENT PHONE NUMBER */}
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-bold tracking-wider text-slate-700 uppercase">
                      <Phone className="mr-1.5 h-4 w-4 text-brand-gold" />
                      <span>5. 휴대폰 연락처 기재</span>
                    </label>
                    <input 
                      type="tel"
                      placeholder="010-XXXX-XXXX"
                      value={clientPhone}
                      onChange={handlePhoneInput}
                      className="w-full rounded border border-slate-200 p-3.5 text-xs font-semibold text-slate-800 bg-slate-50 focus:bg-white focus:border-brand-gold focus:outline-none transition"
                      required
                    />
                    <p className="text-[11px] text-slate-400">허위 연락처 또는 연락 두절 시 실시간 심사 예약이 자동으로 무효 처리됩니다.</p>
                  </div>

                  {/* CASE FACTS DESC */}
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-bold tracking-wider text-slate-700 uppercase">
                      <FileText className="mr-1.5 h-4 w-4 text-brand-gold" />
                      <span>6. 갈등 및 사실관계 경위 설명</span>
                    </label>
                    <textarea 
                      placeholder="현재 겪고 계신 갈등 상황이나 소장 수령 내역 등을 간략히 3줄 내외로 적어주시면, 변호인이 사전 검토 후 상담 즉시 핵심전략을 도출해 드릴 수 있습니다."
                      value={caseDescription}
                      onChange={(e) => setCaseDescription(e.target.value)}
                      rows={4}
                      className="w-full rounded border border-slate-200 p-3.5 text-xs font-semibold text-slate-800 bg-slate-50 focus:bg-white focus:border-brand-gold focus:outline-none transition resize-none leading-relaxed"
                      required
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Terms Checkbox and Submit Button */}
              <div className="border-t border-slate-150 pt-6 space-y-4">
                <div className="flex items-start">
                  <div className="flex h-5 items-center">
                    <input 
                      id="privacyAgree"
                      type="checkbox"
                      checked={agreePrivacy}
                      onChange={(e) => setAgreePrivacy(e.target.checked)}
                      className="h-4.5 w-4.5 rounded border-slate-200 text-brand-navy focus:ring-brand-gold cursor-pointer"
                    />
                  </div>
                  <div className="ml-3 text-xs leading-relaxed text-slate-500 font-semibold text-justify">
                    <label htmlFor="privacyAgree" className="font-bold text-slate-800 cursor-pointer block select-none">
                      상담 예약 의뢰 기록 및 개인정보 수집 활용 동의서 (필수 약관 정독)
                    </label>
                    <p className="text-[10px] text-slate-400 leading-normal mt-1">
                      본 법률사무소는 대한민국 변호사법 제26조(비밀유지의무) 규정에 확실히 상응하여, 의뢰인이 기재하신 모든 면제 및 신원 정보, 사실관계 내용은 대외 비밀 및 고소기관, 외부 수사기관 등에 영구히 노출되지 않고 기밀 보장의 완벽한 원칙 속에서 보호되며 사전 자문 목적으로만 심의 소지 후 파기됨을 엄숙히 선언합니다.
                    </p>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <button
                    type="submit"
                    className="flex w-full sm:w-auto mx-auto items-center justify-center space-x-2 rounded-sm bg-brand-navy hover:bg-slate-800 px-12 py-4.5 text-center text-sm font-bold text-white shadow-xl transition duration-200 cursor-pointer active:scale-95"
                  >
                    <CheckCircle2 className="h-4 w-4 text-brand-gold shrink-0" />
                    <span>상담 예약 신청하기</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// 3. LAWYER ADMINISTRATION & DISPATCH ENGINE VIEW
// ----------------------------------------------------------------------
interface AdminViewProps {
  reservations: Reservation[];
  updateReservation: (rev: Reservation) => void;
  deleteReservation: (id: string) => void;
  clearAllReservations: () => void;
}

function AdminView({ reservations, updateReservation, deleteReservation, clearAllReservations }: AdminViewProps) {
  const [activeReservationTab, setActiveReservationTab] = useState<string>('전체');
  const [selectedResId, setSelectedResId] = useState<string>('');
  
  // Real-time server statuses
  const [logs, setLogs] = useState<NotificationLog[]>([]);
  const [smtpActive, setSmtpActive] = useState<boolean>(false);
  const [smtpSmsActive, setSmsActive] = useState<boolean>(false);
  const [loadingLogs, setLoadingLogs] = useState<boolean>(false);
  const [testingAlert, setTestingAlert] = useState<boolean>(false);
  
  // Internal Guide View Control
  const [guideVisible, setGuideVisible] = useState<boolean>(false);

  // Lawyer private notepad text
  const [lawyerMemo, setLawyerMemo] = useState<string>('');

  const fetchNotificationLogs = () => {
    setLoadingLogs(true);
    fetch('/api/notifications')
      .then(res => res.json())
      .then(data => {
        setLogs(data.logs || []);
        setSmtpActive(data.smtpConfigured || false);
        setSmsActive(data.smsConfigured || false);
      })
      .catch(err => {
        console.error('Failed to fetch notifications / logs from backend:', err);
      })
      .finally(() => {
        setLoadingLogs(false);
      });
  };

  useEffect(() => {
    fetchNotificationLogs();
  }, []);

  const triggerTestAlert = () => {
    setTestingAlert(true);
    fetch('/api/test-notification', { method: 'POST' })
      .then(res => res.json())
      .then(() => {
        alert('실시간 SMTP 메일/Twilio SMS 테스트 알람 발송이 성공적으로 처리되었습니다! 중앙 디스패치 로그를 확인바랍니다.');
        fetchNotificationLogs();
      })
      .catch(err => {
        alert('오류: 테스트 발송 도중 오류가 검측되었습니다. 메일 연동 변수 규격을 확인하세요. ' + err.message);
      })
      .finally(() => {
        setTestingAlert(false);
      });
  };

  const selectedRes = reservations.find(r => r.id === selectedResId);

  // Sync memo text when select updates
  useEffect(() => {
    if (selectedRes) {
      setLawyerMemo(selectedRes.memo || '');
    } else {
      setLawyerMemo('');
    }
  }, [selectedResId, reservations]);

  const handleSaveMemo = () => {
    if (!selectedRes) return;
    const updated = {
      ...selectedRes,
      memo: lawyerMemo
    };
    updateReservation(updated);
    alert('고객 소장 분석 및 대리인 조서 메모 기록이 데이터베이스 원장에 영구 보전되었습니다.');
  };

  const handleUpdateStatus = (newStatus: '진행중' | '상담완료' | '취소') => {
    if (!selectedRes) return;
    const updated = {
      ...selectedRes,
      status: newStatus
    };
    updateReservation(updated);
  };

  const handleIndividualDelete = (id: string, name: string) => {
    if (window.confirm(`경고: ${name} 고객님의 상담 예약 신청서 및 사실관계 내역을 영구 완전 파기하시겠습니까?`)) {
      deleteReservation(id);
      setSelectedResId('');
    }
  };

  // Filter reservations in listing
  const filteredReservations = reservations.filter(res => {
    if (activeReservationTab === '전체') return true;
    return res.status === activeReservationTab;
  });

  return (
    <div className="bg-slate-900 py-12 px-4 sm:px-6 lg:px-8 text-slate-100 min-h-screen">
      <div className="mx-auto max-w-7xl space-y-12">
        
        {/* VIEW HEADER */}
        <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <span className="text-xs text-brand-gold font-bold uppercase tracking-widest bg-brand-navy p-1 px-2.5 rounded border border-brand-gold/20 inline-block font-mono">
              YOOLIN CLOUD CONTROL PORTAL
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
              <Database className="h-6 w-6 text-brand-gold" />
              <span>법무법인 율인 상담예약 관리 원장 관리실</span>
            </h2>
          </div>
          <div className="flex gap-2.5">
            <span className="text-[10px] text-slate-400 font-mono bg-slate-950 p-2 rounded border border-slate-850">
              등급: 최상위 법률 마스터 (SYSADMIN)
            </span>
            <span className="text-[10px] text-brand-gold font-mono bg-slate-950 p-2 rounded border border-slate-850">
              지역 표준: 서울 표준시 (KST)
            </span>
          </div>
        </div>

        {/* ALARM SYSTEM CONTROLLER PANEL */}
        <div className="rounded border border-slate-800 bg-slate-950 p-6 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-850 pb-4 gap-4">
            <div className="space-y-1">
              <span className="text-[10px] text-brand-gold font-bold uppercase tracking-widest bg-brand-navy px-2 py-0.5 inline-block rounded border border-brand-gold/15 font-mono">
                REAL-TIME DISPATCH ENGINE
              </span>
              <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <Bell className="h-5 w-5 text-brand-gold animate-bounce" />
                <span>율인 실시간 상담예약 알람 제어센터</span>
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={fetchNotificationLogs}
                disabled={loadingLogs}
                className="rounded-sm bg-slate-900 border border-slate-800 hover:border-slate-700 px-3.5 py-2 text-xs font-bold text-slate-300 transition cursor-pointer active:scale-95 flex items-center gap-1.5"
              >
                <RefreshCw className={`h-3 w-3 ${loadingLogs ? 'animate-spin' : ''}`} />
                <span>{loadingLogs ? '조회 중...' : '동기화 / 새로고침'}</span>
              </button>

              <button
                type="button"
                onClick={triggerTestAlert}
                disabled={testingAlert}
                className="rounded-sm bg-brand-gold hover:bg-brand-gold-light px-4 py-2 text-xs font-extrabold text-brand-navy transition cursor-pointer active:scale-95 flex items-center gap-1.5"
              >
                <Bell className="h-3.5 w-3.5 animate-pulse" />
                <span>{testingAlert ? '테스트 실행중...' : '테스트 알람 발송'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Status side-configs column */}
            <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">알림 연동 상태 및 환경정보</h4>
                <div className="rounded bg-slate-900/40 border border-slate-850 p-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
                    <span className="text-slate-400">SMTP 메일 알람 연동</span>
                    <div className="flex items-center gap-1.5 font-bold">
                      {smtpActive ? (
                        <>
                          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                          <span className="text-green-400">연동 활성화</span>
                        </>
                      ) : (
                        <>
                          <span className="h-2 w-2 rounded-full bg-slate-600"></span>
                          <span className="text-slate-400">시뮬레이션 모드</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Twilio SMS 문자 연동</span>
                    <div className="flex items-center gap-1.5 font-bold">
                      {smtpSmsActive ? (
                        <>
                          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                          <span className="text-green-400">연동 활성화</span>
                        </>
                      ) : (
                        <>
                          <span className="h-2 w-2 rounded-full bg-slate-600"></span>
                          <span className="text-slate-400">시뮬레이션 모드</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/20 p-4 rounded border border-slate-850 text-xs text-slate-400 space-y-2.5 leading-normal">
                  <p className="font-extrabold text-brand-gold flex items-center gap-1 text-[12px]">
                    <Sliders className="h-3.5 w-3.5 shrink-0" />
                    <span>실시간 알람 작동 매뉴얼</span>
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    의뢰인이 실시간 상담예약 신청을 완료하는 즉시, 사전에 설정된 지정 이메일 계정 및 기재한 연락처로 알람이 디스패치됩니다.
                  </p>
                  <button
                    type="button"
                    onClick={() => setGuideVisible(!guideVisible)}
                    className="text-[11px] text-brand-gold hover:underline font-bold text-left block focus:outline-none cursor-pointer"
                  >
                    {guideVisible ? '설정 가이드 닫기 ▲' : '서버 Secrets 환경변수 세팅 가이드 보기 ▼'}
                  </button>
                </div>
              </div>

              {/* Server Secrets Information guide details conditional rendering */}
              <AnimatePresence>
                {guideVisible && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-slate-900 border border-slate-850 p-4 rounded text-[11px] text-slate-400 space-y-2 overflow-hidden font-mono leading-normal shadow-inner"
                  >
                    <p className="font-bold text-slate-200">※ Environment Secrets 구성 항목</p>
                    <div className="space-y-1 pl-1">
                      <p><span className="text-brand-gold">SMTP_HOST</span>: Naver/Gmail 호스트 주소</p>
                      <p><span className="text-brand-gold">SMTP_PORT</span>: 587 (혹은 TLS 안전포트 465)</p>
                      <p><span className="text-brand-gold">SMTP_USER</span>: 본인계정@naver.com</p>
                      <p><span className="text-brand-gold">SMTP_PASS</span>: 네이버 애플리케이션 비밀번호(OTP)</p>
                      <p><span className="text-brand-gold">NOTIFICATION_RECEIVER_EMAIL</span>: 수신용 법무메일</p>
                    </div>
                    <div className="border-t border-slate-800 pt-2 space-y-1 pl-1">
                      <p><span className="text-brand-gold">TWILIO_ACCOUNT_SID</span>: Twilio 가상 SID</p>
                      <p><span className="text-brand-gold">TWILIO_AUTH_TOKEN</span>: Twilio 토큰</p>
                      <p><span className="text-brand-gold">TWILIO_PHONE_NUMBER</span>: 발신용 가상 대행 전용번호</p>
                      <p><span className="text-brand-gold">NOTIFICATION_RECEIVER_PHONE</span>: 비서 수신 연락처</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Scrollable logger database console */}
            <div className="lg:col-span-8 flex flex-col h-[340px] overflow-hidden justify-between border border-slate-850 rounded bg-slate-900/10 p-4">
              <div className="flex flex-col h-full space-y-3">
                <div className="flex items-center justify-between border-b border-slate-850 pb-2 flex-wrap gap-2 text-xs">
                  <span className="font-semibold text-slate-300">최근 실시간 알람 전송 기록 (최대 100건 보관)</span>
                  <span className="text-[10px] text-slate-500 font-mono">실시간 누적 로그: {logs.length}건</span>
                </div>

                <div className="overflow-y-auto flex-1 space-y-2.5 pr-1 scrollbar-thin text-[11px]">
                  {logs.length === 0 ? (
                    <div className="text-center py-24 text-slate-600 flex flex-col items-center justify-center space-y-2">
                      <p>연동 이후 수신되거나 테스트 전송된 알람 내역이 존재하지 않습니다.</p>
                      <p className="text-[10px] text-slate-700">우측 상단 '테스트 알람 발송' 또는 의뢰예약 폼에서 테스트해보세요!</p>
                    </div>
                  ) : (
                    logs.map((L) => (
                      <div key={L.id} className="p-3.5 rounded bg-slate-950 border border-slate-850 flex items-start justify-between text-[11px] leading-relaxed gap-4">
                        <div className="space-y-1.5 w-full">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                              L.type === 'email' 
                                ? 'bg-indigo-950/60 text-indigo-300 border border-indigo-900' 
                                : 'bg-emerald-950/60 text-emerald-300 border border-emerald-900'
                            }`}>
                              {L.type === 'email' ? '📧 이메일 발신' : '💬 문자메시지'}
                            </span>
                            
                            <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold ${
                              L.status === 'sent'
                                ? 'bg-green-950/80 text-green-300 border border-green-800'
                                : L.status === 'simulated'
                                  ? 'bg-slate-900 text-slate-400 border border-slate-800'
                                  : 'bg-red-950/80 text-red-300 border border-red-800'
                            }`}>
                              {L.status === 'sent' ? '실제발송' : L.status === 'simulated' ? '시뮬레이션완료' : '발송실패'}
                            </span>
                            <span className="text-slate-500 text-[10px] font-mono whitespace-nowrap">
                              {new Date(L.timestamp).toLocaleString('ko-KR')}
                            </span>
                          </div>

                          <p className="text-slate-300 font-bold">수신 대상자: <span className="text-slate-200">{L.recipient}</span></p>
                          <p className="text-slate-400 whitespace-pre-wrap font-mono text-[10px] bg-slate-900/40 p-1.5 rounded">{L.body}</p>
                          
                          {L.error && (
                            <p className="text-red-400 font-mono text-[9px] mt-1 bg-red-950/20 p-2 border border-red-900/40 rounded">
                              🚨 에러 상세 로그: {L.error}
                            </p>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* LEDGER DATABASE TABLE & EDITOR ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Grid Listing */}
          <div className="lg:col-span-7 bg-slate-950 rounded border border-slate-800 p-6 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between border-b border-slate-850 pb-4 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] text-brand-gold font-bold uppercase tracking-widest bg-brand-navy px-2 py-0.5 rounded border border-brand-gold/15 inline-block font-mono">
                  MASTER DATA LEDGER
                </span>
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-1.5">
                  <BookOpen className="h-5 w-5 text-brand-gold" />
                  <span>율인 실시간 예약 내역 데이터베이스 원장</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={clearAllReservations}
                disabled={reservations.length === 0}
                className={`rounded-sm px-3.5 py-1.5 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  reservations.length === 0
                    ? 'bg-slate-900 text-slate-600 border border-slate-850 cursor-not-allowed'
                    : 'bg-red-950 text-red-400 border border-red-900/60 hover:bg-red-900 hover:text-white'
                }`}
              >
                <Trash2 className="h-3.5 w-3.5 shrink-0" />
                <span>전격 파기 처리</span>
              </button>
            </div>

            {/* Ledger status tabs filters */}
            <div className="flex flex-wrap gap-1.5 border-b border-slate-900 pb-4">
              {['전체', '접수', '진행중', '상담완료', '취소'].map((tab) => {
                const count = tab === '전체' 
                  ? reservations.length 
                  : reservations.filter(r => r.status === tab).length;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveReservationTab(tab);
                      setSelectedResId(''); // Reset selector
                    }}
                    className={`px-3 py-1.5 rounded text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                      activeReservationTab === tab
                        ? 'bg-brand-gold text-brand-navy font-extrabold shadow-sm'
                        : 'bg-slate-900 border border-slate-850 text-slate-400 hover:text-white hover:bg-slate-850'
                    }`}
                  >
                    <span>{tab}</span>
                    <span className={`px-1.5 py-0.2 text-[9px] rounded-full font-mono ${
                      activeReservationTab === tab ? 'bg-brand-navy text-brand-gold' : 'bg-slate-950 text-slate-500'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* LEDGER INNER MATRIX TABLE */}
            <div className="overflow-x-auto rounded border border-slate-850">
              <table className="w-full text-left text-xs text-slate-300 min-w-[500px]">
                <thead className="bg-slate-900 text-slate-450 uppercase tracking-wider text-[10px] font-mono border-b border-slate-850">
                  <tr>
                    <th className="py-3.5 px-4 font-bold">의뢰인 신상</th>
                    <th className="py-3.5 px-3 font-bold">상담 범위</th>
                    <th className="py-3.5 px-3 font-bold">희망 상담일시</th>
                    <th className="py-3.5 px-3 font-bold">인식 상태</th>
                    <th className="py-3.5 px-4 font-bold text-right">기록파기</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900 font-semibold">
                  {filteredReservations.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-600 font-bold">
                        매칭되는 법인 예약 원장에 내역이 존재하지 않습니다.
                      </td>
                    </tr>
                  ) : (
                    filteredReservations.map((res) => (
                      <tr 
                        key={res.id}
                        onClick={() => setSelectedResId(res.id || '')}
                        className={`hover:bg-slate-900 cursor-pointer transition ${
                          selectedResId === res.id ? 'bg-brand-navy/60 text-white border-l-2 border-brand-gold' : ''
                        }`}
                      >
                        <td className="py-3.5 px-4">
                          <p className="font-bold text-slate-100">{res.name}</p>
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">{res.phone}</p>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="inline-block rounded bg-slate-900 px-2 py-0.5 text-[10px] text-brand-gold border border-brand-gold/10">
                            {res.area} 전문
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <p className="font-mono text-[11px] text-slate-400">{res.date}</p>
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">{res.time}</p>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold ${
                            res.status === '접수'
                              ? 'bg-amber-950/60 text-amber-300 border border-amber-900/50'
                              : res.status === '진행중'
                                ? 'bg-indigo-950/60 text-indigo-300 border border-indigo-900/50'
                                : res.status === '상담완료'
                                  ? 'bg-green-950/60 text-green-300 border border-green-900/50'
                                  : 'bg-rose-950/60 text-rose-300 border border-rose-905/50'
                          }`}>
                            {res.status === '접수' ? '심사대기' : res.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => handleIndividualDelete(res.id || '', res.name)}
                            className="text-slate-500 hover:text-rose-400 p-1 rounded hover:bg-slate-900 transition focus:outline-none cursor-pointer"
                            title="파기"
                          >
                            <Trash2 className="h-3.8 w-3.8" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Editor Panel Side-Inspector */}
          <div className="lg:col-span-5 bg-slate-950 rounded border border-slate-800 p-6 shadow-2xl min-h-[460px]">
            <h3 className="font-serif text-[15px] font-bold text-slate-100 border-b border-slate-850 pb-3 mb-5 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Sliders className="h-4.5 w-4.5 text-brand-gold shrink-0" />
              <span>의뢰사건 정밀 검토 및 메모작성</span>
            </h3>

            {selectedRes ? (
              <div className="space-y-6 animate-fade-in text-xs leading-relaxed">
                <div className="bg-slate-900/60 rounded p-4 border border-slate-850 space-y-3">
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">CLIENT FILE DETAILS</span>
                    <span className="text-[10px]\ text-slate-500 font-mono">ID: {selectedRes.id}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] text-slate-500">고객 성함:</p>
                      <p className="font-bold text-slate-200 mt-0.5">{selectedRes.name} ({selectedRes.phone})</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500">배정 전문분야:</p>
                      <p className="font-bold text-brand-gold mt-0.5">{selectedRes.area} 전문상담</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-500">상담 일시:</p>
                    <p className="font-bold text-slate-200 mt-0.5 font-mono">{selectedRes.date} ({selectedRes.time})</p>
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-500">의뢰사건 갈등 원인 및 사실관계:</p>
                    <p className="text-[11px] text-slate-350 bg-slate-950 p-2.5 rounded border border-slate-850 max-h-[140px] overflow-y-auto mt-1 leading-normal">
                      {selectedRes.details}
                    </p>
                  </div>
                </div>

                {/* Status Toggler Controls */}
                <div className="space-y-2">
                  <p className="font-bold text-slate-300">내부 수임 승인 및 상태 조치 발령:</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus('진행중')}
                      className={`flex-1 rounded-sm py-2 text-center text-[10px] sm:text-xs font-bold transition active:scale-95 cursor-pointer ${
                        selectedRes.status === '진행중'
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-900 border border-slate-850 text-slate-400 hover:text-white'
                      }`}
                    >
                      진행 승인 처리
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus('상담완료')}
                      className={`flex-1 rounded-sm py-2 text-center text-[10px] sm:text-xs font-bold transition active:scale-95 cursor-pointer ${
                        selectedRes.status === '상담완료'
                          ? 'bg-green-700 text-white'
                          : 'bg-slate-900 border border-slate-850 text-slate-400 hover:text-white'
                      }`}
                    >
                      상담완료 처리
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus('취소')}
                      className={`rounded-sm py-2 px-3 text-center text-[10px] sm:text-xs font-semibold bg-rose-950 text-rose-300 border border-rose-900 transition active:scale-95 cursor-pointer`}
                    >
                      취소
                    </button>
                  </div>
                </div>

                {/* Lawyer Memo Notepad Textarea */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-300">경위서 징구 및 변론 지침 조서 (비공개 내부 메모):</span>
                    <span className="text-[10px] text-slate-500 font-mono">변호사법 제26조 수지대상</span>
                  </div>
                  <textarea
                    placeholder="의뢰인과의 1차 전화 면담에서 파악된 상대방의 약점구간, 증거 불합리성, 변호인 선행 수사 대동 시 조율 사항, 징구해야 할 조서, 내부 타임라인을 기록하세요."
                    value={lawyerMemo}
                    onChange={(e) => setLawyerMemo(e.target.value)}
                    rows={4}
                    className="w-full rounded border border-slate-850 bg-slate-900/60 hover:bg-slate-900 p-3 text-[11px] font-mono leading-relaxed text-slate-300 focus:outline-none focus:border-brand-gold transition resize-none shadow-inner"
                  ></textarea>
                </div>

                <button
                  type="button"
                  onClick={handleSaveMemo}
                  className="w-full py-3 bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-extrabold text-xs tracking-wider rounded-sm shadow-xl transition active:scale-95 cursor-pointer"
                >
                  내부 저장 및 판례동기화 세팅
                </button>
              </div>
            ) : (
              <div className="rounded border-2 border-dashed border-slate-850 bg-slate-950/40 p-12 text-center h-[340px] flex flex-col justify-center items-center text-slate-500 text-xs">
                <AlertCircle className="h-10 w-10 text-slate-800 mb-3 animate-pulse" />
                <p className="font-bold text-slate-400">의뢰사건 정밀 검토 대상 없음</p>
                <p className="mt-1.5 max-w-[240px] text-[10px] text-slate-500 leading-normal">
                  왼쪽 예약목록 테이블에서 성함을 클릭하시면 이곳에 고객의 사실관계 기재 원본 및 변호사 내부 메모작성 기능이 로드됩니다.
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
