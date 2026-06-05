import { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { pb } from './pb'

export default function AdminLayout() {
  const [isLoggedIn, setIsLoggedIn] = useState(pb.authStore.isValid)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const location = useLocation()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    try {
      await pb.admins.authWithPassword(email, password)
      setIsLoggedIn(true)
    } catch (error) {
      setLoginError('Invalid credentials. Please try again.')
    }
  }

  const handleLogout = () => {
    pb.authStore.clear()
    setIsLoggedIn(false)
  }

  // ==========================================
  // 画面 1：极致干净的 Standard Login 画面
  // ==========================================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm max-w-sm w-full space-y-6">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold text-gray-900">Sign in to workspace</h1>
            <p className="text-sm text-gray-500">Enter your admin details to continue.</p>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Email address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-shadow" 
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-shadow" 
              />
            </div>
          </div>

          {loginError && <p className="text-sm text-red-600 font-medium">{loginError}</p>}

          <button type="submit" className="w-full bg-black text-white font-medium text-sm px-4 py-2.5 rounded-lg hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black">
            Continue
          </button>
        </form>
      </div>
    )
  }

  // ==========================================
  // 画面 2：标准的 SaaS Dashboard Layout
  // ==========================================
  return (
    <div className="flex h-screen bg-white font-sans text-gray-900 overflow-hidden">
      
      {/* 侧边栏 (Sidebar) - 干净的白底灰边 */}
      <aside className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col shrink-0">
        <div className="h-14 flex items-center px-6 border-b border-gray-200">
          <span className="text-base font-semibold tracking-tight">VÉLO Workspace</span>
        </div>
        
        <nav className="flex-1 px-3 py-6 space-y-1">
          <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Modules</p>
          <Link 
            to="/admin/drinks" 
            className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              location.pathname.includes('/drinks') 
                ? 'bg-gray-200 text-gray-900' 
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            Formulations
          </Link>
          {/* 未来可以加更多的选单 */}
          <Link 
            to="#" 
            className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
            onClick={(e) => e.preventDefault()}
          >
            Orders <span className="ml-auto text-[10px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">Soon</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 px-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs font-medium text-gray-600">System Operational</span>
          </div>
        </div>
      </aside>

      {/* 右侧主内容区 */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-white">
        
        {/* 顶栏 (Header) - 极简的面包屑风格 */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center text-sm text-gray-500">
            <span>Admin</span>
            <span className="mx-2">/</span>
            <span className="font-medium text-gray-900">
              {location.pathname.includes('/drinks') ? 'Formulations' : 'Dashboard'}
            </span>
          </div>
          <button 
            onClick={handleLogout} 
            className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            Log out
          </button>
        </header>

        {/* 动态内容区 */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      
    </div>
  )
}