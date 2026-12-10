import { useState, useEffect } from 'react'
import visualLogo from './logo/Visual.png'
import './App.css'

const WHATSAPP_NUM = '5549988475867'
const INSTAGRAM_URL = 'https://instagram.com/visualtechgba'
const SHEET_URL =
  'https://docs.google.com/spreadsheets/d/1owH6uqguBmgg61xGGw9ul_QTTYfox1ffsPEnvcUTtkE/export?format=csv&gid=0'

const SERVICOS_PRESENCIAIS = [
  {
    icon: 'fa-brands fa-windows',
    title: 'Formatação Windows 10',
    price: 'R$ 180',
    desc: 'Formatação limpa com instalação completa de drivers e programas essenciais.',
    features: ['Backup de dados', 'Drivers atualizados', 'Programas básicos']
  },
  {
    icon: 'fa-solid fa-laptop-code',
    title: 'Formatação Windows 11',
    price: 'R$ 200',
    desc: 'Instalação da versão mais recente do Windows otimizada para velocidade.',
    features: ['Backup de dados', 'Windows 11 atualizado', 'Configuração inicial']
  },
  {
    icon: 'fa-solid fa-hard-drive',
    title: 'Clonagem de Sistema',
    price: 'R$ 250',
    desc: 'Migração completa do HD antigo para SSD mantendo tudo exatamente igual.',
    features: ['Preserva configurações', 'Todos os programas', 'Seus arquivos intactos']
  },
  {
    icon: 'fa-solid fa-broom',
    title: 'Limpeza + Otimização',
    price: 'R$ 300',
    desc: 'Manutenção preventiva física + troca de pasta térmica + ajuste do sistema.',
    features: ['Limpeza interna completa', 'Troca de pasta térmica', 'Otimização de sistema']
  },
  {
    icon: 'fa-solid fa-computer',
    title: 'Montagem de Computador',
    price: 'R$ 400',
    desc: 'Montagem profissional com organização de cabos e testes de estabilidade.',
    features: ['Cable management limpo', 'Testes de temperatura', 'Garantia do serviço']
  }
]

const SERVICOS_REMOTOS = [
  {
    icon: 'fa-solid fa-wrench',
    title: 'Otimização Windows',
    price: 'R$ 20',
    desc: 'Ajuste rápido para destravar o sistema e melhorar o tempo de resposta.',
    features: ['Limpeza de temporários', 'Ajuste de inicialização', 'Atendimento remoto']
  },
  {
    icon: 'fa-solid fa-gamepad',
    title: 'Otimização + Jogos',
    price: 'R$ 35',
    desc: 'Ajuste focado em estabilidade de FPS e desempenho em jogos competitivos.',
    features: ['Ajuste gráfico e GPU', 'Estabilidade de FPS', 'Modo jogo avançado']
  },
  {
    icon: 'fa-solid fa-bolt',
    title: 'Otimização Completa',
    price: 'R$ 50',
    desc: 'Otimização profunda do Windows para máxima fluidez no dia a dia.',
    features: ['Limpeza profunda', 'Registro e serviços', 'Máxima performance']
  },
  {
    icon: 'fa-solid fa-crosshairs',
    title: 'Otimização + Input Lag',
    price: 'R$ 50',
    desc: 'Configuração avançada focada em menor latência para jogadores exigentes.',
    features: ['Redução de input lag', 'Tuning de rede/USB', 'Configurações pro']
  },
  {
    icon: 'fa-solid fa-rocket',
    title: 'App de Otimização',
    price: 'R$ 10/mês',
    featured: true,
    desc: 'Acesso ao aplicativo exclusivo desenvolvido pela VisualTech.',
    features: ['Software próprio', 'Atualizações mensais', 'Suporte incluído']
  }
]

const DEV_SOLUCOES = [
  {
    badge: 'WEB',
    icon: 'fa-solid fa-globe',
    title: 'Sites Institucionais',
    price: 'R$ 1.500',
    desc: 'Sites rápidos, responsivos e com visual profissional para destacar sua marca.',
    features: ['Design mobile-first', 'SEO otimizado', 'Integração WhatsApp', 'Alta velocidade']
  },
  {
    badge: 'E-COMMERCE',
    icon: 'fa-solid fa-cart-shopping',
    title: 'Lojas Virtuais',
    price: 'R$ 2.500',
    featured: true,
    desc: 'Catálogo online completo para vender seus produtos 24h com praticidade.',
    features: ['Gestão de catálogo', 'Pagamentos integrados', 'Controle de estoque', 'Painel de vendas']
  },
  {
    badge: 'SISTEMAS',
    icon: 'fa-solid fa-gears',
    title: 'Sistemas Empresariais',
    price: 'R$ 4.000',
    desc: 'Softwares sob medida para automatizar processos, estoque e finanças.',
    features: ['CRM e gestão de clientes', 'Relatórios gerenciais', 'Integração com APIs', 'Suporte dedicado']
  }
]

