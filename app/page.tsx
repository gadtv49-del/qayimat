'use client'

import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, ChevronDown, Menu, MessageCircle, Moon, Search, ShieldCheck, Sparkles, Sun, X } from 'lucide-react'

const logoUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20261113-WA0094-cI1T7SN28xna7B1I8xYzM2KAmUm1Rx.jpg'
const groupUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D9%82%D8%A7%D8%A6%D9%85%D8%A9_%D8%A7%D9%84%D8%AA%D8%BA%D9%8A%D9%8A%D8%B1_%D9%88%D8%A7%D9%84%D8%AA%D8%B7%D9%88%D9%8A%D8%B1_%D8%A7%D9%84%D9%88%D8%B1%D8%AF-XcT4jNJZlPVuCGQOb2eY3g1rRhcGnZ.jpg'

const serviceCommittees = [
  'لجنة الخدمات والمرافق اليومية', 'لجنة الأسرة والمرأة والطفل', 'لجنة كبار السن وذوي الهمم',
  'لجنة الأمن والسلامة والمظهر العام', 'لجنة المطاعم والكافتيريات والمنافذ',
  'لجنة المقترحات والشكاوى والتواصل مع الأعضاء', 'لجنة العلاقات العامة والفعاليات والرحلات',
  'لجنة العضوية وشؤون الأعضاء والتسويات', 'لجنة الرعاية الصحية والطبي والوقائي',
  'لجنة المساجد والشؤون الدينية', 'لجنة الأنشطة الصيفية والمصايف والرحلات',
]
const developmentCommittees = [
  'لجنة النشاط الرياضي والفرق', 'لجنة الأكاديميات والناشئين', 'لجنة الشباب والرياضة المجتمعية',
  'لجنة صيانة الملاعب والمنشآت الرياضية', 'لجنة الألعاب الفردية والرواد',
  'لجنة الإعلام والتوثيق والمنصات الرقمية', 'لجنة الثقافة والندوات والفكر',
  'لجنة التطوير والابتكار والتحول الرقمي', 'لجنة الرعاية والموارد والأنشطة الداعمة',
  'لجنة الموازنة والرقابة المالية والترشيد', 'لجنة الشؤون القانونية والحوكمة واللوائح',
  'لجنة المتابعة والتقييم الميداني',
]
const committees = [...serviceCommittees, ...developmentCommittees]
const searchIndex = [
  { title: 'الرئيسية', detail: 'قائمة التغيير والتطوير — معاً... لنادٍ أقوى', href: '#home' },
  { title: 'الرؤية والرسالة', detail: 'نادٍ أقوى بكل أعضائه. بيئة متطورة وآمنة، تجربة تليق بالأعضاء، فرص المشاركة والإنجاز لكل الأجيال. نعمل بروح الفريق ونضع احتياجات الأعضاء في المقدمة.', href: '#vision' },
  { title: 'البرنامج الانتخابي', detail: 'الخدمات اليومية والرياضة والحوكمة وصوت العضو والأسرة والتطوير. النظافة والصيانة والمرافق والاستجابة لملاحظات الأعضاء، الفرق والأكاديميات والناشئين، الرقابة المالية وترشيد الإنفاق، المقترحات والشكاوى، الأسرة والمرأة والطفل وكبار السن وذوي الهمم وتنمية موارد النادي.', href: '#program' },
  { title: 'الجولة الانتخابية', detail: 'الحوار المباشر وأولويات الأعضاء وخطة التغيير والتطوير. نلتقي بكم ونسمع منكم ونتعرف على الأسئلة والاحتياجات.', href: '#tour' },
  { title: 'مقترحات للتطوير', detail: 'شارك فكرة أو مقترحاً مع اللجان. اختر اللجنة واكتب رسالتك، أضفها إلى لوحة المراجعة أو أرسلها مباشرة عبر واتساب.', href: '#suggestions' },
  { title: 'طلبات الأعضاء', detail: 'لوحة مراجعة المقترحات والرسائل المسجلة في الجلسة الحالية.', href: '#requests' },
  { title: 'تواصل معي', detail: 'التواصل مع قائمة التغيير والتطوير وصوتك مهم ومشاركتك تصنع الفرق.', href: '#contact' },
  ...committees.map((title) => ({ title, detail: 'لجان مشاركة الأعضاء', href: '#committees' })),
]
const normalizeSearchText = (value: string) => value.toLocaleLowerCase('ar').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').trim()
const navItems = [
  ['الرئيسية', '#home'], ['لجان الأعضاء', '#committees'], ['الرؤية والرسالة', '#vision'],
  ['البرنامج الانتخابي', '#program'], ['الجولة الانتخابية', '#tour'], ['مقترحات للتطوير', '#suggestions'],
  ['طلبات الأعضاء', '#requests'], ['تواصل معي', '#contact'],
]
const promises = [
  { n: '01', title: 'خدمات يومية أفضل', text: 'متابعة النظافة والصيانة والمرافق باستمرار، والاستجابة السريعة لملاحظات الأعضاء.' },
  { n: '02', title: 'رياضة لكل الأجيال', text: 'دعم الفرق والأكاديميات والناشئين، وتوسيع فرص المشاركة في الأنشطة الرياضية.' },
  { n: '03', title: 'إدارة واضحة ومنضبطة', text: 'تعزيز الحوكمة والرقابة المالية وترشيد الإنفاق، وإتاحة متابعة ما يتم إنجازه.' },
  { n: '04', title: 'صوت العضو مسموع', text: 'قنوات تواصل منظمة لمقترحات الأعضاء وشكاواهم، ومتابعة الطلبات حتى إغلاقها.' },
  { n: '05', title: 'أسرة النادي أولاً', text: 'أنشطة وفعاليات تراعي الأسرة والمرأة والطفل وكبار السن وذوي الهمم.' },
  { n: '06', title: 'تطوير مستدام', text: 'استثمار موارد النادي وتنمية الأنشطة الداعمة بخطط قابلة للقياس والمتابعة.' },
]

