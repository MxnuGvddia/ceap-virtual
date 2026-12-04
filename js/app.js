const I = {
  BookOpen:'<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  Video:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>',
  Calendar:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  MessageSquare:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  Award:'<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
  BarChart2:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  HelpCircle:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  LogIn:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>',
  User:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  Lock:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  Eye:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  EyeOff:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
  ChevronRight:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  ChevronLeft:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
  Bell:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  BookMarked:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><polyline points="14 2 14 10 11 8 8 10 8 2"/></svg>',
  Layers:'<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  Users:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  CheckCircle:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  CreditCard:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
  Shield:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  Play:'<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  ArrowLeft:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  ArrowRight:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  Mail:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  Phone:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  Clock:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  Globe:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  Menu:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  X:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  LogOut:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  FileText:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
  Search:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  Star:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  GitHub:'<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
  YouTube:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
  Download:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  Zap:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  Upload:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  DollarSign:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  Building:'<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="9" y1="14" x2="9" y2="14.01"/><line x1="15" y1="14" x2="15" y2="14.01"/><line x1="9" y1="18" x2="9" y2="18.01"/><line x1="15" y1="18" x2="15" y2="18.01"/></svg>',
  Target:'<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  TrendingUp:'<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
  Lightbulb:'<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>',
  Monitor:'<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  MapPin:'<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  GraduationCap:'<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
  Sparkles:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z"/></svg>',
  Check:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  MessageCircle:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  Briefcase:'<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
};
function ic(n,c){return I[n].replace('<svg ','<svg class="'+c+'" ');}
const COURSES = [
  {id:'ms-project',title:'MS Project para Directores de Proyecto',category:'Dirección',progress:0,dueDate:'15/08/2026',image:'img/photos/photo-1531403009284-440f080d1e12.webp',description:'Domina Microsoft Project para planificar, ejecutar y controlar proyectos de manera profesional.',price:189.99,modules:[{id:1,title:'Introducción a MS Project',completed:false,duration:'1h 00 mins'},{id:2,title:'Configuración del Proyecto',completed:false,duration:'1h 30 mins'},{id:3,title:'Gestión de Tareas y Recursos',completed:false,duration:'2h 00 mins'},{id:4,title:'Seguimiento y Control de Avance',completed:false,duration:'1h 45 mins'}]},
  {id:'direccion',title:'Dirección de Proyectos',category:'Dirección',progress:0,dueDate:'20/08/2026',image:'img/photos/photo-1552664730-d307ca884978.webp',description:'Desarrolla competencias de liderazgo y dirección para conducir proyectos exitosos con visión estratégica.',price:249.99,modules:[{id:1,title:'Fundamentos de Dirección de Proyectos',completed:false,duration:'1h 00 mins'},{id:2,title:'Liderazgo y Gestión de Equipos',completed:false,duration:'1h 30 mins'},{id:3,title:'Toma de Decisiones Estratégicas',completed:false,duration:'2h 00 mins'},{id:4,title:'Gestión del Cambio Organizacional',completed:false,duration:'1h 45 mins'}]},
  {id:'formulacion',title:'Formulación y Evaluación de Proyectos',category:'Formulación y Evaluación',progress:0,dueDate:'25/08/2026',image:'img/photos/photo-1454165804606-c3d57bc86b40.webp',description:'Aprende a formular, evaluar y presentar proyectos con análisis financiero y estudios de factibilidad.',price:199.99,modules:[{id:1,title:'Conceptos Básicos de Formulación',completed:false,duration:'1h 00 mins'},{id:2,title:'Estudio de Mercado y Técnico',completed:false,duration:'1h 30 mins'},{id:3,title:'Análisis Financiero y Evaluación',completed:false,duration:'2h 00 mins'},{id:4,title:'Elaboración del Plan de Negocios',completed:false,duration:'1h 45 mins'}]},
  {id:'gestion',title:'Gestión de Proyectos',category:'Gestión',progress:0,dueDate:'10/09/2026',image:'img/photos/photo-1517245386807-bb43f82c33c4.webp',description:'Desarrolla habilidades de gestión para administrar proyectos con enfoque en resultados y eficiencia.',price:279.99,modules:[{id:1,title:'Gestión Estratégica de Proyectos',completed:false,duration:'1h 00 mins'},{id:2,title:'Gestión de Portafolios de Proyectos',completed:false,duration:'1h 30 mins'},{id:3,title:'Control de Costos y Presupuestos',completed:false,duration:'2h 00 mins'},{id:4,title:'Gestión de Riesgos e Incertidumbre',completed:false,duration:'1h 45 mins'}]}
];
const SLIDES = [
  {title:'Planificamos hoy, construimos el éxito del mañana',highlight:'éxito',desc:'Educación especializada en administración de proyectos, ingeniería, tecnología e innovación.',image:'img/photos/photo-1522071820081-009f0129c71c.webp'},
  {title:'Domina metodologías con estándares globales',highlight:'estándares',desc:'Lidera equipos de alto rendimiento con diplomados alineados a las exigencias internacionales de la industria.',image:'img/photos/photo-1519389950473-47ba0277781c.webp'}
];
const TESTIMONIALS = [
  {name:'María Elena López',role:'Gerente de Proyectos',text:'Los diplomados de CEAP transformaron mi forma de liderar equipos. Obtuve mi certificación PMP en 3 meses.',avatar:'img/photos/photo-1494790108377-be9c29b29330.webp',stars:5},
  {name:'Roberto Martínez',role:'Ingeniero Industrial',text:'La plataforma virtual es intuitiva y los docentes son expertos reales. 100% recomendado para profesionales activos.',avatar:'img/photos/photo-1507003211169-0a1dd7228f2d.webp',stars:5},
  {name:'Ana Sofía Castillo',role:'Analista de Proyectos',text:'El diplomado en Formulación y Evaluación de Proyectos me abrió puertas en mi carrera. Material actualizado y casos prácticos.',avatar:'img/photos/photo-1438761681033-6461ffad8d80.webp',stars:5},
  {name:'Carlos Enrique Mejía',role:'Coordinador de Proyectos',text:'Tomé 3 diplomados con CEAP y todos superaron mis expectativas. La atención personalizada marca la diferencia.',avatar:'img/photos/photo-1472099645785-5658abf4ff4e.webp',stars:4},
  {name:'Diana Gabriela Herrera',role:'Supervisora de Proyectos',text:'El diplomado en Supervisión de Proyectos me permitió crecer profesionalmente. Aprendí más en 4 meses que en 2 años de universidad.',avatar:'img/photos/photo-1594744803329-e58b31de8bf5.webp',stars:5},
  {name:'José Alejandro Ramírez',role:'Director de Operaciones',text:'CEAP me dio las herramientas prácticas que necesitaba para gestionar proyectos de infraestructura. El enfoque en casos reales marca la diferencia.',avatar:'img/photos/photo-1500648767791-00dcc994a43e.webp',stars:5}
];
const FAQS = [
  {q:'¿Cómo me inscribo a un diplomado?',a:'Solo debes crear una cuenta, seleccionar el diplomado de tu interés y completar el pago en línea. Recibirás acceso inmediato a la plataforma.'},
  {q:'¿Cuánto dura cada diplomado?',a:'Cada diplomado tiene una duración promedio de 4 meses, con módulos semanales que puedes cursar a tu propio ritmo.'},
  {q:'¿Los certificados tienen validez?',a:'Sí, todos nuestros certificados cuentan con aval institucional y reconocimiento en el ámbito laboral latinoamericano.'},
  {q:'¿Puedo pagar en cuotas?',a:'Sí, ofrecemos opciones de pago fraccionado en 2 o 3 cuotas sin intereses. Contáctanos para más información.'},
  {q:'¿Hay clases en vivo o son grabadas?',a:'Ambas. Cada módulo incluye sesiones en vivo por Zoom y acceso a grabaciones para que estudies cuando puedas.'},
  {q:'¿Qué requisitos técnicos necesito?',a:'Solo necesitas una computadora con internet estable, navegador actualizado y ganas de aprender. Nuestra plataforma es 100% web.'},
  {q:'¿Puedo cancelar mi inscripción?',a:'Sí, contamos con una política de reembolso durante los primeros 7 días hábiles posterior a tu inscripción.'}
];
const EVENTS = [
  {date:10,name:'Clase en Vivo: Formulación de Proyectos',type:'class',color:'bg-blue-100 text-blue-700 border-blue-200'},
  {date:18,name:'Webinar: Dirección Estratégica de Proyectos',type:'webinar',color:'bg-emerald-100 text-emerald-700 border-emerald-200'},
  {date:22,name:'Entrega de Caso Práctico #2',type:'assignment',color:'bg-amber-100 text-amber-700 border-amber-200'},
  {date:30,name:'Examen Parcial Módulo 2',type:'exam',color:'bg-red-100 text-red-700 border-red-200'}
];
const BADGES = [
  {id:1,name:'Primer Inicio',desc:'Iniciaste sesión por primera vez',earned:true},
  {id:2,name:'Módulo Completado',desc:'Completaste tu primer módulo',earned:true},
  {id:3,name:'Estrella del Estudio',desc:'7 días consecutivos de estudio',earned:true},
  {id:5,name:'Explorador',desc:'Revisaste 5 cursos diferentes',earned:true},
  {id:6,name:'Certificado Obtenido',desc:'Obtuviste tu primer certificado',earned:false}
];
const CERTIFICATES = [
  {id:1,name:'Diplomado en Formulación y Evaluación de Proyectos',date:'15 Mar 2026',type:'Formulación',color:'from-emerald-600 to-green-700'},
  {id:2,name:'Diplomado en Dirección de Proyectos',date:'20 Ene 2026',type:'Dirección',color:'from-blue-600 to-indigo-700'}
];
const CATEGORIES = ['Todas','Formulación y Evaluación','Dirección','Gestión'];
const MONTHS = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const DAYS = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
let state = {
  view:'landing',user:null,courses:JSON.parse(JSON.stringify(COURSES)),
  tab:'dashboard',selectedCourse:null,courseToPurchase:null,
  registering:false,showPassword:false,
  slideIdx:0,notification:null,menuOpen:false,
  landingCategory:'Todas',landingSearch:'',newsEmail:'',
  payMethod:'card',calendarMonth:5,calendarYear:2026,
  supportCategory:'Técnico',
  xp:0, level:1,
  notifList:[], unreadNotifs:0,
  settings:{theme:'light',emailNotifs:true,desktopNotifs:true},
  preferences:null,
  cookiesAccepted:false,cookiesRejected:false
};
let slideInterval;
function setState(p){Object.assign(state,p);try{localStorage.setItem('ceap_state',JSON.stringify({xp:state.xp,level:state.level,notifList:state.notifList,unreadNotifs:state.unreadNotifs,settings:state.settings,user:state.user,preferences:state.preferences,cookiesAccepted:state.cookiesAccepted,cookiesRejected:state.cookiesRejected}))}catch(e){}render();}
function avatarImg(src,name,cls){
  if(src&&(src.startsWith('data:')||src.startsWith('http')))return `<img src="${src}" alt="${name||''}" class="${cls} object-cover">`;
  return `<div class="${cls} bg-slate-200 flex items-center justify-center text-slate-500">${ic('User','w-6 h-6')}</div>`;
}
function loadState(){try{const d=JSON.parse(localStorage.getItem('ceap_state'));if(d){delete d.streak;delete d.lastLoginDate;Object.assign(state,d);localStorage.setItem('ceap_state',JSON.stringify(d))}}catch(e){}}
function notify(m,t){setState({notification:{msg:m,type:t}});const live=document.getElementById('ceap-live');if(live)live.textContent=m||'';if(m){const n={msg:m,type:t,time:Date.now(),id:Date.now()};const nl=[n,...state.notifList].slice(0,20);setState({notifList:nl,unreadNotifs:state.unreadNotifs+1});}setTimeout(()=>{state.notification=null},4000);}
function updateSlideUI(){const s=SLIDES[state.slideIdx];const img=document.querySelector('#slide-img');const title=document.querySelector('#slide-title');const desc=document.querySelector('#slide-desc');if(!img&&!title&&!desc)return;if(img)img.src=s.image;if(title){const sp=s.title.split(s.highlight);title.innerHTML=sp[0]+'<span class="text-[#4bae4f]">'+s.highlight+'</span>'+(sp[1]||'');}if(desc)desc.textContent=s.desc;document.querySelectorAll('.slide-dot').forEach(d=>{const active=parseInt(d.dataset.slide)===state.slideIdx;d.className='slide-dot w-2 h-2 rounded-full transition-all '+(active?'bg-[#4bae4f] w-5':'bg-white/40');});}function startSlideTimer(){if(slideInterval)clearInterval(slideInterval);slideInterval=setInterval(()=>{if(state.view==='dashboard'&&document.querySelector('.slide-dot')){state.slideIdx=(state.slideIdx+1)%SLIDES.length;updateSlideUI();}},8000);}
loadState();

const GOOGLE_CLIENT_ID='952781470893-abm5l9lav3ene9s98bu5u2pe1gm0jgcf.apps.googleusercontent.com';
const GOOGLE_API_KEY='AIzaSyBHwVsMoJThHdKoWQF4r69QgM1qfxTuSck';
let googleAccessToken=null;

function handleGoogleCredentialResponse(r){
  const p=JSON.parse(atob(r.credential.split('.')[1]));
  const now=Date.now();
  const existing=state.user?.googleId===p.sub?state.user:null;
  const fu={
    name:p.name,email:p.email,avatar:p.picture||'',phone:'',
    currentProgram:'',googleId:p.sub,
    registered:existing?.registered||true,
    createdAt:existing?.createdAt||now,
    lastLogin:now,
  };
  addXP(10);
  const isNew=!existing;
  const isRegister=state.registering;
  const nextView=state.courseToPurchase?'payment':'dashboard';

  if(isRegister){
    // Registration: show Drive auth popup immediately
    getGoogleToken('https://www.googleapis.com/auth/drive.file',tr=>{
      googleAccessToken=tr.access_token;
      loadFromDriveWithToken(tr).then(d=>{
        if(d&&d.user&&d.user.googleId===fu.googleId){
          fu.createdAt=d.user.createdAt||fu.createdAt;
          const merged={...d.user,...fu,xp:d.xp||state.xp,level:d.level||state.level,notifList:d.notifList||state.notifList,unreadNotifs:d.unreadNotifs||state.unreadNotifs,settings:d.settings||state.settings,preferences:d.preferences||state.preferences};
          setState({user:merged,view:'dashboard',tab:'dashboard'});
        }else{
          setState({user:fu,preferences:null,view:nextView,tab:nextView==='dashboard'?'dashboard':state.tab});
        }
        // Save to Drive right now
        const saveData={xp:state.xp,level:state.level,notifList:state.notifList,unreadNotifs:state.unreadNotifs,settings:state.settings,user:state.user,preferences:state.preferences};
        saveToDriveWithToken(saveData,tr);
      }).catch(()=>{
        setState({user:fu,preferences:state.preferences||null,view:nextView,tab:nextView==='dashboard'?'dashboard':state.tab});
      });
    },()=>{
      setState({user:fu,preferences:state.preferences||null,view:nextView,tab:nextView==='dashboard'?'dashboard':state.tab});
    });
  }else{
    // Login: no Drive popup, just use localStorage
    setState({user:fu,preferences:state.preferences||null,view:nextView,tab:nextView==='dashboard'?'dashboard':state.tab});
  }
  notify('Sesión iniciada correctamente con Google. +10 XP','success');
}

function initGoogleGIS(){
  if(typeof google!=='undefined'&&google.accounts){
    google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,callback:handleGoogleCredentialResponse,auto_select:false});
  }
}

function getGoogleToken(scopes,cb,ecb,silent){
  if(typeof google==='undefined'||!google.accounts)return;
  if(googleAccessToken&&cb){cb({access_token:googleAccessToken});return;}
  const t=google.accounts.oauth2.initTokenClient({client_id:GOOGLE_CLIENT_ID,scope:scopes||'https://www.googleapis.com/auth/drive.file',callback:r=>{googleAccessToken=r.access_token;if(cb)cb(r);},error_callback:()=>{if(ecb)ecb();}});
  if(silent){try{t.requestAccessToken({prompt:'none'})}catch(e){if(ecb)ecb();}}
  else t.requestAccessToken();
}

const DRIVE_FOLDER_ID='1oSaPl-N7THDUdGqu9MQk1KZM9U_qGmAS';
const DRIVE_FILE_NAME='ceap_user_data.json';
let driveFileId=localStorage.getItem('ceap_drive_file_id');

function saveToDrive(data){
  return new Promise((resolve,reject)=>{
    const doSave=tr=>{
      const b=new Blob([JSON.stringify(data)],{type:'application/json'});
      const fd=new FormData();
      fd.append('metadata',new Blob([JSON.stringify({})],{type:'application/json'}));
      fd.append('file',b);
      if(driveFileId){
        fetch(`https://www.googleapis.com/upload/drive/v3/files/${driveFileId}?uploadType=multipart`,{method:'PATCH',headers:{Authorization:'Bearer '+tr.access_token},body:fd})
          .then(r=>r.json()).then(resolve).catch(reject);
      }else{
        fd.set('metadata',new Blob([JSON.stringify({name:DRIVE_FILE_NAME,parents:[DRIVE_FOLDER_ID]})],{type:'application/json'}));
        fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',{method:'POST',headers:{Authorization:'Bearer '+tr.access_token},body:fd})
          .then(r=>r.json()).then(d=>{driveFileId=d.id;if(d.id)localStorage.setItem('ceap_drive_file_id',d.id);resolve(d);}).catch(reject);
      }
    };
    if(googleAccessToken)doSave({access_token:googleAccessToken});
    else getGoogleToken('https://www.googleapis.com/auth/drive.file',doSave,reject);
  });
}

function saveToDriveWithToken(data,tr){
  const b=new Blob([JSON.stringify(data)],{type:'application/json'});
  const fd=new FormData();
  fd.append('metadata',new Blob([JSON.stringify({})],{type:'application/json'}));
  fd.append('file',b);
  return new Promise((resolve,reject)=>{
    if(driveFileId){
      fetch(`https://www.googleapis.com/upload/drive/v3/files/${driveFileId}?uploadType=multipart`,{method:'PATCH',headers:{Authorization:'Bearer '+tr.access_token},body:fd})
        .then(r=>r.json()).then(resolve).catch(reject);
    }else{
      fd.set('metadata',new Blob([JSON.stringify({name:DRIVE_FILE_NAME,parents:[DRIVE_FOLDER_ID]})],{type:'application/json'}));
      fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',{method:'POST',headers:{Authorization:'Bearer '+tr.access_token},body:fd})
        .then(r=>r.json()).then(d=>{driveFileId=d.id;if(d.id)localStorage.setItem('ceap_drive_file_id',d.id);resolve(d);}).catch(reject);
    }
  });
}

function loadFromDriveWithToken(tr){
  const h={headers:{Authorization:'Bearer '+tr.access_token}};
  return new Promise((resolve,reject)=>{
    if(driveFileId){
      fetch(`https://www.googleapis.com/drive/v3/files/${driveFileId}?alt=media`,h).then(r=>r.json()).then(resolve).catch(()=>resolve(null));
    }else{
      fetch(`https://www.googleapis.com/drive/v3/files?q=name='${DRIVE_FILE_NAME}'+and+'${DRIVE_FOLDER_ID}'+in+parents&fields=files(id)`,h)
        .then(r=>r.json()).then(d=>{
          if(d.files&&d.files.length>0){driveFileId=d.files[0].id;localStorage.setItem('ceap_drive_file_id',driveFileId);
            return fetch(`https://www.googleapis.com/drive/v3/files/${driveFileId}?alt=media`,h).then(r=>r.json());}
          resolve(null);
        }).then(resolve).catch(()=>resolve(null));
    }
  });
}



let __ceapGisState='idle';
function loadGoogleGIS(){
  if(__ceapGisState!=='idle')return;
  __ceapGisState='loading';
  const s=document.createElement('script');
  s.src='https://accounts.google.com/gsi/client';
  s.async=true;s.defer=true;
  s.onload=()=>{__ceapGisState='ready';initGoogleGIS();if(document.getElementById('google-button-container'))render();};
  s.onerror=()=>{__ceapGisState='idle';notify('No se pudo cargar Google. Revisa tu conexión o usa el formulario.','error');};
  document.head.appendChild(s);
}
if(state.cookiesAccepted)loadGoogleGIS();

function addXP(n){
  let xp=state.xp+n,level=state.level;
  const next=level*100;
  if(xp>=next){xp-=next;level++;}
  setState({xp,level});
}
// Slide timer solo activo si estamos en landing
startSlideTimer();
function starRating(n){let r='';for(let i=0;i<5;i++)r+=i<n?'<svg class="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>':'<svg class="w-4 h-4 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';return r;}