const FALLBACK_PRODUTOS = [
  { nome: 'NOTEBOOK NITRO 5', id: '1', descricao: 'Ryzen 7 4800H, GTX 1650, 20GB RAM, SSD NVMe 960GB — 15.6" 144Hz', foto: '', estoque: '1', valor: 'R$ 4.500,00', categoria: 'NOTEBOOK' },
  { nome: 'PROCESSADOR I5 11400', id: '2', descricao: 'Processador Intel Core i5 11400 LGA1200', foto: '', estoque: '1', valor: 'R$ 950,00', categoria: 'PROCESSADOR' },
  { nome: 'PLACA MÃE ASUS H510M-D', id: '3', descricao: 'Placa Mãe ASUS H510M-D — LGA1200', foto: '', estoque: '1', valor: 'R$ 550,00', categoria: 'PLACA-MÃE' },
  { nome: 'SSD SATA 240GB', id: '5', descricao: 'SSD SATA III 2.5" revisado e testado', foto: '', estoque: '2', valor: 'R$ 170,00', categoria: 'DISCO' }
]

function parseCSVLine(line) {
  const values = []
  let current = ''
  let inQuotes = false
  for (let j = 0; j < line.length; j++) {
    const ch = line[j]
    if (ch === '"') inQuotes = !inQuotes
    else if (ch === ',' && !inQuotes) {
      values.push(current.trim())
      current = ''
    } else current += ch
  }
  values.push(current.trim())
  return values
}