type Suggestion = { committee: string; message: string; date: string }

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [committee, setCommittee] = useState('')
  const [message, setMessage] = useState('')
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [notice, setNotice] = useState('')

  const searchResults = searchQuery.trim()
    ? searchIndex.filter((item) => normalizeSearchText(`${item.title} ${item.detail}`).includes(normalizeSearchText(searchQuery)))
    : []

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (searchResults[0]) {
      window.location.hash = searchResults[0].href
      setSearchOpen(false)
    }
  }

  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setSearchQuery('')
      setSearchOpen(false)
    }
  }

  function submitSuggestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!committee || !message.trim()) return
    setSuggestions((current) => [{ committee, message: message.trim(), date: new Intl.DateTimeFormat('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date()) }, ...current])
    setNotice('تمت إضافة مقترحك إلى لوحة المراجعة في هذه الجلسة.')
    setMessage('')
  }

  function sendWhatsApp(phone: string) {
    if (!committee || !message.trim()) {
      setNotice('اختر اللجنة واكتب رسالتك أولاً لإرسالها عبر واتساب.')
      return
    }
    const text = `مقترح إلى ${committee}\n\n${message.trim()}`
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <main dir="rtl" lang="ar" className={darkMode ? 'theme-dark' : undefined}>
      <div className="topline"><span>نادي الإعلاميين الرياضي — ٦ أكتوبر</span><span>معاً... لنادٍ أقوى</span></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="قائمة التغيير والتطوير - الرئيسية"><img src={logoUrl} alt="شعار قائمة التغيير والتطوير ونادي الإعلاميين الرياضي" /></a>
        <button className="theme-toggle" type="button" onClick={() => setDarkMode(!darkMode)} aria-label={darkMode ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'} title={darkMode ? 'الوضع النهاري' : 'الوضع الليلي'}>{darkMode ? <Sun size={19} /> : <Moon size={19} />}<span>{darkMode ? 'نهاري' : 'ليلي'}</span></button>
        <button className="menu-toggle" aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="القائمة الرئيسية">
          {navItems.map(([label, href], index) => <a key={href} className={index === 0 ? 'nav-home' : ''} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
      </header>
      <div className="search-ribbon">
        <form className="site-search" role="search" onSubmit={submitSearch}>
          <Search className="search-icon" size={20} aria-hidden="true" />
          <label className="sr-only" htmlFor="site-search-input">ابحث في الموقع والأقسام واللجان</label>
          <input id="site-search-input" type="search" value={searchQuery} onChange={(event) => { setSearchQuery(event.target.value); setSearchOpen(true) }} onFocus={() => setSearchOpen(true)} onKeyDown={handleSearchKeyDown} placeholder="ابحث في الأقسام واللجان الـ ٢٣..." autoComplete="off" aria-controls="site-search-results" aria-expanded={searchOpen && searchQuery.trim().length > 0} />
          <button type="submit" aria-label="بحث في الموقع">ابحث <Search size={17} /></button>
          {searchOpen && searchQuery.trim() && <div className="search-results" id="site-search-results" role="listbox" aria-label="نتائج البحث">{searchResults.length ? <><p className="search-results-heading">نتائج البحث · {searchResults.length.toLocaleString('ar-EG')}</p>{searchResults.slice(0, 8).map((item) => <a href={item.href} role="option" aria-selected="false" key={item.title} onClick={() => { setSearchOpen(false); setSearchQuery('') }}><span>{item.title}</span><small>{item.detail}</small><ArrowLeft size={15} /></a>)}</> : <p className="search-no-results">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>}</div>}
        </form>
      </div>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> قائمة التغيير والتطوير <span className="eyebrow-line" /></div>
          <p className="hero-intro">نادي الإعلاميين الرياضي · ٦ أكتوبر</p>
          <h1>معاً...<br /><span>لنادٍ أقوى</span></h1>
          <p className="hero-slogan">خدمة تليق بالأعضاء...<br />وتطوير يليق بالنادي</p>
          <p className="hero-desc">نؤمن أن النادي القوي يبدأ بعضوٍ شريك، وإدارةٍ تسمع، وخطةٍ تعمل من أجل الجميع.</p>
          <div className="hero-actions"><a href="#program" className="button button-gold">اكتشف البرنامج <ArrowLeft size={18} /></a><a href="#suggestions" className="text-link">شاركنا فكرتك <ArrowDown size={16} /></a></div>
          <div className="hero-stats"><div><strong>٢٣</strong><span>لجنة لمشاركة الأعضاء</span></div><i /><div><strong>صوتك</strong><span>يصنع فرقاً</span></div></div>
        </div>
        <div className="hero-art">
          <div className="gold-orbit orbit-one" /><div className="gold-orbit orbit-two" />
          <div className="logo-frame"><img src={logoUrl} alt="شعار نادي الإعلاميين الرياضي كاملاً" /></div>
          <div className="art-caption"><span>معاً</span><b>نحو مستقبل أقوى</b></div>
        </div>
        <a className="scroll-cue" href="#vision"><span>اكتشف رؤيتنا</span><ArrowDown size={15} /></a>
      </section>

      <section className="quick-band" aria-label="قيم القائمة"><div><span>١</span> العضو شريك في القرار</div><div><span>٢</span> تطوير بخطة قابلة للقياس</div><div><span>٣</span> خدمة تليق بأسرة النادي</div></section>

      <section className="section vision-section" id="vision">
        <div className="section-heading"><div><span className="kicker">ما نؤمن به</span><h2>رؤية تبدأ منكم،<br /><em>وتكبر معاً.</em></h2></div><p>النادي ليس مكاناً للرياضة فقط؛ إنه مجتمع يجمعنا. نعمل على أن تكون خدماته أقرب، وقراراته أوضح، وفرص المشاركة فيه أوسع.</p></div>
        <div className="vision-grid"><article className="vision-card vision-primary"><span className="card-index">01 / الرؤية</span><Sparkles /><h3>نادٍ أقوى بكل أعضائه</h3><p>أن يكون نادي الإعلاميين الرياضي بيئة متطورة وآمنة، تقدم تجربة تليق بأعضائها وتفتح المجال لكل الأجيال للمشاركة والإنجاز.</p></article><article className="vision-card"><span className="card-index">02 / الرسالة</span><ShieldCheck /><h3>خدمة تليق بالأعضاء...<br />وتطوير يليق بالنادي</h3><p>نعمل بروح الفريق، ونضع احتياجات الأعضاء في مقدمة الأولويات، ونحوّل الأفكار إلى مبادرات واقعية يلمس أثرها الجميع.</p></article></div>
      </section>

      <section className="section program-section" id="program">
        <div className="section-heading"><div><span className="kicker">برنامجنا الانتخابي</span><h2>وعود واضحة،<br /><em>وعمل على الأرض.</em></h2></div><p>أولويات عملية لتحقيق التوازن بين جودة الخدمة، وتطوير النشاط، وحماية موارد النادي.</p></div>
        <div className="promise-grid">{promises.map((item) => <article className="promise-card" key={item.n}><div className="promise-top"><span>{item.n}</span><ArrowUpRight size={19} /></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        <div className="program-note"><span className="note-star">✳</span><p>نبدأ بالاستماع، نحدد الأولويات مع الأعضاء، ثم نتابع التنفيذ ونعلن ما تحقق بكل وضوح.</p><a href="#suggestions">أرسل مقترحك <ArrowLeft size={16} /></a></div>
      </section>

      <section className="committee-section" id="committees">
        <div className="section committee-inner">
          <div className="section-heading committee-heading"><div><span className="kicker">مشاركة تصنع الأثر</span><h2>لجان مشاركة<br /><em>الأعضاء</em></h2></div><p>مشاركة الأعضاء وفق الضوابط المنظمة واللائحة المعتمدة.</p></div>
          <div className="committee-columns"><article className="committee-group"><div className="committee-group-head"><span className="group-count">١١ لجنة</span><h3>خدمة تليق بالأعضاء</h3><span className="group-rule" /></div><ol>{serviceCommittees.map((name, index) => <li key={name}><span>{String(index + 1).padStart(2, '0')}</span>{name}</li>)}</ol></article><article className="committee-group development-group"><div className="committee-group-head"><span className="group-count">١٢ لجنة</span><h3>وتطوير يليق بالنادي</h3><span className="group-rule" /></div><ol>{developmentCommittees.map((name, index) => <li key={name}><span>{String(index + 1).padStart(2, '0')}</span>{name}</li>)}</ol></article></div>
          <p className="committee-footnote">آلية المشاركة وتشكيل اللجان وفق الضوابط المنظمة واللائحة المعتمدة بالنادي.</p>
        </div>
      </section>

      <section className="tour-section" id="tour">
        <div className="tour-image"><img src={groupUrl} alt="الصورة الكاملة لقائمة التغيير والتطوير وشعارها وأعضاء القائمة" /></div>
        <div className="tour-copy"><span className="kicker">على أرض النادي</span><h2>نلتقي بكم،<br /><em>ونسمع منكم.</em></h2><p>الجولة الانتخابية فرصة للحوار المباشر، والتعرف على أولويات الأعضاء، والإجابة عن أسئلتكم حول خطة التغيير والتطوير.</p><a className="button button-light" href="#contact">تواصل معنا <ArrowLeft size={17} /></a></div>
      </section>

      <section className="section suggestions-section" id="suggestions">
        <div className="section-heading"><div><span className="kicker">مساحة مفتوحة للأفكار</span><h2>مقترحاتكم هي<br /><em>بداية التطوير.</em></h2></div><p>اختر اللجنة الأقرب إلى فكرتك، واكتب مقترحك. سيظهر في لوحة المراجعة لهذه الجلسة، ويمكنك أيضاً إرساله مباشرة عبر واتساب.</p></div>
        <div className="suggestion-layout"><form className="suggestion-form" onSubmit={submitSuggestion}><label htmlFor="committee-select">اللجنة المعنية</label><div className="select-wrap"><select id="committee-select" value={committee} onChange={(event) => setCommittee(event.target.value)} required><option value="" disabled>اختر اللجنة من القائمة</option>{serviceCommittees.map((name) => <option key={name} value={name}>{name}</option>)}{developmentCommittees.map((name) => <option key={name} value={name}>{name}</option>)}</select><ChevronDown size={18} /></div><label htmlFor="message">مقترحك أو رسالتك</label><textarea id="message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="اكتب فكرتك بالتفصيل..." rows={5} required maxLength={1200} /><div className="form-meta"><span>بدون بريد إلكتروني</span><span>{message.length} / ١٢٠٠</span></div><button className="button button-dark submit-button" type="submit">إضافة إلى لوحة المراجعة <ArrowLeft size={17} /></button><div className="whatsapp-actions"><button type="button" onClick={() => sendWhatsApp('201005111050')}><MessageCircle size={16} /> إرسال عبر واتساب ١</button><button type="button" onClick={() => sendWhatsApp('201029955635')}><MessageCircle size={16} /> إرسال عبر واتساب ٢</button></div>{notice && <p role="status" className="form-notice">{notice}</p>}</form>
          <aside className="review-panel" id="requests"><div className="review-head"><div><span className="kicker">طلبات الأعضاء</span><h3>لوحة المراجعة</h3></div><span className="review-count">{suggestions.length.toLocaleString('ar-EG')}</span></div><p className="review-intro">المقترحات المسجلة في هذه الجلسة، مرتبة من الأحدث.</p>{suggestions.length === 0 ? <div className="review-empty"><div className="empty-icon"><Check size={21} /></div><p>لا توجد مقترحات بعد</p><span>كن أول من يشارك بفكرة للتطوير.</span></div> : <div className="review-list" aria-live="polite">{suggestions.map((item, index) => <article className="review-item" key={`${item.date}-${index}`}><div className="review-item-top"><span>{item.committee}</span><time>{item.date}</time></div><p>{item.message}</p></article>)}</div>}</aside></div>
        <p className="storage-note">ملاحظة: حفاظاً على الخصوصية، لا نجمع البريد الإلكتروني. لوحة المراجعة هنا مؤقتة للجلسة الحالية، وإرسال واتساب يفتح تطبيقك برسالة جاهزة.</p>
      </section>

      <section className="contact-banner" id="contact"><div><span className="kicker">معاً... نادٍ أقوى</span><h2>صوتك مهم،<br /><em>ومشاركتك تصنع الفرق.</em></h2></div><a className="button button-gold" href="#suggestions">شاركنا مقترحك <ArrowLeft size={17} /></a></section>
      <footer className="site-footer"><a href="#home" className="footer-brand"><img src={logoUrl} alt="شعار قائمة التغيير والتطوير" /><span>قائمة التغيير والتطوير<small>نادي الإعلاميين الرياضي · ٦ أكتوبر</small></span></a><p>خدمة تليق بالأعضاء... وتطوير يليق بالنادي</p><a href="#home" className="back-top">العودة للأعلى ↑</a></footer>
    </main>
  )
}
