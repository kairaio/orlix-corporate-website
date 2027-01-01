(() => {
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-nav]');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      toggle.textContent = 'Menu';
    }));
  }
  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = new Date().getFullYear();

  const translations = {
    "Home":"Beranda","About":"Tentang","Solutions":"Solusi","Portfolio":"Portofolio","Vision & Mission":"Visi & Misi","Leadership":"Kepemimpinan","Careers":"Karier","Internship":"Magang","Academy":"Akademi","Contact ORLIX":"Hubungi ORLIX","About ORLIX":"Tentang ORLIX","Technology Solutions":"Solusi Teknologi","Internship Program":"Program Magang","Menu":"Menu",
    "Company profile":"Profil perusahaan","A technology company focused on business requirements.":"Perusahaan teknologi yang berfokus pada kebutuhan bisnis.","Company overview":"Gambaran perusahaan","Business understanding. Technical execution. Responsible delivery.":"Memahami bisnis. Eksekusi teknis. Penyampaian yang bertanggung jawab.","Corporate values":"Nilai perusahaan","Principles that guide our work.":"Prinsip yang menjadi pedoman kerja kami.","Innovation":"Inovasi","Integrity":"Integritas","Reliability":"Keandalan","Adaptability":"Adaptabilitas","Responsibility":"Tanggung jawab","Continuous Improvement":"Perbaikan berkelanjutan",
    "Technology solutions":"Solusi teknologi","Capabilities shaped around business requirements.":"Kapabilitas yang dirancang berdasarkan kebutuhan bisnis.","Solution capabilities":"Kapabilitas solusi","Technology capabilities for practical business challenges.":"Kapabilitas teknologi untuk tantangan bisnis nyata.","Artificial Intelligence Solutions":"Solusi Kecerdasan Buatan","Business Process Automation":"Otomatisasi Proses Bisnis","Custom Software Development":"Pengembangan Perangkat Lunak Kustom","Digital Systems & Integration":"Sistem Digital & Integrasi","Technology Infrastructure":"Infrastruktur Teknologi","Business Technology Consulting":"Konsultasi Teknologi Bisnis",
    "Internal technology foundation":"Fondasi teknologi internal","Purpose & position":"Tujuan & posisi","A unified internal foundation for ORLIX technology operations.":"Fondasi internal terpadu untuk operasional teknologi ORLIX.","Core domains":"Domain inti","Foundational technology domains.":"Domain teknologi fondasional.","System Architecture":"Arsitektur Sistem","Identity & Access":"Identitas & Akses","AI Coordination":"Koordinasi AI","Integration & Data Flow":"Integrasi & Alur Data","Infrastructure & Reliability":"Infrastruktur & Keandalan","Governance & Security":"Tata Kelola & Keamanan",
    "Portfolio & case studies":"Portofolio & studi kasus","Transparent project information. Evidence-led publication.":"Informasi proyek yang transparan. Publikasi berbasis bukti.","Client project":"Proyek klien","Project completed":"Proyek selesai","Case study":"Studi kasus","Business context & client needs.":"Konteks bisnis & kebutuhan klien.","Technology & architecture":"Teknologi & arsitektur","One integrated MYCOVIA platform.":"Satu platform MYCOVIA terintegrasi.","Project limitations":"Batasan proyek","Scope, evidence & boundaries.":"Cakupan, bukti & batasan.",
    "Corporate direction":"Arah perusahaan","Our vision":"Visi kami","Our mission":"Misi kami","Operating principles":"Prinsip operasional","Disciplined execution before expansion.":"Eksekusi disiplin sebelum ekspansi.","Leadership & governance":"Kepemimpinan & tata kelola","Leadership with purpose. Governance with accountability.":"Kepemimpinan dengan tujuan. Tata kelola dengan akuntabilitas.","Founder":"Pendiri","Leadership principle":"Prinsip kepemimpinan","Governance":"Tata kelola",
    "Careers at ORLIX":"Karier di ORLIX","Build technology that moves businesses forward.":"Bangun teknologi yang mendorong kemajuan bisnis.","Working at ORLIX":"Bekerja di ORLIX","Open positions":"Posisi terbuka","Career opportunities":"Peluang karier","General applications":"Lamaran umum",
    "ORLIX Student Internship Program":"Program Magang Mahasiswa ORLIX","Learn by building. Grow through experience.":"Belajar dengan berkarya. Berkembang melalui pengalaman.","Mandatory eligibility":"Persyaratan wajib","Currently enrolled students only.":"Khusus mahasiswa yang masih aktif.","Learning tracks and projects":"Jalur pembelajaran dan proyek","Program experience":"Pengalaman program","Application process":"Proses pendaftaran",
    "Learning & professional development":"Pembelajaran & pengembangan profesional","Learn. Build. Advance.":"Belajar. Berkarya. Berkembang.","About the Academy":"Tentang Akademi","Learning areas":"Bidang pembelajaran","Learning approach":"Pendekatan pembelajaran","Programs & participation":"Program & partisipasi",
    "What we do":"Apa yang kami lakukan","How we work":"Cara kami bekerja","Industries":"Industri","Start with the challenge your business needs to solve.":"Mulai dari tantangan bisnis yang perlu diselesaikan.","Explore Technology Solutions":"Jelajahi Solusi Teknologi","Discover ORLIX":"Kenali ORLIX","Explore ORLIX CORE":"Jelajahi ORLIX CORE",
    "Understand":"Pahami","Architect":"Rancang arsitektur","Develop":"Kembangkan","Improve":"Tingkatkan","Discover":"Temukan","Assess":"Evaluasi","Design & Build":"Rancang & Bangun","Evaluate":"Tinjau","COMPANY":"PERUSAHAAN","TECHNOLOGY":"TEKNOLOGI",
    "Return to homepage":"Kembali ke beranda","Page not found.":"Halaman tidak ditemukan.","The requested page may have moved or may no longer be available.":"Halaman yang diminta mungkin telah dipindahkan atau tidak lagi tersedia."
  };
  const nodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode(n){return n.nodeValue.trim() && n.parentElement && !n.parentElement.closest('script,style,svg') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;}});
  while(walker.nextNode()) nodes.push({node:walker.currentNode, original:walker.currentNode.nodeValue});
  function setLanguage(lang){
    const id=lang==='id';
    document.documentElement.lang=id?'id':'en';
    nodes.forEach(({node,original})=>{const key=original.trim();node.nodeValue=id&&translations[key]?original.replace(key,translations[key]):original;});
    document.querySelectorAll('[data-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===lang)));
    try{localStorage.setItem('orlix-language',lang);}catch(_){}
  }
  document.querySelectorAll('[data-language]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.language)));
  let initial='id';try{initial=localStorage.getItem('orlix-language')||'id';}catch(_){}
  setLanguage(initial);
})();
