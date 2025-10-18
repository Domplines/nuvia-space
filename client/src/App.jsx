import { useState } from 'react'
import { 
  Home, MessageCircle, DollarSign, Settings, Vote, Bot, User,
  Bell, CreditCard, AlertTriangle, TrendingUp, TrendingDown, Clock,
  CheckCircle, XCircle, Calendar, FileText, BarChart3, PieChart,
  Users, Wrench, Send, Heart, Download, Eye, ChevronRight,
  Mail, Phone, Shield, Car, PawPrint, Edit, LogOut, Menu, X,
  Building2, Sparkles, Search, Filter, ArrowUpRight, ArrowDownRight, Star, Paperclip
} from 'lucide-react'
import './App.css'

function App() {
  const [currentSection, setCurrentSection] = useState('inicio')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showFinancialReports, setShowFinancialReports] = useState(false)
  const [showAssistant, setShowAssistant] = useState(false)
  const [showReceipt, setShowReceipt] = useState(false)
  const [selectedReceipt, setSelectedReceipt] = useState(null)
  const [showMediation, setShowMediation] = useState(false)
  const [mediationTab, setMediationTab] = useState('inicio')
  const [selectedMediation, setSelectedMediation] = useState(null)
  const [mediations, setMediations] = useState([
    { id: 1, tipo: 'Ruido excesivo', unidades: ['12A', '12B'], estado: 'En proceso', fecha: '15 oct 2024', urgencia: 'Alta', descripcion: 'Ruido nocturno recurrente' },
    { id: 2, tipo: 'Estacionamiento', unidades: ['5C', '5D'], estado: 'Resuelto', fecha: '10 oct 2024', urgencia: 'Media', descripcion: 'Conflicto por espacio' },
    { id: 3, tipo: 'Mantenimiento', unidades: ['8A'], estado: 'Pendiente', fecha: '18 oct 2024', urgencia: 'Baja', descripcion: 'Goteras en unidad' },
  ])
  const [newMediation, setNewMediation] = useState({ tipo: '', unidades: [], descripcion: '', urgencia: 'Media', mediador: 'administrador' })
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'assistant', text: '¡Hola! Soy NUVIA, tu asistente de IA. ¿En qué puedo ayudarte hoy?', time: 'Ahora' }
  ])
  const [chatInput, setChatInput] = useState('')
  const [showNewIncident, setShowNewIncident] = useState(false)
  const [newIncident, setNewIncident] = useState({ tipo: '', descripcion: '', ubicacion: '', urgencia: 'Media', fotos: [] })
  const [showIncidentDetail, setShowIncidentDetail] = useState(false)
  const [selectedIncident, setSelectedIncident] = useState(null)
  const [incidents, setIncidents] = useState([
    { id: 1, titulo: 'Ruido excesivo vecino 12A', tipo: 'Ruido', descripcion: 'Ruido nocturno recurrente en horarios nocturnos', ubicacion: 'Torre A - Apt 12A', estado: 'En proceso', urgencia: 'Alta', fecha: '12 oct', asignado: 'Seguridad', imagen: 'speaker' },
    { id: 2, titulo: 'Fuga de agua en estacionamiento', tipo: 'Mantenimiento', descripcion: 'Fuga de agua detectada en nivel B2 del estacionamiento', ubicacion: 'Estacionamiento B2', estado: 'Abierta', urgencia: 'Alta', fecha: '14 oct', asignado: 'Mantenimiento', imagen: 'water' }
  ])
  const [newComment, setNewComment] = useState('')

  const [showAssemblyHistory, setShowAssemblyHistory] = useState(false)
  const [assemblyTab, setAssemblyTab] = useState('asambleas')
  const [selectedAssembly, setSelectedAssembly] = useState(null)
  const assemblies = [
    { id: 52, numero: 52, fecha: '15 oct 2024', tipo: 'Ordinaria', presidente: 'Juan Garcia', asistentes: 52, quorum: 54, estado: 'Completada', resumen: 'Se trataron temas de mantenimiento y financieros', decisiones: [
      { titulo: 'Aumento cuota 5%', votos: { favor: 45, contra: 5, abstencion: 2 }, implementacion: '1 nov 2024', estado: 'En proceso' },
      { titulo: 'Renovar contrato de limpieza', votos: { favor: 50, contra: 0, abstencion: 2 }, implementacion: '20 oct 2024', estado: 'Completado' },
      { titulo: 'Instalar camaras de seguridad', votos: { favor: 48, contra: 3, abstencion: 1 }, implementacion: '30 oct 2024', estado: 'Completado' }
    ] },
    { id: 51, numero: 51, fecha: '1 oct 2024', tipo: 'Extraordinaria', presidente: 'Maria Lopez', asistentes: 48, quorum: 54, estado: 'Completada', resumen: 'Asamblea extraordinaria para reparaciones urgentes', decisiones: [
      { titulo: 'Reparacion de ascensor', votos: { favor: 52, contra: 0, abstencion: 0 }, implementacion: '5 oct 2024', estado: 'Completado' },
      { titulo: 'Cambio horario areas comunes', votos: { favor: 40, contra: 10, abstencion: 2 }, implementacion: '15 oct 2024', estado: 'En proceso' }
    ] },
    { id: 50, numero: 50, fecha: '15 sep 2024', tipo: 'Ordinaria', presidente: 'Juan Garcia', asistentes: 50, quorum: 54, estado: 'Completada', resumen: 'Revision de presupuesto trimestral', decisiones: [
      { titulo: 'Aprobacion presupuesto Q3', votos: { favor: 48, contra: 2, abstencion: 2 }, implementacion: '1 sep 2024', estado: 'Completado' }
    ] }
  ]

  const user = {
    name: "Iván Rodríguez",
    role: "Propietario",
    avatar: "👤",
    units: [
      { id: 1, tower: "Torre Aurora", apt: "11B" },
      { id: 2, tower: "Torre Sol", apt: "5A" }
    ]
  }

  const menuItems = [
    { id: 'inicio', label: 'Inicio', icon: Home, emoji: '🏠' },
    { id: 'comunicacion', label: 'Comunicación', icon: MessageCircle, emoji: '💬' },
    { id: 'finanzas', label: 'Finanzas', icon: DollarSign, emoji: '💰' },
    { id: 'operaciones', label: 'Operaciones', icon: Wrench, emoji: '🛠️' },
    { id: 'gobernanza', label: 'Gobernanza', icon: Vote, emoji: '⚙️' },
    { id: 'asistente', label: 'Asistente', icon: Bot, emoji: '⭐' },
    { id: 'perfil', label: 'Perfil de Usuario', icon: User, emoji: '👤' }
  ]

  const notifications = [
    { id: 1, type: "payment", title: "Pago próximo a vencer", message: "Tu pago vence en 3 días", time: "Hace 1 h", read: false },
    { id: 2, type: "vote", title: "Nueva votación", message: "Renovación de limpieza", time: "Hace 3 h", read: false },
    { id: 3, type: "alert", title: "Corte de agua", message: "Mañana 8:00 AM - 12:00 PM", time: "Hace 5 h", read: true }
  ]

  const unreadCount = notifications.filter(n => !n.read).length

  const quickSuggestions = [
    { id: 1, text: "¿Cuál es mi saldo actual?", icon: "💰" },
    { id: 2, text: "¿Cuándo es la próxima asamblea?", icon: "📅" },
    { id: 3, text: "Estado de mi última incidencia", icon: "🔧" },
    { id: 4, text: "Horarios de áreas comunes", icon: "🏊" },
    { id: 5, text: "Configurar pago automático", icon: "🔄" },
    { id: 6, text: "¿Puedo alquilar por Airbnb?", icon: "🏠" }
  ]

  const handleSendMessage = () => {
    if (chatInput.trim() === '') return
    
    const newMessage = {
      id: chatMessages.length + 1,
      sender: 'user',
      text: chatInput,
      time: 'Ahora'
    }
    
    setChatMessages([...chatMessages, newMessage])
    setChatInput('')
    
    setTimeout(() => {
      const assistantResponse = {
        id: chatMessages.length + 2,
        sender: 'assistant',
        text: '¡Entendido! Estoy procesando tu solicitud. ¿Hay algo más en lo que pueda ayudarte?',
        time: 'Ahora'
      }
      setChatMessages(prev => [...prev, assistantResponse])
    }, 1000)
  }

  // Componente de Sidebar
  const Sidebar = () => (
    <div className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-blue-600 to-blue-800 text-white transition-all duration-300 z-40 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
      <div className="p-6 flex items-center justify-between border-b border-white/10">
        {sidebarOpen && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              🏢
            </div>
            <div>
              <h1 className="font-bold text-lg">NUVIA</h1>
              <p className="text-xs text-blue-200">Gestión Inteligente</p>
            </div>
          </div>
        )}
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentSection(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              currentSection === item.id 
                ? 'bg-white text-blue-600 shadow-lg' 
                : 'text-white hover:bg-white/10'
            }`}
          >
            <span className="text-xl">{item.emoji}</span>
            {sidebarOpen && <span className="font-semibold">{item.label}</span>}
          </button>
        ))}
      </nav>

      {sidebarOpen && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-xl">
              {user.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{user.name}</p>
              <p className="text-xs text-blue-200">{user.role}</p>
            </div>
          </div>
          <button className="w-full bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
            <LogOut className="w-4 h-4" />
            Cerrar Sesión
          </button>
        </div>
      )}
    </div>
  )

  // Componente de Header
  const Header = () => (
    <div className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          {menuItems.find(item => item.id === currentSection)?.label}
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          {user.units[0].tower} - Apt {user.units[0].apt}
        </p>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center hover:bg-slate-200 transition-colors"
          onClick={() => setShowNotifications(!showNotifications)}>
          <Bell className="w-5 h-5 text-slate-600" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    </div>
  )

  // Sección: Inicio
  const InicioSection = () => (
    <div className="space-y-6">
      {/* Accesos Rápidos */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Accesos Rápidos</h3>
        <div className="grid grid-cols-3 gap-4">
          <button onClick={() => setCurrentSection('finanzas')} className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:shadow-md transition-all border border-blue-200">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-3 mx-auto">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <p className="font-semibold text-slate-900 text-sm">Pagar</p>
          </button>
          <button onClick={() => { setCurrentSection('operaciones'); setShowNewIncident(true); }} className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl hover:shadow-md transition-all border border-orange-200">
            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-3 mx-auto">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <p className="font-semibold text-slate-900 text-sm">Reportar</p>
          </button>
          <button onClick={() => setCurrentSection('gobernanza')} className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover:shadow-md transition-all border border-purple-200">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-3 mx-auto">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <p className="font-semibold text-slate-900 text-sm">Reservar</p>
          </button>
        </div>
      </div>

      {/* Resumen de Pagos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6" />
            </div>
            <TrendingUp className="w-6 h-6 text-white/60" />
          </div>
          <h3 className="text-sm font-medium text-green-100 mb-1">Pagos al Día</h3>
          <p className="text-3xl font-bold">RD$ 8,450</p>
          <p className="text-xs text-green-100 mt-2">Último pago: 15 sep 2024</p>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <AlertTriangle className="w-6 h-6 text-white/60" />
          </div>
          <h3 className="text-sm font-medium text-amber-100 mb-1">Próximo Vencimiento</h3>
          <p className="text-3xl font-bold">25 Oct</p>
          <p className="text-xs text-amber-100 mt-2">Monto: RD$ 8,450</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6" />
            </div>
            <Sparkles className="w-6 h-6 text-white/60" />
          </div>
          <h3 className="text-sm font-medium text-blue-100 mb-1">NUVIA Score</h3>
          <p className="text-3xl font-bold">95/100</p>
          <p className="text-xs text-blue-100 mt-2">Excelente desempeño</p>
        </div>
      </div>

      {/* Incidencias Activas */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900">Incidencias Activas</h3>
          <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1">
            Ver todas <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-amber-50 rounded-xl border border-amber-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                <Wrench className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Ruido excesivo vecino 12A</p>
                <p className="text-sm text-slate-600">Asignado a: Seguridad • 12 oct</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold">
              En proceso
            </span>
          </div>
          <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Fuga de agua en estacionamiento</p>
                <p className="text-sm text-slate-600">Asignado a: Mantenimiento • 14 oct</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
              Abierta
            </span>
          </div>
        </div>
      </div>

      {/* Últimas Notificaciones */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Últimas Notificaciones</h3>
        <div className="space-y-3">
          {notifications.slice(0, 3).map(notif => (
            <div key={notif.id} className={`p-4 rounded-xl border ${notif.read ? 'bg-slate-50 border-slate-200' : 'bg-blue-50 border-blue-200'}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">{notif.title}</p>
                  <p className="text-sm text-slate-600 mt-1">{notif.message}</p>
                </div>
                <span className="text-xs text-slate-400">{notif.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>


    </div>
  )

  // Sección: Comunicación
  const ComunicacionSection = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Chat con Administración */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Chat con Administración</h3>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          <div className="space-y-3 mb-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                🏢
              </div>
              <div className="bg-slate-100 rounded-2xl rounded-tl-none p-3 max-w-xs">
                <p className="text-sm text-slate-900">Buenos días, ¿en qué podemos ayudarte?</p>
                <span className="text-xs text-slate-500 mt-1 block">10:30 AM</span>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <div className="bg-blue-600 rounded-2xl rounded-tr-none p-3 max-w-xs">
                <p className="text-sm text-white">Necesito información sobre el próximo pago</p>
                <span className="text-xs text-blue-200 mt-1 block">10:32 AM</span>
              </div>
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                👤
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <input type="text" placeholder="Escribe un mensaje..." className="flex-1 px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors">
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Boletines y Avisos */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Boletines y Avisos</h3>
          <div className="space-y-3">
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">Reunión mensual</p>
                  <p className="text-sm text-slate-600 mt-1">Sábado 20 de octubre a las 10:00 AM</p>
                  <span className="text-xs text-slate-500 mt-2 block">Hace 2 horas</span>
                </div>
              </div>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">Corte de agua programado</p>
                  <p className="text-sm text-slate-600 mt-1">Mañana de 8:00 AM a 12:00 PM</p>
                  <span className="text-xs text-slate-500 mt-2 block">Hace 5 horas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Canal de Mediación */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Canal de Mediación Vecinal</h3>
        <p className="text-slate-600 mb-4">Resuelve conflictos de manera estructurada y profesional.</p>
        <button onClick={() => { setShowMediation(true); setMediationTab('inicio'); }} className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
          Iniciar Mediación
        </button>
      </div>

      {/* Minutas Digitales */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Minutas Digitales</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-slate-600" />
              <div>
                <p className="font-semibold text-slate-900">Acta reunión septiembre 2024</p>
                <p className="text-sm text-slate-600">20 sep 2024</p>
              </div>
            </div>
            <Download className="w-5 h-5 text-slate-400" />
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-slate-600" />
              <div>
                <p className="font-semibold text-slate-900">Acta reunión agosto 2024</p>
                <p className="text-sm text-slate-600">15 ago 2024</p>
              </div>
            </div>
            <Download className="w-5 h-5 text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  )

  // Sección: Finanzas
  const FinanzasSection = () => (
    <div className="space-y-6">
      {/* Dashboard Financiero */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-green-600" />
          </div>
          <p className="text-sm text-slate-600 mb-1">Ingresos del Mes</p>
          <p className="text-2xl font-bold text-slate-900">RD$ 450K</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
            <ArrowDownRight className="w-4 h-4 text-red-600" />
          </div>
          <p className="text-sm text-slate-600 mb-1">Egresos del Mes</p>
          <p className="text-2xl font-bold text-slate-900">RD$ 320K</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <PieChart className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-slate-600 mb-1">Balance</p>
          <p className="text-2xl font-bold text-slate-900">RD$ 130K</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
          </div>
          <p className="text-sm text-slate-600 mb-1">Moras Pendientes</p>
          <p className="text-2xl font-bold text-slate-900">12</p>
        </div>

        {/* Panel de Transparencia */}
        <button 
          onClick={() => setShowFinancialReports(true)}
          className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-200 hover:shadow-md transition-all text-left"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <BarChart3 className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-sm text-slate-600 mb-1">Transparencia</p>
          <p className="text-lg font-bold text-slate-900">Ver Reportes</p>
        </button>
      </div>

      {/* Pasarela de Pago */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Realizar Pago</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Monto a Pagar</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">RD$</span>
              <input type="text" value="8,450" readOnly className="w-full pl-14 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-lg bg-slate-50" />
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Cuota de mantenimiento</span>
                <span className="font-semibold text-slate-900">RD$ 7,500</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Agua</span>
                <span className="font-semibold text-slate-900">RD$ 650</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Seguridad</span>
                <span className="font-semibold text-slate-900">RD$ 300</span>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Método de Pago</label>
            <div className="space-y-3">
              <button className="w-full p-4 bg-blue-50 border-2 border-blue-500 rounded-xl flex items-center gap-3 hover:bg-blue-100 transition-colors">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <div className="text-left">
                  <p className="font-semibold text-slate-900">Tarjeta •••• 4532</p>
                  <p className="text-xs text-slate-600">Visa</p>
                </div>
              </button>
              <button className="w-full p-4 bg-slate-50 border-2 border-slate-200 rounded-xl flex items-center gap-3 hover:bg-slate-100 transition-colors">
                <Building2 className="w-5 h-5 text-slate-600" />
                <div className="text-left">
                  <p className="font-semibold text-slate-900">Transferencia Bancaria</p>
                  <p className="text-xs text-slate-600">Banco Popular</p>
                </div>
              </button>
            </div>
            <button className="w-full mt-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold hover:shadow-lg transition-all">
              Pagar Ahora
            </button>
          </div>
        </div>
      </div>

      {/* Historial de Pagos */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Historial de Pagos</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Fecha</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Monto</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Método</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Estado</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Acción</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-3 px-4 text-sm text-slate-900">15 sep 2024</td>
                <td className="py-3 px-4 text-sm font-semibold text-slate-900">RD$ 8,450</td>
                <td className="py-3 px-4 text-sm text-slate-600">Tarjeta 4532</td>
                <td className="py-3 px-4"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Completado</span></td>
                <td className="py-3 px-4"><button onClick={() => { setSelectedReceipt({ fecha: '15 sep 2024', monto: 8450, metodo: 'Tarjeta 4532', referencia: 'TRX-2024-09-001', unidad: 'Torre Aurora - Apt 11B' }); setShowReceipt(true); }} className="text-blue-600 hover:text-blue-700 text-sm font-semibold">Ver recibo</button></td>
              </tr>
              <tr className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-3 px-4 text-sm text-slate-900">15 ago 2024</td>
                <td className="py-3 px-4 text-sm font-semibold text-slate-900">RD$ 8,450</td>
                <td className="py-3 px-4 text-sm text-slate-600">Transferencia</td>
                <td className="py-3 px-4"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Completado</span></td>
                <td className="py-3 px-4"><button onClick={() => { setSelectedReceipt({ fecha: '15 ago 2024', monto: 8450, metodo: 'Transferencia Bancaria', referencia: 'TRX-2024-08-001', unidad: 'Torre Aurora - Apt 11B' }); setShowReceipt(true); }} className="text-blue-600 hover:text-blue-700 text-sm font-semibold">Ver recibo</button></td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="py-3 px-4 text-sm text-slate-900">15 jul 2024</td>
                <td className="py-3 px-4 text-sm font-semibold text-slate-900">RD$ 8,450</td>
                <td className="py-3 px-4 text-sm text-slate-600">Tarjeta 4532</td>
                <td className="py-3 px-4"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Completado</span></td>
                <td className="py-3 px-4"><button onClick={() => { setSelectedReceipt({ fecha: '15 jul 2024', monto: 8450, metodo: 'Tarjeta 4532', referencia: 'TRX-2024-07-001', unidad: 'Torre Aurora - Apt 11B' }); setShowReceipt(true); }} className="text-blue-600 hover:text-blue-700 text-sm font-semibold">Ver recibo</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>


    </div>
  )

  // Sección: Operaciones
  const OperacionesSection = () => (
    <div className="space-y-6">
      {/* Reporte de Incidencias */}
      <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-2">Reportar Incidencia</h3>
            <p className="text-orange-100">Reporta problemas y da seguimiento en tiempo real</p>
          </div>
          <button onClick={() => setShowNewIncident(true)} className="px-6 py-3 bg-white text-orange-600 rounded-xl font-bold hover:shadow-xl transition-all">
            + Nueva Incidencia
          </button>
        </div>
      </div>

      {/* Seguimiento de Incidencias */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Mis Incidencias</h3>
        <div className="space-y-3">
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="font-bold text-slate-900">Ruido excesivo vecino 12A</h4>
                <p className="text-sm text-slate-600 mt-1">Asignado a: Seguridad • 12 oct</p>
              </div>
              <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold">En proceso</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setSelectedIncident(incidents[0]); setShowIncidentDetail(true); }} className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700">Ver Detalles</button>
              <button onClick={() => { setSelectedIncident(incidents[0]); setShowIncidentDetail(true); }} className="flex-1 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-200">Comentar</button>
            </div>
          </div>
          <div className="p-4 bg-red-50 rounded-xl border border-red-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="font-bold text-slate-900">Fuga de agua en estacionamiento</h4>
                <p className="text-sm text-slate-600 mt-1">Asignado a: Mantenimiento • 14 oct</p>
              </div>
              <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">Abierta</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setSelectedIncident(incidents[1]); setShowIncidentDetail(true); }} className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700">Ver Detalles</button>
              <button onClick={() => { setSelectedIncident(incidents[1]); setShowIncidentDetail(true); }} className="flex-1 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-200">Comentar</button>
            </div>
          </div>
        </div>
      </div>

      {/* Mantenimiento Preventivo */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Mantenimiento Preventivo</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-green-50 rounded-xl border border-green-200">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <h4 className="font-semibold text-slate-900">Revisión de ascensores</h4>
            </div>
            <p className="text-sm text-slate-600">Próxima revisión: 25 oct 2024</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <h4 className="font-semibold text-slate-900">Limpieza de cisternas</h4>
            </div>
            <p className="text-sm text-slate-600">Próxima limpieza: 30 oct 2024</p>
          </div>
        </div>
      </div>

      {/* Reservas de Áreas Comunes */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Reservar Áreas Comunes</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 hover:shadow-md transition-all cursor-pointer">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-3 text-2xl">
              🏊
            </div>
            <h4 className="font-semibold text-slate-900 mb-1">Piscina</h4>
            <p className="text-sm text-slate-600">Disponible 8AM - 8PM</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-200 hover:shadow-md transition-all cursor-pointer">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-3 text-2xl">
              🎉
            </div>
            <h4 className="font-semibold text-slate-900 mb-1">Salón de Eventos</h4>
            <p className="text-sm text-slate-600">Reserva previa</p>
          </div>
          <div className="p-4 bg-green-50 rounded-xl border border-green-200 hover:shadow-md transition-all cursor-pointer">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-3 text-2xl">
              💪
            </div>
            <h4 className="font-semibold text-slate-900 mb-1">Gimnasio</h4>
            <p className="text-sm text-slate-600">Disponible 6AM - 10PM</p>
          </div>
        </div>
      </div>

      {/* Registro Digital */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Registro Digital</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors text-left">
            <Users className="w-6 h-6 text-slate-600 mb-2" />
            <h4 className="font-semibold text-slate-900">Visitas</h4>
            <p className="text-sm text-slate-600">Registrar visitantes</p>
          </button>
          <button className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors text-left">
            <FileText className="w-6 h-6 text-slate-600 mb-2" />
            <h4 className="font-semibold text-slate-900">Permisos</h4>
            <p className="text-sm text-slate-600">Solicitar permisos</p>
          </button>
          <button className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors text-left">
            <Building2 className="w-6 h-6 text-slate-600 mb-2" />
            <h4 className="font-semibold text-slate-900">Mudanzas</h4>
            <p className="text-sm text-slate-600">Programar mudanzas</p>
          </button>
        </div>
      </div>
    </div>
  )

  // Sección: Gobernanza
  const GobernanzaSection = () => (
    <div className="space-y-6">
      {/* Registro Histórico */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-200">
        <div className="flex items-center gap-3 mb-3">
          <FileText className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-bold text-slate-900">Registro Histórico</h3>
        </div>
        <p className="text-slate-600 mb-4">Accede al historial completo de decisiones, actas y documentos oficiales del condominio.</p>
        <button onClick={() => setShowAssemblyHistory(true)} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
          Ver Historial Completo
        </button>
      </div>

      {/* Votaciones Virtuales */}
      <div className="bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-2">Votaciones Activas</h3>
            <p className="text-purple-100">Tu voz cuenta. Participa en las decisiones de la comunidad</p>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">
            🗳️
          </div>
        </div>
      </div>

      {/* Votaciones */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Votaciones Pendientes</h3>
        <div className="space-y-4">
          <div className="p-5 bg-purple-50 rounded-xl border border-purple-200">
            <h4 className="font-bold text-slate-900 mb-3">¿Aprobar instalación de cámaras en estacionamiento?</h4>
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">A favor</span>
                <span className="text-sm font-semibold text-slate-900">45 votos (69%)</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: '69%'}}></div>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">En contra</span>
                <span className="text-sm font-semibold text-slate-900">12 votos (18%)</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{width: '18%'}}></div>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Abstención</span>
                <span className="text-sm font-semibold text-slate-900">8 votos (13%)</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-slate-400 h-2 rounded-full" style={{width: '13%'}}></div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Cierra en 3 días</span>
              <button className="px-6 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors">
                Votar Ahora
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Documentos Oficiales */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Documentos Oficiales</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="text-3xl">📄</div>
              <div>
                <p className="font-semibold text-slate-900">Reglamento interno 2024</p>
                <p className="text-xs text-slate-600">PDF • 2.4 MB</p>
              </div>
            </div>
            <Download className="w-5 h-5 text-slate-400" />
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="text-3xl">📋</div>
              <div>
                <p className="font-semibold text-slate-900">Acta reunión septiembre</p>
                <p className="text-xs text-slate-600">PDF • 890 KB</p>
              </div>
            </div>
            <Download className="w-5 h-5 text-slate-400" />
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="text-3xl">📊</div>
              <div>
                <p className="font-semibold text-slate-900">Presupuesto anual 2024</p>
                <p className="text-xs text-slate-600">Excel • 1.2 MB</p>
              </div>
            </div>
            <Download className="w-5 h-5 text-slate-400" />
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🗺️</div>
              <div>
                <p className="font-semibold text-slate-900">Planos áreas comunes</p>
                <p className="text-xs text-slate-600">PDF • 5.8 MB</p>
              </div>
            </div>
            <Download className="w-5 h-5 text-slate-400" />
          </div>
        </div>
      </div>

      {/* Panel de Indicadores (KPIs) */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Indicadores de Gestión (KPIs)</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-green-50 rounded-xl border border-green-200">
            <p className="text-sm text-slate-600 mb-1">Tasa de Pago</p>
            <p className="text-3xl font-bold text-green-600">94%</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
            <p className="text-sm text-slate-600 mb-1">Satisfacción</p>
            <p className="text-3xl font-bold text-blue-600">4.6/5</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
            <p className="text-sm text-slate-600 mb-1">Participación</p>
            <p className="text-3xl font-bold text-purple-600">78%</p>
          </div>
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
            <p className="text-sm text-slate-600 mb-1">Incidencias</p>
            <p className="text-3xl font-bold text-amber-600">12</p>
          </div>
        </div>
      </div>

    </div>
  )

  // Sección: Asistente NUVIA
  const AsistenteSection = () => {
    const [chatMessages, setChatMessages] = useState([
      { id: 1, sender: 'assistant', text: '¡Hola! Soy NUVIA, tu asistente de IA. ¿En qué puedo ayudarte hoy?', time: 'Ahora' }
    ])
    const [chatInput, setChatInput] = useState('')

    const quickSuggestions = [
      { id: 1, text: "¿Cuál es mi saldo actual?", icon: "💰" },
      { id: 2, text: "¿Cuándo es la próxima asamblea?", icon: "📅" },
      { id: 3, text: "Estado de mi última incidencia", icon: "🔧" },
      { id: 4, text: "Horarios de áreas comunes", icon: "🏊" },
      { id: 5, text: "Configurar pago automático", icon: "🔄" },
      { id: 6, text: "¿Puedo alquilar por Airbnb?", icon: "🏠" }
    ]

    const handleSendMessage = () => {
      if (chatInput.trim() === '') return
      
      const newMessage = {
        id: chatMessages.length + 1,
        sender: 'user',
        text: chatInput,
        time: 'Ahora'
      }
      
      setChatMessages([...chatMessages, newMessage])
      setChatInput('')
      
      setTimeout(() => {
        const assistantResponse = {
          id: chatMessages.length + 2,
          sender: 'assistant',
          text: '¡Entendido! Estoy procesando tu solicitud. ¿Hay algo más en lo que pueda ayudarte?',
          time: 'Ahora'
        }
        setChatMessages(prev => [...prev, assistantResponse])
      }, 1000)
    }

    return (
      <div className="space-y-6">
        {/* Header del Asistente */}
        <div className="bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">
              🤖
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Asistente NUVIA</h3>
              <p className="text-purple-100">Disponible 24/7 para ayudarte con pagos, reservas, consultas y más</p>
            </div>
          </div>
        </div>

        {/* Chat */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {chatMessages.map(msg => (
              <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 text-sm">
                    🤖
                  </div>
                )}
                <div className={`max-w-md ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-2xl rounded-tr-none' : 'bg-slate-100 text-slate-900 rounded-2xl rounded-tl-none'} p-4`}>
                  <p className="text-sm">{msg.text}</p>
                  <span className={`text-xs mt-2 block ${msg.sender === 'user' ? 'text-blue-200' : 'text-slate-500'}`}>{msg.time}</span>
                </div>
                {msg.sender === 'user' && (
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    👤
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 p-4">
            <div className="flex gap-2 mb-3">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escribe tu pregunta..." 
                className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
              <button 
                onClick={handleSendMessage}
                className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Send className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Sugerencias Rápidas */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Sugerencias Rápidas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {quickSuggestions.map(suggestion => (
              <button 
                key={suggestion.id}
                onClick={() => setChatInput(suggestion.text)}
                className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-blue-50 hover:border-blue-300 transition-all text-left">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{suggestion.icon}</span>
                  <span className="text-sm font-semibold text-slate-900">{suggestion.text}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Funcionalidades */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <h4 className="font-bold text-slate-900">Automatización Inteligente</h4>
            </div>
            <p className="text-sm text-slate-600">Recordatorios automáticos de pagos, reportes y seguimientos sin intervención humana.</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="font-bold text-slate-900">Detección Predictiva</h4>
            </div>
            <p className="text-sm text-slate-600">Alertas preventivas de mantenimiento y detección temprana de problemas.</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <h4 className="font-bold text-slate-900">Consulta de Reglamento</h4>
            </div>
            <p className="text-sm text-slate-600">Pregunta sobre el reglamento interno y obtén respuestas instantáneas.</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-amber-600" />
              </div>
              <h4 className="font-bold text-slate-900">Gestión de Permisos</h4>
            </div>
            <p className="text-sm text-slate-600">Distinción automática entre propietarios e inquilinos con permisos específicos.</p>
          </div>
        </div>
      </div>
    )
  }

  // Sección: Perfil de Usuario
  const PerfilSection = () => (
    <div className="space-y-6">
      {/* Información Personal */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-900">Información Personal</h3>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Edit className="w-4 h-4" />
            Editar
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Nombre Completo</label>
            <input type="text" value="Iván Rodríguez" className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50" readOnly />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Correo Electrónico</label>
            <input type="email" value="ivan.rodriguez@email.com" className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50" readOnly />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Teléfono</label>
            <input type="tel" value="809-555-1234" className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50" readOnly />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Miembro Desde</label>
            <input type="text" value="Enero 2022" className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50" readOnly />
          </div>
        </div>
      </div>

      {/* Unidades */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Mis Unidades</h3>
        <div className="space-y-3">
          {user.units.map(unit => (
            <div key={unit.id} className="p-4 bg-blue-50 rounded-xl border border-blue-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white font-bold">
                  {unit.apt}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{unit.tower}</p>
                  <p className="text-sm text-slate-600">Apartamento {unit.apt}</p>
                </div>
              </div>
              <button className="w-8 h-8 bg-white rounded-lg flex items-center justify-center hover:bg-blue-100">
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Contacto de Emergencia */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Contacto de Emergencia</h3>
        <div className="p-4 bg-red-50 rounded-xl border border-red-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Phone className="w-5 h-5 text-red-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-900">Ana Rodríguez</p>
              <p className="text-sm text-slate-600">Esposa • 809-555-5678</p>
            </div>
            <button className="w-8 h-8 bg-white rounded-lg flex items-center justify-center hover:bg-red-100">
              <Edit className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Vehículos */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900">Vehículos Registrados</h3>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm">
            + Agregar
          </button>
        </div>
        <div className="space-y-3">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center">
                <Car className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Toyota Corolla 2021</p>
                <p className="text-sm text-slate-600">Placa: A123456 • Blanco</p>
              </div>
            </div>
            <button className="w-8 h-8 bg-white rounded-lg flex items-center justify-center hover:bg-slate-100">
              <Edit className="w-4 h-4 text-slate-600" />
            </button>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center">
                <Car className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Honda CRV 2023</p>
                <p className="text-sm text-slate-600">Placa: B789012 • Gris</p>
              </div>
            </div>
            <button className="w-8 h-8 bg-white rounded-lg flex items-center justify-center hover:bg-slate-100">
              <Edit className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Mascotas */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900">Mascotas</h3>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm">
            + Agregar
          </button>
        </div>
        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <PawPrint className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">Max</p>
              <p className="text-sm text-slate-600">Golden Retriever • Dorado</p>
            </div>
          </div>
          <button className="w-8 h-8 bg-white rounded-lg flex items-center justify-center hover:bg-amber-100">
            <Edit className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Configuración */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Configuración</h3>
        <div className="space-y-2">
          <button className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-slate-600" />
              <span className="font-medium text-slate-900">Configuración de cuenta</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </button>
          <button className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="font-medium text-slate-900">Notificaciones</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </button>
          <button className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-slate-600" />
              <span className="font-medium text-slate-900">Privacidad y seguridad</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </button>
        </div>
      </div>
    </div>
  )

  // Componente: Dashboard de Reportes Financieros
  const FinancialReportsDashboard = () => (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl my-8">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-bold">Reportes Financieros Completos</h2>
            <p className="text-blue-100 mt-1">Torre Aurora - Año Fiscal 2024</p>
          </div>
          <button 
            onClick={() => setShowFinancialReports(false)} 
            className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* KPIs Principales */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-semibold text-green-700 bg-green-200 px-2 py-1 rounded-full">+12%</span>
              </div>
              <p className="text-sm text-green-700 font-medium">Ingresos Totales</p>
              <p className="text-2xl font-bold text-green-900 mt-1">RD$ 5.4M</p>
              <p className="text-xs text-green-600 mt-1">Enero - Octubre 2024</p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border border-red-200">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                  <TrendingDown className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-semibold text-red-700 bg-red-200 px-2 py-1 rounded-full">+8%</span>
              </div>
              <p className="text-sm text-red-700 font-medium">Egresos Totales</p>
              <p className="text-2xl font-bold text-red-900 mt-1">RD$ 3.8M</p>
              <p className="text-xs text-red-600 mt-1">Enero - Octubre 2024</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-semibold text-blue-700 bg-blue-200 px-2 py-1 rounded-full">Positivo</span>
              </div>
              <p className="text-sm text-blue-700 font-medium">Balance Neto</p>
              <p className="text-2xl font-bold text-blue-900 mt-1">RD$ 1.6M</p>
              <p className="text-xs text-blue-600 mt-1">Superávit acumulado</p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border border-amber-200">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-semibold text-amber-700 bg-amber-200 px-2 py-1 rounded-full">-3%</span>
              </div>
              <p className="text-sm text-amber-700 font-medium">Tasa de Morosidad</p>
              <p className="text-2xl font-bold text-amber-900 mt-1">6.2%</p>
              <p className="text-xs text-amber-600 mt-1">12 unidades en mora</p>
            </div>
          </div>

          {/* Gráficos Visuales */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Gráfico de Ingresos vs Egresos por Mes */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                Ingresos vs Egresos Mensuales
              </h3>
              <div className="space-y-3">
                {[
                  { mes: 'Enero', ingresos: 525, egresos: 380, color: 'blue' },
                  { mes: 'Febrero', ingresos: 515, egresos: 395, color: 'blue' },
                  { mes: 'Marzo', ingresos: 535, egresos: 375, color: 'blue' },
                  { mes: 'Abril', ingresos: 545, egresos: 410, color: 'green' },
                  { mes: 'Mayo', ingresos: 540, egresos: 385, color: 'green' },
                  { mes: 'Junio', ingresos: 549, egresos: 405, color: 'green' },
                  { mes: 'Julio', ingresos: 542, egresos: 390, color: 'purple' },
                  { mes: 'Agosto', ingresos: 538, egresos: 400, color: 'purple' },
                  { mes: 'Septiembre', ingresos: 546, egresos: 385, color: 'purple' },
                  { mes: 'Octubre', ingresos: 540, egresos: 395, color: 'amber' },
                ].map((data, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-700">{data.mes}</span>
                      <span className="text-xs text-slate-500">Balance: RD$ {(data.ingresos - data.egresos)}K</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <div className="h-8 bg-green-100 rounded-lg overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-end px-2"
                            style={{ width: `${(data.ingresos / 600) * 100}%` }}
                          >
                            <span className="text-xs font-bold text-white">{data.ingresos}K</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="h-8 bg-red-100 rounded-lg overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-end px-2"
                            style={{ width: `${(data.egresos / 600) * 100}%` }}
                          >
                            <span className="text-xs font-bold text-white">{data.egresos}K</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-slate-600">Ingresos</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-slate-600">Egresos</span>
                </div>
              </div>
            </div>

            {/* Gráfico de Distribución de Ingresos */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-purple-600" />
                Distribución de Ingresos 2024
              </h3>
              <div className="space-y-3">
                {[
                  { categoria: 'Cuotas de Mantenimiento', monto: 3750, porcentaje: 69.4, color: 'blue' },
                  { categoria: 'Servicios Públicos', monto: 850, porcentaje: 15.7, color: 'green' },
                  { categoria: 'Reservas de Áreas', monto: 350, porcentaje: 6.5, color: 'purple' },
                  { categoria: 'Estacionamiento', monto: 275, porcentaje: 5.1, color: 'amber' },
                  { categoria: 'Multas', monto: 150, porcentaje: 2.8, color: 'red' },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700">{item.categoria}</span>
                      <span className="text-sm font-bold text-slate-900">{item.porcentaje}%</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-6 bg-slate-100 rounded-lg overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r from-${item.color}-400 to-${item.color}-600 flex items-center justify-end px-2`}
                          style={{ width: `${item.porcentaje}%` }}
                        >
                          {item.porcentaje > 10 && (
                            <span className="text-xs font-bold text-white">RD$ {item.monto}K</span>
                          )}
                        </div>
                      </div>
                      {item.porcentaje <= 10 && (
                        <span className="text-xs font-semibold text-slate-600 w-20 text-right">RD$ {item.monto}K</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gráfico de Tasa de Morosidad */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                Evolución de Morosidad
              </h3>
              <div className="space-y-4">
                {[
                  { mes: 'Ene', tasa: 8.5, unidades: 17 },
                  { mes: 'Feb', tasa: 8.2, unidades: 16 },
                  { mes: 'Mar', tasa: 7.8, unidades: 15 },
                  { mes: 'Abr', tasa: 7.5, unidades: 15 },
                  { mes: 'May', tasa: 7.0, unidades: 14 },
                  { mes: 'Jun', tasa: 6.8, unidades: 13 },
                  { mes: 'Jul', tasa: 6.5, unidades: 13 },
                  { mes: 'Ago', tasa: 6.4, unidades: 12 },
                  { mes: 'Sep', tasa: 6.3, unidades: 12 },
                  { mes: 'Oct', tasa: 6.2, unidades: 12 },
                ].map((data, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="text-sm font-medium text-slate-700 w-12">{data.mes}</span>
                    <div className="flex-1 h-8 bg-amber-100 rounded-lg overflow-hidden relative">
                      <div 
                        className="h-full bg-gradient-to-r from-amber-400 to-amber-600 transition-all duration-500"
                        style={{ width: `${(data.tasa / 10) * 100}%` }}
                      ></div>
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-700">
                        {data.tasa}% ({data.unidades})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-700 font-medium">📉 Reducción del 27% en morosidad este año</p>
              </div>
            </div>

            {/* Gráfico de Distribución de Egresos */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-red-600" />
                Distribución de Egresos 2024
              </h3>
              <div className="space-y-3">
                {[
                  { categoria: 'Nómina y Personal', monto: 1400, porcentaje: 36.8, color: 'red' },
                  { categoria: 'Mantenimiento', monto: 950, porcentaje: 25.0, color: 'orange' },
                  { categoria: 'Servicios Públicos', monto: 720, porcentaje: 18.9, color: 'amber' },
                  { categoria: 'Seguridad', monto: 450, porcentaje: 11.8, color: 'yellow' },
                  { categoria: 'Administrativos', monto: 280, porcentaje: 7.4, color: 'slate' },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700">{item.categoria}</span>
                      <span className="text-sm font-bold text-slate-900">{item.porcentaje}%</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-6 bg-slate-100 rounded-lg overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r from-${item.color}-400 to-${item.color}-600 flex items-center justify-end px-2`}
                          style={{ width: `${item.porcentaje}%` }}
                        >
                          {item.porcentaje > 10 && (
                            <span className="text-xs font-bold text-white">RD$ {item.monto}K</span>
                          )}
                        </div>
                      </div>
                      {item.porcentaje <= 10 && (
                        <span className="text-xs font-semibold text-slate-600 w-20 text-right">RD$ {item.monto}K</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabla de Ingresos por Categoría */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Ingresos por Categoría (2024)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Categoría</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Ene-Mar</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Abr-Jun</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Jul-Sep</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Oct</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Total</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">% del Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100 hover:bg-green-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Cuotas de Mantenimiento</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 1,125,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 1,125,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 1,125,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 375,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-green-700">RD$ 3,750,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">69.4%</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-green-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Servicios Públicos</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 240,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 255,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 270,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 85,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-green-700">RD$ 850,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">15.7%</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-green-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Reservas de Áreas Comunes</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 90,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 120,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 105,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 35,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-green-700">RD$ 350,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">6.5%</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-green-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Multas y Penalidades</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 45,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 52,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 38,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 15,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-green-700">RD$ 150,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">2.8%</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-green-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Estacionamiento de Visitas</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 75,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 82,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 88,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 30,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-green-700">RD$ 275,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">5.1%</td>
                  </tr>
                  <tr className="bg-green-50 font-bold">
                    <td className="py-4 px-4 text-sm text-slate-900">TOTAL INGRESOS</td>
                    <td className="py-4 px-4 text-sm text-right text-green-700">RD$ 1,575,000</td>
                    <td className="py-4 px-4 text-sm text-right text-green-700">RD$ 1,634,000</td>
                    <td className="py-4 px-4 text-sm text-right text-green-700">RD$ 1,626,000</td>
                    <td className="py-4 px-4 text-sm text-right text-green-700">RD$ 540,000</td>
                    <td className="py-4 px-4 text-sm text-right text-green-900 text-lg">RD$ 5,375,000</td>
                    <td className="py-4 px-4 text-sm text-right text-green-900">100%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Tabla de Egresos por Categoría */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-red-500 to-red-600 p-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingDown className="w-5 h-5" />
                Egresos por Categoría (2024)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Categoría</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Ene-Mar</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Abr-Jun</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Jul-Sep</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Oct</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Total</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">% del Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100 hover:bg-red-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Nómina y Personal</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 420,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 420,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 420,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 140,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-red-700">RD$ 1,400,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">36.8%</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-red-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Mantenimiento Preventivo</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 180,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 195,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 210,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 65,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-red-700">RD$ 650,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">17.1%</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-red-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Servicios Públicos</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 225,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 240,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 255,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 80,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-red-700">RD$ 800,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">21.1%</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-red-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Seguros y Legales</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 90,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 90,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 90,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 30,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-red-700">RD$ 300,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">7.9%</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-red-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Limpieza y Jardinería</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 105,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 112,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 118,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 40,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-red-700">RD$ 375,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">9.9%</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-red-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Reparaciones Correctivas</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 60,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 75,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 45,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 20,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-red-700">RD$ 200,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">5.3%</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-red-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">Administración y Tecnología</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 18,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 20,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 22,000</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-700">RD$ 15,000</td>
                    <td className="py-3 px-4 text-sm text-right font-bold text-red-700">RD$ 75,000</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-slate-900">2.0%</td>
                  </tr>
                  <tr className="bg-red-50 font-bold">
                    <td className="py-4 px-4 text-sm text-slate-900">TOTAL EGRESOS</td>
                    <td className="py-4 px-4 text-sm text-right text-red-700">RD$ 1,098,000</td>
                    <td className="py-4 px-4 text-sm text-right text-red-700">RD$ 1,152,000</td>
                    <td className="py-4 px-4 text-sm text-right text-red-700">RD$ 1,160,000</td>
                    <td className="py-4 px-4 text-sm text-right text-red-700">RD$ 390,000</td>
                    <td className="py-4 px-4 text-sm text-right text-red-900 text-lg">RD$ 3,800,000</td>
                    <td className="py-4 px-4 text-sm text-right text-red-900">100%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Resumen Ejecutivo */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              Resumen Ejecutivo
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-slate-600 mb-1">Balance Neto 2024</p>
                <p className="text-2xl font-bold text-blue-600">RD$ 1,575,000</p>
                <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +29.3% vs presupuesto
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-slate-600 mb-1">Tasa de Recaudación</p>
                <p className="text-2xl font-bold text-green-600">93.8%</p>
                <p className="text-xs text-slate-600 mt-1">Promedio mensual</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-slate-600 mb-1">Reservas Acumuladas</p>
                <p className="text-2xl font-bold text-purple-600">RD$ 2,850,000</p>
                <p className="text-xs text-slate-600 mt-1">Fondo de emergencia</p>
              </div>
            </div>
          </div>

          {/* Botones de Acción */}
          <div className="flex gap-3 justify-end">
            <button className="px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-colors flex items-center gap-2">
              <Download className="w-5 h-5" />
              Exportar PDF
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Enviar por Email
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  // Sección: Asistente
  const AssistantSection = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-[calc(100vh-200px)]">
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-6 rounded-t-2xl text-white flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-1">Asistente NUVIA</h3>
            <p className="text-purple-100">Tu asistente de IA para gestión del condominio</p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">⭐</div>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {chatMessages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-900'}`}>
                <p className="text-sm">{msg.text}</p>
                <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-blue-100' : 'text-slate-500'}`}>{msg.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 bg-white border-t border-slate-200 rounded-b-2xl">
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <Paperclip className="w-5 h-5 text-slate-600" />
            </button>
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Escribe tu pregunta..."
              className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button onClick={handleSendMessage} className="p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  // Renderizar contenido según sección activa
  const renderContent = () => {
    switch(currentSection) {
      case 'inicio': return <InicioSection />
      case 'comunicacion': return <ComunicacionSection />
      case 'finanzas': return <FinanzasSection />
      case 'operaciones': return <OperacionesSection />
      case 'gobernanza': return <GobernanzaSection />
      case 'asistente': return <AssistantSection />
      case 'perfil': return <PerfilSection />
      default: return <InicioSection />
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <Header />
        
        <main className="p-8">
          {renderContent()}
        </main>
      </div>

      {/* Botón Flotante del Asistente AI */}
      <button
        onClick={() => setShowAssistant(!showAssistant)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300 z-40 group"
      >
        <Star className="w-8 h-8 text-white fill-white" />
        <span className="absolute -top-1 -left-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold text-white">7</span>
        <div className="absolute right-full mr-3 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Asistente NUVIA
        </div>
      </button>

      {/* Dashboard de Reportes Financieros */}
      {showFinancialReports && <FinancialReportsDashboard />}

      {/* Chatbot Flotante del Asistente */}
      {showAssistant && (
        <div className="fixed bottom-24 right-4 sm:right-6 w-full sm:w-96 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-4 flex flex-col max-h-[calc(100vh-10rem)]">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-500 to-blue-600 p-3 sm:p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-8 sm:w-10 h-8 sm:h-10 bg-white/20 rounded-xl flex items-center justify-center text-lg sm:text-xl flex-shrink-0">
                ⭐
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-white text-sm sm:text-base truncate">Asistente NUVIA</h3>
                <p className="text-xs text-purple-100">En línea</p>
              </div>
            </div>
            <button 
              onClick={() => setShowAssistant(false)}
              className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 bg-slate-50 min-h-0">
            {chatMessages.map(msg => (
              <div key={msg.id} className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'assistant' && (
                  <div className="w-7 h-7 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 text-xs">
                    ⭐
                  </div>
                )}
                <div className={`max-w-[75%] ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-2xl rounded-tr-sm' : 'bg-white text-slate-900 rounded-2xl rounded-tl-sm shadow-sm'} p-3`}>
                  <p className="text-sm">{msg.text}</p>
                  <span className={`text-xs mt-1 block ${msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400'}`}>{msg.time}</span>
                </div>
                {msg.sender === 'user' && (
                  <div className="w-7 h-7 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 text-xs">
                    👤
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Suggestions */}
          <div className="p-3 bg-white border-t border-slate-200">
            <div className="grid grid-cols-2 gap-2 mb-3">
              {quickSuggestions.slice(0, 4).map(suggestion => (
                <button 
                  key={suggestion.id}
                  onClick={() => setChatInput(suggestion.text)}
                  className="p-2 bg-slate-50 rounded-lg border border-slate-200 hover:bg-purple-50 hover:border-purple-300 transition-all text-left text-xs"
                >
                  <span className="mr-1">{suggestion.icon}</span>
                  <span className="text-slate-700">{suggestion.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-2 sm:p-3 bg-white border-t border-slate-200 flex-shrink-0">
            <div className="flex gap-1 sm:gap-2 items-center">
              <input 
                type="file" 
                id="chat-file-input"
                multiple
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.length) {
                    const fileNames = Array.from(e.target.files).map(f => f.name).join(', ')
                    setChatInput(prev => prev ? prev + ` [Archivos: ${fileNames}]` : `[Archivos: ${fileNames}]`)
                  }
                }}
              />
              <button 
                onClick={() => document.getElementById('chat-file-input')?.click()}
                className="w-8 sm:w-10 h-8 sm:h-10 text-slate-600 hover:bg-slate-100 rounded-lg flex items-center justify-center transition-colors flex-shrink-0"
                title="Adjuntar archivo"
              >
                <Paperclip className="w-4 sm:w-5 h-4 sm:h-5" />
              </button>
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Pregunta..." 
                className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-xs sm:text-sm" 
              />
              <button 
                onClick={handleSendMessage}
                className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg flex items-center justify-center hover:shadow-lg transition-all flex-shrink-0"
              >
                <Send className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Recibo */}
      {showReceipt && selectedReceipt && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Header del Recibo */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 sm:p-6 rounded-t-xl sm:rounded-t-2xl text-white flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-2xl font-bold">Recibo de Pago</h2>
                <p className="text-blue-100 mt-1 text-xs sm:text-sm">Referencia: {selectedReceipt.referencia}</p>
              </div>
              <button 
                onClick={() => setShowReceipt(false)}
                className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Contenido del Recibo */}
            <div id="receipt-content" className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              {/* Logo y Info del Condominio */}
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4 pb-4 sm:pb-6 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center text-xl sm:text-2xl">
                      🏢
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900">NUVIA</h3>
                      <p className="text-xs sm:text-sm text-slate-600">Gestión Inteligente</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">Condominio Torre Aurora</p>
                  <p className="text-xs sm:text-sm text-slate-600">RNC: 123-45678-9</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs sm:text-sm font-semibold text-slate-900">Fecha de Pago</p>
                  <p className="text-base sm:text-lg font-bold text-blue-600">{selectedReceipt.fecha}</p>
                  <div className="mt-2 inline-block px-2 sm:px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    ✓ PAGADO
                  </div>
                </div>
              </div>

              {/* Información del Cliente */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 mb-1">Propietario</p>
                  <p className="text-sm sm:text-base font-bold text-slate-900">Iván Rodríguez</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 mb-1">Unidad</p>
                  <p className="text-sm sm:text-base font-bold text-slate-900">{selectedReceipt.unidad}</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 mb-1">Método de Pago</p>
                  <p className="text-sm sm:text-base font-bold text-slate-900">{selectedReceipt.metodo}</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 mb-1">Referencia</p>
                  <p className="text-sm sm:text-base font-bold text-slate-900">{selectedReceipt.referencia}</p>
                </div>
              </div>

              {/* Detalle de Conceptos */}
              <div className="border border-slate-200 rounded-lg sm:rounded-xl overflow-hidden">
                <div className="bg-slate-50 px-3 sm:px-4 py-2 sm:py-3 border-b border-slate-200">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900">Detalle de Conceptos</h4>
                </div>
                <div className="divide-y divide-slate-200">
                  <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3">
                    <span className="text-xs sm:text-sm text-slate-700">Cuota de Mantenimiento</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-900">RD$ 7,500.00</span>
                  </div>
                  <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3">
                    <span className="text-xs sm:text-sm text-slate-700">Agua</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-900">RD$ 650.00</span>
                  </div>
                  <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3">
                    <span className="text-xs sm:text-sm text-slate-700">Seguridad</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-900">RD$ 300.00</span>
                  </div>
                  <div className="flex items-center justify-between px-3 sm:px-4 py-3 sm:py-4 bg-blue-50">
                    <span className="text-sm sm:text-base font-bold text-slate-900">TOTAL PAGADO</span>
                    <span className="text-base sm:text-xl font-bold text-blue-600">RD$ {selectedReceipt.monto.toLocaleString()}.00</span>
                  </div>
                </div>
              </div>

              {/* Nota */}
              <div className="bg-slate-50 rounded-lg p-3 sm:p-4 border border-slate-200">
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>Nota:</strong> Este recibo es un comprobante oficial de pago. Consérvelo para sus registros. 
                  Para cualquier consulta, comuníquese con la administración.
                </p>
              </div>
            </div>

            {/* Footer con Botones */}
            <div className="p-4 sm:p-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-end gap-2 sm:gap-3">
              <button 
                onClick={() => setShowReceipt(false)}
                className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 bg-slate-100 text-slate-700 rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold hover:bg-slate-200 transition-colors"
              >
                Cerrar
              </button>
              <button 
                onClick={() => {
                  // Simulación de descarga de PDF
                  const receiptData = `
===========================================
           RECIBO DE PAGO - NUVIA
===========================================

Condominio: Torre Aurora
RNC: 123-45678-9

Fecha de Pago: ${selectedReceipt.fecha}
Referencia: ${selectedReceipt.referencia}
Estado: PAGADO

-------------------------------------------
PROPIETARIO
-------------------------------------------
Nombre: Iván Rodríguez
Unidad: ${selectedReceipt.unidad}

-------------------------------------------
DETALLE DE PAGO
-------------------------------------------
Cuota de Mantenimiento    RD$ 7,500.00
Agua                      RD$   650.00
Seguridad                 RD$   300.00
                         ---------------
TOTAL PAGADO             RD$ ${selectedReceipt.monto.toLocaleString()}.00

-------------------------------------------
MÉTODO DE PAGO
-------------------------------------------
${selectedReceipt.metodo}

===========================================
Este es un comprobante oficial de pago.
Consérvelo para sus registros.
===========================================
                  `.trim();
                  
                  const blob = new Blob([receiptData], { type: 'text/plain' });
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `Recibo-${selectedReceipt.referencia}.txt`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  window.URL.revokeObjectURL(url);
                }}
                className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Descargar PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Mediación */}
      {showMediation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-3 sm:p-4 rounded-t-xl sm:rounded-t-2xl text-white flex items-center justify-between flex-shrink-0">
              <div>
                <h2 className="text-base sm:text-xl font-bold">Canal de Mediación Vecinal</h2>
                <p className="text-purple-100 text-xs hidden sm:block">Resuelve conflictos de manera estructurada</p>
              </div>
              <button onClick={() => setShowMediation(false)} className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-slate-200 bg-slate-50 flex-shrink-0">
              <button onClick={() => setMediationTab('inicio')} className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${mediationTab === 'inicio' ? 'border-b-2 border-purple-600 text-purple-600 bg-white' : 'text-slate-600 hover:text-slate-900'}`}>Inicio</button>
              <button onClick={() => setMediationTab('nueva')} className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${mediationTab === 'nueva' ? 'border-b-2 border-purple-600 text-purple-600 bg-white' : 'text-slate-600 hover:text-slate-900'}`}>Nueva Solicitud</button>
              <button onClick={() => setMediationTab('historial')} className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${mediationTab === 'historial' ? 'border-b-2 border-purple-600 text-purple-600 bg-white' : 'text-slate-600 hover:text-slate-900'}`}>Historial</button>
            </div>

            {/* Contenido */}
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              {mediationTab === 'inicio' && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-3 border border-purple-200">
                    <h3 className="text-base font-bold text-slate-900 mb-2">¿Cómo funciona?</h3>
                    <div className="space-y-2">
                      <div className="flex gap-3"><div className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xs">1</div><div><p className="font-semibold text-slate-900 text-sm">Presenta tu solicitud</p><p className="text-xs text-slate-600 mt-0.5">Describe el conflicto y las partes.</p></div></div>
                      <div className="flex gap-3"><div className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xs">2</div><div><p className="font-semibold text-slate-900 text-sm">Asignación de mediador</p><p className="text-xs text-slate-600 mt-0.5">Un mediador facilita el diálogo.</p></div></div>
                      <div className="flex gap-3"><div className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xs">3</div><div><p className="font-semibold text-slate-900 text-sm">Comunicación facilitada</p><p className="text-xs text-slate-600 mt-0.5">Canal seguro y moderado.</p></div></div>
                      <div className="flex gap-3"><div className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xs">4</div><div><p className="font-semibold text-slate-900 text-sm">Resolución</p><p className="text-xs text-slate-600 mt-0.5">Acuerdo documentado.</p></div></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-blue-50 rounded-lg p-2 border border-blue-200"><div className="text-lg font-bold text-blue-600 mb-1">24</div><p className="text-xs text-slate-600">Completadas</p></div>
                    <div className="bg-green-50 rounded-lg p-2 border border-green-200"><div className="text-lg font-bold text-green-600 mb-1">92%</div><p className="text-xs text-slate-600">Éxito</p></div>
                    <div className="bg-purple-50 rounded-lg p-2 border border-purple-200"><div className="text-lg font-bold text-purple-600 mb-1">5d</div><p className="text-xs text-slate-600">Promedio</p></div>
                  </div>
                  <button onClick={() => setMediationTab('nueva')} className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all">Iniciar Nueva Mediación</button>
                </div>
              )}

              {mediationTab === 'nueva' && (
                <div className="space-y-3">
                  <div><label className="block text-xs font-semibold text-slate-700 mb-1">Tipo *</label><select value={newMediation.tipo} onChange={(e) => setNewMediation({...newMediation, tipo: e.target.value})} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"><option value="">Selecciona...</option><option value="Ruido">Ruido</option><option value="Estacionamiento">Estacionamiento</option><option value="Mantenimiento">Mantenimiento</option><option value="Convivencia">Convivencia</option><option value="Mascotas">Mascotas</option></select></div>
                  <div><label className="block text-xs font-semibold text-slate-700 mb-1">Unidades *</label><div className="grid grid-cols-3 gap-2">{['5A', '5B', '5C', '12A', '12B', '12C', '15A', '15B', '15C'].map(unit => (<label key={unit} className="flex items-center gap-1 p-2 border border-slate-200 rounded hover:bg-slate-50 cursor-pointer"><input type="checkbox" checked={newMediation.unidades.includes(unit)} onChange={(e) => { if (e.target.checked) { setNewMediation({...newMediation, unidades: [...newMediation.unidades, unit]}) } else { setNewMediation({...newMediation, unidades: newMediation.unidades.filter(u => u !== unit)}) } }} className="w-3 h-3 text-purple-600 rounded" /><span className="text-xs font-medium text-slate-700">{unit}</span></label>))}</div></div>
                  <div><label className="block text-xs font-semibold text-slate-700 mb-1">Descripción *</label><textarea value={newMediation.descripcion} onChange={(e) => setNewMediation({...newMediation, descripcion: e.target.value})} placeholder="Describe el conflicto..." className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none" rows="2" /></div>
                  <div className="grid grid-cols-2 gap-2"><div><label className="block text-xs font-semibold text-slate-700 mb-1">Urgencia</label><select value={newMediation.urgencia} onChange={(e) => setNewMediation({...newMediation, urgencia: e.target.value})} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"><option value="Baja">Baja</option><option value="Media">Media</option><option value="Alta">Alta</option></select></div><div><label className="block text-xs font-semibold text-slate-700 mb-1">Mediador</label><select value={newMediation.mediador} onChange={(e) => setNewMediation({...newMediation, mediador: e.target.value})} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"><option value="administrador">Admin</option><option value="junta">Junta</option><option value="externo">Externo</option></select></div></div>
                  <div className="flex gap-2"><button onClick={() => setMediationTab('historial')} className="flex-1 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors">Cancelar</button><button onClick={() => { if (newMediation.tipo && newMediation.unidades.length > 0 && newMediation.descripcion) { setMediations([...mediations, { id: mediations.length + 1, ...newMediation, estado: 'Pendiente', fecha: new Date().toLocaleDateString('es-ES', {year: 'numeric', month: 'short', day: 'numeric'}) }]); setNewMediation({ tipo: '', unidades: [], descripcion: '', urgencia: 'Media', mediador: 'administrador' }); setMediationTab('historial'); } }} className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all">Enviar</button></div>
                </div>
              )}

              {mediationTab === 'historial' && (
                <div className="space-y-2">
                  {mediations.length === 0 ? (
                    <div className="text-center py-12"><p className="text-slate-600 mb-4">No hay mediaciones registradas</p><button onClick={() => setMediationTab('nueva')} className="px-6 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors">Crear una nueva</button></div>
                  ) : (
                    mediations.map(med => (
                      <div key={med.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer" onClick={() => { setSelectedMediation(med); setMediationTab('detalles'); }}>
                        <div className="flex items-start justify-between mb-3"><div className="flex-1"><h4 className="font-bold text-slate-900">{med.tipo}</h4><p className="text-sm text-slate-600 mt-1">Unidades: {med.unidades.join(', ')}</p></div><div className="text-right"><span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${med.estado === 'Resuelto' ? 'bg-green-100 text-green-700' : med.estado === 'En proceso' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>{med.estado}</span></div></div>
                        <div className="flex items-center justify-between text-sm text-slate-600"><span>{med.fecha}</span><span className={`font-semibold ${med.urgencia === 'Alta' ? 'text-red-600' : med.urgencia === 'Media' ? 'text-amber-600' : 'text-green-600'}`}>{med.urgencia}</span></div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {mediationTab === 'detalles' && selectedMediation && (
                <div className="space-y-3">
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200"><h3 className="font-bold text-slate-900 mb-4">{selectedMediation.tipo}</h3><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><p className="text-xs font-semibold text-slate-600 mb-1">Unidades</p><p className="text-sm font-bold text-slate-900">{selectedMediation.unidades.join(', ')}</p></div><div><p className="text-xs font-semibold text-slate-600 mb-1">Estado</p><p className={`text-sm font-bold ${selectedMediation.estado === 'Resuelto' ? 'text-green-600' : selectedMediation.estado === 'En proceso' ? 'text-blue-600' : 'text-amber-600'}`}>{selectedMediation.estado}</p></div><div><p className="text-xs font-semibold text-slate-600 mb-1">Urgencia</p><p className={`text-sm font-bold ${selectedMediation.urgencia === 'Alta' ? 'text-red-600' : selectedMediation.urgencia === 'Media' ? 'text-amber-600' : 'text-green-600'}`}>{selectedMediation.urgencia}</p></div><div><p className="text-xs font-semibold text-slate-600 mb-1">Fecha</p><p className="text-sm font-bold text-slate-900">{selectedMediation.fecha}</p></div></div></div>
                  <div><h4 className="font-bold text-slate-900 mb-3">Descripción</h4><p className="text-slate-600 leading-relaxed">{selectedMediation.descripcion}</p></div>
                  <div><h4 className="font-bold text-slate-900 mb-3">Timeline</h4><div className="space-y-3"><div className="flex gap-4"><div className="flex-shrink-0 w-3 h-3 bg-purple-600 rounded-full mt-2"></div><div><p className="font-semibold text-slate-900">Solicitud Registrada</p><p className="text-xs text-slate-600 mt-1">{selectedMediation.fecha}</p></div></div>{selectedMediation.estado !== 'Pendiente' && (<><div className="flex gap-4"><div className="flex-shrink-0 w-3 h-3 bg-purple-600 rounded-full mt-2"></div><div><p className="font-semibold text-slate-900">Mediador Asignado</p><p className="text-xs text-slate-600 mt-1">Administrador del Condominio</p></div></div><div className="flex gap-4"><div className="flex-shrink-0 w-3 h-3 bg-purple-600 rounded-full mt-2"></div><div><p className="font-semibold text-slate-900">Comunicación Iniciada</p><p className="text-xs text-slate-600 mt-1">Se contactó a las partes</p></div></div></>
                  )}{selectedMediation.estado === 'Resuelto' && (<div className="flex gap-4"><div className="flex-shrink-0 w-3 h-3 bg-green-600 rounded-full mt-2"></div><div><p className="font-semibold text-slate-900">Acuerdo Alcanzado</p><p className="text-xs text-slate-600 mt-1">Ambas partes aceptaron la resolución</p></div></div>
                  )}</div></div>
                  {selectedMediation.estado === 'En proceso' && (<div className="bg-blue-50 rounded-xl p-4 border border-blue-200"><p className="text-sm text-blue-700 font-semibold mb-3">Próximos Pasos</p><ul className="text-sm text-blue-600 space-y-2"><li>• Espera la respuesta de la otra parte</li><li>• El mediador facilitará el diálogo</li><li>• Se buscarán soluciones mutuamente aceptables</li></ul></div>
                  )}
                  <button onClick={() => setMediationTab('historial')} className="w-full px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-colors">Volver al Historial</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Panel de Notificaciones */}
      {showNotifications && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-end p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-96 max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Notificaciones</h3>
              <button onClick={() => setShowNotifications(false)} className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center hover:bg-slate-200">
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>
            <div className="overflow-y-auto max-h-96 p-4 space-y-3">
              {notifications.map(notif => (
                <div key={notif.id} className={`p-4 rounded-xl border ${notif.read ? 'bg-slate-50 border-slate-200' : 'bg-blue-50 border-blue-200'}`}>
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900">{notif.title}</p>
                      <p className="text-sm text-slate-600 mt-1">{notif.message}</p>
                      <span className="text-xs text-slate-400 mt-2 block">{notif.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Nueva Incidencia */}
      {showNewIncident && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-2xl h-[90vh] flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-3 sm:p-4 rounded-t-xl sm:rounded-t-2xl text-white flex items-center justify-between flex-shrink-0">
              <div>
                <h2 className="text-base sm:text-xl font-bold">Reportar Nueva Incidencia</h2>
                <p className="text-orange-100 text-xs hidden sm:block">Describe el problema para que nuestro equipo pueda ayudarte</p>
              </div>
              <button onClick={() => setShowNewIncident(false)} className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Contenido */}
            <div className="p-3 sm:p-4 overflow-y-auto flex-1 space-y-3">
              {/* Tipo de Incidencia */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tipo de Incidencia *</label>
                <select value={newIncident.tipo} onChange={(e) => setNewIncident({...newIncident, tipo: e.target.value})} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option value="">Selecciona un tipo...</option>
                  <option value="Ruido">Ruido</option>
                  <option value="Mantenimiento">Mantenimiento</option>
                  <option value="Limpieza">Limpieza</option>
                  <option value="Seguridad">Seguridad</option>
                  <option value="Estacionamiento">Estacionamiento</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              {/* Ubicación */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Ubicación *</label>
                <input type="text" value={newIncident.ubicacion} onChange={(e) => setNewIncident({...newIncident, ubicacion: e.target.value})} placeholder="Ej: Torre A - Apt 12A" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Descripción *</label>
                <textarea value={newIncident.descripcion} onChange={(e) => setNewIncident({...newIncident, descripcion: e.target.value})} placeholder="Describe el problema con detalle..." className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none" rows="3" />
              </div>

              {/* Urgencia */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nivel de Urgencia</label>
                <div className="flex gap-2">
                  {['Baja', 'Media', 'Alta'].map(level => (
                    <button key={level} onClick={() => setNewIncident({...newIncident, urgencia: level})} className={`flex-1 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${newIncident.urgencia === level ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fotos */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Adjuntar Fotos</label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-3 text-center hover:border-orange-500 transition-colors cursor-pointer">
                  <p className="text-xs text-slate-600">Haz clic para cargar fotos o arrastra archivos aquí</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 p-3 sm:p-4 flex gap-2 flex-shrink-0">
              <button onClick={() => setShowNewIncident(false)} className="flex-1 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors">Cancelar</button>
              <button onClick={() => { if (newIncident.tipo && newIncident.ubicacion && newIncident.descripcion) { setIncidents([...incidents, { id: incidents.length + 1, titulo: `${newIncident.tipo} en ${newIncident.ubicacion}`, ...newIncident, estado: 'Abierta', fecha: new Date().toLocaleDateString('es-ES', {day: 'numeric', month: 'short'}), asignado: 'Pendiente' }]); setNewIncident({ tipo: '', descripcion: '', ubicacion: '', urgencia: 'Media', fotos: [] }); setShowNewIncident(false); } }} className="flex-1 px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all">Reportar</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Historial de Asambleas y Actas */}
      {showAssemblyHistory && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-3 sm:p-4 rounded-t-xl sm:rounded-t-2xl text-white flex items-center justify-between flex-shrink-0">
              <div>
                <h2 className="text-base sm:text-xl font-bold">Historial de Asambleas y Actas</h2>
                <p className="text-blue-100 text-xs hidden sm:block">Todas las decisiones, cambios y actas oficiales</p>
              </div>
              <button onClick={() => setShowAssemblyHistory(false)} className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 p-3 sm:p-4 border-b border-slate-200 flex-shrink-0 bg-slate-50">
              <button onClick={() => { setAssemblyTab('asambleas'); setSelectedAssembly(null); }} className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${assemblyTab === 'asambleas' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-100'}`}>
                Asambleas
              </button>
              <button onClick={() => { setAssemblyTab('actas'); setSelectedAssembly(null); }} className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${assemblyTab === 'actas' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-100'}`}>
                Actas
              </button>
              <button onClick={() => { setAssemblyTab('cambios'); setSelectedAssembly(null); }} className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${assemblyTab === 'cambios' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-100'}`}>
                Cambios
              </button>
            </div>

            {/* Contenido */}
            <div className="p-3 sm:p-4 overflow-y-auto flex-1 space-y-2">
              {!selectedAssembly ? (
                assemblyTab === 'asambleas' ? (
                  assemblies.map(assembly => (
                    <div key={assembly.id} onClick={() => setSelectedAssembly(assembly)} className="p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg hover:shadow-md transition-all cursor-pointer">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-200 text-blue-800">Acta #{assembly.numero}</span>
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${assembly.tipo === 'Ordinaria' ? 'bg-green-200 text-green-800' : 'bg-orange-200 text-orange-800'}`}>{assembly.tipo}</span>
                            <span className="text-xs text-slate-500">{assembly.fecha}</span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-600 mt-1">{assembly.resumen}</p>
                          <p className="text-xs text-slate-500 mt-2">Presidente: {assembly.presidente} | Asistentes: {assembly.asistentes}/{assembly.quorum}</p>
                        </div>
                        <button className="px-2 py-1 bg-blue-600 text-white rounded text-xs font-semibold hover:bg-blue-700">PDF</button>
                      </div>
                    </div>
                  ))
                ) : assemblyTab === 'actas' ? (
                  assemblies.map(assembly => (
                    <div key={assembly.id} className="p-3 sm:p-4 bg-slate-50 border border-slate-200 rounded-lg hover:shadow-md transition-all cursor-pointer">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <h4 className="font-bold text-slate-900 text-sm">Acta #{assembly.numero} - {assembly.fecha}</h4>
                          <p className="text-xs text-slate-600 mt-1">Asamblea {assembly.tipo}</p>
                          <p className="text-xs text-slate-500 mt-1">Estado: Aprobada</p>
                        </div>
                        <button className="px-2 py-1 bg-blue-600 text-white rounded text-xs font-semibold hover:bg-blue-700">PDF</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="space-y-2">
                    {assemblies.flatMap(a => a.decisiones).map((d, i) => (
                      <div key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                        <h4 className="font-bold text-slate-900 text-sm">{d.titulo}</h4>
                        <p className="text-xs text-slate-600 mt-1">Implementacion: {d.implementacion}</p>
                        <p className="text-xs text-slate-600 mt-1">Estado: {d.estado}</p>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <div>
                  <button onClick={() => setSelectedAssembly(null)} className="mb-3 px-3 py-1 bg-slate-200 text-slate-700 rounded text-xs font-semibold hover:bg-slate-300">Volver</button>
                  <div className="space-y-3">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h3 className="font-bold text-slate-900 mb-2">Acta #{selectedAssembly.numero} - {selectedAssembly.fecha}</h3>
                      <p className="text-sm text-slate-600 mb-3">{selectedAssembly.resumen}</p>
                      <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 mb-4">
                        <p><strong>Tipo:</strong> {selectedAssembly.tipo}</p>
                        <p><strong>Presidente:</strong> {selectedAssembly.presidente}</p>
                        <p><strong>Asistentes:</strong> {selectedAssembly.asistentes}/{selectedAssembly.quorum}</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-2 text-sm">Decisiones Tomadas</h4>
                      <div className="space-y-2">
                        {selectedAssembly.decisiones.map((d, i) => (
                          <div key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                            <p className="font-semibold text-slate-900 text-sm">{d.titulo}</p>
                            <p className="text-xs text-slate-600 mt-1">Votos: {d.votos.favor} favor, {d.votos.contra} contra, {d.votos.abstencion} abstenciones</p>
                            <p className="text-xs text-slate-600 mt-1">Implementacion: {d.implementacion}</p>
                            <p className="text-xs text-slate-600 mt-1">Estado: {d.estado}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 p-3 sm:p-4 flex-shrink-0">
              <button onClick={() => setShowAssemblyHistory(false)} className="w-full px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors">Cerrar</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Detalles de Incidencia */}
      {showIncidentDetail && selectedIncident && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 sm:p-6 text-white flex items-center justify-between sticky top-0">
              <div>
                <h2 className="text-lg sm:text-2xl font-bold">{selectedIncident.titulo}</h2>
                <p className="text-orange-100 text-xs sm:text-sm mt-1">ID: INC-{selectedIncident.id}</p>
              </div>
              <button onClick={() => setShowIncidentDetail(false)} className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Contenido */}
            <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              {/* Imagen representativa */}
              <div className="w-full h-48 sm:h-64 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex items-center justify-center text-6xl sm:text-8xl">
                {selectedIncident.imagen === 'speaker' ? '🔊' : '💧'}
              </div>

              {/* Información General */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="p-3 sm:p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-600 font-semibold">Estado</p>
                  <p className="text-sm sm:text-base font-bold text-slate-900 mt-1">{selectedIncident.estado}</p>
                </div>
                <div className="p-3 sm:p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-600 font-semibold">Urgencia</p>
                  <p className="text-sm sm:text-base font-bold text-red-600 mt-1">{selectedIncident.urgencia}</p>
                </div>
                <div className="p-3 sm:p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-600 font-semibold">Asignado a</p>
                  <p className="text-sm sm:text-base font-bold text-slate-900 mt-1">{selectedIncident.asignado}</p>
                </div>
                <div className="p-3 sm:p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-600 font-semibold">Fecha</p>
                  <p className="text-sm sm:text-base font-bold text-slate-900 mt-1">{selectedIncident.fecha}</p>
                </div>
              </div>

              {/* Descripción */}
              <div>
                <h3 className="font-bold text-slate-900 mb-2">Descripción</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{selectedIncident.descripcion}</p>
              </div>

              {/* Ubicación */}
              <div>
                <h3 className="font-bold text-slate-900 mb-2">Ubicación</h3>
                <div className="p-3 sm:p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600">{selectedIncident.ubicacion}</p>
                </div>
              </div>

              {/* Comentarios */}
              <div>
                <h3 className="font-bold text-slate-900 mb-3">Comentarios y Seguimiento</h3>
                <div className="space-y-3 mb-4">
                  {selectedIncident.id === 1 && (
                    <div className="p-3 sm:p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-sm text-slate-900">Seguridad</p>
                          <p className="text-xs text-slate-600">12 oct 10:30</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-700">Se ha asignado a nuestro equipo. Investigaremos el problema en horarios nocturnos.</p>
                    </div>
                  )}
                  {selectedIncident.id === 2 && (
                    <div className="p-3 sm:p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-sm text-slate-900">Mantenimiento</p>
                          <p className="text-xs text-slate-600">14 oct 14:00</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-700">Equipo en ruta para revisar la fuga. Se espera llegar en 30 minutos.</p>
                    </div>
                  )}
                </div>

                {/* Nuevo Comentario */}
                <div className="flex gap-2">
                  <input 
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Agregar comentario..."
                    className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <button className="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-semibold hover:bg-orange-700 transition-colors">
                    Enviar
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 sm:p-6 border-t border-slate-200 flex gap-2 sm:gap-3">
              <button onClick={() => setShowIncidentDetail(false)} className="flex-1 px-4 py-2 sm:py-3 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors">
                Cerrar
              </button>
              <button className="flex-1 px-4 py-2 sm:py-3 bg-orange-600 text-white rounded-lg text-sm font-semibold hover:bg-orange-700 transition-colors">
                Actualizar Estado
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