function landingHeader(active){
  return `
  <header class="bg-[#021b3d] text-white py-3 md:py-5 pl-3 pr-3 md:pl-6 md:pr-16 sticky top-0 z-40 shadow-md">
    <h1 class="sr-only">CEAP — Centro Especializado en Administración de Proyectos</h1>
    <div class="max-w-7xl mx-auto flex items-center gap-3 md:gap-12">
      <div class="flex items-center gap-3 md:gap-8">
<picture><source srcset="img/ceap-short-logo.webp" type="image/webp"><img src="img/ceap-short-logo.png" alt="Logo CEAP" width="320" height="139" decoding="async" class="logo-hover w-28 h-12 md:w-40 md:h-16 rounded-lg object-contain bg-white p-1 shadow-sm"></picture>
        <div class="hidden md:flex items-center gap-4"><span class="font-bold text-2xl tracking-wider">CEAP</span><div class="w-px h-10 bg-white"></div><p class="text-xs text-gray-300 uppercase leading-none">Centro Especializado en<br>Administración de<br>Proyectos</p></div>
      </div>
      <nav class="hidden md:flex items-center gap-8 text-[13px] font-medium mx-auto">
        <button type="button" data-view="landing" class="nav-link transition-colors ${active==='somos'?'text-[#4bae4f]':'hover:text-[#4bae4f]'}"${active==='somos'?' aria-current="page"':''}>Quiénes Somos</button>
        <div class="relative group" id="servicios-group">
          <button type="button" class="nav-link cursor-pointer transition-colors ${active==='servicios'?'text-[#4bae4f]':'hover:text-[#4bae4f]'} flex items-center gap-1 btn-servicios-toggle" aria-expanded="false" aria-controls="servicios-dropdown" aria-haspopup="true"${active==='servicios'?' aria-current="page"':''}>Servicios <svg class="w-3 h-3 servicios-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg></button>
          <div id="servicios-dropdown" class="servicios-dropdown absolute top-full left-0 pt-3 z-50 pointer-events-none">
            <div class="bg-[#021b3d] border border-gray-600 rounded-lg shadow-lg py-2 min-w-[220px] pointer-events-auto">
              <button type="button" data-view="capacitacion" class="nav-link cursor-pointer block px-4 py-2 text-[13px] font-medium transition-colors hover:bg-[#4bae4f] hover:text-[#021b3d]"${active==='capacitacion'?' aria-current="page"':''}>Capacitación</button>
              <button type="button" data-view="asesoria" class="nav-link cursor-pointer block px-4 py-2 text-[13px] font-medium transition-colors hover:bg-[#4bae4f] hover:text-[#021b3d]"${active==='asesoria'?' aria-current="page"':''}>Asesoría y Consultoría</button>
              <button type="button" data-view="diplomados" class="nav-link cursor-pointer block px-4 py-2 text-[13px] font-medium transition-colors hover:bg-[#4bae4f] hover:text-[#021b3d]"${active==='diplomados'?' aria-current="page"':''}>Diplomados</button>
            </div>
          </div>
        </div>
        <button type="button" data-view="testimonios" class="nav-link cursor-pointer transition-colors ${active==='testimonios'?'text-[#4bae4f]':'hover:text-[#4bae4f]'}"${active==='testimonios'?' aria-current="page"':''}>Testimonios</button>
        <button type="button" data-view="faq" class="nav-link cursor-pointer transition-colors ${active==='faq'?'text-[#4bae4f]':'hover:text-[#4bae4f]'}"${active==='faq'?' aria-current="page"':''}>FAQ</button>
      </nav>
      <div class="flex items-center gap-4">
        <button type="button" class="btn-mobile-nav md:hidden p-2 rounded-lg border border-white/30 text-white hover:bg-white/10 transition-colors" aria-expanded="false" aria-controls="mobile-nav" aria-label="Abrir menú de navegación">${ic('Menu','w-5 h-5')}</button>
        <button class="btn-login bg-[#4bae4f] hover:bg-[#3d913f] text-[#021b3d] font-bold px-5 md:px-7 py-3 rounded-lg border-2 border-white transition-all text-xs flex items-center gap-2 shadow-lg">${ic('LogIn','w-4 h-4')} Aula Virtual (Ingresar)</button>
      </div>
    </div>
  <nav id="mobile-nav" class="md:hidden border-t border-white/15 mt-4 pt-3 space-y-1" hidden aria-label="Navegación móvil">
    <button type="button" data-view="landing" class="w-full text-left px-3 py-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors">Quiénes Somos</button>
    <button type="button" data-view="capacitacion" class="w-full text-left px-3 py-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors">Capacitación</button>
    <button type="button" data-view="asesoria" class="w-full text-left px-3 py-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors">Asesoría y Consultoría</button>
    <button type="button" data-view="diplomados" class="w-full text-left px-3 py-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors">Diplomados</button>
    <button type="button" data-view="testimonios" class="w-full text-left px-3 py-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors">Testimonios</button>
    <button type="button" data-view="faq" class="w-full text-left px-3 py-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors">FAQ</button>
  </nav>
  </header>`;
}
function landingFooter(){
  return `
  <footer tabindex="-1" class="bg-[#021b3d] text-white pt-16 pb-8 px-6 md:px-12 border-t border-slate-800">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
      <div class="space-y-4">
        <div class="flex items-center gap-3"><picture><source srcset="img/ceap-logo.webp" type="image/webp"><img src="img/ceap-logo.png" alt="Logo CEAP" width="300" height="184" loading="lazy" decoding="async" class="logo-hover w-36 h-20 rounded-lg object-contain bg-white p-1 shadow-sm"></picture><div><p class="font-bold text-xl tracking-wider">CEAP</p><p class="text-[9px] text-gray-300 leading-none">Centro Especializado en Administración de Proyectos</p></div></div>
        <p class="text-xs text-slate-400 leading-relaxed">Formando profesionales capaces de diseñar, gestionar, dirigir y gerenciar proyectos con altos estándares de calidad.</p>
        <div class="flex gap-3 pt-2">
          <a href="https://www.youtube.com/@centroespecializadoenadmin2299" target="_blank" rel="noopener" aria-label="YouTube" class="ceap-social-link text-slate-400 hover:text-white transition-colors">${I.YouTube||'YouTube'}</a>
          <a href="https://github.com/MxnuGvddia" target="_blank" rel="noopener" aria-label="GitHub" class="ceap-social-link text-slate-400 hover:text-white transition-colors">${I.GitHub}</a>
        </div>
      </div>
      <div class="space-y-3"><h4 class="font-bold text-sm text-[#4bae4f]">Servicios</h4><p class="text-xs text-slate-300">Capacitación, asesoría y consultoría en administración y dirección de proyectos.</p><p class="text-xs text-slate-400">Diplomados, cursos y programas especializados.</p></div>
      <div class="space-y-3">
        <h4 class="font-bold text-sm text-[#4bae4f]">Contacto</h4>
        <div class="flex items-center gap-2 text-xs text-slate-300">${ic('Mail','w-4 h-4 text-slate-400')}<span>info@ceap.edu.sv</span></div>
        <div class="flex items-center gap-2 text-xs text-slate-300">${ic('Phone','w-4 h-4 text-slate-400')}<span>+503 2200-0000</span></div>
        <div class="flex items-center gap-2 text-xs text-slate-300">${ic('Globe','w-4 h-4 text-slate-400')}<span>www.ceap.edu.sv</span></div>
      </div>
      <div class="space-y-3"><h4 class="font-bold text-sm text-[#4bae4f]">Atención al Cliente</h4><div class="flex items-center gap-2 text-xs text-slate-300">${ic('Clock','w-4 h-4 text-slate-400')}<div><p>Lunes a Viernes</p><p class="text-slate-400">8:00 a.m. - 5:00 p.m.</p></div></div></div>
    </div>
    <div class="max-w-7xl mx-auto border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
      <p>© 2026 CEAP - Centro Especializado en Administración de Proyectos. Todos los derechos reservados.</p>
      <div class="flex flex-wrap items-center gap-4"><div class="flex items-center gap-1.5 text-[10px] text-emerald-400 font-semibold">${ic('Shield','w-3 h-3')} Sistemas de Ciberseguridad</div><a href="terminos.html" class="hover:text-white transition-colors">Términos de servicio</a><a href="privacidad.html" class="hover:text-white transition-colors">Aviso de Privacidad</a><a href="cookies.html" class="hover:text-white transition-colors">Cookies</a></div>
    </div>
  </footer>`;
}
function renderServiciosPage(){
  return `
<div class="flex-1 flex flex-col">
  ${landingHeader('servicios')}
  <section role="main" id="ceap-main" tabindex="-1" class="relative bg-[#021b3d] text-white py-20 px-6 md:px-12 overflow-hidden">
    <div class="absolute inset-0 opacity-10" style="background-image:radial-gradient(#4bae4f 1px,transparent 1px);background-size:16px 16px"></div>
    <div class="max-w-7xl mx-auto text-center relative z-10 space-y-6">
      <span class="bg-emerald-500/10 text-[#4bae4f] text-xs font-bold px-3 py-1.5 rounded-full border border-[#4bae4f]/30">${ic('Layers','w-3.5 h-3.5')} Soluciones Integrales</span>
      <h2 class="text-4xl md:text-5xl font-black leading-tight">Nuestros <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">Servicios</span></h2>
      <p class="text-lg text-slate-300 max-w-2xl mx-auto">Ofrecemos soluciones integrales en formación profesional, capacitación especializada y consultoría en administración y dirección de proyectos.</p>
      <div class="flex flex-wrap justify-center gap-8 pt-6">
        <div class="text-center"><span class="block text-3xl font-extrabold text-[#4bae4f]">7</span><span class="text-xs text-slate-400">Diplomados</span></div>
        <div class="text-center"><span class="block text-3xl font-extrabold text-[#4bae4f]">+15K</span><span class="text-xs text-slate-400">Egresados</span></div>
        <div class="text-center"><span class="block text-3xl font-extrabold text-[#4bae4f]">98%</span><span class="text-xs text-slate-400">Satisfacción</span></div>
        <div class="text-center"><span class="block text-3xl font-extrabold text-[#4bae4f]">100%</span><span class="text-xs text-slate-400">Virtual</span></div>
      </div>
    </div>
  </section>

  <section class="py-20 px-6 bg-slate-50 flex-1">
    <div class="max-w-7xl mx-auto space-y-16">

      <div class="grid md:grid-cols-3 gap-8">
        <div class="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-xl hover:border-emerald-500/30 transition-all flex flex-col">
          <div class="w-14 h-14 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mb-5 text-[#4bae4f]">${ic('GraduationCap','w-7 h-7')}</div>
          <h4 class="font-bold text-xl text-[#021b3d] mb-3">Diplomados</h4>
          <p class="text-sm text-slate-500 leading-relaxed flex-1">Programas especializados en administración de proyectos, gerencia, dirección, formulación y evaluación, con metodología práctica y docentes expertos.</p>
          <ul class="mt-5 space-y-2.5 text-xs text-slate-600">
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>7 diplomados disponibles</span></li>
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>Certificación avalada por MINEDUCIT</span></li>
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>Modalidad 100% virtual</span></li>
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>Docentes con experiencia real</span></li>
          </ul>
          <a href="#diplomados" class="btn-view-diplomados mt-6 bg-[#021b3d] hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-lg transition-all text-sm flex items-center justify-center gap-2" data-view="diplomados">Ver Diplomados ${ic('ArrowRight','w-4 h-4')}</a>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-xl hover:border-emerald-500/30 transition-all flex flex-col">
          <div class="w-14 h-14 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mb-5 text-[#4bae4f]">${ic('BookOpen','w-7 h-7')}</div>
          <h4 class="font-bold text-xl text-[#021b3d] mb-3">Capacitación</h4>
          <p class="text-sm text-slate-500 leading-relaxed flex-1">Cursos cortos y talleres prácticos en herramientas y metodologías para la gestión efectiva de proyectos.</p>
          <ul class="mt-5 space-y-2.5 text-xs text-slate-600">
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>MS Project y herramientas digitales</span></li>
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>Metodologías ágiles (Scrum, Kanban)</span></li>
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>Planificación y control de proyectos</span></li>
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>Talleres prácticos con casos reales</span></li>
          </ul>
          <a href="#capacitacion" class="btn-view-capacitacion mt-6 border-2 border-[#021b3d] hover:bg-[#021b3d] hover:text-white text-[#021b3d] font-bold px-5 py-3 rounded-lg transition-all text-sm flex items-center justify-center gap-2" data-view="capacitacion">Ver Cursos ${ic('ArrowRight','w-4 h-4')}</a>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-xl hover:border-emerald-500/30 transition-all flex flex-col">
          <div class="w-14 h-14 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mb-5 text-[#4bae4f]">${ic('Briefcase','w-7 h-7')}</div>
          <h4 class="font-bold text-xl text-[#021b3d] mb-3">Asesoría y Consultoría</h4>
          <p class="text-sm text-slate-500 leading-relaxed flex-1">Acompañamiento experto para organizaciones y profesionales en la gestión efectiva de sus proyectos.</p>
          <ul class="mt-5 space-y-2.5 text-xs text-slate-600">
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>Consultoría en dirección de proyectos</span></li>
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>Formulación y evaluación de proyectos</span></li>
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>Programas corporativos a medida</span></li>
            <li class="flex items-center gap-2">${ic('Check','w-3.5 h-3.5 text-[#4bae4f] shrink-0')} <span>Acompañamiento personalizado</span></li>
          </ul>
          <a href="#asesoria" class="btn-view-asesoria mt-6 border-2 border-[#021b3d] hover:bg-[#021b3d] hover:text-white text-[#021b3d] font-bold px-5 py-3 rounded-lg transition-all text-sm flex items-center justify-center gap-2" data-view="asesoria">Ver Asesoría ${ic('ArrowRight','w-4 h-4')}</a>
        </div>
      </div>

      <div class="bg-gradient-to-br from-[#021b3d] to-emerald-800 rounded-2xl p-10 text-white">
        <div class="grid md:grid-cols-2 gap-10 items-center">
          <div class="space-y-5">
            <span class="text-[#4bae4f] text-xs font-bold uppercase tracking-wider">${ic('Zap','w-3.5 h-3.5')} ¿Por qué elegir CEAP?</span>
            <h3 class="text-2xl md:text-3xl font-black">La diferencia <span class="text-[#4bae4f]">CEAP</span></h3>
            <p class="text-sm text-slate-300 leading-relaxed">Más de 30 años de experiencia respaldan nuestros programas. Combinamos fundamentos técnicos y científicos con herramientas prácticas para transformar ideas en resultados exitosos.</p>
            <div class="grid grid-cols-2 gap-4 pt-2">
              <div class="bg-white/10 rounded-xl p-4 text-center">
                <span class="block text-2xl font-extrabold text-[#4bae4f]">30+</span>
                <span class="text-[10px] text-slate-300">Años de Experiencia</span>
              </div>
              <div class="bg-white/10 rounded-xl p-4 text-center">
                <span class="block text-2xl font-extrabold text-[#4bae4f]">CAT</span>
                <span class="text-[10px] text-slate-300">Universitario Acreditado</span>
              </div>
            </div>
          </div>
          <div class="space-y-4">
            <div class="flex items-start gap-3 bg-white/10 rounded-lg p-4">
              <div class="w-9 h-9 rounded-lg bg-[#4bae4f]/20 flex items-center justify-center text-[#4bae4f] shrink-0">${ic('Target','w-4.5 h-4.5')}</div>
              <div><p class="font-semibold text-sm">Metodología Práctica</p><p class="text-xs text-slate-300 mt-1">Casos reales, herramientas aplicables y proyectos prácticos en cada programa.</p></div>
            </div>
            <div class="flex items-start gap-3 bg-white/10 rounded-lg p-4">
              <div class="w-9 h-9 rounded-lg bg-[#4bae4f]/20 flex items-center justify-center text-[#4bae4f] shrink-0">${ic('Users','w-4.5 h-4.5')}</div>
              <div><p class="font-semibold text-sm">Docentes Expertos</p><p class="text-xs text-slate-300 mt-1">Profesionales certificados con décadas de experiencia en el sector.</p></div>
            </div>
            <div class="flex items-start gap-3 bg-white/10 rounded-lg p-4">
              <div class="w-9 h-9 rounded-lg bg-[#4bae4f]/20 flex items-center justify-center text-[#4bae4f] shrink-0">${ic('Globe','w-4.5 h-4.5')}</div>
              <div><p class="font-semibold text-sm">100% Virtual</p><p class="text-xs text-slate-300 mt-1">Estudia desde cualquier lugar con nuestra plataforma disponible 24/7.</p></div>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center space-y-5">
        <h3 class="text-2xl md:text-3xl font-black text-[#021b3d]">¿Listo para transformar tu carrera?</h3>
        <p class="text-slate-500 max-w-xl mx-auto text-sm">Elige el servicio que mejor se adapte a tus objetivos profesionales y comienza hoy.</p>
        <div class="flex flex-wrap justify-center gap-4">
          <a href="#diplomados" class="btn-view-diplomados bg-[#4bae4f] hover:bg-emerald-500 text-[#021b3d] font-bold px-6 py-3 rounded-lg transition-all flex items-center gap-2 shadow-lg" data-view="diplomados">Explorar Diplomados ${ic('ArrowRight','w-4 h-4')}</a>
          <a href="#contacto" class="btn-login border-2 border-[#021b3d] hover:bg-[#021b3d] hover:text-white text-[#021b3d] font-bold px-6 py-3 rounded-lg transition-all">Contáctanos</a>
        </div>
      </div>

    </div>
  </section>
  ${landingFooter()}
</div>`;
}
function renderCapacitacionPage(){
  return `
<div class="flex-1 flex flex-col">
  ${landingHeader('capacitacion')}
  <section role="main" id="ceap-main" tabindex="-1" class="py-20 px-6 bg-slate-50 flex-1">
    <div class="max-w-7xl mx-auto">
      <div class="text-center space-y-4 mb-12">
        <span class="text-sm font-bold text-[#4bae4f] uppercase tracking-wider">Capacitación</span>
        <h3 class="text-3xl md:text-4xl font-black text-[#021b3d]">Capacitación Especializada</h3>
        <p class="text-slate-500 max-w-2xl mx-auto">Programas de formación diseñados para desarrollar competencias prácticas en administración y dirección de proyectos.</p>
      </div>
      <div class="grid md:grid-cols-2 gap-8">
        <div class="space-y-6">
          <h4 class="text-xl font-bold text-[#021b3d]">Áreas de Capacitación</h4>
          <div class="space-y-4">
            <div class="flex items-start gap-4 bg-white p-4 rounded-xl border border-slate-200 hover:shadow-md transition-all">
              <div class="w-10 h-10 rounded-lg bg-[#4bae4f]/10 flex items-center justify-center text-[#4bae4f] shrink-0">${ic('Target','w-5 h-5')}</div>
              <div>
                <h5 class="font-bold text-slate-900">Administración de Proyectos</h5>
                <p class="text-xs text-slate-500 mt-1">Planificación, ejecución, control y cierre de proyectos con estándares internacionales.</p>
              </div>
            </div>
            <div class="flex items-start gap-4 bg-white p-4 rounded-xl border border-slate-200 hover:shadow-md transition-all">
              <div class="w-10 h-10 rounded-lg bg-[#4bae4f]/10 flex items-center justify-center text-[#4bae4f] shrink-0">${ic('TrendingUp','w-5 h-5')}</div>
              <div>
                <h5 class="font-bold text-slate-900">Gestión de Proyectos</h5>
                <p class="text-xs text-slate-500 mt-1">Habilidades gerenciales para liderar proyectos con enfoque en resultados y eficiencia.</p>
              </div>
            </div>
            <div class="flex items-start gap-4 bg-white p-4 rounded-xl border border-slate-200 hover:shadow-md transition-all">
              <div class="w-10 h-10 rounded-lg bg-[#4bae4f]/10 flex items-center justify-center text-[#4bae4f] shrink-0">${ic('Lightbulb','w-5 h-5')}</div>
              <div>
                <h5 class="font-bold text-slate-900">Formulación y Evaluación</h5>
                <p class="text-xs text-slate-500 mt-1">Análisis financiero, estudios de factibilidad y elaboración de planes de negocio.</p>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-gradient-to-br from-[#021b3d] to-emerald-800 rounded-2xl p-8 text-white">
          <h4 class="font-bold text-xl mb-4">¿Por qué capacitarte con CEAP?</h4>
          <ul class="space-y-4">
            <li class="flex items-start gap-3"><span class="text-[#4bae4f] mt-1">✓</span><span class="text-sm text-slate-300"><strong class="text-white">Metodología práctica:</strong> Casos reales y ejercicios aplicados al entorno laboral.</span></li>
            <li class="flex items-start gap-3"><span class="text-[#4bae4f] mt-1">✓</span><span class="text-sm text-slate-300"><strong class="text-white">Docentes expertos:</strong> Profesionales certificados con experiencia real en la industria.</span></li>
            <li class="flex items-start gap-3"><span class="text-[#4bae4f] mt-1">✓</span><span class="text-sm text-slate-300"><strong class="text-white">Flexibilidad:</strong> Estudia a tu ritmo con acceso 24/7 a la plataforma.</span></li>
            <li class="flex items-start gap-3"><span class="text-[#4bae4f] mt-1">✓</span><span class="text-sm text-slate-300"><strong class="text-white">Certificación:</strong> Documento avalado con reconocimiento profesional.</span></li>
            <li class="flex items-start gap-3"><span class="text-[#4bae4f] mt-1">✓</span><span class="text-sm text-slate-300"><strong class="text-white">Networking:</strong> Conecta con profesionales de toda Latinoamérica.</span></li>
          </ul>
          <button class="btn-login mt-8 bg-[#4bae4f] hover:bg-[#3d913f] text-[#021b3d] font-bold px-6 py-3 rounded-lg transition-all text-sm flex items-center gap-2">Inscribirme Ahora ${ic('ArrowRight','w-4 h-4')}</button>
        </div>
      </div>
    </div>
  </section>
  ${landingFooter()}
</div>`;
}
function renderAsesoriaPage(){
  return `
<div class="flex-1 flex flex-col">
  ${landingHeader('asesoria')}
  <section role="main" id="ceap-main" tabindex="-1" class="py-20 px-6 bg-white flex-1">
    <div class="max-w-7xl mx-auto">
      <div class="text-center space-y-4 mb-12">
        <span class="text-sm font-bold text-[#4bae4f] uppercase tracking-wider">Asesoría y Consultoría</span>
        <h3 class="text-3xl md:text-4xl font-black text-[#021b3d]">Asesoría Profesional</h3>
        <p class="text-slate-500 max-w-2xl mx-auto">Brindamos acompañamiento experto para organizaciones y profesionales en la gestión efectiva de sus proyectos.</p>
      </div>
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <div class="bg-slate-50 rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-all">
            <h4 class="font-bold text-lg text-[#021b3d] mb-3">Consultoría en Proyectos</h4>
            <p class="text-sm text-slate-600 leading-relaxed">Asesoría personalizada en diseño, planificación, ejecución y control de proyectos alineados a estándares internacionales como PMI y ISO 21500.</p>
            <ul class="mt-4 space-y-2 text-xs text-slate-500">
              <li class="flex items-center gap-2"><span class="text-[#4bae4f]">✓</span> Diagnóstico de madurez en gestión de proyectos</li>
              <li class="flex items-center gap-2"><span class="text-[#4bae4f]">✓</span> Implementación de metodologías</li>
              <li class="flex items-center gap-2"><span class="text-[#4bae4f]">✓</span> Optimización de procesos</li>
            </ul>
          </div>
          <div class="bg-slate-50 rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-all">
            <h4 class="font-bold text-lg text-[#021b3d] mb-3">Asesoría en Formulación</h4>
            <p class="text-sm text-slate-600 leading-relaxed">Apoyo técnico en la formulación y evaluación de proyectos de inversión, estudios de factibilidad y análisis financiero.</p>
            <ul class="mt-4 space-y-2 text-xs text-slate-500">
              <li class="flex items-center gap-2"><span class="text-[#4bae4f]">✓</span> Estudios de mercado y técnicos</li>
              <li class="flex items-center gap-2"><span class="text-[#4bae4f]">✓</span> Análisis costo-beneficio</li>
              <li class="flex items-center gap-2"><span class="text-[#4bae4f]">✓</span> Elaboración de planes de negocio</li>
            </ul>
          </div>
        </div>
        <div class="space-y-6">
          <div class="bg-gradient-to-br from-[#021b3d] to-emerald-800 rounded-2xl p-8 text-white">
            <h4 class="font-bold text-xl mb-4">Nuestros Servicios de Consultoría</h4>
            <div class="space-y-4">
              <div class="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                <div class="w-10 h-10 rounded-lg bg-[#4bae4f]/20 flex items-center justify-center text-[#4bae4f]">${ic('Building','w-5 h-5')}</div>
                <div>
                  <p class="font-semibold text-sm">Gestión de Portafolios</p>
                  <p class="text-xs text-slate-300">Alineación estratégica de proyectos con objetivos organizacionales.</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                <div class="w-10 h-10 rounded-lg bg-[#4bae4f]/20 flex items-center justify-center text-[#4bae4f]">${ic('MapPin','w-5 h-5')}</div>
                <div>
                  <p class="font-semibold text-sm">Control de Proyectos</p>
                  <p class="text-xs text-slate-300">Seguimiento y control con valor ganado, indicadores KPI y reportes ejecutivos.</p>
                </div>
              </div>
              <div class="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                <div class="w-10 h-10 rounded-lg bg-[#4bae4f]/20 flex items-center justify-center text-[#4bae4f]">${ic('Shield','w-5 h-5')}</div>
                <div>
                  <p class="font-semibold text-sm">Gestión de Riesgos</p>
                  <p class="text-xs text-slate-300">Identificación, análisis y mitigación de riesgos en proyectos.</p>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-[#4bae4f] rounded-2xl p-6 text-[#021b3d]">
            <h5 class="font-bold text-lg mb-2">¿Necesitas asesoría?</h5>
            <p class="text-sm mb-4">Contáctanos para una consulta gratuita y descubre cómo podemos ayudarte.</p>
            <button class="btn-login bg-[#021b3d] hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-lg transition-all text-sm flex items-center gap-2">Solicitar Asesoría ${ic('ArrowRight','w-4 h-4')}</button>
          </div>
        </div>
      </div>
    </div>
  </section>
  ${landingFooter()}
</div>`;
}
function renderDiplomadosPage(){
  const s=state;
  const flt=s.courses.filter(c=>s.landingCategory==='Todas'||c.category===s.landingCategory).filter(c=>!s.landingSearch||c.title.toLowerCase().includes(s.landingSearch.toLowerCase()));
  return `
<div class="flex-1 flex flex-col">
  ${landingHeader('diplomados')}
  <section role="main" id="ceap-main" tabindex="-1" class="relative bg-[#021b3d] text-white py-20 px-6 md:px-12 overflow-hidden">
    <div class="absolute inset-0 opacity-10" style="background-image:radial-gradient(#4bae4f 1px,transparent 1px);background-size:16px 16px"></div>
    <div class="max-w-7xl mx-auto text-center relative z-10 space-y-5">
      <div class="flex flex-col items-center gap-2">
        <div class="bg-emerald-500/10 text-[#4bae4f] p-3 rounded-full border border-[#4bae4f]/30">${ic('GraduationCap','w-8 h-8')}</div>
        <span class="text-[#4bae4f] text-sm font-bold tracking-wide uppercase">Elige tu Especialización</span>
      </div>
      <h2 class="text-4xl md:text-5xl font-black leading-tight">Diplomados en <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">Administración y Tecnología</span></h2>
      <p class="text-lg text-slate-300 max-w-2xl mx-auto">Selecciona el programa de tu interés, inscríbete de manera digital y accede al instante a nuestra plataforma de aprendizaje interactivo.</p>
    </div>
  </section>

  <section class="py-6 px-6 bg-white border-b border-slate-100 sticky top-16 z-30">
    <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
      <div class="flex flex-wrap gap-2">
        ${CATEGORIES.map(cat=>`<button class="btn-cat-filter px-4 py-2 rounded-full text-xs font-bold transition-all ${s.landingCategory===cat?'bg-[#4bae4f] text-[#021b3d]':'bg-slate-100 text-slate-600 hover:bg-slate-200'}" data-cat="${cat}">${cat}</button>`).join('')}
      </div>
      <div class="relative">
        <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">${ic('Search','w-3.5 h-3.5')}</span>
        <input type="text" placeholder="Buscar diplomados..." aria-label="Buscar diplomados" class="input-landing-search w-56 bg-slate-50 border border-slate-200 rounded-lg py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#4bae4f] transition-colors" value="${s.landingSearch}">
      </div>
    </div>
  </section>

  <section class="py-16 px-6 bg-slate-50 flex-1">
    <div class="max-w-7xl mx-auto space-y-16">
      <div class="course-grid">
        ${flt.map(course=>`
          <div class="course-card bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-2xl hover:border-emerald-500/30 transition-all duration-300 flex flex-col animate-scale-in group min-h-[540px]">
            <div class="relative h-52 overflow-hidden">
              <img src="${course.image}" alt="${course.title}" width="600" height="400" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
              <div class="absolute inset-0 bg-gradient-to-t from-[#021b3d]/80 via-transparent to-transparent"></div>
              <span class="absolute top-4 left-4 bg-[#4bae4f] text-[#021b3d] text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow">${course.category}</span>
              <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div class="flex items-center gap-2 text-white/90 text-[10px] font-semibold">
                   <span class="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-2 py-1 rounded-full border border-white/25 course-pill">${ic('Clock','w-3 h-3')} ${course.modules.length*4} Semanas</span>
                   <span class="btn-course-detail flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-2 py-1 rounded-full border border-white/25 course-pill cursor-pointer hover:bg-white/25 transition-colors" data-id="${course.id}">${ic('Layers','w-3 h-3')} ${course.modules.length} Módulos</span>
                 </div>
              </div>
            </div>
            <div class="p-6 flex-1 flex flex-col space-y-4">
              <h4 class="font-bold text-lg text-slate-900 leading-snug line-clamp-2 group-hover:text-emerald-700 transition-colors">${course.title}</h4>
              <p class="text-xs text-slate-500 leading-relaxed line-clamp-3 flex-1">${course.description}</p>
              <div class="flex items-center gap-2 text-[10px] text-[#35803a] font-semibold">
                ${ic('CheckCircle','w-3.5 h-3.5')} <span>Certificado avalado por MINEDUCIT</span>
              </div>
            </div>
            <div class="px-6 pb-8 mt-auto flex items-center justify-between">
              <div>
                <span class="text-[10px] uppercase text-slate-400 font-bold block">Inversión única</span>
                <span class="text-2xl font-black text-[#021b3d]">$${course.price}</span>
              </div>
              <button class="btn-purchase bg-[#4bae4f] hover:bg-[#3d9e41] text-[#021b3d] px-5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow-lg shadow-[#4bae4f]/20 hover:scale-105" data-id="${course.id}">Inscribirse ${ic('ArrowRight','w-3.5 h-3.5')}</button>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="search-empty-msg text-center py-12 text-sm" style="display:${flt.length===0?'':'none'}">
        ${ic('Search','w-8 h-8')}
        <p>No encontramos diplomados con ese criterio de búsqueda.</p>
      </div>

      <div class="h-24"></div>

      <div class="bg-gradient-to-br from-[#021b3d] to-emerald-800 rounded-2xl p-10 text-white">
        <div class="text-center space-y-4 mb-10">
          <span class="text-[#4bae4f] text-xs font-bold uppercase tracking-wider">${ic('Sparkles','w-3.5 h-3.5')} ¿Cómo funciona?</span>
          <h3 class="text-2xl md:text-3xl font-black">3 Pasos para <span class="text-[#4bae4f]">Comenzar</span></h3>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="bg-white/10 rounded-2xl p-6 text-center space-y-4">
            <div class="w-12 h-12 rounded-full bg-[#4bae4f] text-[#021b3d] flex items-center justify-center mx-auto font-black text-lg">1</div>
            <h4 class="font-bold">Elige tu Programa</h4>
            <p class="text-xs text-slate-300 leading-relaxed">Explora nuestra oferta académica y selecciona el diplomado que mejor se adapte a tus objetivos profesionales.</p>
          </div>
          <div class="bg-white/10 rounded-2xl p-6 text-center space-y-4">
            <div class="w-12 h-12 rounded-full bg-[#4bae4f] text-[#021b3d] flex items-center justify-center mx-auto font-black text-lg">2</div>
            <h4 class="font-bold">Inscríbete Digital</h4>
            <p class="text-xs text-slate-300 leading-relaxed">Completa el proceso de inscripción en línea de forma rápida y segura con pago digital.</p>
          </div>
          <div class="bg-white/10 rounded-2xl p-6 text-center space-y-4">
            <div class="w-12 h-12 rounded-full bg-[#4bae4f] text-[#021b3d] flex items-center justify-center mx-auto font-black text-lg">3</div>
            <h4 class="font-bold">Accede al Instante</h4>
            <p class="text-xs text-slate-300 leading-relaxed">Recibe acceso inmediato a la plataforma y comienza a estudiar cuando quieras.</p>
          </div>
        </div>
      </div>

      <div class="h-24"></div>

      <div class="text-center space-y-4">
        <span class="text-sm font-bold text-[#4bae4f] uppercase tracking-wider">Modalidades</span>
        <h3 class="text-2xl md:text-3xl font-black text-[#021b3d]">Aprende como quieras</h3>
        <p class="text-slate-500 max-w-2xl mx-auto text-sm">Cursos 100% virtuales diseñados para que estudies desde cualquier lugar.</p>
      </div>
      <div class="mb-12"></div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="bg-white rounded-2xl border border-slate-200 p-6 text-center hover:shadow-lg hover:border-emerald-500/40 transition-all">
          <div class="w-12 h-12 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mx-auto mb-4 text-[#4bae4f]">${ic('Video','w-6 h-6')}</div>
          <h4 class="font-bold text-sm text-slate-900 mb-1">Virtual Sincrónico</h4>
          <p class="text-[10px] text-slate-500">Clases en vivo por Zoom en tiempo real</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-6 text-center hover:shadow-lg hover:border-emerald-500/40 transition-all">
          <div class="w-12 h-12 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mx-auto mb-4 text-[#4bae4f]">${ic('Monitor','w-6 h-6')}</div>
          <h4 class="font-bold text-sm text-slate-900 mb-1">Virtual Asincrónico</h4>
          <p class="text-[10px] text-slate-500">Estudia a tu ritmo con materiales grabados</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-6 text-center hover:shadow-lg hover:border-emerald-500/40 transition-all">
          <div class="w-12 h-12 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mx-auto mb-4 text-[#4bae4f]">${ic('MessageCircle','w-6 h-6')}</div>
          <h4 class="font-bold text-sm text-slate-900 mb-1">Aula Virtual Interactiva</h4>
          <p class="text-[10px] text-slate-500">Sesiones interactivas con pizarra digital</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-6 text-center hover:shadow-lg hover:border-emerald-500/40 transition-all">
          <div class="w-12 h-12 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mx-auto mb-4 text-[#4bae4f]">${ic('Zap','w-6 h-6')}</div>
          <h4 class="font-bold text-sm text-slate-900 mb-1">Bootcamp Virtual</h4>
          <p class="text-[10px] text-slate-500">Programas intensivos 100% en línea</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-6 text-center hover:shadow-lg hover:border-emerald-500/40 transition-all">
          <div class="w-12 h-12 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mx-auto mb-4 text-[#4bae4f]">${ic('Users','w-6 h-6')}</div>
          <h4 class="font-bold text-sm text-slate-900 mb-1">Mentoría Virtual 1-a-1</h4>
          <p class="text-[10px] text-slate-500">Sesiones privadas con expertos en línea</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-6 text-center hover:shadow-lg hover:border-emerald-500/40 transition-all">
          <div class="w-12 h-12 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mx-auto mb-4 text-[#4bae4f]">${ic('Target','w-6 h-6')}</div>
          <h4 class="font-bold text-sm text-slate-900 mb-1">Proyecto Práctico Virtual</h4>
          <p class="text-[10px] text-slate-500">Aprendizaje basado en proyectos reales</p>
        </div>
      </div>
    </div>
  </section>

  <section class="py-16 px-6 bg-gradient-to-br from-[#021b3d] via-emerald-900 to-[#021b3d]">
    <div class="max-w-7xl mx-auto text-center text-white space-y-6">
      <h3 class="text-3xl font-black">¿Tienes dudas sobre nuestro programas?</h3>
      <p class="text-slate-300 max-w-xl mx-auto">Nuestro equipo de asesores está listo para orientarte en la elección del diplomado ideal para ti.</p>
      <button class="btn-contact-advisor inline-flex items-center gap-2 bg-[#4bae4f] hover:bg-[#3d9e41] text-[#021b3d] px-8 py-3 rounded-full font-bold transition-all hover:scale-105 shadow-lg shadow-[#4bae4f]/30">
        ${ic('MessageCircle','w-4 h-4')} Hablar con un Asesor
      </button>
    </div>
  </section>

  <!-- Course Detail Modal -->
  <div id="course-detail-modal" class="fixed inset-0 z-50 hidden flex items-center" role="dialog" aria-modal="true" aria-labelledby="course-modal-title" aria-hidden="true">
    <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" id="modal-overlay"></div>
    <div id="course-modal-panel" tabindex="-1" class="relative left-0 ceap-modal-panel w-full max-w-md ml-3 sm:ml-6 bg-white rounded-2xl overflow-hidden flex flex-col animate-slide-left shadow-2xl">
      <div id="modal-content" class="flex flex-col h-full overflow-hidden"></div>
    </div>
  </div>

  ${landingFooter()}
</div>`;
}
function renderTestimoniosPage(){
  return `
<div class="flex-1 flex flex-col">
  ${landingHeader('testimonios')}
  <section role="main" id="ceap-main" tabindex="-1" class="py-20 px-6 bg-slate-50 flex-1">
    <div class="max-w-7xl mx-auto">
      <div class="text-center space-y-4 mb-16">
        <span class="text-sm font-bold text-[#4bae4f] uppercase tracking-wider">Testimonios</span>
        <h3 class="text-3xl md:text-4xl font-black text-[#021b3d]">Lo que dicen nuestros estudiantes</h3>
        <p class="text-slate-500 max-w-2xl mx-auto">Miles de profesionales han transformado su carrera con nuestros programas.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        ${TESTIMONIALS.map(t=>`
          <div class="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm hover:shadow-lg transition-all animate-fade-up">
            <div class="flex items-center gap-4 mb-4">
              <img src="${t.avatar}" alt="${t.name}" width="120" height="120" loading="lazy" decoding="async" class="w-14 h-14 rounded-full object-cover border-2 border-emerald-200">
              <div><h4 class="font-extrabold text-sm text-slate-900">${t.name}</h4><p class="text-[10px] text-slate-500 font-semibold">${t.role}</p></div>
            </div>
            <div class="flex gap-0.5 mb-3">${starRating(t.stars)}</div>
            <p class="text-xs text-slate-600 leading-relaxed italic">"${t.text}"</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  ${landingFooter()}
</div>`;
}
function renderFAQPage(){
  return `
<div class="flex-1 flex flex-col">
  ${landingHeader('faq')}
  <section role="main" id="ceap-main" tabindex="-1" class="py-20 px-6 bg-white flex-1">
    <div class="max-w-4xl mx-auto">
      <div class="text-center space-y-4 mb-16">
        <span class="text-sm font-bold text-[#4bae4f] uppercase tracking-wider">FAQ</span>
        <h3 class="text-3xl md:text-4xl font-black text-[#021b3d]">Preguntas Frecuentes</h3>
        <p class="text-slate-500 max-w-2xl mx-auto">Resolvemos tus dudas sobre nuestros programas y la plataforma.</p>
      </div>
      <div class="space-y-4">
        ${FAQS.map((faq,i)=>`
          <div class="faq-item bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
            <button class="faq-btn w-full flex justify-between items-center p-5 text-left font-bold text-sm text-slate-900 hover:bg-slate-100 transition-colors" data-idx="${i}">
              <span>${faq.q}</span>
              <svg class="faq-arrow w-5 h-5 text-[#4bae4f] transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div class="faq-answer px-5 pb-0 max-h-0 overflow-hidden transition-all">
              <p class="text-xs text-slate-600 leading-relaxed pb-5">${faq.a}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  ${landingFooter()}
</div>`;
}
function cookieConsentBanner(){
  if(state.cookiesAccepted||state.cookiesRejected)return '';
  return `<div id="cookie-consent" class="fixed bottom-0 left-0 right-0 z-50 bg-[#021b3d]/95 backdrop-blur-md border-t border-white/10 px-6 py-4 animate-slide-up">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-3 text-white">
        <span class="text-2xl">🍪</span>
        <p class="text-sm leading-relaxed">Utilizamos cookies para mejorar tu experiencia en nuestro sitio. Al continuar navegando, aceptas nuestro uso de cookies.
          <a href="privacidad.html" class="underline text-[#4bae4f] hover:text-emerald-400 transition-colors ml-1">Política de Privacidad</a> <a href="cookies.html" class="underline text-[#4bae4f] hover:text-emerald-400 transition-colors">Política de Cookies</a>
        </p>
      </div>
      <div class="flex gap-3 shrink-0">
        <button class="btn-cookie-reject px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white border border-slate-500 hover:border-white rounded-lg transition-all">Rechazar</button>
        <button class="btn-cookie-accept px-5 py-2 text-sm font-bold bg-[#4bae4f] text-[#021b3d] rounded-lg hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-500/20">Aceptar</button>
      </div>
    </div>
  </div>`;
}
let __ceapLastView=null;
function render(){
  const paint=()=>{
  const s=state,root=document.getElementById('root');
  let h='';
  if(s.notification){
    const t=s.notification.type;
    let bg='bg-green-600 text-white',icn=ic('CheckCircle','w-5 h-5');
    if(t==='error'){bg='bg-red-600 text-white';icn=ic('Shield','w-5 h-5')}
    else if(t==='info'){bg='bg-blue-600 text-white';icn=ic('Bell','w-5 h-5')}
    h+='<div aria-hidden="true" class="fixed top-4 right-4 z-50 p-4 rounded-lg shadow-2xl flex items-center gap-3 animate-bounce-alt animate-notif-out '+bg+'">'+icn+'<span class="font-medium text-sm">'+s.notification.msg+'</span></div>';
  }
  if(s.view==='landing')h+=renderLanding();
  else if(s.view==='servicios')h+=renderServiciosPage();
  else if(s.view==='capacitacion')h+=renderCapacitacionPage();
  else if(s.view==='asesoria')h+=renderAsesoriaPage();
  else if(s.view==='diplomados')h+=renderDiplomadosPage();
  else if(s.view==='testimonios')h+=renderTestimoniosPage();
  else if(s.view==='faq')h+=renderFAQPage();
  else if(s.view==='login')h+=renderLogin();
  else if(s.view==='preferences'&&s.user)h+=renderPreferences();
  else if(s.view==='payment'&&s.courseToPurchase)h+=renderPayment();
  else if(s.view==='dashboard'&&s.user)h+=renderDashboard();
  else if(s.view==='viewer'&&s.selectedCourse)h+=renderViewer();
  else if(s.view==='profile'&&s.user)h+=renderProfile();
  else h+=renderLanding();
  h+=cookieConsentBanner();
  root.innerHTML=h;attachEvents();
  };
  // Shared element: solo al cambiar de vista, nunca en toasts ni re-render parcial.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const changed=__ceapLastView!==null&&state.view!==__ceapLastView;
  __ceapLastView=state.view;
  if(changed&&!reduced&&document.startViewTransition){document.startViewTransition(paint);}
  else{paint();}
}
function renderLanding(){
  return `
<div class="flex-1 flex flex-col">
  ${landingHeader('somos')}
  <section role="main" id="ceap-main" tabindex="-1" class="relative bg-[#021b3d] text-white py-20 px-6 md:px-12 overflow-hidden">
    <div class="absolute inset-0 opacity-10" style="background-image:radial-gradient(#4bae4f 1px,transparent 1px);background-size:16px 16px"></div>
    <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
      <div class="space-y-6">
        <span class="bg-emerald-500/10 text-[#4bae4f] text-xs font-bold px-3 py-1.5 rounded-full border border-[#4bae4f]/30 animate-pulse-glow">"Porque la vida misma es un proyecto"</span>
        <h2 class="text-4xl md:text-5xl font-black leading-tight">Bienvenidos a <br><span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">CEAP Virtual</span></h2>
        <p class="text-lg text-slate-300">Centro Especializado en Administración de Proyectos. Formamos profesionales capaces de diseñar, gestionar, dirigir y gerenciar proyectos con altos estándares de calidad.</p>
        <div class="flex flex-wrap gap-4 pt-4">
          <a href="#diplomados" class="btn-view-diplomados bg-[#4bae4f] text-[#021b3d] font-bold px-6 py-3 rounded-lg hover:bg-emerald-500 transition-all flex items-center gap-2 shadow-lg" data-view="diplomados">Ver Cursos Disponibles ${ic('ChevronRight','w-4 h-4')}</a>
          <button class="btn-register border border-slate-500 hover:border-white text-white px-6 py-3 rounded-lg font-semibold transition-all">Registrarme Ahora</button>
        </div>
      </div>
      <div class="relative">
        <div class="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#4bae4f] to-[#021b3d] opacity-30 blur-xl"></div>
        <img src="img/photos/photo-1522202176988-66273c2fd55f.webp" alt="Estudiantes CEAP" width="800" height="533" decoding="async" fetchpriority="high" class="rounded-xl shadow-2xl relative border border-slate-700/50 object-cover h-[350px] w-full">
      </div>
    </div>
  </section>

  <div class="bg-[#021b3d] border-t border-slate-800 border-b border-slate-800 py-3 overflow-hidden">
    <div class="flex items-center gap-2 text-sm text-emerald-400 font-bold whitespace-nowrap animate-marquee">
      <span class="inline-flex items-center gap-2 mx-8">${ic('Zap','w-4 h-4')} +15,000 Estudiantes Graduados</span>
      <span class="inline-flex items-center gap-2 mx-8">${ic('CheckCircle','w-4 h-4')} 98% Satisfacción Global</span>
      <span class="inline-flex items-center gap-2 mx-8">${ic('Award','w-4 h-4')} Certificación Avalada</span>
      <span class="inline-flex items-center gap-2 mx-8">${ic('Users','w-4 h-4')} Docentes Expertos</span>
      <span class="inline-flex items-center gap-2 mx-8">${ic('Globe','w-4 h-4')} Modalidad 100% Virtual</span>
    </div>
  </div>

  <section class="bg-white py-12 border-b border-slate-100 px-6">
    <div class="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
      <div class="flex flex-col items-center text-center p-4"><div class="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4 text-[#021b3d]">${ic('Award','w-7 h-7')}</div><h4 class="font-bold text-sm text-slate-900 mb-1">Diplomados especializados</h4><p class="text-xs text-slate-500">Estructura curricular de vanguardia adaptada a la industria.</p></div>
      <div class="flex flex-col items-center text-center p-4"><div class="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4 text-[#021b3d]">${ic('Layers','w-7 h-7')}</div><h4 class="font-bold text-sm text-slate-900 mb-1">Plataforma moderna</h4><p class="text-xs text-slate-500">Fácil de usar, interactiva y disponible las 24 horas.</p></div>
      <div class="flex flex-col items-center text-center p-4"><div class="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4 text-[#021b3d]">${ic('CheckCircle','w-7 h-7')}</div><h4 class="font-bold text-sm text-slate-900 mb-1">Certificación con respaldo</h4><p class="text-xs text-slate-500">Validez curricular que impulsa fuertemente tu CV laboral.</p></div>
      <div class="flex flex-col items-center text-center p-4"><div class="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4 text-[#021b3d]">${ic('Users','w-7 h-7')}</div><h4 class="font-bold text-sm text-slate-900 mb-1">Docentes Expertos</h4><p class="text-xs text-slate-500">Profesionales certificados con años de experiencia real.</p></div>
    </div>
  </section>
  <section id="somos" class="py-20 px-6 bg-slate-50">
    <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div class="bg-gradient-to-br from-[#021b3d] to-emerald-800 rounded-xl shadow-lg border border-slate-200 h-80 flex flex-col items-center justify-center text-white p-8">
        <svg class="w-20 h-20 text-[#4bae4f] mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        <p class="text-2xl font-black text-center">Oficinas de Proyectos</p>
        <p class="text-sm text-emerald-300 mt-2">CEAP · Centro Especializado en Administración de Proyectos</p>
        <div class="flex gap-6 mt-4 text-emerald-400">
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        </div>
      </div>
      <div class="space-y-6">
        <h3 class="text-3xl font-black text-[#021b3d]">Quiénes Somos</h3>
        <div class="w-16 h-1.5 bg-[#4bae4f] rounded-full"></div>
        <p class="text-slate-600 leading-relaxed">El <strong>Centro Especializado en Administración de Proyectos (CEAP El Salvador)</strong> nace con la visión de convertirse en un referente de excelencia académica en la formación de profesionales capaces de diseñar, gestionar, dirigir y gerenciar proyectos con altos estándares de calidad.</p>
        <p class="text-slate-600 leading-relaxed">Ofrece una alternativa de aprendizaje innovadora, práctica y orientada a resultados, basada en una filosofía creativa de "cómo hacer proyectos", respaldada por fundamentos técnicos y científicos que integran el Diseño, la Gestión y la Dirección de Proyectos como pilares esenciales para transformar ideas en resultados exitosos.</p>
        <p class="text-slate-600 leading-relaxed">Nuestra propuesta educativa va más allá de la enseñanza tradicional, al combinar conocimientos conceptuales, metodologías probadas, herramientas prácticas y experiencias aplicadas que permiten a los participantes comprender el ciclo de vida completo de los proyectos y desarrollar las competencias necesarias para liderarlos eficazmente en entornos reales.</p>
        <div class="grid grid-cols-2 gap-6 pt-4">
          <div class="border-l-4 border-[#4bae4f] pl-4"><span class="block text-3xl font-extrabold text-[#021b3d]">+15,000</span><span class="text-xs text-slate-500">Estudiantes Graduados</span></div>
          <div class="border-l-4 border-[#4bae4f] pl-4"><span class="block text-3xl font-extrabold text-[#021b3d]">98%</span><span class="text-xs text-slate-500">De Satisfacción Global</span></div>
        </div>
      </div>
    </div>
  </section>
  <section id="objetivos" class="py-16 px-6 bg-white">
    <div class="max-w-7xl mx-auto">
      <div class="text-center space-y-4 mb-12">
        <span class="text-sm font-bold text-[#4bae4f] uppercase tracking-wider">Nuestros Objetivos</span>
        <h3 class="text-3xl md:text-4xl font-black text-[#021b3d]">¿Qué buscamos lograr?</h3>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="bg-slate-50 rounded-2xl border border-slate-200 p-8 text-center hover:shadow-lg transition-all">
          <div class="w-14 h-14 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mx-auto mb-4 text-[#4bae4f]">${ic('Target','w-7 h-7')}</div>
          <h4 class="font-bold text-slate-900 mb-2">Formación Integral</h4>
          <p class="text-xs text-slate-500 leading-relaxed">Proporcionar una formación sólida, práctica y aplicable que permita afrontar con éxito los desafíos de la planificación, ejecución, control y cierre de proyectos.</p>
        </div>
        <div class="bg-slate-50 rounded-2xl border border-slate-200 p-8 text-center hover:shadow-lg transition-all">
          <div class="w-14 h-14 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mx-auto mb-4 text-[#4bae4f]">${ic('TrendingUp','w-7 h-7')}</div>
          <h4 class="font-bold text-slate-900 mb-2">Liderazgo Profesional</h4>
          <p class="text-xs text-slate-500 leading-relaxed">Desarrollar las competencias necesarias para liderar proyectos eficazmente en entornos reales de organizaciones públicas, privadas y de cooperación.</p>
        </div>
        <div class="bg-slate-50 rounded-2xl border border-slate-200 p-8 text-center hover:shadow-lg transition-all">
          <div class="w-14 h-14 rounded-full bg-[#4bae4f]/10 flex items-center justify-center mx-auto mb-4 text-[#4bae4f]">${ic('Lightbulb','w-7 h-7')}</div>
          <h4 class="font-bold text-slate-900 mb-2">Innovación y Resultados</h4>
          <p class="text-xs text-slate-500 leading-relaxed">Transformar ideas en resultados exitosos mediante metodologías probadas y herramientas prácticas del ciclo de vida completo de los proyectos.</p>
        </div>
      </div>
    </div>
  </section>


  <section id="fundador" class="py-20 px-6 bg-white">
    <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-stretch">
      <div class="space-y-6">
        <picture><source srcset="img/fundador.avif" type="image/avif"><source srcset="img/fundador.webp" type="image/webp"><img src="img/fundador.png" alt="Ernesto Linares" width="230" height="230" loading="lazy" decoding="async" class="w-48 h-48 rounded-full object-cover border-4 border-[#4bae4f] shadow-lg mx-auto md:mx-0" /></picture>
        <span class="text-sm font-bold text-[#4bae4f] uppercase tracking-wider">Nuestro Fundador</span>
        <h3 class="text-3xl font-black text-[#021b3d]">Ernesto Linares</h3>
        <div class="w-16 h-1.5 bg-[#4bae4f] rounded-full"></div>
        <p class="text-slate-600 leading-relaxed">Ingeniero Electricista con Maestría en Diseño, Gestión y Dirección de Proyectos por la Universidad Internacional Iberoamericana (UNINI) y Posgrado en Gerencia Integral de Proyectos por la Universidad Sergio Arboleda de Colombia.</p>
        <p class="text-slate-600 leading-relaxed">Cuenta con más de 27 años de experiencia profesional en la planificación, diseño, gestión, supervisión y dirección de proyectos de infraestructura y construcción. A lo largo de su trayectoria se ha desempeñado como dibujante técnico, diseñador, supervisor, administrador de contratos, director de proyectos y gerente de proyectos.</p>

        <div class="grid grid-cols-2 gap-4 pt-4">
          <div class="bg-slate-50 rounded-xl p-4 border border-slate-200 text-center"><span class="block text-2xl font-extrabold text-[#021b3d]">27+</span><span class="text-[10px] text-slate-500">Años de Experiencia en Dirección de Proyectos</span></div>
          <div class="bg-slate-50 rounded-xl p-4 border border-slate-200 text-center"><span class="block text-2xl font-extrabold text-[#021b3d]">30+</span><span class="text-[10px] text-slate-500">Años como Docente/Facilitador y Conferencista</span></div>
        </div>
      </div>
      <div class="flex flex-col">
         <picture><source srcset="img/ernesto-linares.avif" type="image/avif"><source srcset="img/ernesto-linares.webp" type="image/webp"><img src="img/ernesto-linares.png" alt="Ernesto Linares - Formación y Liderazgo" width="239" height="159" loading="lazy" decoding="async" class="w-[225px] h-48 object-contain rounded-xl shadow-lg border-4 border-[#4bae4f]" /></picture>
        <div class="bg-gradient-to-br from-[#021b3d] to-emerald-800 rounded-xl shadow-lg border border-slate-200 p-8 text-white flex-1 mt-6">
        <div class="space-y-4">
          <h4 class="font-bold text-lg text-[#4bae4f]">Formación Académica</h4>
          <ul class="space-y-3 text-sm text-slate-300">
            <li class="flex items-start gap-2"><span class="text-[#4bae4f] mt-1">${ic('CheckCircle','w-4 h-4')}</span><span>Ingeniero Electricista</span></li>
            <li class="flex items-start gap-2"><span class="text-[#4bae4f] mt-1">${ic('CheckCircle','w-4 h-4')}</span><span>Maestría en Diseño, Gestión y Dirección de Proyectos (UNINI, México)</span></li>
            <li class="flex items-start gap-2"><span class="text-[#4bae4f] mt-1">${ic('CheckCircle','w-4 h-4')}</span><span>Posgrado en Gerencia Integral de Proyectos (Univ. Sergio Arboleda, Colombia)</span></li>
            <li class="flex items-start gap-2"><span class="text-[#4bae4f] mt-1">${ic('CheckCircle','w-4 h-4')}</span><span>Estudios de Maestría en Administración de Negocios (MBA)</span></li>
          </ul>
          <h4 class="font-bold text-lg text-[#4bae4f] pt-4">Cargos y Liderazgo</h4>
          <ul class="space-y-3 text-sm text-slate-300">
            <li class="flex items-start gap-2"><span class="text-[#4bae4f] mt-1">${ic('CheckCircle','w-4 h-4')}</span><span>Director Fundador de CEAP El Salvador</span></li>
            <li class="flex items-start gap-2"><span class="text-[#4bae4f] mt-1">${ic('CheckCircle','w-4 h-4')}</span><span>Director de Linares Ingenieros</span></li>
            <li class="flex items-start gap-2"><span class="text-[#4bae4f] mt-1">${ic('CheckCircle','w-4 h-4')}</span><span>Facilitador acreditado por el ex INSAFORP</span></li>
            <li class="flex items-start gap-2"><span class="text-[#4bae4f] mt-1">${ic('CheckCircle','w-4 h-4')}</span><span>CAT. Universitario acreditado por MINEDUCIT</span></li>
          </ul>
          <h4 class="font-bold text-lg text-[#4bae4f] pt-4">Especialidad</h4>
          <p class="text-sm text-slate-300 leading-relaxed">Especialista en Diseño, Gestión, Dirección y Gerencia de Proyectos, con amplia experiencia en liderazgo de equipos multidisciplinarios, administración de portafolios de proyectos, planificación estratégica, control de proyectos y desarrollo de programas.</p>
        </div>
        </div>
      </div>
      </div>
    </div>
  </section>



  <section class="bg-[#021b3d] text-white py-16 px-6">
    <div class="max-w-4xl mx-auto text-center space-y-8">
      <div class="space-y-4">
        <span class="text-sm font-bold text-[#4bae4f] uppercase tracking-wider">Newsletter</span>
        <h3 class="text-3xl md:text-4xl font-black">Mantente Informado</h3>
        <p class="text-slate-300 max-w-xl mx-auto text-sm">Recibe noticias sobre nuevos diplomados, eventos exclusivos y recursos gratuitos directamente en tu correo.</p>
      </div>
      <form class="newsletter-form flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
        <input type="email" required placeholder="Tu correo electrónico" aria-label="Tu correo electrónico" class="input-news-email flex-1 bg-white/10 border border-slate-600 rounded-xl py-3 px-4 text-sm text-white outline-none focus:border-[#4bae4f] placeholder:text-slate-400" value="${state.newsEmail}">
        <button type="submit" class="bg-[#4bae4f] hover:bg-emerald-500 text-[#021b3d] font-bold px-6 py-3 rounded-xl text-sm transition-all whitespace-nowrap">Suscribirme</button>
      </form>
    </div>
  </section>

  <section class="relative bg-[#021b3d] text-white py-20 px-6 overflow-hidden">
    <div class="absolute inset-0 opacity-5" style="background-image:radial-gradient(#4bae4f 1px,transparent 1px);background-size:24px 24px"></div>
    <div class="max-w-4xl mx-auto text-center relative z-10 space-y-8">
      <h3 class="text-3xl md:text-5xl font-black leading-tight">¿Listo para transformar tu futuro?</h3>
      <p class="text-lg text-slate-300 max-w-2xl mx-auto">Únete a +15,000 profesionales que ya confían en CEAP para impulsar su carrera.</p>
      <div class="flex flex-wrap justify-center gap-4">
        <button class="btn-register bg-[#4bae4f] hover:bg-emerald-500 text-[#021b3d] font-bold px-8 py-4 rounded-xl transition-all text-sm shadow-lg">Inscribirme Ahora</button>
        <a href="#diplomados" class="border border-slate-500 hover:border-white text-white px-8 py-4 rounded-xl font-semibold transition-all text-sm">Ver Diplomados</a>
      </div>
    </div>
  </section>
  ${landingFooter()}
</div>`;}
function renderLogin(){
  const s=state;
  return `
<div class="flex-1 flex flex-col bg-[#021b3d] text-white">
  <div role="main" id="ceap-main" tabindex="-1" class="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center p-6 md:p-12">
    <h1 class="sr-only">Acceso al Aula Virtual de CEAP</h1>
    <div class="flex justify-between items-center mb-12">
      <button class="btn-back-landing flex items-center gap-2 text-slate-400 hover:text-white text-sm font-semibold transition-colors">${ic('ChevronLeft','w-5 h-5')} Volver al inicio</button>
      <div class="flex items-center gap-2"><div class="bg-[#4bae4f] p-1.5 rounded-lg">${ic('BookOpen','w-5 h-5 text-[#021b3d]')}</div><span class="font-bold tracking-wider text-sm">CEAP</span></div>
    </div>
    <div class="grid md:grid-cols-12 gap-12 items-center">
      <div class="md:col-span-6 space-y-8 pr-4">
        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <picture><source srcset="img/ceap-logo.webp" type="image/webp"><img src="img/ceap-logo.png" alt="Logo CEAP" width="300" height="184" loading="lazy" decoding="async" class="logo-hover w-32 h-20 rounded-xl object-contain bg-white p-1 shadow-sm"></picture>
            <div><h2 class="font-extrabold text-2xl tracking-widest text-white leading-none">CEAP</h2><p class="text-[10px] text-emerald-400 tracking-wider uppercase font-semibold">Centro Especializado en Administración de Proyectos</p></div>
          </div>
          <h3 class="text-3xl md:text-5xl font-black leading-tight pt-4">Bienvenido a <br><span class="text-[#4bae4f] font-black">CEAP Virtual</span></h3>
          <div class="w-16 h-1 bg-[#4bae4f] rounded-full"></div>
          <p class="text-sm text-slate-300 max-w-md">Aprende, desarrolla y transforma tu futuro. Porque la vida misma <span class="text-[#4bae4f] font-semibold">es un proyecto</span>.</p>
        </div>
        <div class="grid grid-cols-2 gap-6 pt-6 border-t border-slate-800">
          <div class="flex items-start gap-3"><div class="mt-1 bg-slate-800/80 p-2 rounded-lg text-emerald-400">${ic('Award','w-4 h-4')}</div><div><h5 class="font-bold text-xs text-white">Diplomados especializados</h5><p class="text-[10px] text-slate-400 mt-0.5">Adaptados a la demanda del mercado.</p></div></div>
          <div class="flex items-start gap-3"><div class="mt-1 bg-slate-800/80 p-2 rounded-lg text-emerald-400">${ic('Layers','w-4 h-4')}</div><div><h5 class="font-bold text-xs text-white">Plataforma moderna</h5><p class="text-[10px] text-slate-400 mt-0.5">Y de interfaz fácil de usar.</p></div></div>
          <div class="flex items-start gap-3"><div class="mt-1 bg-slate-800/80 p-2 rounded-lg text-emerald-400">${ic('CheckCircle','w-4 h-4')}</div><div><h5 class="font-bold text-xs text-white">Certificaciones</h5><p class="text-[10px] text-slate-400 mt-0.5">Con amplio respaldo institucional.</p></div></div>
          <div class="flex items-start gap-3"><div class="mt-1 bg-slate-800/80 p-2 rounded-lg text-emerald-400">${ic('Users','w-4 h-4')}</div><div><h5 class="font-bold text-xs text-white">Docentes expertos</h5><p class="text-[10px] text-slate-400 mt-0.5">Líderes activos en la industria.</p></div></div>
        </div>
        <p class="text-[10px] text-slate-500 pt-8">© 2026 CEAP - Centro Especializado en Administración de Proyectos. Todos los derechos reservados.</p>
      </div>
      <div class="md:col-span-6 flex justify-center">
        <div class="bg-white text-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl max-w-md w-full border border-slate-100">
          <div class="space-y-2 mb-8"><h4 class="text-2xl font-extrabold text-[#021b3d]">${s.registering?'Crear Cuenta':'Iniciar Sesión'}</h4><p class="text-xs text-slate-500">${s.registering?'Completa tus datos para matricularte en los diplomados.':'Ingresa tus credenciales para acceder a tu cuenta'}</p></div>
          <form class="login-form space-y-6">
            <div><label for="login-username" class="text-xs font-bold text-slate-700 block mb-2">Usuario o Nombre Completo</label><div class="relative"><span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">${ic('User','w-4 h-4')}</span><input type="text" required id="login-username" class="input-username w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-emerald-500 rounded-xl py-3 pl-10 pr-4 text-xs font-medium outline-none transition-all" placeholder="Ingresa tu usuario"></div></div>
            <div><label class="text-xs font-bold text-slate-700 block mb-2" for="login-password">Contraseña</label><div class="relative"><span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">${ic('Lock','w-4 h-4')}</span><input type="password" required id="login-password" class="input-password w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-emerald-500 rounded-xl py-3 pl-10 pr-10 text-xs font-medium outline-none transition-all" placeholder="Ingresa tu contraseña"><button type="button" aria-label="Mostrar contraseña" aria-pressed="false" class="btn-toggle-pw absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600">${I.Eye}</button></div></div>
            ${!s.registering?'<div class="flex justify-between items-center text-[11px]"><label class="flex items-center gap-2 cursor-pointer font-semibold text-slate-600"><input type="checkbox" class="rounded text-emerald-500 focus:ring-emerald-400 w-3.5 h-3.5"> Recordarme</label><button type="button" class="btn-forgot-password text-blue-600 hover:underline font-semibold">¿Olvidaste tu contraseña?</button></div>':''}
            <button type="submit" class="w-full bg-[#021b3d] hover:bg-[#4bae4f] hover:text-[#021b3d] text-white font-bold py-3.5 rounded-xl transition-all text-xs tracking-wider uppercase shadow-lg">${s.registering?'Registrarse e Inscribirse':'Ingresar'}</button>
          </form>
          <div class="relative my-6 flex items-center justify-center"><div class="border-t border-slate-200 w-full"></div><span class="absolute bg-white px-3 text-[10px] text-slate-400 font-bold uppercase tracking-widest">o</span></div>
          <div id="google-button-container" class="flex justify-center w-full min-h-[40px]">${typeof google==='undefined'?'<button type="button" class="btn-load-gis inline-flex items-center justify-center gap-1.5 w-full border border-slate-300 hover:border-slate-400 bg-white text-slate-700 font-bold text-xs px-4 py-3 rounded-full transition-all">'+ic('Globe','w-4 h-4')+' Continuar con Google</button>':''}</div>
          <div class="flex items-center justify-center gap-2 mt-4 text-[10px] text-emerald-600 font-semibold">${ic('Shield','w-3.5 h-3.5')} Protegido por sistemas de ciberseguridad CEAP</div>
          <div class="text-center mt-4 text-xs text-slate-500">
            ${s.registering?'<p>¿Ya tienes cuenta? <button class="btn-toggle-register text-[#4bae4f] hover:underline font-bold">Inicia Sesión</button></p>':'<p>¿No tienes una cuenta? <button class="btn-toggle-register text-[#4bae4f] hover:underline font-bold">Contáctanos / Regístrate</button></p>'}
          </div>
        </div>
      </div>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-slate-800 text-xs mt-12 text-slate-400">
      <div class="flex gap-2 items-center">${ic('HelpCircle','w-5 h-5 text-[#4bae4f]')}<div><p class="font-bold text-white">Soporte Técnico</p><p class="text-[10px]">¿Necesitas ayuda? Estamos para apoyarte.</p></div></div>
      <div class="flex gap-2 items-center">${ic('Mail','w-5 h-5 text-[#4bae4f]')}<div><p class="font-bold text-white">Correo electrónico</p><p class="text-[10px]">info@ceap.edu.sv</p></div></div>
      <div class="flex gap-2 items-center">${ic('Globe','w-5 h-5 text-[#4bae4f]')}<div><p class="font-bold text-white">Sitio Web Oficial</p><p class="text-[10px]">www.ceap.edu.sv</p></div></div>
      <div class="flex gap-2 items-center">${ic('Shield','w-5 h-5 text-[#4bae4f]')}<div><p class="font-bold text-white">Sistemas de Ciberseguridad</p><p class="text-[10px]">Autenticación segura vía Google OAuth</p></div></div>
    </div>
  </div>
</div>`;}
function renderPreferences(){
  const s=state,p=s.preferences||{};
  const areas=['MS Project para Directores de Proyecto','Formulación y Evaluación de Proyectos','Dirección de Proyectos','Gestión de Proyectos'];
  const modos=['Virtual Sincrónico','Virtual Asincrónico','Aula Virtual Interactiva','Bootcamp Virtual','Mentoría Virtual 1-a-1','Proyecto Práctico Virtual'];
  const horarios=['Mañana (8am-12pm)','Tarde (1pm-5pm)','Noche (6pm-10pm)','Flexible'];
  const niveles=['Principiante','Intermedio','Avanzado'];
  const sel=(g,v)=>p[g]===v||(!p[g]&&v===['Gestión de Proyectos','Virtual Sincrónico','Noche (6pm-10pm)','Principiante'][['area','modalidad','horario','nivel'].indexOf(g)])?'bg-[#4bae4f]/20 border-[#4bae4f] text-white':'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:bg-slate-700/60 hover:border-slate-500';
  return `
<div class="flex-1 flex bg-[#021b3d] text-white">
  <div role="main" id="ceap-main" tabindex="-1" class="max-w-2xl mx-auto w-full flex-1 flex flex-col justify-center p-6 md:p-12">
    <h1 class="sr-only">Preferencias de la cuenta de CEAP</h1>
    <div class="bg-slate-900/80 rounded-3xl p-8 md:p-10 border border-slate-800 shadow-2xl">
      <div class="flex items-center gap-3 mb-6">
        <div class="bg-[#4bae4f] p-2 rounded-xl">${ic('BookOpen','w-6 h-6 text-[#021b3d]')}</div>
        <div><h2 class="text-xl font-black tracking-wider text-white">Preferencias de Estudio</h2><p class="text-xs text-slate-400">Cuéntanos tus intereses para personalizar tu experiencia</p></div>
      </div>
      <form class="preferences-form space-y-6">
        <div><label class="text-sm font-bold text-slate-300 block mb-3">${ic('Layers','w-4 h-4 inline mr-1.5')}Área de interés principal</label>
          <div class="grid grid-cols-2 gap-2" data-group="area">${areas.map((a,i)=>`<label class="pref-option flex items-center gap-2 p-3 rounded-xl border text-xs font-medium cursor-pointer transition-all ${sel('area',a)}" data-value="${a}"><input type="radio" name="pref-area" value="${a}" ${(!p.area&&i===0)||p.area===a?'checked':''} class="sr-only"><span>${a}</span></label>`).join('')}</div>
        </div>
        <div class="grid grid-cols-3 gap-5">
          <div><label class="text-xs font-bold text-slate-400 block mb-2">Modalidad</label>
            <div class="flex flex-col gap-1.5 max-h-52 overflow-y-auto pr-1" data-group="modalidad">${modos.map(m=>`<label class="pref-option px-3 py-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${sel('modalidad',m)}" data-value="${m}"><input type="radio" name="pref-modalidad" value="${m}" ${(!p.modalidad&&m==='Virtual Sincrónico')||p.modalidad===m?'checked':''} class="sr-only">${m}</label>`).join('')}</div>
          </div>
          <div><label class="text-xs font-bold text-slate-400 block mb-2">Horario</label>
            <div class="flex flex-col gap-1.5" data-group="horario">${horarios.map(h=>`<label class="pref-option px-3 py-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${sel('horario',h)}" data-value="${h}"><input type="radio" name="pref-horario" value="${h}" ${(!p.horario&&h==='Noche (6pm-10pm)')||p.horario===h?'checked':''} class="sr-only">${h}</label>`).join('')}</div>
          </div>
          <div><label class="text-xs font-bold text-slate-400 block mb-2">Nivel</label>
            <div class="flex flex-col gap-1.5" data-group="nivel">${niveles.map(n=>`<label class="pref-option px-3 py-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${sel('nivel',n)}" data-value="${n}"><input type="radio" name="pref-nivel" value="${n}" ${(!p.nivel&&n==='Principiante')||p.nivel===n?'checked':''} class="sr-only">${n}</label>`).join('')}</div>
          </div>
        </div>
        <div class="flex justify-between items-center pt-5 border-t border-slate-800">
          <button type="button" class="btn-skip-preferences text-xs text-slate-500 hover:text-slate-300 transition-colors font-medium">Saltar por ahora</button>
          <button type="submit" class="bg-[#4bae4f] hover:bg-emerald-500 text-[#021b3d] font-bold px-7 py-3 rounded-xl transition-all text-xs tracking-wider uppercase shadow-lg">Guardar preferencias</button>
        </div>
      </form>
    </div>
    <p class="text-center text-[10px] text-slate-600 mt-6">Puedes cambiar estas preferencias cuando quieras desde tu perfil.</p>
  </div>
</div>`;}
function renderPayment(){
  const c=state.courseToPurchase,s=state;
  return `
<div role="main" id="ceap-main" tabindex="-1" class="flex-1 flex bg-slate-50 items-center justify-center p-6 md:p-12">
  <h1 class="sr-only">Inscripción y pago del diplomado</h1>
  <div class="max-w-4xl w-full bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xl grid md:grid-cols-12">
    <div class="md:col-span-5 bg-[#021b3d] text-white p-8 flex flex-col justify-between">
      <div class="space-y-6">
        <button class="btn-cancel-payment text-xs text-slate-300 hover:text-white flex items-center gap-1">${ic('ChevronLeft','w-4 h-4')} Cancelar Compra</button>
        <span class="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full">Inscripción en Línea</span>
        <div class="space-y-3"><h4 class="text-xl font-black">${c.title}</h4><p class="text-xs text-slate-300">${c.description}</p></div>
        <div class="space-y-2 border-t border-slate-800 pt-4">
          <div class="flex justify-between text-xs"><span class="text-slate-400">Duración Académica:</span><span class="font-semibold">4 Meses</span></div>
          <div class="flex justify-between text-xs"><span class="text-slate-400">Modalidad:</span><span class="font-semibold text-emerald-400">100% Virtual</span></div>
          <div class="flex justify-between text-xs"><span class="text-slate-400">Certificación:</span><span class="font-semibold">CEAP Avalada</span></div>
        </div>
      </div>
      <div class="border-t border-slate-800 pt-6 space-y-2">
        <div class="flex justify-between items-end"><span class="text-xs text-slate-400">Total a pagar:</span><span class="text-3xl font-black text-emerald-400">$${c.price}</span></div>
        <p class="text-[9px] text-slate-500 text-center">Inversión única libre de comisiones extra.</p>
      </div>
    </div>
    <div class="md:col-span-7 p-8 md:p-10 space-y-6">
      <div class="space-y-1"><h4 class="text-xl font-bold text-slate-900">Método de Pago Seguro</h4><p class="text-xs text-slate-500">Selecciona tu método de pago para continuar con la inscripción.</p></div>
      <div class="flex gap-2">
        <button class="btn-pay-method px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${s.payMethod==='card'?'bg-[#021b3d] text-white':'bg-slate-100 text-slate-600 hover:bg-slate-200'}" data-method="card">${ic('CreditCard','w-4 h-4 inline mr-1')} Tarjeta</button>
        <button class="btn-pay-method px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${s.payMethod==='transfer'?'bg-[#021b3d] text-white':'bg-slate-100 text-slate-600 hover:bg-slate-200'}" data-method="transfer">${ic('DollarSign','w-4 h-4 inline mr-1')} Transferencia</button>
        <button class="btn-pay-method px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${s.payMethod==='paypal'?'bg-[#021b3d] text-white':'bg-slate-100 text-slate-600 hover:bg-slate-200'}" data-method="paypal">${ic('Shield','w-4 h-4 inline mr-1')} PayPal</button>
      </div>
      <div class="bg-blue-50/50 border border-blue-100 p-3 rounded-xl flex items-center gap-3 text-xs text-blue-800">${ic('Shield','w-4 h-4')}<p>Entorno de demostración: no se procesan pagos reales ni se almacenan datos bancarios.</p></div>
      ${s.payMethod==='card'?`
      <div class="bg-amber-50/60 border border-amber-200 rounded-xl p-5 space-y-2">
        <p class="text-xs font-bold text-amber-900">El pago con tarjeta está deshabilitado en esta demostración.</p>
        <p class="text-xs text-amber-800 leading-relaxed">No se solicitan datos de tarjeta. Para completar una inscripción, elige <strong>Transferencia</strong> o contacta a un asesor.</p>
      </div>
      `:s.payMethod==='transfer'?`
      <div class="space-y-4">
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
          <h5 class="font-bold text-sm text-slate-900">Datos Bancarios para Transferencia</h5>
          <div class="space-y-2 text-xs">
            <div class="flex justify-between"><span class="text-slate-500">Banco:</span><span class="font-semibold">Banagrícola</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Titular:</span><span class="font-semibold">CEAP S.A. de C.V.</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Cuenta Corriente:</span><span class="font-semibold">1234-567890-0</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Monto:</span><span class="font-semibold text-[#35803a]">$${c.price}</span></div>
          </div>
        </div>
        <p class="text-xs text-slate-500">Envía tu comprobante a <strong>info@ceap.edu.sv</strong> y activaremos tu cuenta en menos de 24 horas.</p>
        <button class="btn-pay-transfer w-full bg-[#4bae4f] hover:bg-[#3d913f] text-[#021b3d] font-bold py-3.5 rounded-xl text-xs tracking-wider uppercase flex items-center justify-center gap-2">${ic('Mail','w-4 h-4')} Enviar Comprobante</button>
      </div>
      `:`
      <div class="space-y-4 text-center">
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-10 flex flex-col items-center gap-4">
          <svg class="w-16 h-16 text-[#00457C]" viewBox="0 0 24 24" fill="currentColor"><path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106z"/></svg>
          <p class="text-sm font-bold text-slate-700">Serás redirigido a PayPal para el pago seguro.</p>
          <p class="text-xs text-slate-500">Monto: <strong class="text-[#35803a]">$${c.price}</strong></p>
        </div>
        <button class="btn-pay-paypal w-full bg-[#00457C] hover:bg-[#003161] text-white font-bold py-3.5 rounded-xl text-xs tracking-wider uppercase flex items-center justify-center gap-2">${ic('Shield','w-4 h-4')} Pagar con PayPal</button>
      </div>
      `}
    </div>
  </div>
</div>`;}
function renderDashboard(){
  const s=state,u=s.user;
  return `
<div class="flex-1 flex flex-col md:flex-row min-h-screen bg-[#f3f6f9]">
  <h1 class="sr-only">Panel del estudiante — CEAP Virtual</h1>
  <aside id="dashboard-aside" class="w-full md:w-64 bg-[#021b3d] text-white flex flex-col justify-between shrink-0 ${s.menuOpen?'':'hidden md:flex'}">
    <div>
      <div class="p-6 border-b border-slate-800 flex items-center gap-3">
        <div class="bg-[#4bae4f] p-1.5 rounded-lg">${ic('BookOpen','w-5 h-5 text-[#021b3d]')}</div>
        <div><h2 class="font-extrabold text-sm tracking-wider">CEAP VIRTUAL</h2><p class="text-[8px] text-[#4bae4f] uppercase leading-none font-bold">La vida es un proyecto</p></div>
      </div>
      <nav class="p-4 space-y-1">
        ${sb('dashboard','Layers','Panel Principal')}
        ${sb('cursos','BookMarked','Mis Cursos')}
        ${sb('pagos','DollarSign','Mis Pagos')}
        ${sb('certificados','Award','Certificados')}
        ${sb('calendario','Calendar','Calendario')}
        ${sb('mensajes','MessageSquare','Mensajes')}
        ${sb('perfil','User','Mi Perfil')}
        ${sb('soporte','HelpCircle','Soporte')}
        ${sb('settings','Zap','Configuración')}
      </nav>
    </div>
    <div class="p-6 border-t border-slate-800 bg-[#01142e] text-center space-y-3">
      <h5 class="font-extrabold text-[11px] tracking-wide">CEAP</h5>
      <p class="text-[9px] text-slate-400">Formación que transforma líderes y construye el futuro.</p>
      <div class="flex justify-center gap-4 text-slate-400" aria-label="Redes sociales no disponibles en esta demo"><span class="text-xs">Fb</span><span class="text-xs">Ig</span><span class="text-xs">In</span><span class="text-xs">Yt</span></div>
      <p class="text-[10px] font-bold text-emerald-400">www.ceap.edu.sv</p>
      <button class="btn-logout w-full bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white font-bold py-2 rounded-lg text-[10px] transition-all flex items-center justify-center gap-2">${ic('LogOut','w-3 h-3')} Cerrar Sesión</button>
    </div>
  </aside>
  <main id="ceap-main" tabindex="-1" class="flex-1 flex flex-col min-h-screen overflow-x-hidden">
    <header class="bg-white border-b border-slate-200 py-3 px-6 flex justify-between items-center sticky top-0 z-30 shadow-sm">
      <div class="flex items-center gap-4 flex-1">
        <button type="button" class="btn-toggle-menu md:hidden p-1.5 rounded-lg hover:bg-slate-100 text-slate-500" aria-label="Abrir menú lateral" aria-controls="dashboard-aside" aria-expanded="${s.menuOpen?'true':'false'}">${ic('Menu','w-5 h-5')}</button>
        <h3 class="font-bold text-[#021b3d] text-base hidden md:block">CEAP VIRTUAL</h3>
        <span class="text-[10px] bg-[#4bae4f]/10 text-emerald-700 border border-[#4bae4f]/20 font-bold px-2.5 py-1 rounded-full hidden lg:block">Porque la vida misma <span class="font-extrabold">es un proyecto</span></span>
        <div class="relative ml-4 hidden sm:block">
          <span class="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-400">${ic('Search','w-3.5 h-3.5')}</span>
          <input type="text" placeholder="Buscar cursos..." aria-label="Buscar cursos" class="w-40 lg:w-56 bg-slate-50 border border-slate-200 rounded-lg py-1.5 pl-8 pr-3 text-[11px] outline-none focus:border-emerald-400 transition-all">
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" aria-label="Notificaciones" class="btn-notif p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors relative">${ic('Bell','w-4 h-4')}${s.unreadNotifs>0?`<span class="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow">${s.unreadNotifs>9?'9+':s.unreadNotifs}</span>`:'<span class="absolute top-1.5 right-1.5 bg-red-500 w-2 h-2 rounded-full"></span>'}</button>
        <button type="button" aria-label="Mensajes" class="btn-messages-tab p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors hidden sm:block" data-tab="mensajes">${ic('MessageSquare','w-4 h-4')}</button>
        <button type="button" aria-label="Mi perfil" class="sidebar-btn p-1 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors" data-tab="perfil">
          ${avatarImg(u.avatar,u.name,'w-8 h-8 rounded-full border-2 border-emerald-500/30')}
        </button>
        <div class="hidden md:block text-left pl-2 border-l border-slate-200">
          <p class="font-extrabold text-xs text-slate-900 leading-none">${u.name}</p>
          <p class="text-[9px] text-slate-500 mt-0.5 uppercase tracking-wide font-semibold">----</p>
        </div>
      </div>
    </header>
    <div class="p-6 md:p-8 flex-1 space-y-8">
      ${s.tab==='dashboard'?renderDashTab():''}
      ${s.tab==='cursos'?renderCursosTab():''}
      ${s.tab==='pagos'?renderPagosTab():''}
      ${s.tab==='certificados'?renderCertificadosTab():''}
      ${s.tab==='calendario'?renderCalendarioTab():''}
      ${s.tab==='mensajes'?renderMensajesTab():''}
      ${s.tab==='perfil'?renderPerfilTab():''}
      ${s.tab==='soporte'?renderSoporteTab():''}
      ${s.tab==='settings'?renderSettingsTab():''}
    </div>
  </main>
</div>`;}
function sb(t,icn,lb){const a=state.tab===t;return `<button class="sidebar-btn flex items-center justify-between w-full px-4 py-3 rounded-lg text-xs font-bold transition-all ${a?'bg-[#4bae4f] text-[#021b3d]':'text-slate-300 hover:bg-slate-800'}" data-tab="${t}"${a?' aria-current="page"':''}><div class="flex items-center gap-3">${ic(icn,'w-4 h-4')}<span>${lb}</span></div>${a?ic('ChevronRight','w-3.5 h-3.5'):''}</button>`;}
function renderDashTab(){
  const s=state;
  const ac=s.courses.filter(c=>c.progress>0&&c.progress<100);
  const cc=s.courses.filter(c=>c.progress===100).length;
  const tm=s.courses.reduce((s,c)=>s+c.modules.length,0);
  const cm=s.courses.reduce((s,c)=>s+c.modules.filter(m=>m.completed).length,0);
  const tp=Math.round(cm/tm*100)||0;
  const slide=SLIDES[s.slideIdx];
  const sp=slide.title.split(slide.highlight);
  const nextLvl=s.level*100;
  const pct=Math.min(100,Math.round(s.xp/nextLvl*100));
  return `
<div class="space-y-8 animate-fade-up">
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div class="bg-gradient-to-br from-[#021b3d] to-[#0a3a6e] text-white rounded-2xl p-6 shadow-lg lg:col-span-2 relative overflow-hidden">
      <div class="absolute top-0 right-0 w-32 h-32 bg-[#4bae4f]/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div class="relative z-10 flex items-center gap-4">
        ${avatarImg(s.user.avatar,s.user.name,'w-16 h-16 rounded-full border-2 border-emerald-400/50 shadow-lg')}
        <div class="space-y-1">
          <p class="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">Bienvenido de vuelta</p>
          <h3 class="text-2xl font-black">${s.user.name}</h3>
          <div class="flex items-center gap-3 text-xs text-slate-300">
            <span class="flex items-center gap-1">${ic('BookOpen','w-3.5 h-3.5 text-sky-400')} ${ac.length} en curso</span>
            <span class="flex items-center gap-1">${ic('Award','w-3.5 h-3.5 text-emerald-400')} ${cc} certificados</span>
          </div>
        </div>
      </div>
      <div class="mt-4 space-y-1.5 relative z-10">
        <div class="flex justify-between text-[11px]"><span class="font-semibold text-emerald-200">Progreso ${pct}%</span><span class="font-bold text-white">${ac.length?ac.map(c=>c.title).join(' · '):'Aún no inicias cursos'}</span></div>
        <div class="w-full bg-white/20 rounded-full h-2 overflow-hidden"><div class="bg-gradient-to-r from-emerald-400 to-[#4bae4f] h-full rounded-full transition-all" style="width:${pct}%"></div></div>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-3">
      <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col items-center justify-center text-center">
        <div class="w-10 h-10 rounded-xl bg-emerald-50 text-[#4bae4f] flex items-center justify-center mb-2">${ic('BookMarked','w-5 h-5')}</div>
        <p class="text-lg font-black text-[#021b3d]">${ac.length}</p>
        <p class="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Activos</p>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col items-center justify-center text-center">
        <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-2">${ic('CheckCircle','w-5 h-5')}</div>
        <p class="text-lg font-black text-[#021b3d]">${cc}</p>
        <p class="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Completados</p>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col items-center justify-center text-center">
        <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-2">${ic('BarChart2','w-5 h-5')}</div>
        <p class="text-lg font-black text-[#021b3d]">${cm}/${tm}</p>
        <p class="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Módulos</p>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col items-center justify-center text-center">
        <div class="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-2">${ic('Award','w-5 h-5')}</div>
        <p class="text-lg font-black text-[#021b3d]">${cc}</p>
        <p class="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Certificados</p>
      </div>
    </div>
  </div>

  <div class="grid lg:grid-cols-12 gap-8 items-start">
  <div class="lg:col-span-8 space-y-8">
    <div class="relative rounded-2xl overflow-hidden h-64 shadow-lg text-white">
      <img id="slide-img" src="${slide.image}" alt="" width="1200" height="800" decoding="async" fetchpriority="high" class="absolute inset-0 w-full h-full object-cover">
      <div class="absolute inset-0 bg-gradient-to-r from-[#021b3d]/90 via-[#021b3d]/70 to-transparent"></div>
      <div class="absolute inset-0 p-8 flex flex-col justify-between z-10">
        <div class="max-w-md space-y-3">
          <h4 id="slide-title" class="text-2xl md:text-3xl font-black leading-tight">${sp[0]}<span class="text-[#4bae4f]">${slide.highlight}</span>${sp[1]||''}</h4>
          <p id="slide-desc" class="text-xs text-slate-300 leading-relaxed">${slide.desc}</p>
        </div>
        <button class="bg-[#4bae4f] hover:bg-emerald-500 text-[#021b3d] text-xs font-bold px-5 py-2.5 rounded-lg w-fit transition-all flex items-center gap-2">Ver Diplomados ${ic('ChevronRight','w-4 h-4')}</button>
      </div>
      <div class="absolute bottom-6 right-6 flex gap-2 z-10">${SLIDES.map((_,i)=>`<button class="slide-dot w-2 h-2 rounded-full transition-all ${s.slideIdx===i?'bg-[#4bae4f] w-5':'bg-white/40'}" data-slide="${i}"></button>`).join('')}</div>
    </div>
    <div class="space-y-4">
      <div class="flex justify-between items-center"><h4 class="font-black text-lg text-[#021b3d]">Mis Cursos Activos</h4><button class="sidebar-btn text-xs font-bold text-[#4bae4f] hover:underline" data-tab="cursos">Ver todos</button></div>
      <div class="grid md:grid-cols-3 gap-6">
        ${ac.map(c=>`
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between animate-scale-in">
            <div class="relative h-32"><img src="${c.image}" alt="" width="600" height="400" loading="lazy" decoding="async" class="w-full h-full object-cover"><span class="absolute top-3 right-3 bg-emerald-500 text-[#021b3d] text-[9px] font-black px-2 py-0.5 rounded-full shadow">${c.progress}%</span></div>
            <div class="p-4 space-y-3">
              <span class="text-[10px] text-slate-400 uppercase font-bold">Diplomado en</span>
              <h5 class="font-extrabold text-sm text-slate-900 leading-snug line-clamp-2">${c.title}</h5>
              <div class="space-y-1"><div class="flex justify-between text-[10px] text-slate-500 font-bold"><span>Progreso</span><span>${c.progress}%</span></div><div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden"><div class="bg-[#4bae4f] h-full animate-progress" style="width:${c.progress}%"></div></div></div>
              <p class="text-[10px] text-slate-400">Fecha límite: ${c.dueDate}</p>
            </div>
            <div class="p-4 pt-0"><button class="btn-open-viewer w-full bg-[#021b3d] hover:bg-[#4bae4f] hover:text-[#021b3d] text-white text-xs font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-1 shadow-md" data-id="${c.id}">Continuar ${ic('ChevronRight','w-4 h-4')}</button></div>
          </div>
        `).join('')}
        ${ac.length===0?'<p class="text-sm text-slate-400 col-span-3 text-center py-8">Aún no tienes cursos activos. Inscríbete en un diplomado para comenzar.</p>':''}
      </div>
    </div>
  </div>
  <div class="lg:col-span-4 space-y-8">
    <div class="rounded-2xl overflow-hidden shadow-md bg-gradient-to-br from-emerald-600 to-green-700 text-white p-6 relative animate-pulse-glow">
      <div class="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
      <div class="relative space-y-6">
        <div class="space-y-1"><span class="text-[10px] uppercase font-bold tracking-widest text-slate-100">¡Bienvenido/a!</span><h4 class="text-2xl font-black">${s.user.name}</h4><p class="text-xs text-emerald-100">Estudiante Activo</p></div>
        <div class="border-t border-white/20 pt-4 space-y-1.5"><span class="text-[9px] uppercase text-emerald-200 font-semibold">Programa actual:</span><p class="text-xs font-bold leading-snug">----</p></div>
        <button class="sidebar-btn w-full bg-white text-[#021b3d] font-bold py-2.5 rounded-xl text-xs hover:bg-[#021b3d] hover:text-white transition-all shadow-md" data-tab="perfil">Ver Mi Perfil</button>
      </div>
    </div>
    <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
      <h4 class="font-black text-sm text-[#021b3d]">Mi Progreso General</h4>
      <div class="flex items-center justify-between gap-4">
        <div class="relative w-28 h-28 shrink-0">
          <svg class="w-full h-full" viewBox="0 0 36 36"><path class="text-slate-100" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/><path class="text-emerald-500" stroke-dasharray="${tp},100" stroke-width="3.5" stroke-linecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/></svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center text-center"><span class="text-lg font-black text-[#021b3d] leading-none">${tp}%</span><span class="text-[8px] text-slate-400 uppercase mt-0.5 font-bold">Completado</span></div>
        </div>
        <div class="space-y-2 w-full text-xs">
          <div class="flex items-center gap-2 justify-between"><div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span><span class="text-slate-500 font-semibold">Completados</span></div><span class="font-extrabold text-[#021b3d]">${cm}</span></div>
          <div class="flex items-center gap-2 justify-between"><div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-blue-500"></span><span class="text-slate-500 font-semibold">En progreso</span></div><span class="font-extrabold text-[#021b3d]">${ac.length+cc}</span></div>
          <div class="flex items-center gap-2 justify-between"><div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span><span class="text-slate-500 font-semibold">Pendientes</span></div><span class="font-extrabold text-[#021b3d]">${s.courses.length-ac.length-cc}</span></div>
        </div>
      </div>
    </div>
    <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
      <div class="flex justify-between items-center border-b border-slate-100 pb-3"><h4 class="font-black text-sm text-[#021b3d]">Próximos Eventos</h4><button class="sidebar-btn text-[10px] font-bold text-[#4bae4f] hover:underline" data-tab="calendario">Ver calendario</button></div>
      <div class="space-y-4">
        ${EVENTS.map(e=>`
      <div class="flex items-center gap-4 ml-8">
            <div class="${e.color} p-2.5 rounded-xl text-center w-14 shrink-0 shadow-sm border">
              <span class="block text-sm font-black leading-none">${e.date}</span><span class="text-[9px] uppercase font-bold mt-0.5 block">JUN</span>
            </div>
            <div class="space-y-0.5"><h5 class="font-extrabold text-xs text-slate-900">${e.name}</h5><p class="text-[10px] text-slate-500">${e.type==='class'?'Clase':e.type==='webinar'?'Webinar':e.type==='assignment'?'Tarea':'Examen'}</p></div>
          </div>
        `).join('')}
      </div>
      <button class="sidebar-btn w-full bg-slate-50 hover:bg-slate-100 text-[#021b3d] border border-slate-200 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm" data-tab="calendario">Ver Calendario Completo</button>
    </div>
    <div class="bg-[#021b3d] text-white p-5 rounded-2xl space-y-4 shadow-lg">
      <div class="flex gap-3 items-start"><div class="bg-slate-800 p-2 rounded-xl text-[#4bae4f]">${ic('HelpCircle','w-5 h-5')}</div><div class="space-y-1"><h5 class="font-extrabold text-xs">¿Necesitas ayuda?</h5><p class="text-[10px] text-slate-300 leading-snug">Nuestro equipo está listo para apoyarte.</p></div></div>
      <button class="sidebar-btn w-full bg-[#4bae4f] hover:bg-emerald-500 text-[#021b3d] font-bold py-2.5 rounded-xl text-xs transition-all shadow-md" data-tab="soporte">Contactar Soporte</button>
    </div>
  </div>
</div>
</div>`;}
function renderCursosTab(){
  return `
<div class="space-y-6 animate-fade-up">
  <div class="space-y-2"><h3 class="text-2xl font-black text-[#021b3d]">Mis Cursos Académicos</h3><p class="text-xs text-slate-500">Administra tus diplomados vigentes, su avance, y explora nuevos diplomados para inscribirte.</p></div>
  <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
    ${state.courses.map(c=>{
      const u=c.progress>0;
      return `
        <div class="bg-white rounded-2xl border ${u?'border-slate-200':'border-slate-300 border-dashed opacity-80'} overflow-hidden shadow-sm flex flex-col justify-between">
          <div class="relative h-44">
            <img src="${c.image}" alt="" width="600" height="400" loading="lazy" decoding="async" class="w-full h-full object-cover">
            <span class="absolute top-4 left-4 bg-emerald-500 text-[#021b3d] text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">${c.category}</span>
            ${!u?'<div class="absolute inset-0 bg-[#021b3d]/60 backdrop-blur-sm flex flex-col items-center justify-center text-white">'+ic('Lock','w-8 h-8 mb-2 text-[#4bae4f]')+'<span class="text-xs font-bold">Por Adquirir</span></div>':''}
          </div>
          <div class="p-6 space-y-4">
            <h4 class="font-extrabold text-base text-slate-900 leading-snug">${c.title}</h4>
            <p class="text-xs text-slate-500 line-clamp-2">${c.description}</p>
            ${u?'<div class="space-y-2"><div class="flex justify-between text-[11px] font-bold text-slate-700"><span>Progreso</span><span>'+c.progress+'%</span></div><div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden"><div class="bg-[#4bae4f] h-full" style="width:'+c.progress+'%"></div></div></div>':'<div class="bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex justify-between items-center"><span class="text-xs font-black text-[#021b3d]">$'+c.price+'</span><span class="text-[10px] text-[#4bae4f] font-bold">Inversión Única</span></div>'}
          </div>
          <div class="p-6 pt-0 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
            ${u?'<button class="btn-open-viewer w-full bg-[#021b3d] hover:bg-[#4bae4f] hover:text-[#021b3d] text-white font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-1" data-id="'+c.id+'">Ingresar al Aula '+ic('ChevronRight','w-4 h-4')+'</button>':'<button class="btn-purchase w-full bg-[#4bae4f] hover:bg-[#3d913f] text-[#021b3d] font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-1" data-id="'+c.id+'">Pagar e Inscribirme '+ic('CreditCard','w-4 h-4')+'</button>'}
          </div>
        </div>`;
    }).join('')}
  </div>
</div>`;}

function renderPagosTab(){
  const s=state;
  const purchased=s.courses.filter(c=>c.progress>0);
  return `
<div class="space-y-6">
  <div class="space-y-2"><h3 class="text-2xl font-black text-[#021b3d]">Mis Pagos</h3><p class="text-xs text-slate-500">Historial de transacciones y métodos de pago registrados.</p></div>
  <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
    <h4 class="font-black text-sm text-[#021b3d]">Cursos Adquiridos</h4>
    <div class="space-y-3">
      ${purchased.map(c=>`
        <div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
          <div class="flex items-center gap-3"><div class="w-10 h-10 rounded-lg bg-[#4bae4f]/10 flex items-center justify-center text-[#4bae4f]">${ic('BookMarked','w-5 h-5')}</div><div><h5 class="font-bold text-xs text-slate-900">${c.title}</h5><p class="text-[10px] text-slate-400">Pagado • ${c.progress}% completado</p></div></div>
          <span class="text-xs font-black text-[#021b3d]">$${c.price}</span>
        </div>
      `).join('')}
      ${purchased.length===0?'<p class="text-xs text-slate-400 text-center py-4">Aún no has adquirido ningún curso.</p>':''}
    </div>
  </div>
  <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
    <h4 class="font-black text-sm text-[#021b3d]">Métodos de Pago Guardados</h4>
    <div class="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
      <div class="w-12 h-8 bg-blue-100 rounded flex items-center justify-center text-blue-600 font-black text-xs">VC</div>
      <div><p class="font-bold text-xs text-slate-900">Visa •••• 9010</p><p class="text-[10px] text-slate-400">Vence 12/27</p></div>
      <span class="ml-auto bg-emerald-100 text-emerald-700 text-[9px] font-bold px-2 py-0.5 rounded-full">Predeterminada</span>
    </div>
    <button class="w-full bg-slate-50 hover:bg-slate-100 border border-dashed border-slate-300 text-slate-500 font-bold py-3 rounded-xl text-xs transition-all">+ Agregar Nueva Tarjeta</button>
  </div>
</div>`;}

function renderCertificadosTab(){
  return `
<div class="space-y-8">
  <div class="space-y-2"><h3 class="text-2xl font-black text-[#021b3d]">Certificados y Logros</h3><p class="text-xs text-slate-500">Descarga tus diplomas oficiales y revisa tus insignias de logro.</p></div>
  <div class="grid md:grid-cols-3 gap-6">
    ${CERTIFICATES.map(c=>`
      <div class="bg-gradient-to-br ${c.color} rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between min-h-[200px]">
        <div class="space-y-2">
          <div class="flex justify-between items-start"><span class="text-[9px] uppercase font-bold opacity-80">${c.type}</span>${ic('Award','w-8 h-8 opacity-80')}</div>
          <h4 class="font-black text-lg leading-snug">${c.name}</h4>
          <p class="text-xs opacity-80">Otorgado: ${c.date}</p>
        </div>
        <button class="btn-download-cert mt-4 bg-white/20 hover:bg-white/30 text-white font-bold py-2 rounded-xl text-xs transition-all flex items-center justify-center gap-2">${ic('Download','w-4 h-4')} Descargar PDF</button>
      </div>
    `).join('')}
  </div>
  <div class="space-y-4">
    <h4 class="font-black text-lg text-[#021b3d]">Insignias y Logros</h4>
    <div class="grid grid-cols-3 md:grid-cols-6 gap-4">
      ${BADGES.map(b=>`
        <div class="bg-white border border-slate-200 rounded-2xl p-4 text-center shadow-sm ${b.earned?'':'opacity-40'}">
          <div class="w-12 h-12 mx-auto rounded-full ${b.earned?'bg-[#4bae4f]/10 text-[#4bae4f]':'bg-slate-100 text-slate-300'} flex items-center justify-center mb-2">${ic(b.earned?'Star':'Lock','w-6 h-6')}</div>
          <h5 class="font-extrabold text-[10px] text-slate-900">${b.name}</h5>
          <p class="text-[8px] text-slate-400 mt-1">${b.desc}</p>
        </div>
      `).join('')}
    </div>
  </div>
</div>`;}
function renderCalendarioTab(){
  const s=state,month=s.calendarMonth,year=s.calendarYear;
  const firstDay=new Date(year,month,1).getDay();
  const daysInMonth=new Date(year,month+1,0).getDate();
  let cells='',day=1;
  for(let i=0;i<42;i++){
    if(i<firstDay||day>daysInMonth){cells+='<div class="p-2 text-center text-[10px] text-slate-300"></div>';}
    else{
      const ev=EVENTS.filter(e=>e.date===day);
      cells+=`<div class="p-2 text-center rounded-lg text-xs font-semibold ${ev.length?'bg-[#4bae4f]/10 text-[#021b3d]':'text-slate-600 hover:bg-slate-100'} transition-colors">${day}${ev.length?`<div class="flex justify-center gap-0.5 mt-0.5">${ev.map(e=>`<span class="w-1.5 h-1.5 rounded-full ${e.color.split(' ')[0]}"></span>`).join('')}</div>`:''}</div>`;
      day++;
    }
  }
  return `
<div class="space-y-6">
  <div class="flex items-center justify-between">
    <div class="space-y-1"><h3 class="text-2xl font-black text-[#021b3d]">Calendario Escolar</h3><p class="text-xs text-slate-500">${MONTHS[month]} ${year}</p></div>
    <div class="flex gap-2">
      <button class="btn-cal-prev bg-white border border-slate-200 hover:bg-slate-50 p-2 rounded-lg text-xs transition-all">${ic('ChevronLeft','w-4 h-4')}</button>
      <button class="btn-cal-next bg-white border border-slate-200 hover:bg-slate-50 p-2 rounded-lg text-xs transition-all">${ic('ChevronRight','w-4 h-4')}</button>
    </div>
  </div>
  <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
    <div class="grid grid-cols-7 bg-slate-50 border-b border-slate-200">${DAYS.map(d=>`<div class="p-3 text-center text-[10px] font-black uppercase text-slate-500 tracking-wider">${d}</div>`).join('')}</div>
    <div class="grid grid-cols-7">${cells}</div>
  </div>
  <div class="space-y-3">
    <h4 class="font-black text-sm text-[#021b3d]">Eventos del Mes</h4>
    <div class="space-y-2">
      ${EVENTS.map(e=>`
        <div class="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
          <div class="${e.color} p-2.5 rounded-xl text-center w-14 shrink-0 shadow-sm border"><span class="block text-sm font-black leading-none">${e.date}</span><span class="text-[9px] uppercase font-bold mt-0.5 block">JUN</span></div>
          <div class="flex-1"><h5 class="font-extrabold text-xs text-slate-900">${e.name}</h5><p class="text-[10px] text-slate-500">${e.type==='class'?'Clase en vivo':e.type==='webinar'?'Webinar':e.type==='assignment'?'Entrega de tarea':'Examen'}</p></div>
          <span class="text-[9px] font-bold px-2.5 py-1 rounded-full ${e.color}">${e.type}</span>
        </div>
      `).join('')}
    </div>
  </div>
</div>`;}

function renderMensajesTab(){
  return `
<div class="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden grid md:grid-cols-12 min-h-[500px]">
  <div class="md:col-span-4 border-r border-slate-200 p-6 space-y-6">
    <h4 class="font-black text-lg text-[#021b3d]">Bandeja de Entrada</h4>
    <div class="space-y-3">
      <div class="bg-slate-50 border border-[#4bae4f]/30 p-3 rounded-2xl flex items-center gap-3 cursor-pointer">
        <img src="img/photos/photo-1573496359142-b8d87734a5a2.webp" alt="" width="120" height="120" loading="lazy" decoding="async" class="w-10 h-10 rounded-full object-cover">
        <div class="space-y-0.5 text-left"><h5 class="font-extrabold text-xs text-slate-900">Dra. Claudia de Alvarenga</h5><p class="text-[10px] text-slate-400 truncate max-w-[150px]">Revisé tu cronograma y tiene...</p></div>
      </div>
      <div class="hover:bg-slate-50 p-3 rounded-2xl flex items-center gap-3 cursor-pointer transition-colors">
        <img src="img/photos/photo-1519085360753-af0119f7cbe7.webp" alt="" width="120" height="120" loading="lazy" decoding="async" class="w-10 h-10 rounded-full object-cover">
        <div class="space-y-0.5 text-left"><h5 class="font-extrabold text-xs text-slate-900">Soporte Técnico CEAP</h5><p class="text-[10px] text-slate-400 truncate max-w-[150px]">Tu ticket #3021 ya fue cerrado...</p></div>
      </div>
      <div class="hover:bg-slate-50 p-3 rounded-2xl flex items-center gap-3 cursor-pointer transition-colors">
        <img src="img/photos/photo-1560250097-0b93528c311a.webp" alt="" width="120" height="120" loading="lazy" decoding="async" class="w-10 h-10 rounded-full object-cover">
        <div class="space-y-0.5 text-left"><h5 class="font-extrabold text-xs text-slate-900">Coordinación Académica</h5><p class="text-[10px] text-slate-400 truncate max-w-[150px]">Recordatorio: examen parcial módulo 2...</p></div>
      </div>
    </div>
  </div>
  <div class="md:col-span-8 p-6 flex flex-col justify-between">
    <div class="border-b border-slate-100 pb-4 flex items-center gap-3">
      <img src="img/photos/photo-1573496359142-b8d87734a5a2.webp" alt="" width="120" height="120" loading="lazy" decoding="async" class="w-10 h-10 rounded-full object-cover">
      <div><h5 class="font-extrabold text-sm text-slate-900">Dra. Claudia de Alvarenga</h5><p class="text-[10px] text-emerald-600 font-bold">Docente Titular - Gestión de Proyectos</p></div>
    </div>
    <div class="flex-1 py-6 space-y-4 overflow-y-auto">
      <div class="flex justify-end"><div class="bg-[#021b3d] text-white p-3 rounded-2xl rounded-tr-none max-w-md text-xs leading-relaxed">Estimada docente, le adjunto el avance del cronograma con la ruta crítica calculada según el estándar de la guía de PMBOK. Quedo atento a sus observaciones.</div></div>
      <div class="flex justify-start"><div class="bg-slate-100 text-slate-800 p-3 rounded-2xl rounded-tl-none max-w-md text-xs leading-relaxed">¡Hola Carlos! Excelente trabajo en el cálculo de la holgura total. Te recomiendo revisar las dependencias del módulo de adquisiciones para asegurar el margen óptimo. Sigue así.</div></div>
    </div>
    <div class="border-t border-slate-100 pt-4 flex gap-2">
      <input type="text" aria-label="Escribe tu mensaje académico" placeholder="Escribe tu mensaje académico..." class="w-full bg-slate-50 border border-slate-200 py-3 px-4 rounded-xl text-xs outline-none focus:border-[#4bae4f]">
      <button class="bg-[#021b3d] hover:bg-[#4bae4f] hover:text-[#021b3d] text-white font-bold px-5 rounded-xl text-xs transition-all">Enviar</button>
    </div>
  </div>
</div>`;}
function renderPerfilTab(){
  const u=state.user;
  return `
<div class="max-w-4xl mx-auto space-y-6">
  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
    <div class="bg-gradient-to-r from-[#021b3d] to-emerald-800 p-8 text-white text-center">
      ${avatarImg(u.avatar,u.name,'w-24 h-24 rounded-full mx-auto border-4 border-white/30 shadow-lg mb-4')}
      <h2 class="text-2xl font-black">${u.name}</h2>
      <p class="text-sm text-emerald-300">----</p>
      <p class="text-[10px] text-slate-400 mt-1">${u.email}</p>
    </div>
    <div class="p-8 space-y-8">
      <div class="grid md:grid-cols-2 gap-6">
        <div class="space-y-2"><label class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Nombre Completo</label><p class="font-bold text-slate-900">${u.name}</p></div>
        <div class="space-y-2"><label class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Correo Electrónico</label><p class="font-bold text-slate-900">${u.email}</p></div>
        <div class="space-y-2"><label class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Teléfono</label><p class="font-bold text-slate-900">${u.phone||'+503 7000-1234'}</p></div>
        <div class="space-y-2"><label class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Programa Actual</label><p class="font-bold text-slate-900">----</p></div>
        <div class="space-y-2"><label class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Miembro Desde</label><p class="font-bold text-slate-900">Enero 2026</p></div>
        <div class="space-y-2"><label class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Idioma</label><p class="font-bold text-slate-900">Español</p></div>
      </div>
      <div class="border-t border-slate-200 pt-6">
        <h4 class="font-black text-sm text-[#021b3d] mb-4">Preferencias de Notificación</h4>
        <div class="space-y-3">
          <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked class="rounded text-emerald-500 focus:ring-emerald-400 w-4 h-4"><span class="text-xs font-semibold text-slate-700">Notificaciones de clases en vivo</span></label>
          <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked class="rounded text-emerald-500 focus:ring-emerald-400 w-4 h-4"><span class="text-xs font-semibold text-slate-700">Recordatorios de tareas y exámenes</span></label>
          <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" class="rounded text-emerald-500 focus:ring-emerald-400 w-4 h-4"><span class="text-xs font-semibold text-slate-700">Ofertas de nuevos diplomados</span></label>
        </div>
      </div>
      <button class="btn-edit-profile w-full bg-[#021b3d] hover:bg-[#4bae4f] hover:text-[#021b3d] text-white font-bold py-3 rounded-xl text-xs tracking-wider uppercase transition-all shadow-md">Editar Perfil</button>
    </div>
  </div>
</div>`;}
function renderProfile(){
  const u=state.user||{};
  return `
<div role="main" id="ceap-main" tabindex="-1" class="min-h-screen bg-gradient-to-br from-slate-50 to-[#e8f5e9] flex items-center justify-center p-6">
  <h1 class="sr-only">Mi perfil de estudiante</h1>
  <div class="w-full max-w-2xl bg-white rounded-3xl shadow-2xl shadow-slate-200/50 overflow-hidden">
    <div class="bg-gradient-to-r from-[#021b3d] to-[#0a3a6e] p-8 text-center relative">
      ${avatarImg(u.avatar,u.name,'w-24 h-24 mx-auto rounded-full border-4 border-white/50 shadow-lg mb-4')}
      <h2 class="text-2xl font-black text-white">${u.name||'Usuario'}</h2>
      <p class="text-sm text-white/70 mt-1">${u.email||'correo@ejemplo.com'}</p>
      <button type="button" aria-label="Volver al panel" class="btn-to-dashboard absolute top-4 left-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-xl transition-all">${ic('ArrowLeft','w-5 h-5')}</button>
    </div>
    <div class="p-8 space-y-6">
      <div class="grid md:grid-cols-2 gap-4">
        <div class="space-y-1.5">
          <label for="profile-name" class="text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre completo</label>
          <input id="profile-name" class="input-edit-name w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#4bae4f] focus:ring-2 focus:ring-[#4bae4f]/20 text-sm font-semibold text-slate-800 outline-none transition-all" value="${u.name||''}">
        </div>
        <div class="space-y-1.5">
          <label class="text-xs font-bold text-slate-500 uppercase tracking-wider" for="profile-email">Correo electrónico</label>
          <input id="profile-email" class="input-edit-email w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#4bae4f] focus:ring-2 focus:ring-[#4bae4f]/20 text-sm font-semibold text-slate-800 outline-none transition-all" value="${u.email||''}">
        </div>
        <div class="space-y-1.5">
          <label class="text-xs font-bold text-slate-500 uppercase tracking-wider" for="profile-phone">Teléfono</label>
          <input id="profile-phone" class="input-edit-phone w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#4bae4f] focus:ring-2 focus:ring-[#4bae4f]/20 text-sm font-semibold text-slate-800 outline-none transition-all" value="${u.phone||''}">
        </div>
        <div class="space-y-1.5">
          <label for="profile-program" class="text-xs font-bold text-slate-500 uppercase tracking-wider">Programa actual</label>
          <input id="profile-program" class="input-edit-program w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#4bae4f] focus:ring-2 focus:ring-[#4bae4f]/20 text-sm font-semibold text-slate-800 outline-none transition-all" value="----">
        </div>
      </div>
      <div class="border-t border-slate-100 pt-6">
        <span class="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">Foto de Perfil</span>
      <div class="flex items-center gap-4 ml-auto">
          <div class="avatar-preview">${avatarImg(u.avatar,u.name,'w-16 h-16 rounded-full border-2 border-slate-300 shadow-sm')}</div>
          <label for="profile-avatar" class="cursor-pointer bg-white border border-slate-200 hover:border-[#4bae4f] hover:bg-[#4bae4f]/5 text-slate-600 hover:text-[#4bae4f] font-semibold text-xs px-4 py-2.5 rounded-xl transition-all">${ic('Upload','w-3.5 h-3.5 inline mr-1')} Subir foto<input type="file" accept="image/*" id="profile-avatar" class="input-avatar sr-only"></label>
          <span class="text-[10px] text-slate-400">PNG, JPG. Máx 2MB.</span>
        </div>
      </div>
      <div class="flex gap-3 pt-4 border-t border-slate-100">
        <button class="btn-save-profile flex-1 py-3.5 bg-gradient-to-r from-[#4bae4f] to-[#3a9a3e] hover:from-[#3a9a3e] hover:to-[#2d8a31] text-[#021b3d] font-black text-sm rounded-xl shadow-lg shadow-[#4bae4f]/25 transition-all">Guardar cambios</button>
        <button class="btn-cancel-profile py-3.5 px-6 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-sm rounded-xl transition-all">Cancelar</button>
      </div>
    </div>
  </div>
</div>`;}
function renderSettingsTab(){
  const s=state,st=s.settings;
  return `
<div class="max-w-3xl mx-auto space-y-6 animate-fade-up">
  <div class="space-y-2"><h3 class="text-2xl font-black text-[#021b3d]">Configuración</h3><p class="text-xs text-slate-500">Personaliza tu experiencia en CEAP Virtual.</p></div>
  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
    <div class="p-8 space-y-8">
      <div class="space-y-4">
        <h4 class="font-black text-sm text-[#021b3d] flex items-center gap-2">${ic('Bell','w-4 h-4 text-[#4bae4f]')} Notificaciones</h4>
        <label class="flex items-center justify-between p-4 bg-slate-50 rounded-xl cursor-pointer"><div><p class="text-xs font-bold text-slate-700">Notificaciones por correo</p><p class="text-[10px] text-slate-400">Recibe novedades y recordatorios en tu correo</p></div><input type="checkbox" class="input-setting-email toggle accent-[#4bae4f] w-5 h-5 rounded" ${st.emailNotifs?'checked':''}></label>
        <label class="flex items-center justify-between p-4 bg-slate-50 rounded-xl cursor-pointer"><div><p class="text-xs font-bold text-slate-700">Notificaciones en escritorio</p><p class="text-[10px] text-slate-400">Muestra notificaciones en tiempo real</p></div><input type="checkbox" class="input-setting-desktop toggle accent-[#4bae4f] w-5 h-5 rounded" ${st.desktopNotifs?'checked':''}></label>
      </div>
      <div class="border-t border-slate-200 pt-6 space-y-4">
        <h4 class="font-black text-sm text-[#021b3d] flex items-center gap-2">${ic('HelpCircle','w-4 h-4 text-blue-500')} Acerca de</h4>
        <p class="text-xs text-slate-500">CEAP Virtual v2.0 — Plataforma educativa especializada en administración de proyectos.</p>
        <p class="text-xs text-slate-400">© 2026 CEAP - Centro Especializado en Administración de Proyectos.</p>
      </div>
    </div>
  </div>
</div>`;}
function renderSoporteTab(){
  const s=state;
  return `
<div class="max-w-3xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
  <div class="text-center space-y-2"><h3 class="text-2xl font-black text-[#021b3d]">Centro de Soporte Técnico</h3><p class="text-xs text-slate-500">¿Tienes problemas técnicos con el reproductor de clases, pagos o acceso? Escríbenos.</p></div>
  <form class="support-form space-y-4">
    <div><label for="support-name" class="text-xs font-bold text-slate-700 block mb-1">Nombre Completo</label><input id="support-name" type="text" readonly value="${s.user.name}" class="w-full bg-slate-100 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs outline-none text-slate-500"></div>
    <div><label for="support-email" class="text-xs font-bold text-slate-700 block mb-1">Correo Registrado</label><input id="support-email" type="email" readonly value="${s.user.email}" class="w-full bg-slate-100 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs outline-none text-slate-500"></div>
    <div><label class="text-xs font-bold text-slate-700 block mb-1" for="support-cat">Categoría</label>
      <select id="support-cat" class="input-support-cat w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs outline-none focus:border-[#4bae4f]">
        <option value="Técnico" ${s.supportCategory==='Técnico'?'selected':''}>Problema Técnico (Reproductor, Acceso)</option>
        <option value="Pago" ${s.supportCategory==='Pago'?'selected':''}>Problema de Pago / Facturación</option>
        <option value="Académico" ${s.supportCategory==='Académico'?'selected':''}>Consulta Académica</option>
        <option value="Otro" ${s.supportCategory==='Otro'?'selected':''}>Otro</option>
      </select>
    </div>
    <div><label class="text-xs font-bold text-slate-700 block mb-1" for="support-message">Descripción del problema</label><textarea id="support-message" required rows="4" placeholder="Describe brevemente la dificultad que experimentas..." class="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs outline-none focus:border-[#4bae4f]"></textarea></div>
    <button type="submit" class="w-full bg-[#021b3d] hover:bg-[#4bae4f] hover:text-[#021b3d] text-white font-bold py-3.5 rounded-xl text-xs tracking-wider uppercase transition-all shadow-md">Enviar Ticket de Soporte</button>
  </form>
</div>`;}

function renderViewer(){
  const c=state.selectedCourse;
  return `
<div class="flex-1 flex flex-col bg-slate-900 text-white min-h-screen">
  <header class="bg-[#021b3d] py-4 px-6 border-b border-slate-800 flex justify-between items-center">
    <div class="flex items-center gap-3">
      <button class="btn-back-dashboard bg-slate-800 hover:bg-slate-700 p-2 rounded-lg text-slate-300 transition-colors">${ic('ChevronLeft','w-5 h-5')}</button>
      <div><h4 class="font-extrabold text-sm md:text-base leading-tight">${c.title}</h4><p class="text-[10px] text-emerald-400 font-bold uppercase tracking-wider mt-0.5">Módulo de Aprendizaje Activo</p></div>
    </div>
    <span class="text-xs bg-[#4bae4f]/10 text-emerald-400 border border-emerald-400/20 px-3 py-1 rounded-full font-bold">Progreso: ${c.progress}%</span>
  </header>
  <div role="main" id="ceap-main" tabindex="-1" class="flex-1 grid lg:grid-cols-12">
    <h1 class="sr-only">Aula virtual del diplomado</h1>
    <div class="lg:col-span-8 p-6 flex flex-col justify-between bg-black relative">
      <div class="aspect-video w-full max-w-4xl mx-auto bg-slate-950 rounded-2xl overflow-hidden relative flex flex-col items-center justify-center border border-slate-800 shadow-2xl">
        <img src="${c.image}" alt="" width="600" height="400" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover opacity-35">
        <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
        <div class="relative z-10 text-center space-y-4">
          <div class="w-16 h-16 rounded-full bg-[#4bae4f] text-[#021b3d] flex items-center justify-center mx-auto hover:scale-110 cursor-pointer transition-transform shadow-2xl">${I.Play}</div>
          <h4 class="font-extrabold text-lg text-white">Clase Abierta en Línea</h4>
          <p class="text-xs text-slate-300 max-w-sm">Presiona reproducir para iniciar la videoclase instructiva.</p>
        </div>
        <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-400"><span>0:00 / 45:12</span><div class="flex gap-4"><button class="hover:text-white">HD</button><button class="hover:text-white">Pantalla Completa</button></div></div>
      </div>
      <div class="max-w-4xl mx-auto w-full pt-6 space-y-2">
        <h3 class="text-lg font-bold text-white">Descripción de la Unidad</h3>
        <p class="text-xs text-slate-400 leading-relaxed">En esta lección se presentarán las normativas y los marcos estructurados conforme a los requerimientos de la metodología CEAP de gestión. Se resolverá un caso práctico que el estudiante debe descargar en la sección de recursos.</p>
      </div>
    </div>
    <div class="lg:col-span-4 bg-[#0a1e38] border-l border-slate-800 p-6 space-y-6">
      <h4 class="font-black text-sm uppercase tracking-wider text-slate-400">Contenido del Diplomado</h4>
      <div class="space-y-3">
        ${c.modules.map((mod,idx)=>`
          <div class="module-item p-4 rounded-xl border cursor-pointer transition-all ${mod.completed?'bg-[#021b3d]/40 border-emerald-500/30':'bg-slate-800/50 border-slate-700/50 hover:bg-slate-800'}" data-idx="${idx}" data-course="${c.id}">
            <div class="flex justify-between items-start gap-3">
              <div class="space-y-1 text-left">
                <span class="text-[9px] uppercase font-bold text-slate-500">Unidad ${idx+1}</span>
                <h5 class="font-bold text-xs text-white leading-snug">${mod.title}</h5>
                <p class="text-[10px] text-slate-400">Duración: ${mod.duration}</p>
              </div>
              ${mod.completed?'<span class="bg-emerald-500 text-[#021b3d] text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">Completado</span>':'<span class="bg-slate-700 text-slate-300 text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">Pendiente</span>'}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="bg-slate-800/80 p-4 rounded-xl border border-slate-700 space-y-3">
        <h5 class="font-extrabold text-xs text-white">Material Complementario</h5>
        <p class="text-[10px] text-slate-400">Guías curriculares y plantillas de Excel oficiales para el proyecto final.</p>
        <button class="w-full bg-[#4bae4f] hover:bg-emerald-500 text-[#021b3d] font-bold py-2 rounded-lg text-xs transition-colors">Descargar Recursos (.zip)</button>
      </div>
    </div>
  </div>
</div>`;}
function attachEvents(){
  // Estado de carga de imágenes: placeholder -> cargada / error.
  document.querySelectorAll('img').forEach(img=>{
    if(img.complete&&img.naturalWidth>0){img.classList.add('ceap-img-ready');return;}
    img.addEventListener('load',()=>img.classList.add('ceap-img-ready'),{once:true});
    img.addEventListener('error',()=>img.classList.add('ceap-img-error'),{once:true});
  });
  // Landing login/register
  document.querySelectorAll('.btn-login').forEach(el=>el.addEventListener('click',()=>{setState({view:'login',registering:false})}));
  document.querySelectorAll('.btn-register').forEach(el=>el.addEventListener('click',()=>{setState({view:'login',registering:true})}));
  document.querySelectorAll('.btn-back-landing').forEach(el=>el.addEventListener('click',()=>{setState({view:'landing'})}));

  // Nav data-view routing
  document.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',e=>{
    e.preventDefault();
    setState({view:el.dataset.view});
    window.scrollTo(0,0);
    const mn=document.getElementById('mobile-nav');
    if(mn)mn.hidden=true;
    const mb=document.querySelector('.btn-mobile-nav');
    if(mb)mb.setAttribute('aria-expanded','false');
  }));

  // Servicios dropdown toggle
  const svcToggle=document.querySelector('.btn-servicios-toggle');
  const svcGroup=document.getElementById('servicios-group');
  if(svcToggle&&svcGroup){
    svcToggle.addEventListener('click',()=>{
      const open=svcGroup.classList.toggle('servicios-open');
      svcToggle.setAttribute('aria-expanded',open?'true':'false');
    });
  }

  // Cierre por clic fuera y Escape, y menú móvil: se registran una sola vez.
  if(!window.__ceapGlobalA11yBound){
    window.__ceapGlobalA11yBound=true;
    document.addEventListener('click',e=>{
      const sg=document.getElementById('servicios-group');
      if(sg&&!(e.target.closest&&e.target.closest('#servicios-group'))){
        sg.classList.remove('servicios-open');
        const t=sg.querySelector('.btn-servicios-toggle');
        if(t)t.setAttribute('aria-expanded','false');
      }
    });
    document.addEventListener('keydown',e=>{
      if(e.key!=='Escape')return;
      const m=document.getElementById('course-detail-modal');
      if(m&&!m.classList.contains('hidden')){
        e.preventDefault();
        m.classList.add('hidden');m.setAttribute('aria-hidden','true');document.body.style.overflow='';
        const f=window.__ceapCourseModalFocus;
        if(f&&typeof f.focus==='function')f.focus();
        window.__ceapCourseModalFocus=null;
        return;
      }
      const sg=document.getElementById('servicios-group');
      if(sg){
        sg.classList.remove('servicios-open');
        const t=sg.querySelector('.btn-servicios-toggle');
        if(t)t.setAttribute('aria-expanded','false');
      }
      const mn=document.getElementById('mobile-nav');
      const mb=document.querySelector('.btn-mobile-nav');
      if(mn&&!mn.hidden){mn.hidden=true;if(mb)mb.setAttribute('aria-expanded','false');}
    });
  }

  document.querySelectorAll('.btn-mobile-nav').forEach(el=>el.addEventListener('click',()=>{
    const mn=document.getElementById('mobile-nav');
    if(!mn)return;
    const open=mn.hidden;
    mn.hidden=!open;
    el.setAttribute('aria-expanded',open?'true':'false');
  }));

  // Login form
  const lf=document.querySelector('.login-form');
  if(lf){
    lf.addEventListener('submit',e=>{
      e.preventDefault();
      const isReg=state.registering;
      const nameInput=document.querySelector('.input-username');
      const name=nameInput?nameInput.value.trim():'';
      if(!name){
        let err=lf.querySelector('.login-error');
        if(!err){err=document.createElement('p');err.className='login-error text-xs font-semibold text-red-600';err.setAttribute('role','alert');lf.appendChild(err);}
        err.textContent='Escribe tu usuario o nombre completo para continuar.';
        if(nameInput){nameInput.setAttribute('aria-invalid','true');nameInput.focus();}
        lf.classList.remove('ceap-shake');void lf.offsetWidth;lf.classList.add('ceap-shake');
        setTimeout(()=>lf.classList.remove('ceap-shake'),400);
        return;
      }
      const fu={name,email:name.toLowerCase().replace(/\s/g,'')+'@ceap.edu.sv',phone:'',avatar:'',currentProgram:'',createdAt:Date.now(),lastLogin:Date.now(),registered:true};
      if(isReg){addXP(50);notify('Cuenta creada con éxito. +50 XP','success');setState({user:fu,view:state.courseToPurchase?'payment':'dashboard',tab:'dashboard'});}
      else{addXP(10);setState({user:fu,view:'dashboard',tab:'dashboard'});notify('¡Bienvenido de nuevo, '+fu.name+'! +10 XP','success');}
    });
    document.querySelectorAll('.btn-toggle-pw').forEach(el=>el.addEventListener('click',function(){
      const pw=document.querySelector('.input-password');
      if(!pw)return;
      const t=pw.getAttribute('type')==='password'?'text':'password';
      pw.setAttribute('type',t);
      this.setAttribute('aria-pressed',t==='text'?'true':'false');
      this.setAttribute('aria-label',t==='text'?'Ocultar contraseña':'Mostrar contraseña');
      this.innerHTML=t==='password'?I.Eye:I.EyeOff;
    }));
    document.querySelectorAll('.btn-toggle-register').forEach(el=>el.addEventListener('click',()=>setState({registering:!state.registering})));
  }

  // Google Sign-In (GIS): se carga solo bajo demanda para no dejar cookies de terceros al entrar.
  const gContainer=document.getElementById('google-button-container');
  if(gContainer&&typeof google==='undefined'){
    document.querySelector('.btn-load-gis')?.addEventListener('click',function(){
      this.disabled=true;
      this.textContent='Cargando…';
      loadGoogleGIS();
    });
    if(state.cookiesAccepted)loadGoogleGIS();
  }
  if(gContainer&&typeof google!=='undefined'&&google.accounts){
    google.accounts.id.renderButton(gContainer,{
      type:'standard',shape:'pill',theme:'outline',
      text:'continue_with',size:'large',width:gContainer.offsetWidth||320,
      logo_alignment:'left',
    });

  }

  // Preferences form
  const pf_=document.querySelector('.preferences-form');
  if(pf_){
    document.querySelectorAll('.pref-option').forEach(el=>el.addEventListener('click',function(){
      const group=this.closest('[data-group]');
      if(!group)return;
      group.querySelectorAll('.pref-option').forEach(o=>{
        o.classList.remove('bg-[#4bae4f]/20','border-[#4bae4f]','text-white');
        o.classList.add('bg-slate-800/60','border-slate-700/60','text-slate-400');
      });
      this.classList.remove('bg-slate-800/60','border-slate-700/60','text-slate-400');
      this.classList.add('bg-[#4bae4f]/20','border-[#4bae4f]','text-white');
      const rb=this.querySelector('input[type="radio"]');
      if(rb)rb.checked=true;
    }));
    pf_.addEventListener('submit',e=>{
      e.preventDefault();
      const area=document.querySelector('input[name="pref-area"]:checked');
      const modalidad=document.querySelector('input[name="pref-modalidad"]:checked');
      const horario=document.querySelector('input[name="pref-horario"]:checked');
      const nivel=document.querySelector('input[name="pref-nivel"]:checked');
      setState({preferences:{area:area?.value||'',modalidad:modalidad?.value||'',horario:horario?.value||'',nivel:nivel?.value||''}});
      addXP(25);
      if(state.courseToPurchase)setState({view:'payment'});
      else setState({view:'dashboard',tab:'dashboard'});
      notify('Preferencias guardadas. +25 XP','success');
    });
    document.querySelectorAll('.btn-skip-preferences').forEach(el=>el.addEventListener('click',()=>{
      setState({preferences:{area:'',modalidad:'',horario:'',nivel:''}});
      if(state.courseToPurchase)setState({view:'payment'});
      else setState({view:'dashboard',tab:'dashboard'});
    }));
  }

  // Course detail modal
  const modal=document.getElementById('course-detail-modal');
  const modalContent=document.getElementById('modal-content');
  const moduleColors=['bg-[#dc2626] text-white','bg-[#86efac] text-[#021b3d]','bg-[#c4b5fd] text-[#021b3d]','bg-[#93c5fd] text-[#021b3d]'];
  const moduleNumColors=['text-white','text-[#021b3d]','text-[#021b3d]','text-[#021b3d]'];
  const roman=['I','II','III','IV'];

  function openCourseModal(courseId){
    const course=COURSES.find(c=>c.id===courseId);if(!course)return;
    const modalEl=document.getElementById('course-detail-modal');
    const contentEl=document.getElementById('modal-content');
    if(!modalEl||!contentEl)return;
    contentEl.innerHTML=`
      <button type="button" aria-label="Cerrar detalle del curso" class="btn-close-modal absolute top-4 left-4 rounded-full w-10 h-10 bg-[rgba\(2%2C_27%2C_61%2C_0\.45\)] backdrop-blur-[8px] webkit-backdrop-blur-[8px] text-white flex items-center justify-center border-2 border-solid border-[#ffffff] hover:bg-[rgba\(2%2C_27%2C_61%2C_0\.6\)] focus:outline-none focus-visible\:outline-2 focus-visible\:outline-offset-2 focus-visible\:outline-[#ffffff] transition-all">${ic('X','w-4 h-4')}</button>
      <div class="relative ceap-modal-header overflow-hidden shrink-0">
        <img src="${course.image}" alt="${course.title}" width="600" height="400" loading="lazy" decoding="async" class="w-full h-full object-cover">
        <div class="absolute inset-0 bg-gradient-to-t from-[#021b3d]/90 via-[#021b3d]/40 to-transparent"></div>
      <div class="ceap-modal-title">
        <span class="ceap-modal-category">${ic('CheckCircle','w-3 h-3')} ${course.category}</span>
        <h2 id="course-modal-title" class="ceap-modal-heading">${course.title}</h2>
      </div>
      </div>
      <div class="flex-1 min-h-0 overflow-y-auto overscroll-contain custom-scrollbar">
        <div class="ceap-modal-body">
          <p class="text-sm text-slate-600 leading-relaxed">${course.description}</p>
          <div class="flex flex-wrap gap-3">
            <div class="flex items-center gap-2 bg-slate-100 rounded-xl px-4 py-2.5">
              ${ic('Clock','w-4 h-4 text-[#4bae4f]')}
              <span class="text-xs font-bold text-slate-700">${course.modules.length*4} Semanas</span>
            </div>
            <div class="flex items-center gap-2 bg-slate-100 rounded-xl px-4 py-2.5">
              ${ic('Layers','w-4 h-4 text-[#4bae4f]')}
              <span class="text-xs font-bold text-slate-700">${course.modules.length} Módulos</span>
            </div>
            <div class="flex items-center gap-2 bg-slate-100 rounded-xl px-4 py-2.5">
              ${ic('Monitor','w-4 h-4 text-[#4bae4f]')}
              <span class="text-xs font-bold text-slate-700">100% Virtual</span>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-black text-[#021b3d] uppercase tracking-wider mb-4">Programa Académico</h3><div class="ceap-modal-program">
            <div class="space-y-3">
              ${course.modules.map((m,i)=>`
                <div class="flex items-start gap-4 ${moduleColors[i]} rounded-xl p-4 transition-all hover:scale-[1.01]">
                  <div class="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center shrink-0 font-black text-sm ${moduleNumColors[i]}">${roman[i]}</div>
                  <div class="flex-1 min-w-0">
                    <h4 class="font-bold text-sm leading-snug">${m.title}</h4>
                    <p class="text-[10px] opacity-70 mt-1 flex items-center gap-1">${ic('Clock','w-3 h-3')} ${m.duration} • ${ic('Video','w-3 h-3')} Clases en vivo + grabaciones</p>
                  </div>
                  <div class="shrink-0">${ic('ChevronRight','w-4 h-4 opacity-50')}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-gradient-to-r from-[#021b3d]/5 to-[#4bae4f]/5 rounded-xl p-5 border border-slate-200">
            <h4 class="font-bold text-sm text-[#021b3d] mb-3">¿Qué incluye?</h4>
            <div class="grid grid-cols-2 gap-2">
              ${['Clases en vivo por Zoom','Grabaciones bajo demanda','Material descargable','Foro de discusión','Tutoría personalizada','Certificado MINEDUCIT'].map(f=>`
                <div class="flex items-center gap-2 text-xs text-slate-600">
                  <span class="text-[#4bae4f] shrink-0">${ic('Check','w-3.5 h-3.5')}</span>${f}
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
      <div class="border-t border-slate-200 p-4 md:p-6 bg-slate-50 flex items-center justify-between gap-4 shrink-0">
        <div>
          <span class="text-[10px] uppercase text-slate-400 font-bold block">Inversión única</span>
          <span class="text-2xl font-black text-[#021b3d]">$${course.price}</span>
        </div>
        <button type="button" class="btn-modal-purchase bg-[#4bae4f] hover:bg-[#3d9e41] text-[#021b3d] px-6 py-3 rounded-xl text-sm font-black transition-all flex items-center gap-2 shadow-lg shadow-[#4bae4f]/20 hover:scale-105" data-id="${course.id}">Inscribirse Ahora ${ic('ArrowRight','w-4 h-4')}</button>
      </div>
    `;
    modalEl.classList.remove('hidden');
    modalEl.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    window.__ceapCourseModalFocus=document.activeElement;
    const panelEl=document.getElementById('course-modal-panel');
    if(panelEl)panelEl.focus();
    modalEl.onkeydown=e=>{
      if(e.key!=='Tab')return;
      const f=modalEl.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])');
      if(!f.length)return;
      const first=f[0],last=f[f.length-1];
      const cur=document.activeElement;
      // El foco puede estar en el panel (tabindex -1) o fuera del modal: en ambos casos se reingresa.
      const inside=modalEl.contains(cur)&&cur!==panelEl;
      if(e.shiftKey&&(cur===first||!inside)){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&(cur===last||!inside)){e.preventDefault();first.focus();}
    };
    document.querySelector('.btn-close-modal').onclick=closeCourseModal;
    document.getElementById('modal-overlay').onclick=closeCourseModal;
    document.querySelector('.btn-modal-purchase').onclick=()=>{
      closeCourseModal();
      const c=state.courses.find(x=>x.id===course.id);
      if(c){setState({courseToPurchase:c});if(!state.user){setState({view:'login',registering:true});notify('Por favor, crea una cuenta para completar tu inscripción.','info');}else setState({view:'payment'});}
    };
  }
  // Crear overlay si no existe
    const overlayEl=document.getElementById('modal-overlay');
    if(!overlayEl){
      overlayEl=document.createElement('div');
      overlayEl.id='modal-overlay';
      overlayEl.className='ceap-modal-overlay';
      document.body.appendChild(overlayEl);
    }
    overlayEl.classList.remove('hidden');
    overlayEl.setAttribute('aria-hidden','false');
  window.__ceapOpenCourseModal=openCourseModal;
  function closeCourseModal(){
    const m=document.getElementById('course-detail-modal');
    if(!m)return;
    m.classList.add('hidden');m.setAttribute('aria-hidden','true');
    const o=document.getElementById('modal-overlay');
    if(o)o.classList.add('hidden');
    document.body.style.overflow='';
    const f=window.__ceapCourseModalFocus;
    if(f&&typeof f.focus==='function')f.focus();
    window.__ceapCourseModalFocus=null;
  }

  if(!window.__ceapCourseClickBound){
    window.__ceapCourseClickBound=true;
    document.addEventListener('click',e=>{
      const detail=e.target.closest&&e.target.closest('.btn-course-detail');
      if(detail){e.preventDefault();e.stopPropagation();if(window.__ceapOpenCourseModal)window.__ceapOpenCourseModal(detail.dataset.id);return;}
      const buy=e.target.closest&&e.target.closest('.btn-purchase');
      if(buy){e.preventDefault();if(window.__ceapOpenCourseModal)window.__ceapOpenCourseModal(buy.dataset.id);}
    });
  }

  // Payment form & methods
  const pf=document.querySelector('.payment-form');
  if(pf){
    pf.addEventListener('submit',e=>{
      e.preventDefault();if(!state.courseToPurchase)return;
      const updated=state.courses.map(c=>c.id===state.courseToPurchase.id?{...c,progress:10}:c);
      setState({courses:updated});notify('¡Inscripción exitosa al curso: '+state.courseToPurchase.title+'!','success');
      setState({courseToPurchase:null,view:'dashboard',tab:'cursos'});
    });
  }
  document.querySelectorAll('.btn-cancel-payment').forEach(el=>el.addEventListener('click',()=>setState({courseToPurchase:null,view:'landing'})));
  document.querySelectorAll('.btn-pay-method').forEach(el=>el.addEventListener('click',()=>setState({payMethod:el.dataset.method})));
  document.querySelectorAll('.btn-pay-transfer').forEach(el=>el.addEventListener('click',()=>{notify('Recibimos tu solicitud. Te contactaremos en menos de 24 horas.','success');}));
  document.querySelectorAll('.btn-pay-paypal').forEach(el=>el.addEventListener('click',()=>{notify('Redirigiendo a PayPal para completar el pago...','info');}));

  // Sidebar
  document.querySelectorAll('.sidebar-btn').forEach(el=>el.addEventListener('click',()=>{
    const t=el.dataset.tab;
    if(t==='perfil'){setState({view:'profile',menuOpen:false});}
    else if(t)setState({tab:t,menuOpen:false});
  }));

  // Settings: save notification preferences
  document.querySelectorAll('.input-setting-email').forEach(el=>el.addEventListener('change',function(){
    setState({settings:{...state.settings,emailNotifs:this.checked}});
    notify('Preferencias de notificación actualizadas.','success');
  }));
  document.querySelectorAll('.input-setting-desktop').forEach(el=>el.addEventListener('change',function(){
    setState({settings:{...state.settings,desktopNotifs:this.checked}});
    notify('Preferencias de notificación actualizadas.','success');
  }));
  // Notification bell: mark as read
  document.querySelectorAll('.btn-notif').forEach(el=>el.addEventListener('click',()=>{
    if(state.unreadNotifs>0){
      setState({unreadNotifs:0});
      notify(state.notifList.length+' notificaciones en total.','info');
    } else notify('No tienes notificaciones nuevas.','info');
  }));

  // Toggle menu (mobile)
  document.querySelectorAll('.btn-toggle-menu').forEach(el=>el.addEventListener('click',()=>setState({menuOpen:!state.menuOpen})));

  // Slide dots
  document.querySelectorAll('.slide-dot').forEach(el=>el.addEventListener('click',()=>{state.slideIdx=parseInt(el.dataset.slide);updateSlideUI();}));

  // Open viewer
  document.querySelectorAll('.btn-open-viewer').forEach(el=>el.addEventListener('click',()=>{
    const id=el.dataset.id,course=state.courses.find(c=>c.id===id);
    if(course)setState({selectedCourse:course,view:'viewer'});
  }));

  // Module completion (viewer sidebar)
  document.querySelectorAll('.module-item').forEach(el=>el.addEventListener('click',function(){
    const idx=parseInt(this.dataset.idx),cid=this.dataset.course;
    const course=state.courses.find(c=>c.id===cid);
    if(!course||course.modules[idx].completed)return;
    course.modules[idx].completed=true;
    const completed=course.modules.filter(m=>m.completed).length;
    course.progress=Math.round(completed/course.modules.length*100);
    addXP(25);
    notify('Unidad completada. +25 XP','success');
    setState({selectedCourse:{...course},courses:state.courses.map(c=>c.id===cid?course:c)});
  }));
  // Back from viewer
  document.querySelectorAll('.btn-back-dashboard').forEach(el=>el.addEventListener('click',()=>setState({view:'dashboard'})));

  // Logout
  document.querySelectorAll('.btn-logout').forEach(el=>el.addEventListener('click',()=>{setState({user:null,view:'landing',tab:'dashboard',menuOpen:false});notify('Sesión cerrada con éxito.','success');}));

  // Support form
  const sf=document.querySelector('.support-form');
  if(sf){
    sf.addEventListener('submit',e=>{e.preventDefault();notify('Su ticket de soporte fue creado. Responderemos en menos de 2 horas.','success');sf.querySelector('textarea').value='';});
    document.querySelector('.input-support-cat')?.addEventListener('change',e=>setState({supportCategory:e.target.value}));
  }

  // FAQ
  document.querySelectorAll('.faq-btn').forEach(el=>el.addEventListener('click',()=>{
    const item=el.closest('.faq-item'),ans=item.querySelector('.faq-answer'),arr=item.querySelector('.faq-arrow');
    ans.classList.toggle('open');arr.classList.toggle('open');
  }));

  // Profile
  document.querySelectorAll('.btn-profile').forEach(el=>el.addEventListener('click',()=>setState({view:'profile'})));

  // Save profile
  document.querySelectorAll('.btn-save-profile').forEach(el=>el.addEventListener('click',()=>{
    const name=document.querySelector('.input-edit-name')?.value.trim()||state.user?.name||'';
    const email=document.querySelector('.input-edit-email')?.value.trim()||state.user?.email||'';
    const phone=document.querySelector('.input-edit-phone')?.value.trim()||'';
    const program=document.querySelector('.input-edit-program')?.value.trim()||'';
    const inputFile=document.querySelector('.input-avatar');
    let avatar=state.user?.avatar||'';
    if(inputFile&&inputFile.files&&inputFile.files[0]){
      const reader=new FileReader();
      reader.onload=function(e){const updated={...state.user,name,email,phone,currentProgram:program,avatar:e.target.result};setState({user:updated});notify('Cambios guardados correctamente.','success');};
      reader.readAsDataURL(inputFile.files[0]);
      return;
    }
    const updated={...state.user,name,email,phone,currentProgram:program,avatar};
    setState({user:updated});
    notify('Cambios guardados correctamente.','success');
  }));
  // Edit profile button (from dashboard perfil tab)
  document.querySelectorAll('.btn-edit-profile').forEach(el=>el.addEventListener('click',()=>setState({view:'profile'})));
  // Back to dashboard from profile
  document.querySelectorAll('.btn-to-dashboard').forEach(el=>el.addEventListener('click',()=>setState({view:'dashboard',tab:'dashboard'})));
  // Cancel profile editing
  document.querySelectorAll('.btn-cancel-profile').forEach(el=>el.addEventListener('click',()=>setState({view:'dashboard',tab:'dashboard'})));

  // Avatar preview on file select
  document.querySelectorAll('.input-avatar').forEach(el=>el.addEventListener('change',function(){
    if(this.files&&this.files[0]){
      const reader=new FileReader();
      reader.onload=function(e){
        const preview=document.querySelector('.avatar-preview');
        if(preview)preview.innerHTML=`<img src="${e.target.result}" class="w-16 h-16 rounded-full border-2 border-emerald-400 shadow-sm object-cover">`;
      };
      reader.readAsDataURL(this.files[0]);
    }
  }));

  // Notification bell
  document.querySelectorAll('.btn-notif').forEach(el=>el.addEventListener('click',()=>notify('Tienes 3 notificaciones sin leer.','info')));

  // Messages tab button (header)
  document.querySelectorAll('.btn-messages-tab').forEach(el=>el.addEventListener('click',()=>setState({tab:'mensajes'})));

  // Category filter
  document.querySelectorAll('.btn-cat-filter').forEach(el=>el.addEventListener('click',()=>setState({landingCategory:el.dataset.cat})));

  // Landing search — DOM filtering to avoid focus loss
  document.querySelector('.input-landing-search')?.addEventListener('input',function(){
    state.landingSearch=this.value;
    const q=this.value.toLowerCase();
    let visible=0;
    document.querySelectorAll('.course-card').forEach(card=>{
      const match=card.textContent.toLowerCase().includes(q);
      card.style.display=match?'':'none';
      if(match)visible++;
    });
    const em=document.querySelector('.search-empty-msg');
    if(em)em.style.display=visible===0?'':'none';
  });

  // Newsletter
  document.querySelector('.newsletter-form')?.addEventListener('submit',e=>{e.preventDefault();notify('¡Gracias por suscribirte! Revisa tu correo para confirmar.','success');document.querySelector('.input-news-email').value='';state.newsEmail='';});
  // Newsletter input - sync state so the periodic landing re-render doesn't wipe the field
  document.querySelector('.input-news-email')?.addEventListener('input',function(){state.newsEmail=this.value;});

  // Calendar nav
  document.querySelectorAll('.btn-cal-prev').forEach(el=>el.addEventListener('click',()=>{
    let m=state.calendarMonth-1,y=state.calendarYear;
    if(m<0){m=11;y--;}
    setState({calendarMonth:m,calendarYear:y});
  }));
  document.querySelectorAll('.btn-cal-next').forEach(el=>el.addEventListener('click',()=>{
    let m=state.calendarMonth+1,y=state.calendarYear;
    if(m>11){m=0;y++;}
    setState({calendarMonth:m,calendarYear:y});
  }));

  // Download certificates
  document.querySelectorAll('.btn-download-cert').forEach(el=>el.addEventListener('click',()=>notify('El certificado se ha descargado correctamente.','success')));

  // Contacto: el CTA llamaba a openWhatsApp(), una función inexistente.
  // No hay número de WhatsApp publicado; se lleva al bloque de contacto del pie.
  document.querySelectorAll('.btn-contact-advisor').forEach(el=>el.addEventListener('click',()=>{
    const footer=document.querySelector('footer');
    if(!footer)return;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    footer.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
    footer.focus({preventScroll:true});
  }));

  // Recuperación de contraseña: no hay backend, se informa sin simular el envío.
  document.querySelector('.btn-forgot-password')?.addEventListener('click',()=>notify('La recuperación de contraseña no está disponible en esta demostración.','info'));

  // Cookie consent
  document.querySelector('.btn-cookie-accept')?.addEventListener('click',()=>{setState({cookiesAccepted:true,cookiesRejected:false})});
  document.querySelector('.btn-cookie-reject')?.addEventListener('click',()=>{setState({cookiesRejected:true,cookiesAccepted:false})});
}

// ===== INIT =====
render();