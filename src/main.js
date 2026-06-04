import './style.css'

// ─── HTML ─────────────────────────────────────────────────────────────────────
document.querySelector('#app').innerHTML = `
  <nav class="navbar" id="navbar">
    <div class="nav-container">
      <a href="#hero" class="nav-logo">
        <span class="logo-bracket">&lt;</span>MikeDev<span class="logo-bracket">/&gt;</span>
      </a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Apri menu">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links" id="nav-links">
        <li><a href="#services" class="nav-link">Servizi</a></li>
        <li><a href="#portfolio" class="nav-link">Portfolio</a></li>
        <li><a href="#pricing" class="nav-link">Prezzi</a></li>
        <li><a href="#process" class="nav-link">Processo</a></li>
        <li><a href="#testimonials" class="nav-link">Recensioni</a></li>
        <li><a href="#contact" class="nav-link btn-nav">Contattami</a></li>
      </ul>
    </div>
  </nav>

  <section class="hero" id="hero">
    <div class="hero-content">
      <div class="hero-badge">
        <span class="badge-dot"></span>
        AI-Assisted Development &mdash; Risultati Premium
      </div>
      <h1 class="hero-title">
        Costruisco Siti Web<br>
        che <span class="glitch-text" data-text="Convertono">Convertono</span>
      </h1>
      <p class="hero-subtitle" id="typing-target"></p>
      <div class="hero-cta">
        <a href="#portfolio" class="btn-primary">Vedi il Portfolio</a>
        <a href="#contact" class="btn-secondary">Parla con Me</a>
      </div>
      <div class="hero-stats">
        <div class="stat">
          <div class="stat-row">
            <span class="stat-number" data-target="47">0</span><span class="stat-unit">+</span>
          </div>
          <span class="stat-label">Progetti</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat">
          <div class="stat-row">
            <span class="stat-number" data-target="98">0</span><span class="stat-unit">%</span>
          </div>
          <span class="stat-label">Soddisfazione</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat">
          <div class="stat-row">
            <span class="stat-number" data-target="5">0</span><span class="stat-unit">+</span>
          </div>
          <span class="stat-label">Anni Esp.</span>
        </div>
      </div>
    </div>
    <div class="hero-scroll-hint">
      <span>Scorri</span>
      <div class="scroll-bar"></div>
    </div>
  </section>

  <section class="section" id="services">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">// servizi</span>
        <h2>Cosa Posso Fare per Te</h2>
        <p>Soluzioni digitali su misura per far crescere il tuo business online</p>
      </div>
      <div class="services-grid">
        <article class="service-card reveal">
          <span class="service-icon">&#127760;</span>
          <h3>Siti Web Professionali</h3>
          <p>Design personalizzato, velocit&agrave; ottimale e UX curata per ogni dispositivo. Zero template generici.</p>
          <div class="service-tech">HTML &middot; CSS &middot; JavaScript &middot; Vite</div>
        </article>
        <article class="service-card reveal">
          <span class="service-icon">&#128717;</span>
          <h3>E-commerce</h3>
          <p>Negozi online performanti con gestione prodotti, pagamenti sicuri e checkout ottimizzato per convertire.</p>
          <div class="service-tech">Shopify &middot; WooCommerce &middot; Custom</div>
        </article>
        <article class="service-card reveal">
          <span class="service-icon">&#128241;</span>
          <h3>Design Responsivo</h3>
          <p>Il tuo sito perfetto su smartphone, tablet e desktop. Mobile-first, zero compromessi sulla qualit&agrave;.</p>
          <div class="service-tech">Mobile First &middot; CSS Grid &middot; Flexbox</div>
        </article>
        <article class="service-card reveal">
          <span class="service-icon">&#9889;</span>
          <h3>Ottimizzazione SEO</h3>
          <p>Strategie tecniche per scalare i risultati Google e portare traffico organico qualificato al tuo sito.</p>
          <div class="service-tech">Core Web Vitals &middot; Schema &middot; Meta</div>
        </article>
        <article class="service-card reveal">
          <span class="service-icon">&#128640;</span>
          <h3>Landing Page</h3>
          <p>Pagine ad alta conversione progettate per campagne Google Ads e Meta Ads che generano lead.</p>
          <div class="service-tech">CRO &middot; A/B Test &middot; Analytics</div>
        </article>
        <article class="service-card reveal">
          <span class="service-icon">&#128295;</span>
          <h3>Manutenzione &amp; Supporto</h3>
          <p>Aggiornamenti, backup, sicurezza e supporto tecnico continuo. Il tuo sito in mani sicure.</p>
          <div class="service-tech">Security &middot; Updates &middot; Monitoring</div>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-alt" id="portfolio">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">// portfolio</span>
        <h2>Lavori Recenti</h2>
        <p>Alcuni dei progetti che hanno fatto la differenza per i miei clienti</p>
      </div>
      <div class="portfolio-grid">
        <article class="portfolio-card reveal">
          <div class="portfolio-preview portfolio-1">
            <div class="preview-overlay">
              <span class="preview-tag">E-commerce</span>
              <a href="#" class="preview-btn">Vedi Progetto &rarr;</a>
            </div>
          </div>
          <div class="portfolio-info">
            <h3>LuxMode Store</h3>
            <p>E-commerce fashion con 200+ prodotti, filtri avanzati e checkout ottimizzato. +340% conversioni in 3 mesi.</p>
            <div class="portfolio-tags">
              <span>Shopify</span><span>Custom Theme</span><span>SEO</span>
            </div>
          </div>
        </article>
        <article class="portfolio-card reveal">
          <div class="portfolio-preview portfolio-2">
            <div class="preview-overlay">
              <span class="preview-tag">Corporate</span>
              <a href="#" class="preview-btn">Vedi Progetto &rarr;</a>
            </div>
          </div>
          <div class="portfolio-info">
            <h3>Studio Ferrante</h3>
            <p>Sito corporate per studio legale con area clienti riservata, blog e sistema prenotazione integrato.</p>
            <div class="portfolio-tags">
              <span>Next.js</span><span>Supabase</span><span>Auth</span>
            </div>
          </div>
        </article>
        <article class="portfolio-card reveal">
          <div class="portfolio-preview portfolio-3">
            <div class="preview-overlay">
              <span class="preview-tag">Ristorazione</span>
              <a href="#" class="preview-btn">Vedi Progetto &rarr;</a>
            </div>
          </div>
          <div class="portfolio-info">
            <h3>Osteria del Borgo</h3>
            <p>Sito ristorante con menu dinamico, prenotazioni in tempo reale e integrazione Google Maps.</p>
            <div class="portfolio-tags">
              <span>Vite</span><span>Node.js</span><span>API Rest</span>
            </div>
          </div>
        </article>
      </div>
      <div class="portfolio-cta reveal">
        <a href="#contact" class="btn-primary">Parla del Tuo Progetto &rarr;</a>
      </div>
    </div>
  </section>

  <section class="section" id="why">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">// perch&eacute; scegliermi</span>
        <h2>Non Solo Codice. Strategia.</h2>
        <p>La differenza tra un sito mediocre e uno che genera business reale</p>
      </div>
      <div class="why-grid">
        <article class="why-card reveal">
          <span class="why-num">01</span>
          <span class="why-icon">&#127919;</span>
          <h3>Focus sui Risultati</h3>
          <p>Ogni scelta tecnica e di design &egrave; orientata a obiettivi misurabili: pi&ugrave; clienti, vendite e visibilit&agrave;.</p>
        </article>
        <article class="why-card reveal">
          <span class="why-num">02</span>
          <span class="why-icon">&#9889;</span>
          <h3>Velocit&agrave; di Consegna</h3>
          <p>Siti web in 7&ndash;21 giorni senza sacrificare la qualit&agrave;. Il tuo business non pu&ograve; aspettare mesi.</p>
        </article>
        <article class="why-card reveal">
          <span class="why-num">03</span>
          <span class="why-icon">&#128142;</span>
          <h3>Qualit&agrave; Premium</h3>
          <p>Codice pulito, performance elevate, design professionale. Niente template generici o soluzioni low-cost.</p>
        </article>
        <article class="why-card reveal">
          <span class="why-num">04</span>
          <span class="why-icon">&#129309;</span>
          <h3>Comunicazione Diretta</h3>
          <p>Parli direttamente con chi sviluppa. Nessun intermediario, aggiornamenti costanti e reali.</p>
        </article>
        <article class="why-card reveal">
          <span class="why-num">05</span>
          <span class="why-icon">&#128260;</span>
          <h3>Supporto Post-Lancio</h3>
          <p>Il rapporto non finisce con la consegna. Disponibile per modifiche, aggiornamenti e supporto.</p>
        </article>
        <article class="why-card reveal">
          <span class="why-num">06</span>
          <span class="why-icon">&#128202;</span>
          <h3>Data Driven</h3>
          <p>Decisioni basate su dati reali. Analytics e test A/B per ottimizzare continuamente le performance.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-alt" id="process">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">// processo</span>
        <h2>Come Lavoro</h2>
        <p>Un processo chiaro e trasparente dalla prima chiamata al lancio</p>
      </div>
      <div class="process-timeline">
        <div class="process-step reveal">
          <div class="step-number">01</div>
          <div class="step-content">
            <h3>Consulenza Gratuita</h3>
            <p>Analizziamo insieme obiettivi, target e business. Nessun impegno, solo valore concreto fin dal primo incontro.</p>
          </div>
        </div>
        <div class="process-step reveal">
          <div class="step-number">02</div>
          <div class="step-content">
            <h3>Strategia &amp; Proposta</h3>
            <p>Elaboro una strategia personalizzata con roadmap, stack tecnologico e preventivo dettagliato e trasparente.</p>
          </div>
        </div>
        <div class="process-step reveal">
          <div class="step-number">03</div>
          <div class="step-content">
            <h3>Design &amp; Prototipo</h3>
            <p>Creo wireframe e mockup ad alta fedelt&agrave;. Vedrai il risultato prima ancora di iniziare lo sviluppo.</p>
          </div>
        </div>
        <div class="process-step reveal">
          <div class="step-number">04</div>
          <div class="step-content">
            <h3>Sviluppo &amp; Testing</h3>
            <p>Sviluppo con aggiornamenti settimanali. Test completi su browser, dispositivi, performance e accessibilit&agrave;.</p>
          </div>
        </div>
        <div class="process-step reveal">
          <div class="step-number">05</div>
          <div class="step-content">
            <h3>Lancio &amp; Formazione</h3>
            <p>Deploy, SEO iniziale e sessione di formazione per gestire il sito in completa autonomia dal giorno uno.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="testimonials">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">// recensioni</span>
        <h2>Cosa Dicono i Clienti</h2>
        <p>La reputazione si costruisce un progetto alla volta</p>
      </div>
      <div class="testimonials-grid">
        <article class="testimonial-card reveal">
          <div class="t-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p class="t-text">&ldquo;Mike ha trasformato il nostro e-commerce in una macchina da vendita. In soli 3 mesi le conversioni sono aumentate del 340%. L&rsquo;investimento si &egrave; ripagato in 6 settimane.&rdquo;</p>
          <div class="t-author">
            <div class="t-avatar">SC</div>
            <div>
              <strong>Sara Colombo</strong>
              <span>CEO, LuxMode Milano</span>
            </div>
          </div>
        </article>
        <article class="testimonial-card reveal">
          <div class="t-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p class="t-text">&ldquo;Professionale, preciso e rispetta sempre le scadenze. Il sito del nostro studio &egrave; esattamente quello che avevamo immaginato, anzi di pi&ugrave;. Assolutamente consigliato.&rdquo;</p>
          <div class="t-author">
            <div class="t-avatar">AF</div>
            <div>
              <strong>Avv. Alessandro Ferrante</strong>
              <span>Studio Legale Ferrante</span>
            </div>
          </div>
        </article>
        <article class="testimonial-card reveal">
          <div class="t-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p class="t-text">&ldquo;In 10 giorni il sito era online con le prenotazioni integrate. I clienti ci trovano su Google e il telefono squilla molto pi&ugrave; di prima. Risultato eccezionale.&rdquo;</p>
          <div class="t-author">
            <div class="t-avatar">LM</div>
            <div>
              <strong>Luigi Martini</strong>
              <span>Titolare, Osteria del Borgo</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="section" id="pricing">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">// prezzi</span>
        <h2>Investimento Chiaro, Zero Sorprese</h2>
        <p>Costruisco siti con l&rsquo;ausilio dell&rsquo;intelligenza artificiale: qualit&agrave; premium, tempi ridotti, prezzi onesti.</p>
      </div>
      <div class="pricing-grid">

        <div class="pricing-card reveal">
          <div class="pricing-tag">Sito Vetrina</div>
          <div class="pricing-price">
            <span class="price-amount">&euro;500</span>
            <span class="price-note">prezzo fisso</span>
          </div>
          <div class="pricing-delivery">&#128337; Consegna entro 2 settimane</div>
          <ul class="pricing-features">
            <li>&#10003; Design personalizzato</li>
            <li>&#10003; Fino a 5 pagine</li>
            <li>&#10003; Responsivo mobile</li>
            <li>&#10003; Contatti base (email / WhatsApp)</li>
            <li>&#10003; SEO on-page essenziale</li>
            <li>&#10003; Hosting &amp; dominio esclusi</li>
            <li class="feature-no">&#10005; Form di contatto</li>
            <li class="feature-no">&#10005; Database / Area riservata</li>
          </ul>
          <a href="#contact" class="btn-secondary btn-full">Inizia il Progetto</a>
        </div>

        <div class="pricing-card pricing-featured reveal">
          <div class="pricing-badge">Pi&ugrave; Richiesto</div>
          <div class="pricing-tag">Sito Professionale</div>
          <div class="pricing-price">
            <span class="price-amount">da &euro;1.200</span>
            <span class="price-note">in base alla complessit&agrave;</span>
          </div>
          <div class="pricing-delivery">&#128337; Tempi concordati in fase di brief</div>
          <ul class="pricing-features">
            <li>&#10003; Tutto del piano Vetrina</li>
            <li>&#10003; Form di contatto / preventivo</li>
            <li>&#10003; Database e area riservata</li>
            <li>&#10003; E-commerce o prenotazioni</li>
            <li>&#10003; SEO tecnico avanzato</li>
            <li>&#10003; Integrazione Google Analytics</li>
            <li>&#10003; Pagine illimitate</li>
            <li>&#10003; Supporto 30 giorni post-lancio</li>
          </ul>
          <a href="#contact" class="btn-primary btn-full">Richiedi Preventivo</a>
        </div>

        <div class="pricing-card reveal">
          <div class="pricing-tag">Manutenzione Annuale</div>
          <div class="pricing-price">
            <span class="price-amount">&euro;600</span>
            <span class="price-note">all&rsquo;anno</span>
          </div>
          <div class="pricing-delivery">&#128337; Rinnovo annuale</div>
          <ul class="pricing-features">
            <li>&#10003; Aggiornamenti tecnici</li>
            <li>&#10003; Backup mensili</li>
            <li>&#10003; Monitoraggio uptime</li>
            <li>&#10003; Piccole modifiche ai testi</li>
            <li>&#10003; Supporto via WhatsApp</li>
            <li>&#10003; Report performance trimestrale</li>
            <li class="feature-no">&#10005; Nuove sezioni o funzionalit&agrave;</li>
            <li class="feature-no">&#10005; Redesign</li>
          </ul>
          <a href="#contact" class="btn-secondary btn-full">Attiva la Manutenzione</a>
        </div>

      </div>
      <div class="pricing-note reveal">
        <span class="pricing-note-icon">&#129504;</span>
        <p>Utilizzo l&rsquo;intelligenza artificiale come strumento professionale per accelerare i tempi e abbassare i costi &mdash; mantenendo il controllo creativo e tecnico su ogni progetto. Il risultato finale &egrave; sempre revisionato, testato e personalizzato per te.</p>
      </div>
    </div>
  </section>

  <section class="section section-alt" id="contact">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag">// contatti</span>
        <h2>Iniziamo a Lavorare</h2>
        <p>Raccontami il tuo progetto. Rispondo entro 24 ore lavorative.</p>
      </div>
      <div class="contact-layout">
        <div class="contact-info reveal">
          <div class="contact-item">
            <span class="c-icon">&#128231;</span>
            <div>
              <strong>Email</strong>
              <a href="mailto:mike@mikedev.it">mike@mikedev.it</a>
            </div>
          </div>
          <div class="contact-item">
            <span class="c-icon">&#128172;</span>
            <div>
              <strong>WhatsApp</strong>
              <a href="https://wa.me/393001234567" target="_blank" rel="noopener noreferrer">+39 300 123 4567</a>
            </div>
          </div>
          <div class="contact-item">
            <span class="c-icon">&#128336;</span>
            <div>
              <strong>Risposta</strong>
              <span>Entro 24 ore lavorative</span>
            </div>
          </div>
          <div class="contact-availability">
            <span class="avail-dot"></span>
            Disponibile per nuovi progetti
          </div>
        </div>
        <form class="contact-form reveal" id="contact-form" novalidate>
          <div class="form-row">
            <div class="form-group">
              <label for="c-name">Nome &amp; Cognome</label>
              <input type="text" id="c-name" name="name" placeholder="Mario Rossi" required>
            </div>
            <div class="form-group">
              <label for="c-email">Email</label>
              <input type="email" id="c-email" name="email" placeholder="mario@azienda.it" required>
            </div>
          </div>
          <div class="form-group">
            <label for="c-budget">Budget Indicativo</label>
            <select id="c-budget" name="budget">
              <option value="">Seleziona il tuo budget...</option>
              <option>&euro;500 &ndash; &euro;1.000 &mdash; Sito vetrina base</option>
              <option>&euro;1.000 &ndash; &euro;3.000 &mdash; Sito professionale</option>
              <option>&euro;3.000 &ndash; &euro;5.000 &mdash; E-commerce / Web app</option>
              <option>&euro;5.000+ &mdash; Progetto complesso</option>
            </select>
          </div>
          <div class="form-group">
            <label for="c-message">Descrivi il Tuo Progetto</label>
            <textarea id="c-message" name="message" rows="5" placeholder="Ciao! Ho bisogno di un sito web per la mia attivit&agrave;..." required></textarea>
          </div>
          <button type="submit" class="btn-primary btn-full" id="submit-btn">
            <span class="btn-text">Invia Messaggio</span>
            <span class="btn-arrow">&rarr;</span>
          </button>
        </form>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="nav-logo footer-logo">
            <span class="logo-bracket">&lt;</span>MikeDev<span class="logo-bracket">/&gt;</span>
          </div>
          <p>Costruisco esperienze digitali<br>che fanno crescere il business.</p>
        </div>
        <div class="footer-links">
          <div class="footer-col">
            <strong>Navigazione</strong>
            <a href="#services">Servizi</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#why">Perch&eacute; Me</a>
            <a href="#process">Processo</a>
            <a href="#contact">Contatti</a>
          </div>
          <div class="footer-col">
            <strong>Servizi</strong>
            <a href="#services">Siti Web</a>
            <a href="#services">E-commerce</a>
            <a href="#services">Landing Page</a>
            <a href="#services">SEO</a>
            <a href="#services">Manutenzione</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2025 MikeDev &mdash; Tutti i diritti riservati</span>
        <span class="footer-tag">Built with &hearts; &amp; Vite</span>
      </div>
    </div>
  </footer>
`