function normalizePhotoUrl(raw) {
  let url = (raw || '').replace(/"/g, '').trim()
  if (!url) return ''
  if (url.includes('imgur.com') && !url.includes('/a/') && !url.includes('i.imgur.com')) {
    const id = url.split('/').pop().split('?')[0]
    return `https://i.imgur.com/${id}.jpg`
  }
  if (url.includes('drive.google.com')) {
    const m = url.match(/\/d\/([a-zA-Z0-9-_]+)/)
    if (m) return `https://drive.google.com/uc?id=${m[1]}`
  }
  return url.startsWith('http') ? url : ''
}

function wppLink(text) {
  return `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(text)}`
}

export default function App() {
  const [serviceTab, setServiceTab] = useState('presencial')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [produtos, setProdutos] = useState([])
  const [loadingProdutos, setLoadingProdutos] = useState(true)
  const [catFilter, setCatFilter] = useState('TODOS')
  const [toast, setToast] = useState('')
  const [form, setForm] = useState({
    nome: '',
    telefone: '',
    empresa: '',
    tipoServico: '',
    urgencia: '',
    mensagem: ''
  })

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const res = await fetch(SHEET_URL)
        const text = await res.text()
        const lines = text.split('\n').filter(l => l.trim())
        const parsed = []
        for (let i = 1; i < lines.length; i++) {
          const vals = parseCSVLine(lines[i])
          if (vals.length >= 7 && vals[0]) {
            parsed.push({
              nome: vals[0].replace(/"/g, ''),
              id: vals[1].replace(/"/g, ''),
              descricao: vals[2].replace(/"/g, ''),
              foto: normalizePhotoUrl(vals[3]),
              estoque: vals[4].replace(/"/g, ''),
              valor: vals[5].replace(/"/g, ''),
              categoria: (vals[6] || 'GERAL').replace(/"/g, '').toUpperCase()
            })
          }
        }
        if (active) setProdutos(parsed.length > 0 ? parsed : FALLBACK_PRODUTOS)
      } catch {
        if (active) setProdutos(FALLBACK_PRODUTOS)
      } finally {
        if (active) setLoadingProdutos(false)
      }
    }
    load()
    return () => { active = false }
  }, [])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2600)
  }

  const categorias = ['TODOS', ...Array.from(new Set(produtos.map(p => p.categoria).filter(Boolean)))]
  const produtosFiltrados = catFilter === 'TODOS' ? produtos : produtos.filter(p => p.categoria === catFilter)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.nome.trim() || !form.telefone.trim() || !form.tipoServico || !form.mensagem.trim()) {
      showToast('Preencha nome, WhatsApp, serviço e descrição!')
      return
    }
    const msg =
      `*NOVA SOLICITAÇÃO DE ORÇAMENTO — VISUALTECH* 🚀\n\n` +
      `👤 *Nome:* ${form.nome}\n` +
      `📱 *WhatsApp:* ${form.telefone}\n` +
      (form.empresa ? `🏢 *Empresa:* ${form.empresa}\n` : '') +
      `🔧 *Serviço:* ${form.tipoServico}\n` +
      (form.urgencia ? `⏱️ *Urgência:* ${form.urgencia}\n` : '') +
      `📝 *Detalhes:* ${form.mensagem}`
    window.open(wppLink(msg), '_blank')
    showToast('Abrindo WhatsApp com seu orçamento!')
  }

  const activeServices = serviceTab === 'presencial' ? SERVICOS_PRESENCIAIS : SERVICOS_REMOTOS

  return (
    <div className="vt-app">
      {/* Top Strip */}
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span><i className="fa-solid fa-bolt"></i> Atendimento Presencial (Guaraciaba e Região) &amp; Remoto para todo o Brasil</span>
          <a href={wppLink('Olá VisualTech! Vim pelo site e gostaria de atendimento.')} target="_blank" rel="noreferrer" className="top-strip-link">
            <i className="fa-brands fa-whatsapp"></i> (49) 98847-5867
          </a>
        </div>
      </div>

      {/* Navbar */}
      <header className="header">
        <div className="container header-inner">
          <a href="#" className="brand">
            <div className="brand-logo-wrap">
              <img src={visualLogo} alt="VisualTech" className="brand-logo" />
            </div>
            <span className="brand-name">Visual<span className="gold">Tech</span></span>
          </a>

          <nav className={`nav-links ${mobileMenu ? 'open' : ''}`}>
            <a href="#servicos" onClick={() => setMobileMenu(false)}>Serviços</a>
            <a href="#loja" onClick={() => setMobileMenu(false)}>Loja</a>
            <a href="#desenvolvimento" onClick={() => setMobileMenu(false)}>Desenvolvimento</a>
            <a href="#planos" onClick={() => setMobileMenu(false)}>Planos</a>
            <a href="#sobre" onClick={() => setMobileMenu(false)}>Sobre</a>
            <a href="#orcamento" onClick={() => setMobileMenu(false)}>Orçamento</a>
          </nav>

          <div className="header-actions">
            <a href={wppLink('Olá VisualTech! Vim pelo site.')} target="_blank" rel="noreferrer" className="btn-nav-wpp">
              <i className="fa-brands fa-whatsapp"></i>
              <span>WhatsApp</span>
            </a>
            <button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">
              <i className={`fa-solid ${mobileMenu ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-ambient"></div>
        <div className="hero-grid-bg"></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-pill">
              <span className="pulse-dot"></span>
              Hardware, Otimização &amp; Desenvolvimento de Software
            </div>
            <h1 className="hero-title">
              Transformando ideias em <span className="text-gold">Potência Digital</span>
            </h1>
            <p className="hero-subtitle">
              Da montagem e otimização avançada de computadores até a criação de <strong>sites, lojas virtuais e sistemas sob medida</strong>. Tecnologia de ponta com atendimento direto e sem enrolação.
            </p>

            <div className="hero-ctas">
              <a href="#servicos" className="btn-primary-gold">
                <i className="fa-solid fa-screwdriver-wrench"></i> Ver Serviços &amp; Preços
              </a>
              <a href="#orcamento" className="btn-outline-gold">
                <i className="fa-solid fa-paper-plane"></i> Solicitar Orçamento
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-item">
                <i className="fa-solid fa-computer"></i>
                <div>
                  <strong>200+ PCs</strong>
                  <span>Montados e otimizados</span>
                </div>
              </div>
              <div className="trust-item">
                <i className="fa-solid fa-code"></i>
                <div>
                  <strong>50+ Projetos</strong>
                  <span>Sites e sistemas entregues</span>
                </div>
              </div>
              <div className="trust-item">
                <i className="fa-solid fa-headset"></i>
                <div>
                  <strong>Suporte Direto</strong>
                  <span>Presencial e remoto</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-emblem-card">
              <img src={visualLogo} alt="Logo VisualTech" className="hero-emblem-img" />
              <div className="hero-floating-stat stat-top">
                <i className="fa-solid fa-bolt"></i>
                <span>Otimização a partir de <strong>R$ 20</strong></span>
              </div>
              <div className="hero-floating-stat stat-bottom">
                <i className="fa-solid fa-code"></i>
                <span>Sites &amp; Sistemas Sob Medida</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">ATENDIMENTO PRESENCIAL &amp; REMOTO</span>
            <h2 className="section-title">Nossos <span className="text-gold">Serviços e Valores</span></h2>
            <p className="section-desc">
              Preços transparentes para manutenção, montagem e otimização de performance no seu computador ou notebook.
            </p>
          </div>

          <div className="tabs-bar">
            <button className={`tab-btn ${serviceTab === 'presencial' ? 'active' : ''}`} onClick={() => setServiceTab('presencial')}>
              <i className="fa-solid fa-screwdriver-wrench"></i> Serviços Presenciais
            </button>
            <button className={`tab-btn ${serviceTab === 'remoto' ? 'active' : ''}`} onClick={() => setServiceTab('remoto')}>
              <i className="fa-solid fa-globe"></i> Serviços Remotos (Todo Brasil)
            </button>
          </div>

          <div className="cards-grid">
            {activeServices.map((srv, idx) => (
              <div key={idx} className={`service-card ${srv.featured ? 'featured' : ''}`}>
                <div>
                  <div className="card-top">
                    <div className="card-icon-box"><i className={srv.icon}></i></div>
                    <div className="price-badge">{srv.price}</div>
                  </div>
                  <h3>{srv.title}</h3>
                  <p className="card-desc">{srv.desc}</p>
                  <ul className="feature-list">
                    {srv.features.map((f, i) => (
                      <li key={i}><i className="fa-solid fa-check"></i> {f}</li>
                    ))}
                  </ul>
                </div>
                <a
                  href={wppLink(`Olá VisualTech! Tenho interesse no serviço: *${srv.title}* (${srv.price}).`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-card-action"
                >
                  <i className="fa-brands fa-whatsapp"></i> Agendar Serviço
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Store (Google Sheets) */}
      <section id="loja" className="section alt-section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">ESTOQUE ATUALIZADO EM TEMPO REAL</span>
            <h2 className="section-title">Loja <span className="text-gold">VisualTech</span></h2>
            <p className="section-desc">
              Peças, notebooks e hardware selecionados com estoque sincronizado automaticamente.
            </p>
          </div>

          <div className="filter-pills">
            {categorias.map(c => (
              <button key={c} className={`filter-pill ${catFilter === c ? 'active' : ''}`} onClick={() => setCatFilter(c)}>
                {c}
              </button>
            ))}
          </div>

          {loadingProdutos ? (
            <div className="store-loading">Carregando catálogo atualizado...</div>
          ) : (
            <div className="store-grid">
              {produtosFiltrados.map((p, idx) => (
                <div key={p.id || idx} className="product-card">
                  <div className="product-img-box">
                    {p.foto ? (
                      <img src={p.foto} alt={p.nome} onError={(e) => { e.currentTarget.style.display = 'none' }} />
                    ) : (
                      <i className="fa-solid fa-microchip fallback-icon"></i>
                    )}
                    <span className="cat-tag">{p.categoria}</span>
                  </div>
                  <div className="product-body">
                    <h4>{p.nome}</h4>
                    <p>{p.descricao}</p>
                    <div className="product-footer">
                      <div>
                        <span className="prod-price">{p.valor}</span>
                        {p.estoque && <span className="prod-stock">Estoque: {p.estoque} un.</span>}
                      </div>
                      <a
                        href={wppLink(`Olá VisualTech! Tenho interesse no produto da loja: *${p.nome}* (${p.valor}). Ainda está disponível?`)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-buy-sm"
                      >
                        <i className="fa-brands fa-whatsapp"></i> Comprar
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Software & Web Development */}
      <section id="desenvolvimento" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">ENGENHARIA DE SOFTWARE</span>
            <h2 className="section-title">Sites, E-commerce e <span className="text-gold">Sistemas Sob Medida</span></h2>
            <p className="section-desc">
              Soluções digitais modernas com foco em conversão, velocidade e automação real para empresas.
            </p>
          </div>

          <div className="dev-grid">
            {DEV_SOLUCOES.map((d, idx) => (
              <div key={idx} className={`dev-card ${d.featured ? 'featured' : ''}`}>
                <div>
                  <div className="dev-top">
                    <span className="dev-badge">{d.badge}</span>
                    <i className={`${d.icon} dev-icon`}></i>
                  </div>
                  <h3>{d.title}</h3>
                  <p className="card-desc">{d.desc}</p>
                  <ul className="feature-list">
                    {d.features.map((f, i) => (
                      <li key={i}><i className="fa-solid fa-check"></i> {f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="dev-price-row">
                    <span>a partir de</span>
                    <strong>{d.price}</strong>
                  </div>
                  <a
                    href={wppLink(`Olá VisualTech! Quero solicitar orçamento para *${d.title}* (a partir de ${d.price}).`)}
                    target="_blank"
                    rel="noreferrer"
                    className={d.featured ? 'btn-primary-gold full-width' : 'btn-card-action'}
                  >
                    <i className="fa-brands fa-whatsapp"></i> Solicitar Orçamento
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans & Annual Packages */}
      <section id="planos" className="section alt-section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">PLANOS &amp; PACOTES EXCLUSIVOS</span>
            <h2 className="section-title">Performance Contínua para <span className="text-gold">Gamers e Empresas</span></h2>
          </div>

          <div className="dev-grid">
            <div className="dev-card">
              <div>
                <span className="dev-badge">MENSAL</span>
                <h3>Sistema de Otimização</h3>
                <p className="card-desc">Acesso ao nosso software proprietário de otimização automática com suporte.</p>
                <ul className="feature-list">
                  <li><i className="fa-solid fa-check"></i> Otimização automática Windows</li>
                  <li><i className="fa-solid fa-check"></i> Atualizações mensais</li>
                  <li><i className="fa-solid fa-check"></i> Suporte prioritário</li>
                </ul>
              </div>
              <div>
                <div className="dev-price-row"><strong>R$ 10</strong><span>/mês</span></div>
                <a href={wppLink('Olá VisualTech! Quero assinar o Sistema de Otimização (R$ 10/mês).')} target="_blank" rel="noreferrer" className="btn-card-action">
                  <i className="fa-brands fa-whatsapp"></i> Assinar Agora
                </a>
              </div>
            </div>

            <div className="dev-card featured">
              <div>
                <span className="dev-badge">GAMING ANUAL</span>
                <h3>Otimização + Overlay Gaming</h3>
                <p className="card-desc">Máximo FPS, baixa latência e overlay exclusivo para monitorar seu PC em tempo real.</p>
                <ul className="feature-list">
                  <li><i className="fa-solid fa-check"></i> Otimização completa p/ jogos</li>
                  <li><i className="fa-solid fa-check"></i> Overlay personalizado</li>
                  <li><i className="fa-solid fa-check"></i> Ajuste de FPS e input lag</li>
                </ul>
              </div>
              <div>
                <div className="dev-price-row"><strong>R$ 130</strong><span>/ano</span></div>
                <a href={wppLink('Olá VisualTech! Quero o Pacote Gaming (R$ 130/ano).')} target="_blank" rel="noreferrer" className="btn-primary-gold full-width">
                  <i className="fa-brands fa-whatsapp"></i> Contratar Pacote
                </a>
              </div>
            </div>

            <div className="dev-card">
              <div>
                <span className="dev-badge">EMPRESARIAL ANUAL</span>
                <h3>Otimização + Gestor Empresarial</h3>
                <p className="card-desc">Estabilidade, rapidez nas estações de trabalho e gestor empresarial integrado.</p>
                <ul className="feature-list">
                  <li><i className="fa-solid fa-check"></i> Otimização completa de sistemas</li>
                  <li><i className="fa-solid fa-check"></i> Gestor empresarial personalizado</li>
                  <li><i className="fa-solid fa-check"></i> Suporte técnico especializado</li>
                </ul>
              </div>
              <div>
                <div className="dev-price-row"><strong>R$ 150</strong><span>/ano</span></div>
                <a href={wppLink('Olá VisualTech! Quero o Pacote Empresarial (R$ 150/ano).')} target="_blank" rel="noreferrer" className="btn-card-action">
                  <i className="fa-brands fa-whatsapp"></i> Contratar Pacote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Founder */}
      <section id="sobre" className="section">
        <div className="container">
          <div className="founder-card">
            <div className="founder-left">
              <span className="section-kicker">QUEM ESTÁ POR TRÁS DA VISUALTECH</span>
              <h2>Erick Finger — <span className="text-gold">Engenharia &amp; Performance</span></h2>
              <p>
                Fundada em 2024, a <strong>VisualTech</strong> nasceu para unir experiência prática de bancada (mais de 200 computadores montados e otimizados) com engenharia de software full-stack (React, Node.js, Python, C# e infraestrutura Linux/Cloud).
              </p>
              <div className="tech-tags">
                <span>React.js</span><span>Node.js</span><span>Python</span><span>C# / WPF</span>
                <span>Hardware Pro</span><span>Redes &amp; Servidores</span><span>Linux &amp; Cloud</span>
              </div>
            </div>
            <div className="founder-stats">
              <div className="fstat"><strong>5+</strong><span>Anos de Experiência</span></div>
              <div className="fstat"><strong>200+</strong><span>PCs Montados</span></div>
              <div className="fstat"><strong>50+</strong><span>Projetos Entregues</span></div>
              <div className="fstat"><strong>500+</strong><span>Usuários do App</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="orcamento" className="section alt-section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">RESPOSTA RÁPIDA NO WHATSAPP</span>
            <h2 className="section-title">Solicite seu <span className="text-gold">Orçamento Sob Medida</span></h2>
          </div>

          <form className="quote-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="fg">
                <label>Nome Completo *</label>
                <input type="text" placeholder="Seu nome" value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} required />
              </div>
              <div className="fg">
                <label>WhatsApp *</label>
                <input type="tel" placeholder="(49) 99999-9999" value={form.telefone} onChange={e => setForm({ ...form, telefone: e.target.value })} required />
              </div>
              <div className="fg">
                <label>Empresa (opcional)</label>
                <input type="text" placeholder="Nome da empresa" value={form.empresa} onChange={e => setForm({ ...form, empresa: e.target.value })} />
              </div>
              <div className="fg">
                <label>Tipo de Serviço *</label>
                <select value={form.tipoServico} onChange={e => setForm({ ...form, tipoServico: e.target.value })} required>
                  <option value="">Selecione...</option>
                  <option value="Montagem / Manutenção de PC">Montagem / Manutenção de PC</option>
                  <option value="Otimização Windows / Gaming">Otimização Windows / Gaming</option>
                  <option value="Site Institucional / E-commerce">Site Institucional / E-commerce</option>
                  <option value="Sistema Empresarial Sob Medida">Sistema Empresarial Sob Medida</option>
                  <option value="Outro">Outro</option>
                </select>
              </div>
            </div>
            <div className="fg full">
              <label>Descreva o que você precisa *</label>
              <textarea rows="4" placeholder="Conte os detalhes do seu computador, problema ou projeto..." value={form.mensagem} onChange={e => setForm({ ...form, mensagem: e.target.value })} required />
            </div>
            <button type="submit" className="btn-primary-gold full-width">
              <i className="fa-brands fa-whatsapp"></i> Enviar Orçamento Direto no WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="brand">
              <div className="brand-logo-wrap"><img src={visualLogo} alt="VisualTech" className="brand-logo" /></div>
              <span className="brand-name">Visual<span className="gold">Tech</span></span>
            </div>
            <p className="footer-desc">Soluções completas em hardware, otimização de performance e desenvolvimento de sites e sistemas sob medida.</p>
          </div>
          <div className="footer-col">
            <h4>Navegação</h4>
            <a href="#servicos">Serviços &amp; Preços</a>
            <a href="#loja">Loja Online</a>
            <a href="#desenvolvimento">Sites &amp; Sistemas</a>
            <a href="#planos">Planos</a>
          </div>
          <div className="footer-col">
            <h4>Contato Oficial</h4>
            <a href={wppLink('Olá VisualTech! Vim pelo site.')} target="_blank" rel="noreferrer" className="footer-wpp">
              <i className="fa-brands fa-whatsapp"></i> (49) 98847-5867
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              <i className="fa-brands fa-instagram"></i> @visualtechgba
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">© 2026 VisualTech — Todos os direitos reservados.</div>
        </div>
      </footer>

      <a href={wppLink('Olá VisualTech! Vim pelo site.')} target="_blank" rel="noreferrer" className="floating-wpp" title="WhatsApp VisualTech">
        <i className="fa-brands fa-whatsapp"></i>
      </a>

      {toast && <div className="toast show">{toast}</div>}
    </div>
  )
}
