import { useState, useEffect } from 'react'
import { pb } from './pb'

export default function AdminDrinks() {
  const [view, setView] = useState('list')
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    title: '', content: '', sugar: '0g', calories: '0 kcal', carbonation: '8g/L', cssVar: '#000000'
  })
  const [imageFiles, setImageFiles] = useState(null)
  const [status, setStatus] = useState('idle')
  const [drinksList, setDrinksList] = useState([])

  const fetchDrinks = async () => {
    try {
      const records = await pb.collection('drinks').getFullList({ sort: '-created' })
      setDrinksList(records)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchDrinks()
  }, [])

  const handleOpenCreate = () => {
    setFormData({ title: '', content: '', sugar: '0g', calories: '0 kcal', carbonation: '8g/L', cssVar: '#000000' })
    setImageFiles(null)
    setEditingId(null)
    setView('create')
  }

  const handleOpenEdit = (drink) => {
    setFormData({
      title: drink.title,
      content: drink.content,
      sugar: drink.sugar,
      calories: drink.calories,
      carbonation: drink.carbonation,
      cssVar: drink.cssVar
    })
    setImageFiles(null)
    setEditingId(drink.id)
    setView('edit')
  }

  const handleCancel = () => {
    setView('list')
    setEditingId(null)
    setStatus('idle')
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
      try {
        await pb.collection('drinks').delete(id)
        fetchDrinks() 
      } catch (error) {
        alert('Delete Failed: ' + error.message)
      }
    }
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

      if (view === 'edit' && editingId) {
        await pb.collection('drinks').update(editingId, data)
      } else {
        await pb.collection('drinks').create(data)
      }

      setStatus('success')
      fetchDrinks() 
      
      setTimeout(() => {
        setStatus('idle')
        setView('list')
      }, 1500)
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  // ==========================================
  // 画面：表单模式 (Create / Edit)
  // ==========================================
  if (view === 'create' || view === 'edit') {
    return (
      // 拿掉了 max-w-5xl 和 mx-auto，改为单纯的 p-8，自然靠左填满
      <div className="p-8 pb-24 font-sans animate-fade-in w-full">
        
        <div className="flex items-center justify-between mb-8 border-b border-gray-200 pb-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              {view === 'edit' ? 'Edit Product' : 'Add New Product'}
            </h1>
            <p className="text-sm text-gray-500 mt-1">Fill in the product details below.</p>
          </div>
          <button onClick={handleCancel} className="bg-white border border-gray-300 text-gray-700 text-sm font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            Cancel
          </button>
        </div>

        {/* 表单主体 */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden max-w-4xl">
          <div className="p-6 space-y-8">
            
            {/* 基础资讯 */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5 md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Product Name</label>
                  <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. White Peach Oolong" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea name="content" value={formData.content} onChange={handleChange} required placeholder="Enter product description..." className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-24 resize-none" />
                </div>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* 规格参数 */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Product Specs</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Sugar Level</label>
                  <input type="text" name="sugar" value={formData.sugar} onChange={handleChange} required placeholder="e.g. 0g" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Calories</label>
                  <input type="text" name="calories" value={formData.calories} onChange={handleChange} required placeholder="e.g. 0 kcal" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Carbonation Level</label>
                  <input type="text" name="carbonation" value={formData.carbonation} onChange={handleChange} required placeholder="e.g. 8g/L" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                </div>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* 图片与颜色 */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Images & Appearance</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-end">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Brand Color</label>
                  <div className="flex gap-3">
                    <input type="color" name="cssVar" value={formData.cssVar} onChange={handleChange} className="h-9 w-12 rounded border border-gray-300 p-0.5 cursor-pointer" />
                    <input type="text" name="cssVar" value={formData.cssVar} onChange={handleChange} required className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono uppercase" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Product Images {view === 'edit' && <span className="text-gray-400 font-normal">(Upload to replace)</span>}
                  </label>
                  <input type="file" multiple accept="image/*" onChange={(e) => setImageFiles(e.target.files)} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 cursor-pointer border border-gray-300 rounded-lg bg-white" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 border-t border-gray-200 p-4 px-6 flex items-center justify-between">
            <div className="text-sm font-medium">
              {status === 'success' && <span className="text-green-600">✓ Successfully {view === 'edit' ? 'updated' : 'saved'}!</span>}
              {status === 'error' && <span className="text-red-600">⚠ Something went wrong.</span>}
            </div>
            <button type="submit" disabled={status === 'loading'} className="bg-blue-600 text-white text-sm font-medium px-6 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 disabled:opacity-50 transition-colors">
              {status === 'loading' ? 'Saving...' : 'Save Product'}
            </button>
          </div>
        </form>
      </div>
    )
  }

  // ==========================================
  // 画面：列表模式 (List)
  // ==========================================
  return (
    <div className="p-8 pb-24 font-sans w-full">
      
      <div className="flex items-center justify-between mb-8 border-b border-gray-200 pb-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Products</h1>
          <p className="text-sm text-gray-500 mt-1">Manage all your products here.</p>
        </div>
        <button onClick={handleOpenCreate} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
          + Add Product
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gray-50">
          <h2 className="text-sm font-semibold text-gray-700">Product List</h2>
          <span className="text-xs font-medium bg-gray-200 text-gray-700 px-2.5 py-1 rounded-full">{drinksList.length} items</span>
        </div>
        
        <div className="divide-y divide-gray-100">
          {drinksList.map((drink) => (
            <div key={drink.id} className="p-4 px-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded border border-gray-200 overflow-hidden flex-shrink-0 bg-white">
                  {drink.image && drink.image.length > 0 ? (
                    <img src={pb.files.getUrl(drink, drink.image[0])} alt="thumb" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs font-medium">No Img</div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 rounded-full border border-gray-200 shadow-sm" style={{ backgroundColor: drink.cssVar }}></div>
                    <h4 className="text-sm font-medium text-gray-900">{drink.title}</h4>
                  </div>
                  <span className="text-xs text-gray-400 font-mono">ID: {drink.id}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => handleOpenEdit(drink)}
                  className="text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(drink.id)}
                  className="text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          
          {drinksList.length === 0 && (
            <div className="text-center py-12">
              <p className="text-sm text-gray-500">No products found. Click "Add Product" to get started.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}