// ─── SMOOTH SCROLL ────────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href')
    if (href === '#') return
    const target = document.querySelector(href)
    if (!target) return
    e.preventDefault()
    target.scrollIntoView({ behavior: 'smooth' })
  })
})

// ─── MATRIX RAIN ─────────────────────────────────────────────────────────────
function initMatrixRain() {
  const canvas = document.getElementById('matrix-canvas')
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const CHARS = 'アイウエオカキクケコサシスセソABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()'
  const FONT_SIZE = 14
  let drops = []

  function resize() {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    drops = Array(Math.floor(canvas.width / FONT_SIZE)).fill(1)
  }

  resize()
  window.addEventListener('resize', resize, { passive: true })

  setInterval(() => {
    // fade: sovrascrive con nero semi-trasparente → con mix-blend-mode:screen
    // il nero diventa trasparente, quindi le scie vecchie svaniscono gradualmente
    ctx.fillStyle = 'rgba(0, 0, 0, 0.07)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.font = `${FONT_SIZE}px Share Tech Mono, monospace`

    for (let i = 0; i < drops.length; i++) {
      const char = CHARS[Math.floor(Math.random() * CHARS.length)]
      const rnd = Math.random()

      if (rnd > 0.97) {
        ctx.fillStyle = 'rgba(220, 255, 220, 0.95)' // testa quasi bianca
      } else if (rnd > 0.80) {
        ctx.fillStyle = 'rgba(0, 255, 65, 0.85)'    // verde brillante
      } else {
        ctx.fillStyle = `rgba(0, ${130 + Math.floor(rnd * 80)}, 40, 0.65)` // verde scia
      }

      ctx.fillText(char, i * FONT_SIZE, drops[i] * FONT_SIZE)

      if (drops[i] * FONT_SIZE > canvas.height && Math.random() > 0.975) drops[i] = 0
      drops[i]++
    }
  }, 50)
}

