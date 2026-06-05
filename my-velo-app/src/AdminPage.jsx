import { useState, useEffect } from 'react'
import { pb } from './pb'

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(pb.authStore.isValid)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')

  const [formData, setFormData] = useState({
    title: '', content: '', sugar: '0g', calories: '0 kcal', carbonation: '8g/L', cssVar: '#0D5C46'
  })
  const [imageFiles, setImageFiles] = useState(null)
  const [status, setStatus] = useState('idle')

  // === 新增：用来装已上架饮料的列表 ===
  const [drinksList, setDrinksList] = useState([])

  const fetchDrinks = async () => {
    try {
      const records = await pb.collection('drinks').getFullList({ sort: '-created' })
      setDrinksList(records)
    } catch (error) {
      console.error(error)
    }
  }

  // 登入成功后，自动抓取资料
  useEffect(() => {
    if (isLoggedIn) fetchDrinks()
  }, [isLoggedIn])

  // === 新增：删除资料的功能 ===
  const handleDelete = async (id) => {
    if (window.confirm('WARNING: Initiate protocol to destroy this formulation? (This cannot be undone)')) {
      try {
        await pb.collection('drinks').delete(id)
        fetchDrinks() // 删完重新抓取，画面自动更新
      } catch (error) {
        alert('Delete Failed: ' + error.message)
      }
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    try {
      await pb.admins.authWithPassword(email, password)
      setIsLoggedIn(true)
    } catch (error) {
      setLoginError('Access Denied. 邮箱或密码错误。')
    }
  }

  const handleLogout = () => {
    pb.authStore.clear()
    setIsLoggedIn(false)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const data = new FormData()
      data.append('title', formData.title)
      data.append('content', formData.content)
      data.append('sugar', formData.sugar)
      data.append('calories', formData.calories)
      data.append('carbonation', formData.carbonation)
      data.append('cssVar', formData.cssVar)

      if (imageFiles) {
        for (let i = 0; i < imageFiles.length; i++) {
          data.append('image', imageFiles[i])
        }
      }

      await pb.collection('drinks').create(data)
      
      setStatus('success')
      setFormData({ title: '', content: '', sugar: '0g', calories: '0 kcal', carbonation: '8g/L', cssVar: '#0D5C46' })
      setImageFiles(null)
      fetchDrinks() // 上传成功后，立刻更新下面的列表
      setTimeout(() => setStatus('idle'), 3000)
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-6 font-body">
        <form onSubmit={handleLogin} className="bg-white p-10 rounded-3xl border border-[#EBE5DA] shadow-sm max-w-sm w-full space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-display font-black text-[#0D5C46] tracking-tighter">VÉLO™</h1>
            <p className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase">Admin Secure Gateway</p>
          </div>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#0D5C46]">Admin Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full border border-[#EBE5DA] rounded-xl p-3 text-sm focus:outline-none focus:border-[#0D5C46] bg-[#FDFBF7]" />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#0D5C46]">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full border border-[#EBE5DA] rounded-xl p-3 text-sm focus:outline-none focus:border-[#0D5C46] bg-[#FDFBF7]" />
            </div>
          </div>
          {loginError && <p className="text-xs font-bold text-red-500 text-center">{loginError}</p>}
          <button type="submit" className="w-full bg-[#0D5C46] text-white font-bold text-sm px-8 py-3.5 rounded-xl hover:bg-[#1A6D57] transition-all cursor-pointer active:scale-95">
            Authenticate
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-body text-[#0D5C46] pb-24">
      <header className="bg-white border-b border-[#EBE5DA] px-8 h-16 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <span className="text-xl font-display font-black tracking-tighter">VÉLO™</span>
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase border-l border-[#EBE5DA] pl-4">Admin Console</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse"></div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82]">SYSTEM ONLINE</span>
          </div>
          <button onClick={handleLogout} className="text-[10px] font-mono font-bold tracking-widest text-[#F06543] hover:underline cursor-pointer uppercase">
            [ Logout ]
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-12 px-6">
        <div className="mb-10 space-y-2">
          <h1 className="text-3xl font-display font-black tracking-tight">Deploy New Formulation</h1>
          <p className="text-sm font-medium text-[#7A8A82]">Configure botanical matrix parameters and push to live environment.</p>
        </div>

        {/* 上传表单 */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-[#EBE5DA] overflow-hidden shadow-sm">
          <div className="p-8 space-y-8">
            <div className="space-y-4">
              <h3 className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase border-b border-[#EBE5DA] pb-2">Core Identity</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-xs font-bold text-[#0D5C46]">Product Title</label>
                  <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. White Peach Oolong" className="w-full border border-[#EBE5DA] rounded-xl p-3 text-sm focus:outline-none focus:border-[#0D5C46] transition-colors bg-[#FDFBF7]" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-xs font-bold text-[#0D5C46]">Botanical Formulation (Description)</label>
                  <textarea name="content" value={formData.content} onChange={handleChange} required placeholder="Enter the micro-carbonation formula details..." className="w-full border border-[#EBE5DA] rounded-xl p-3 text-sm focus:outline-none focus:border-[#0D5C46] transition-colors bg-[#FDFBF7] h-24 resize-none" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase border-b border-[#EBE5DA] pb-2">Technical Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#0D5C46]">Sugar Volume</label>
                  <input type="text" name="sugar" value={formData.sugar} onChange={handleChange} required className="w-full border border-[#EBE5DA] rounded-xl p-3 text-sm focus:outline-none focus:border-[#0D5C46] transition-colors bg-[#FDFBF7]" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#0D5C46]">Calories</label>
                  <input type="text" name="calories" value={formData.calories} onChange={handleChange} required className="w-full border border-[#EBE5DA] rounded-xl p-3 text-sm focus:outline-none focus:border-[#0D5C46] transition-colors bg-[#FDFBF7]" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#0D5C46]">Carbonation Level</label>
                  <input type="text" name="carbonation" value={formData.carbonation} onChange={handleChange} required className="w-full border border-[#EBE5DA] rounded-xl p-3 text-sm focus:outline-none focus:border-[#0D5C46] transition-colors bg-[#FDFBF7]" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase border-b border-[#EBE5DA] pb-2">Visual Mapping</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#0D5C46]">Theme Color (HEX)</label>
                  <div className="flex gap-3">
                    <input type="color" name="cssVar" value={formData.cssVar} onChange={handleChange} className="w-12 h-12 p-1 border border-[#EBE5DA] rounded-xl cursor-pointer bg-[#FDFBF7]" />
                    <input type="text" name="cssVar" value={formData.cssVar} onChange={handleChange} required className="flex-1 border border-[#EBE5DA] rounded-xl p-3 text-sm focus:outline-none focus:border-[#0D5C46] uppercase bg-[#FDFBF7] font-mono" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#0D5C46]">Product Render (Images)</label>
                  <input type="file" multiple accept="image/*" onChange={(e) => setImageFiles(e.target.files)} className="w-full border border-[#EBE5DA] rounded-xl p-2.5 text-sm focus:outline-none focus:border-[#0D5C46] transition-colors bg-[#FDFBF7] file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-mono file:font-bold file:bg-[#0D5C46] file:text-white hover:file:bg-[#1A6D57] cursor-pointer" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#FDFBF7] border-t border-[#EBE5DA] p-6 flex items-center justify-between">
            <div>
              {status === 'success' && <span className="text-xs font-bold text-[#22C55E]">✓ Matrix Deployed Successfully</span>}
              {status === 'error' && <span className="text-xs font-bold text-red-500">⚠ Deployment Failed</span>}
            </div>
            <button type="submit" disabled={status === 'loading'} className="bg-[#0D5C46] text-white font-bold text-sm px-8 py-3 rounded-xl hover:bg-[#1A6D57] transition-all cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
              {status === 'loading' ? 'Deploying...' : 'Push to Live Database'}
            </button>
          </div>
        </form>

        {/* === 新增：管理列表区块 === */}
        <div className="mt-16 space-y-6">
          <div className="flex items-center justify-between border-b border-[#EBE5DA] pb-4">
            <h2 className="text-xl font-display font-bold tracking-tight">Active Matrix Registry</h2>
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase">{drinksList.length} Formulations Online</span>
          </div>
          
          <div className="grid gap-3">
            {drinksList.map((drink) => (
              <div key={drink.id} className="bg-white border border-[#EBE5DA] rounded-2xl p-4 flex items-center justify-between hover:border-[#1A6D57] transition-colors group">
                <div className="flex items-center gap-4">
                  {/* 缩图 */}
                  <div className="w-12 h-14 rounded-lg bg-[#FDFBF7] border border-[#EBE5DA] overflow-hidden flex-shrink-0 relative">
                    {drink.image && drink.image.length > 0 ? (
                      <img src={pb.files.getUrl(drink, drink.image[0])} alt="thumb" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#F06543]/10 text-[#F06543] text-[8px] font-mono font-bold">N/A</div>
                    )}
                  </div>
                  {/* 资料 */}
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: drink.cssVar }}></div>
                      <h4 className="text-sm font-bold text-[#0D5C46] leading-none">{drink.title}</h4>
                    </div>
                    <span className="text-[10px] font-mono text-[#7A8A82] uppercase tracking-widest block">{drink.id}</span>
                  </div>
                </div>
                {/* 杀手级删除键 */}
                <button 
                  onClick={() => handleDelete(drink.id)}
                  className="text-[10px] font-mono font-bold tracking-widest text-red-500 hover:text-white hover:bg-red-500 px-4 py-2 rounded-xl transition-all border border-transparent hover:border-red-500 cursor-pointer opacity-50 group-hover:opacity-100"
                >
                  DELETE
                </button>
              </div>
            ))}
            
            {drinksList.length === 0 && (
              <div className="text-center py-10 text-xs font-mono text-[#7A8A82] uppercase tracking-widest border border-dashed border-[#EBE5DA] rounded-2xl">
                [ No Data Matrix Found ]
              </div>
            )}
          </div>
        </div>

      </main>
    </div>
  )
}