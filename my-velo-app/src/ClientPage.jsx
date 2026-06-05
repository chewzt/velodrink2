import { useState, useEffect, useCallback } from 'react'
import { pb } from './pb'

export default function ClientPage() {
    const [drinks, setDrinks] = useState([])

    // 修复点 1：拿掉 DUMMY_COLLECTIONS 判断，直接抓 URL 里的字
    const [activeTab, setActiveTab] = useState(() => {
        const params = new URLSearchParams(window.location.search)
        return params.get('collection') || 'all'
    })

    useEffect(() => {
        pb.collection('drinks').getFullList({
            sort: '-created',
        })
            .then(records => {
                setDrinks(records)
            })
            .catch(err => console.error("PocketBase Error:", err))
    }, [])

    const handleTabChange = useCallback((tabName) => {
        setActiveTab(tabName)
        const newUrl = tabName === 'all' ? window.location.pathname : `${window.location.pathname}?collection=${tabName}`
        window.history.pushState({ path: newUrl }, '', newUrl)
    }, [])

    // 修复点 2：拿掉 DUMMY_COLLECTIONS 判断
    useEffect(() => {
        const handlePopState = () => {
            const params = new URLSearchParams(window.location.search)
            setActiveTab(params.get('collection') || 'all')
        }
        window.addEventListener('popstate', handlePopState)
        return () => window.removeEventListener('popstate', handlePopState)
    }, [])

    const displayedDrinks = activeTab === 'all' ? drinks : drinks

    return (
        <div className="min-h-screen bg-[#FDFBF7] font-body antialiased text-[#0D5C46] selection:bg-[#0D5C46] selection:text-white">

            {/* GLOBAL HEADER */}
            <header className="sticky top-0 z-50 bg-[#FDFBF7]/80 backdrop-blur-md border-b border-[#EBE5DA]">
                <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between text-xs font-bold tracking-widest text-[#7A8A82]">
                    <div className="text-[#0D5C46] font-display font-black tracking-tighter text-xl select-none">VÉLO™</div>
                    <nav className="hidden md:flex items-center gap-10 font-semibold">
                        <span className="hover:text-[#0D5C46] transition-colors cursor-pointer">Formulations</span>
                        <span className="hover:text-[#0D5C46] transition-colors cursor-pointer">Science Node</span>
                        <span className="hover:text-[#0D5C46] transition-colors cursor-pointer">Manifesto</span>
                    </nav>
                    <div className="font-mono text-[10px] bg-white border border-[#EBE5DA] px-3 py-1.5 rounded-xl text-[#0D5C46] font-bold select-none">
                        [ SYSTEM NODE // ACTIVE ]
                    </div>
                </div>
            </header>

            <main className="w-full">

                {/* SECTION 1: HERO SPLIT SCREEN */}
                <section className="w-full grid grid-cols-1 lg:grid-cols-2 border-b border-[#EBE5DA] bg-[#FDFBF7]">
                    <div className="px-6 py-16 md:px-16 md:py-28 flex flex-col justify-center lg:items-end lg:pr-24 bg-[#FDFBF7]">
                        <div className="max-w-xl w-full space-y-6 text-left">
                            <span className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase">[ BOTANICAL SEQUENCE // v2.6 ]</span>
                            <h1 className="font-display font-black text-5xl md:text-7xl tracking-tighter leading-none text-[#0D5C46]">
                                The feel good<br />botanical soda.
                            </h1>
                            <p className="text-sm md:text-base font-normal text-[#7A8A82] max-w-md leading-relaxed">
                                Real plant active extracts. Zero chemical shadows. Formulated meticulously to secure absolute physiological alignment.
                            </p>
                            <div className="pt-2">
                                <button className="bg-[#F06543] text-white font-display font-bold text-sm px-8 py-3.5 rounded-xl hover:opacity-90 transition-all cursor-pointer active:scale-95">
                                    Explore Matrix
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="w-full bg-[#0D5C46] min-h-[400px] lg:min-h-[650px] flex items-center justify-center relative overflow-hidden lg:border-l lg:border-[#EBE5DA]">
                        <video
                            src="/videos/olipop-hero.mp4"
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/5 pointer-events-none" />
                    </div>
                </section>

                <div className="max-w-7xl mx-auto">

                    {/* SECTION 2: TABBED PRODUCT GRID */}
                    <section className="px-6 py-16 md:px-12 md:py-24 space-y-12">
                        <div className="text-center space-y-4">
                            <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight text-[#0D5C46]">Active Formulations</h2>
                            <div className="inline-flex border border-[#EBE5DA] rounded-xl p-1 bg-white">
                                {['all', 'fruit', 'tea'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => handleTabChange(tab)}
                                        className={`px-5 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-widest transition-all cursor-pointer ${activeTab === tab ? 'bg-[#0D5C46] text-white' : 'text-[#7A8A82] hover:text-[#0D5C46]'}`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                            {/* 这里把原本的 SodaCard 替换成了直接手写的极简 UI 卡片 */}
                            {displayedDrinks.map((item) => (
                                <div key={item.id} className="bg-white border border-[#EBE5DA] rounded-2xl p-5 flex flex-col justify-between hover:border-[#1A6D57] transition-all group">
                                    <div className="space-y-4">
                                        {/* 图片占位符 */}
                                        {/* 真实图片渲染区 */}
                                        <div className="aspect-[4/5] w-full bg-[#FDFBF7] rounded-xl flex items-center justify-center border border-[#EBE5DA] relative overflow-hidden group-hover:border-transparent transition-all">    <div className="absolute top-3 right-3 w-3 h-3 rounded-full z-10 shadow-sm" style={{ backgroundColor: item.cssVar }}></div>

                                            {/* 判断：如果栏位里有图片，而且长度大于0，就抓第一张出来显示 */}
                                            {item.image && item.image.length > 0 ? (
                                                <img
                                                    src={pb.files.getUrl(item, item.image[0])}
                                                    alt={item.title}
                                                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                                />
                                            ) : (
                                                <span className="text-[10px] font-mono font-bold text-[#7A8A82] uppercase tracking-widest z-10 relative">NO IMAGE</span>
                                            )}
                                        </div>
                                        {/* 文字内容 */}
                                        <div className="space-y-1.5">
                                            <span className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase">{item.id}</span>
                                            <h3 className="text-lg font-display font-bold text-[#0D5C46] leading-tight group-hover:text-[#F06543] transition-colors">{item.title}</h3>
                                            <p className="text-xs text-[#7A8A82] leading-relaxed line-clamp-3">{item.content}</p>
                                        </div>
                                    </div>
                                    {/* 数据标签 */}
                                    <div className="mt-5 flex items-center gap-2">
                                        <span className="px-2.5 py-1 bg-[#FDFBF7] border border-[#EBE5DA] rounded-lg text-[9px] font-mono font-bold text-[#7A8A82]">{item.sugar} SUGAR</span>
                                        <span className="px-2.5 py-1 bg-[#FDFBF7] border border-[#EBE5DA] rounded-lg text-[9px] font-mono font-bold text-[#7A8A82]">{item.carbonation}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* SECTION 3: CENTERED BANNER BLOCK */}
                    <section className="border-t border-b border-[#EBE5DA] bg-[#0D5C46] text-[#FDFBF7] px-6 py-16 md:px-12 md:py-24 text-center space-y-6 rounded-none md:rounded-3xl">
                        <div className="max-w-2xl mx-auto space-y-4">
                            <span className="text-[10px] font-mono font-bold tracking-widest text-[#1A6D57] uppercase">[ LAB ANATOMY ]</span>
                            <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight">Why VÉLO Liquid Labs?</h2>
                            <p className="text-sm font-light leading-relaxed max-w-xl mx-auto text-[#EBE5DA]/80">
                                We abandon the high-fructose corn syrups of historical soft drinks. Every micro-dose represents an immutable string of verified raw plant inputs.
                            </p>
                        </div>
                        <div className="max-w-4xl mx-auto h-72 md:h-96 bg-white/5 rounded-3xl mt-12 border border-[#1A6D57] flex items-center justify-center p-6">
                            <span className="text-xs font-mono text-[#1A6D57]">STRUCTURAL FORMULATION MATRIX PLATFORM</span>
                        </div>
                    </section>

                    {/* SECTION 4: SOLID COLOR VIBRANT TESTIMONIAL */}
                    <section className="bg-[#F06543] text-white px-6 py-16 md:px-12 md:py-24 text-center rounded-3xl my-6 mx-4">
                        <div className="max-w-3xl mx-auto space-y-6">
                            <h2 className="text-2xl md:text-4xl font-display font-bold tracking-tight leading-snug italic">
                                "It's gently sweet and structurally clean, completely separating itself from legacy artificial options. Tastes like a liquid design."
                            </h2>
                            <p className="text-[10px] font-mono font-bold tracking-widest text-white/70 uppercase">
                                — THE TECHNICAL BEVERAGE CIRCULAR / ISSUE 04
                            </p>
                        </div>
                    </section>

                    {/* SECTION 5: 50/50 DUAL COLUMN GRID */}
                    <section className="px-6 py-16 md:px-12 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div className="bg-white border border-[#EBE5DA] rounded-3xl p-6 md:p-10 flex flex-col justify-between h-[440px]">
                            <div className="space-y-3">
                                <span className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase">MATRIX 01 // PLANT FIBER</span>
                                <h3 className="text-2xl font-display font-bold tracking-tight text-[#0D5C46]">Prebiotic Active Isolation</h3>
                                <p className="text-xs text-[#7A8A82] leading-relaxed font-normal max-w-sm">
                                    Our plant fiber structures deliver explicit digestive reinforcement without compromising the pure, high-amplitude botanical flavor signature.
                                </p>
                            </div>
                            <div className="h-40 bg-[#FDFBF7] rounded-2xl border border-[#EBE5DA] flex items-center justify-center font-mono text-[10px] text-[#7A8A82]">
                                VISUAL ASSIGNMENT DATA BUFFER
                            </div>
                        </div>

                        <div className="bg-white border border-[#EBE5DA] rounded-3xl p-6 md:p-10 flex flex-col justify-between h-[440px]">
                            <div className="space-y-3">
                                <span className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase">MATRIX 02 // REHYDRATION</span>
                                <h3 className="text-2xl font-display font-bold tracking-tight text-[#0D5C46]">Trace Hydration Systems</h3>
                                <p className="text-xs text-[#7A8A82] leading-relaxed font-normal max-w-sm">
                                    Infused with precision-harvested core minerals to catalyze intracellular fluid balance under intensive dynamic metabolic states.
                                </p>
                            </div>
                            <div className="h-40 bg-[#FDFBF7] rounded-2xl border border-[#EBE5DA] flex items-center justify-center font-mono text-[10px] text-[#7A8A82]">
                                VISUAL ASSIGNMENT DATA BUFFER
                            </div>
                        </div>
                    </section>

                    {/* SECTION 6: ASYMMETRIC INGREDIENT SPLIT */}
                    <section className="border-t border-[#EBE5DA] px-6 py-16 md:px-12 md:py-24">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <span className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase">[ REGISTRY LOG ]</span>
                                <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight text-[#0D5C46]">Made with real, non-synthesized botanical matrices.</h2>
                                <p className="text-xs text-[#7A8A82] leading-relaxed font-normal">
                                    We catalog and verify every leaf extract, root pressing, and fruit essence utilized in our labs. No chemical shadows. No compliance shortcuts.
                                </p>
                            </div>
                            <div className="flex justify-center">
                                <div className="w-56 h-56 rounded-full border-2 border-[#0D5C46] bg-white flex flex-col items-center justify-center space-y-1 transform hover:scale-105 transition-transform duration-300">
                                    <span className="text-2xl font-bold font-mono text-[#0D5C46]">100%</span>
                                    <span className="text-[9px] font-mono font-bold tracking-widest text-[#7A8A82]">VERIFIED COMPLIANCE</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* SECTION 7: SOCIAL PROOF RETAILER ROW */}
                    <section className="bg-white border-t border-b border-[#EBE5DA] py-12 px-6 text-center space-y-4">
                        <span className="text-[9px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase block">CRITICAL INTEGRATION LOOPS</span>
                        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 text-sm font-bold tracking-tighter text-[#7A8A82]/60 select-none">
                            <span className="hover:text-[#0D5C46] transition-colors">WALMART</span>
                            <span className="hover:text-[#0D5C46] transition-colors">INSTACART</span>
                            <span className="hover:text-[#0D5C46] transition-colors">WHOLE FOODS</span>
                            <span className="hover:text-[#0D5C46] transition-colors">TARGET</span>
                        </div>
                    </section>

                    {/* SECTION 8: MULTI-COLUMN FOOTER */}
                    <footer className="pt-16 pb-8 px-6 text-sm font-normal border-t border-[#EBE5DA]">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-[#EBE5DA]">

                            <div className="space-y-4">
                                <h3 className="text-[#0D5C46] font-display font-bold text-sm tracking-tight">Sign up for configuration updates.</h3>
                                <p className="text-xs text-[#7A8A82] leading-relaxed max-w-xs">Receive operational logs, limited formulation batch drops, and localized availability data.</p>
                                <form className="flex gap-2 max-w-sm" onSubmit={(e) => e.preventDefault()}>
                                    <input
                                        type="email"
                                        required
                                        placeholder="operator@vilo.labs"
                                        className="flex-1 bg-white border border-[#EBE5DA] rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-[#0D5C46] transition-all text-[#0D5C46]"
                                    />
                                    <button type="submit" className="bg-[#0D5C46] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#1A6D57] transition-colors cursor-pointer active:scale-95">
                                        Subscribe
                                    </button>
                                </form>
                            </div>

                            <div className="space-y-3 md:pl-12">
                                <h4 className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase">System Support</h4>
                                <ul className="space-y-2 text-xs font-semibold text-[#7A8A82]">
                                    <li className="hover:text-[#0D5C46] transition-colors cursor-pointer">Documentation FAQ</li>
                                    <li className="hover:text-[#0D5C46] transition-colors cursor-pointer">System Specifications</li>
                                </ul>
                            </div>

                            <div className="space-y-3">
                                <h4 className="text-[10px] font-mono font-bold tracking-widest text-[#7A8A82] uppercase">Enterprise</h4>
                                <ul className="space-y-2 text-xs font-semibold text-[#7A8A82]">
                                    <li className="hover:text-[#0D5C46] transition-colors cursor-pointer">Sustainability Protocols</li>
                                    <li className="hover:text-[#0D5C46] transition-colors cursor-pointer">Merchant API Access</li>
                                </ul>
                            </div>

                        </div>

                        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-[10px] text-[#7A8A82] tracking-wider gap-4">
                            <p>© 2026 VÉLO Liquid Labs. All rights reserved.</p>
                            <p className="font-mono text-[9px]">
                                ENGINEERED COMPLIANCE VIA POCKETBASE DEPLOYMENT STACK.
                            </p>
                        </div>
                    </footer>

                </div>
            </main>
        </div>
    )
}