// ─── TYPING EFFECT ────────────────────────────────────────────────────────────
function initTyping() {
  const el = document.getElementById('typing-target')
  if (!el) return
  const phrases = [
    'Web Designer Freelance',
    'Specialista E-commerce & SEO',
    'Esperto di Performance Web',
    'Il tuo partner digitale di fiducia',
  ]
  let pi = 0, ci = 0, del = false, wait = false

  const tick = () => {
    if (wait) return
    const phrase = phrases[pi]
    if (del) {
      el.textContent = phrase.slice(0, --ci)
      if (ci <= 0) {
        del = false
        pi = (pi + 1) % phrases.length
        wait = true
        setTimeout(() => { wait = false; tick() }, 380)
        return
      }
      setTimeout(tick, 38)
    } else {
      el.textContent = phrase.slice(0, ++ci)
      if (ci >= phrase.length) {
        del = true
        wait = true
        setTimeout(() => { wait = false; tick() }, 2000)
        return
      }
      setTimeout(tick, 82)
    }
  }
  tick()
}

// ─── SCROLL REVEAL ────────────────────────────────────────────────────────────
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return
      setTimeout(() => entry.target.classList.add('revealed'), i * 75)
      obs.unobserve(entry.target)
    })
  }, { threshold: 0.08 })
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
}

