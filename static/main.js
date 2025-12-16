document.addEventListener("DOMContentLoaded", () => {
  /* ==========================
     CONTACT DROPDOWN
  ========================== */
  const contactToggle = document.getElementById("contactToggle");
  const contactMenu = document.getElementById("contactMenu");

  if (contactToggle && contactMenu) {
    contactToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      contactMenu.classList.toggle("show");
    });

    document.addEventListener("click", () => {
      contactMenu.classList.remove("show");
    });

    contactMenu.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  }

  /* ==========================
     MOBILE NAVBAR
  ========================== */
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  /* ==========================
     LOAD GITHUB PROJECTS
  ========================== */
  const projectList = document.getElementById("projectList");
  const GITHUB_USERNAME = "GintingDmg17";
  const MAX_PROJECT = 6;

  if (projectList) {
    projectList.innerHTML = "<p>Loading projects...</p>";

    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated`)
      .then(response => {
        if (!response.ok) throw new Error("GitHub API Error");
        return response.json();
      })
      .then(repos => {
        projectList.innerHTML = "";

        const filtered = repos
          .filter(repo => !repo.fork)
          .slice(0, MAX_PROJECT);

        if (filtered.length === 0) {
          projectList.innerHTML = "<p class='error-text'>No projects found.</p>";
          return;
        }

        filtered.forEach(repo => {
          const card = document.createElement("div");
          card.className = "project-card";

          const thumbnail = `https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${repo.name}`;

          card.innerHTML = `
            <div class="project-thumb">
              <img src="${thumbnail}" alt="${repo.name}" 
                onerror="this.src='https://dummyimage.com/600x400/1e293b/ffffff&text=No+Preview'">
            </div>
            <h3>${repo.name}</h3>
            <p>${repo.description || "No description available."}</p>
            <div class="project-meta">
              <span>${repo.language || "Multiple Tech"}</span>
              <a href="${repo.html_url}" target="_blank" class="btn-link">
                View on GitHub →
              </a>
            </div>
          `;
          projectList.appendChild(card);
        });
      })
      .catch(error => {
        console.error(error);
        projectList.innerHTML = `<p class="error-text">Failed to load GitHub projects.</p>`;
      });
  }

  /* ==========================
     LANGUAGE DROPDOWN NAVBAR
  ========================== */
  const languageToggle = document.getElementById("languageToggle");
  const languageMenu = document.getElementById("languageMenu");

  if (languageToggle && languageMenu) {
    languageToggle.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      languageMenu.parentElement.classList.toggle("show");
    });

    document.addEventListener("click", () => {
      languageMenu.parentElement.classList.remove("show");
    });

    languageMenu.addEventListener("click", (e) => e.stopPropagation());
  }

/* ================= LANGUAGE SWITCH FULL ================= */
const texts = {
  en: {
    logo: "PORTFOLIO",
    navAbout: "About",
    navEducation: "Education",
    navExperience: "Experience",
    navCertificates: "Certificates",
    navSkills: "Skills",
    navProjects: "Projects",
    navContact: "Message / Feedback",
    navLanguage: "Language",
    hero: "Welcome to My Website Portfolio<br>I’m <span class='highlight'>Daffa Malika Ginting,S.Kom</span><br>Informatics Engineering Graduate",
    contactBtn: "Information & Contact",
    contactEmail: "daffamalikaginting17@gmail.com",
    contactPhone: "+62 896 6299 0608",
    contactLinkedin: "Linkedin",
    contactGithub: "Github",
    aboutTitle: "About Me",
    aboutText: "I am a graduate of Bachelor of Informatics Engineering from Krisnadwipayana University (2025) with experience in Fullstack Web Development through Independent Study and a Certified Internship (MSIB, Feb–Jun 2024); during my studies, I actively participated in the university futsal club and competitions, which strengthened my teamwork and discipline; I aspire to develop in IT-related roles such as IT Support, Front-End Web Development, Machine Learning, or Automation, aiming to deliver meaningful solutions and innovations; I possess technical skills in basic programming, front-end web development, data analysis, machine learning, AI prompt engineering, and Microsoft Office, alongside soft skills in communication, problem-solving, teamwork, perfectionism, and adaptability, enabling me to work effectively and contribute maximally in a team.",
    educationTitle: "Education",
    educationDegree: "Bachelor of Informatics Engineering",
    educationUniversity: "KrisnaDwipayana University (2021 – 2025)",
    educationGPA: "GPA: 3.29",
    educationThesis: "Thesis: Classification of Angora and Persian Cat Breeds Using Geometric Feature Extraction Based on Shape and Support Vector Machine (SVM) Algorithm",
    experienceTitle: "Work Experience",
    exp1Title: "Fullstack Web Development Basic (Internship)",
    exp1Date: "Feb 2024 – Jun 2024",
    exp1Li1: "Learned fundamentals of web development",
    exp1Li2: "Created simple website project assignments",
    exp1Li3: "Developed final project: Pertamina website",
    exp2Title: "Production Machine Maintenance Contractor (Freelance)",
    exp2Date: "Sep 2022 – Aug 2025",
    exp2Li1: "Performed maintenance of painting and welding production machines at PT Astra Honda Motor",
    certificatesTitle: "Certificates / Training",
    cert1Title: "Certificate of Competency: Fullstack Web Development Basic",
    cert1Issuer: "Issuer: PT Global Investment Indonesia",
    cert1Date: "June 30, 2024 – Unlimited",
    cert1Link: "View Certificate",
    cert2Title: "Cybersecurity & Hacker Training",
    cert2Issuer: "Issuer: Mata Hacker",
    cert2Date: "August 19",
    cert2Link: "View Certificate",
    cert3Title: "Algorithm & Programming Certificate",
    cert3Issuer: "Issuer: LAB ELITS, Universitas Krisnadwipayana",
    cert3Date: "November 18, 2022",
    cert3Link: "View Certificate",
    cert4Title: "SEO & Digital Marketing Training",
    cert4Issuer: "Issuer: FastCampus",
    cert4Date: "July 30, 2024",
    cert4Link: "View Certificate",
    skillsTitle: "Skills",
    skill1: "HTML, CSS, JavaScript",
    skill2: "Python & Flask",
    skill3: "MongoDB",
    skill4: "REST API",
    skill5: "UI / UX Design",
    skill6: "Bootstrap",
    skill7: "MS Office",
    skill8: "Machine Learning",
    skill9: "React JS",
    skill10: "Front-End Web",
    skill11: "AI Prompt",
    projectsTitle: "Projects",
    projectsLoading: "Loading projects...",
    contactTitle: "Message / Feedback",
    contactName: "Your Name",
    contactEmailInput: "Your Email",
    contactMessage: "Your Message",
    contactSubmit: "Send Message",
    footer: "© 2025 Daffa Malika Ginting"
  },
  id: {
    logo: "PORTOFOLIO",
    navAbout: "Tentang",
    navEducation: "Pendidikan",
    navExperience: "Pengalaman Kerja",
    navCertificates: "Sertifikat",
    navSkills: "Keterampilan",
    navProjects: "Proyek",
    navContact: "Pesan / Umpan Balik",
    navLanguage: "Bahasa",
    hero: "Selamat Datang di Website Portofolio Saya<br>Saya <span class='highlight'>Daffa Malika Ginting,S.Kom</span><br>Lulusan Teknik Informatika",
    contactBtn: "Informasi & Kontak",
    contactEmail: "daffamalikaginting17@gmail.com",
    contactPhone: "+62 896 6299 0608",
    contactLinkedin: "Linkedin",
    contactGithub: "Github",
    aboutTitle: "Tentang Saya",
    aboutText: "Saya adalah lulusan Sarjana Teknik Informatika dari Universitas Krisnadwipayana (2025) dengan pengalaman dalam Pengembangan Web Fullstack melalui Studi Independen dan Magang Bersertifikat (MSIB, Feb–Jun 2024); selama kuliah, saya aktif mengikuti klub futsal universitas dan kompetisi, yang memperkuat kerja tim dan disiplin; saya bercita-cita berkembang dalam peran terkait IT seperti IT Support, Front-End Web Development, Machine Learning, atau Otomasi, dengan tujuan memberikan solusi dan inovasi yang berarti; saya memiliki kemampuan teknis dalam pemrograman dasar, pengembangan web front-end, analisis data, machine learning, rekayasa prompt AI, dan Microsoft Office, serta keterampilan lunak dalam komunikasi, pemecahan masalah, kerja tim, perfeksionisme, dan adaptabilitas, sehingga dapat bekerja efektif dan memberikan kontribusi maksimal dalam tim.",
    educationTitle: "Pendidikan",
    educationDegree: "Sarjana Teknik Informatika",
    educationUniversity: "Universitas Krisnadwipayana (2021 – 2025)",
    educationGPA: "IPK: 3.29",
    educationThesis: "Skripsi: Klasifikasi Ras Kucing Angora dan Persian Berdasarkan Ekstraksi Fitur Geometri dan Algoritma Support Vector Machine (SVM)",
    experienceTitle: "Pengalaman Kerja",
    exp1Title: "Fullstack Web Development Basic (Magang)",
    exp1Date: "Feb 2024 – Jun 2024",
    exp1Li1: "Mempelajari dasar-dasar pengembangan web",
    exp1Li2: "Membuat tugas proyek website sederhana",
    exp1Li3: "Mengembangkan proyek akhir: Website Pertamina",
    exp2Title: "Kontraktor Perawatan Mesin Produksi (Freelance)",
    exp2Date: "Sep 2022 – Aug 2025",
    exp2Li1: "Melakukan perawatan mesin produksi pengecatan dan las di PT Astra Honda Motor",
    certificatesTitle: "Sertifikat / Pelatihan",
    cert1Title: "Sertifikat Kompetensi: Fullstack Web Development Basic",
    cert1Issuer: "Penerbit: PT Global Investment Indonesia",
    cert1Date: "30 Juni 2024 – Unlimited",
    cert1Link: "Lihat Sertifikat",
    cert2Title: "Pelatihan Cybersecurity & Hacker",
    cert2Issuer: "Penerbit: Mata Hacker",
    cert2Date: "19 Agustus",
    cert2Link: "Lihat Sertifikat",
    cert3Title: "Sertifikat Algoritma & Pemrograman",
    cert3Issuer: "Penerbit: LAB ELITS, Universitas Krisnadwipayana",
    cert3Date: "18 November 2022",
    cert3Link: "Lihat Sertifikat",
    cert4Title: "Pelatihan SEO & Digital Marketing",
    cert4Issuer: "Penerbit: FastCampus",
    cert4Date: "30 Juli 2024",
    cert4Link: "Lihat Sertifikat",
    skillsTitle: "Keterampilan",
    skill1: "HTML, CSS, JavaScript",
    skill2: "Python & Flask",
    skill3: "MongoDB",
    skill4: "REST API",
    skill5: "UI / UX Design",
    skill6: "Bootstrap",
    skill7: "MS Office",
    skill8: "Machine Learning",
    skill9: "React JS",
    skill10: "Front-End Web",
    skill11: "AI Prompt",
    projectsTitle: "Proyek",
    projectsLoading: "Memuat proyek...",
    contactTitle: "Pesan / Umpan Balik",
    contactName: "Nama Anda",
    contactEmailInput: "Email Anda",
    contactMessage: "Pesan Anda",
    contactSubmit: "Kirim Pesan",
    footer: "© 2025 Daffa Malika Ginting"
  }
};

// loop semua elemen dengan data-key
document.querySelectorAll('.set-language').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const lang = item.getAttribute('data-lang');

    document.querySelectorAll('[data-key]').forEach(el => {
      const key = el.getAttribute('data-key');
      if (texts[lang][key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = texts[lang][key];
        } else {
          el.innerHTML = texts[lang][key];
        }
      }
    });

    // Tutup dropdown setelah pilih
    const languageMenu = document.getElementById("languageMenu");
    languageMenu.parentElement.classList.remove('show');
  });
});


});