// ─── COUNTER ANIMATION ────────────────────────────────────────────────────────
function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return
      const el = entry.target
      const target = parseInt(el.dataset.target, 10)
      const start = performance.now()
      const dur = 1100
      const update = now => {
        const t = Math.min((now - start) / dur, 1)
        el.textContent = Math.floor((1 - Math.pow(1 - t, 3)) * target)
        if (t < 1) requestAnimationFrame(update)
        else el.textContent = target
      }
      requestAnimationFrame(update)
      obs.unobserve(el)
    })
  }, { threshold: 0.5 })
  document.querySelectorAll('.stat-number').forEach(el => obs.observe(el))
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar')
  const toggle = document.getElementById('nav-toggle')
  const links = document.getElementById('nav-links')
  let open = false

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60)
  }, { passive: true })

  const close = () => {
    open = false
    toggle.classList.remove('active')
    links.classList.remove('open')
  }

  toggle.addEventListener('click', () => {
    open = !open
    toggle.classList.toggle('active', open)
    links.classList.toggle('open', open)
  })

  document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', close))
  document.addEventListener('click', e => {
    if (open && !navbar.contains(e.target)) close()
  })
}

// ─── CONTACT FORM ─────────────────────────────────────────────────────────────
function initForm() {
  const form = document.getElementById('contact-form')
  if (!form) return
  form.addEventListener('submit', e => {
    e.preventDefault()
    const btn = document.getElementById('submit-btn')
    btn.disabled = true
    btn.querySelector('.btn-text').textContent = 'Messaggio Inviato!'
    btn.querySelector('.btn-arrow').textContent = '✓'
    btn.classList.add('btn-sent')
    setTimeout(() => {
      btn.disabled = false
      btn.querySelector('.btn-text').textContent = 'Invia Messaggio'
      btn.querySelector('.btn-arrow').textContent = '→'
      btn.classList.remove('btn-sent')
      form.reset()
    }, 3500)
  })
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
initMatrixRain()
initTyping()
initReveal()
initCounters()
initNavbar()
initForm()
