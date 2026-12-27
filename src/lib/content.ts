export type Lang = "fa" | "en";

export const content = {
  fa: {
    dir: "rtl" as const,
    lang: "fa",
    name: "طاها احمدی",
    role: "طراح و توسعه‌دهنده وب",
    nav: [
      { href: "/", label: "خانه" },
      { href: "/about", label: "درباره من" },
      { href: "/projects", label: "پروژه‌ها" },
      { href: "/contact", label: "تماس" },
    ],
    home: {
      badge: "در دسترس برای همکاری",
      titleLine1: "سلام، من",
      titleHighlight: "طاها احمدی",
      titleLine2: " هستم.",
      description:
        "من تجربه‌های دیجیتال زیبا، سریع و کاربردی می‌سازم. تمرکز من روی خلق رابط‌های کاربری دقیق و توسعه فرانت‌اند مدرن است که هم چشم‌نواز باشند و هم نتیجه بدهند.",
      primaryCta: "مشاهده پروژه‌ها",
      secondaryCta: "درباره من",
      stats: [
        { value: "۳+", label: "سال تجربه" },
        { value: "۱۰+", label: "پروژه انجام‌شده" },
        { value: "۱۰۰٪", label: "تعهد به کیفیت" },
      ],
      servicesTitle: "چه کاری انجام می‌دهم",
      servicesSubtitle: "خدماتی که می‌توانم برای شما ارائه کنم",
      services: [
        {
          icon: "✦",
          title: "طراحی رابط کاربری",
          description:
            "طراحی رابط‌های تمیز، مدرن و کاربرپسند که تجربه‌ای لذت‌بخش برای مخاطب بسازد.",
        },
        {
          icon: "⌘",
          title: "توسعه فرانت‌اند",
          description:
            "پیاده‌سازی رابط‌های سریع و واکنش‌گرا با تکنولوژی‌های روز وب.",
        },
        {
          icon: "◈",
          title: "بهینه‌سازی تجربه",
          description:
            "بهبود عملکرد، دسترس‌پذیری و جزئیات محصول برای رسیدن به بهترین نتیجه.",
        },
      ],
      featuredTitle: "پروژه‌های منتخب",
      featuredSubtitle: "نمونه‌هایی از کارهایی که انجام داده‌ام",
      viewAll: "مشاهده همه",
      featured: [
        {
          title: "پروژه نمونه یک",
          category: "طراحی وب",
          description: "یک وب‌سایت مدرن با تمرکز بر تجربه کاربری و هویت بصری منسجم.",
          tags: ["Next.js", "UI Design"],
        },
        {
          title: "پروژه نمونه دو",
          category: "اپلیکیشن وب",
          description: "داشبورد مدیریتی با رابط کاربری تمیز و عملکرد روان.",
          tags: ["React", "Dashboard"],
        },
        {
          title: "پروژه نمونه سه",
          category: "لندینگ پیج",
          description: "صفحه فرود معرفی محصول با طراحی مینیمال و جذاب.",
          tags: ["Landing", "Branding"],
        },
      ],
      ctaTitle: "بیایید چیزی فوق‌العاده بسازیم",
      ctaDescription:
        "اگر ایده‌ای دارید یا به دنبال همکاری هستید، خوشحال می‌شوم با شما صحبت کنم.",
      ctaButton: "شروع گفتگو",
    },
    about: {
      pageLabel: "درباره من",
      title: "داستان من",
      intro:
        "من طاها احمدی هستم؛ یک طراح و توسعه‌دهنده وب که به ساخت محصول‌های دیجیتال زیبا و کاربردی علاقه‌مند است. باور دارم جزئیات کوچک هستند که یک تجربه معمولی را به چیزی ماندگار تبدیل می‌کنند.",
      intro2:
        "مسیر من ترکیبی از کنجکاوی، یادگیری مداوم و عشق به ساختن است. از طراحی رابط‌های کاربری گرفته تا پیاده‌سازی آن‌ها با کد تمیز، همیشه دنبال ایجاد راه‌حل‌هایی هستم که هم زیبا باشند و هم موثر.",
      skillsTitle: "مهارت‌ها و ابزارها",
      skillsSubtitle: "تکنولوژی‌هایی که با آن‌ها کار می‌کنم",
      skillGroups: [
        {
          title: "فرانت‌اند",
          items: [
            { name: "JavaScript", icon: "js" },
            { name: "TypeScript", icon: "ts" },
            { name: "React", icon: "react" },
            { name: "Next.js", icon: "next" },
          ],
        },
        {
          title: "استایل‌دهی",
          items: [
            { name: "HTML5", icon: "html" },
            { name: "CSS3", icon: "css" },
            { name: "Tailwind CSS", icon: "tailwind" },
            { name: "Bootstrap", icon: "bootstrap" },
            { name: "Styled Components", icon: "styled" },
            { name: "CSS Modules", icon: "modules" },
            { name: "Vanilla CSS", icon: "vanilla" },
          ],
        },
        {
          title: "ابزارها",
          items: [
            { name: "Git", icon: "git" },
            { name: "Figma", icon: "figma" },
            { name: "Responsive Design", icon: "responsive" },
          ],
        },
      ],
      timelineLabel: "مسیر حرفه‌ای",
      timelineTitle: "مسیر من",
      timeline: [
        {
          year: "۱۴۰۳",
          title: "شروع مسیر حرفه‌ای",
          description: "آغاز یادگیری جدی توسعه وب و ساخت اولین پروژه‌ها.",
        },
        {
          year: "۱۴۰۴",
          title: "رشد و تجربه",
          description: "کار روی پروژه‌های متنوع و عمیق‌تر شدن در فرانت‌اند.",
        },
        {
          year: "۱۴۰۵",
          title: "تمرکز بر کیفیت",
          description: "ساخت تجربه‌های دیجیتال خوش‌ساخت با استانداردهای بالاتر.",
        },
      ],
      valuesTitle: "ارزش‌های کاری من",
      values: [
        {
          title: "دقت در جزئیات",
          description: "هر پیکسل و هر خط کد برای من اهمیت دارد.",
        },
        {
          title: "یادگیری مداوم",
          description: "دنیای وب همیشه در حال تغییر است و من همراه آن رشد می‌کنم.",
        },
        {
          title: "سادگی و وضوح",
          description: "بهترین راه‌حل‌ها معمولا ساده‌ترین و شفاف‌ترین آن‌ها هستند.",
        },
      ],
    },
    projects: {
      pageLabel: "پروژه‌ها",
      title: "کارهای من",
      subtitle:
        "مجموعه‌ای از پروژه‌هایی که با دقت و علاقه ساخته‌ام. هر پروژه داستانی از یک مسئله و راه‌حل آن است.",
      all: "همه",
      categories: ["همه", "طراحی وب", "اپلیکیشن وب", "لندینگ پیج"],
      items: [
        {
          title: "پروژه نمونه یک",
          category: "طراحی وب",
          description: "یک وب‌سایت مدرن با تمرکز بر تجربه کاربری و هویت بصری منسجم.",
          tags: ["Next.js", "UI Design"],
          year: "۱۴۰۴",
        },
        {
          title: "پروژه نمونه دو",
          category: "اپلیکیشن وب",
          description: "داشبورد مدیریتی با رابط کاربری تمیز و عملکرد روان.",
          tags: ["React", "Dashboard"],
          year: "۱۴۰۴",
        },
        {
          title: "پروژه نمونه سه",
          category: "لندینگ پیج",
          description: "صفحه فرود معرفی محصول با طراحی مینیمال و جذاب.",
          tags: ["Landing", "Branding"],
          year: "۱۴۰۳",
        },
        {
          title: "پروژه نمونه چهار",
          category: "طراحی وب",
          description: "وب‌سایت شخصی با طراحی تاریک و جلوه‌های بصری ظریف.",
          tags: ["Portfolio", "Dark UI"],
          year: "۱۴۰۳",
        },
        {
          title: "پروژه نمونه پنج",
          category: "اپلیکیشن وب",
          description: "رابط کاربری یک ابزار آنلاین با تمرکز بر سادگی و سرعت.",
          tags: ["Web App", "UX"],
          year: "۱۴۰۳",
        },
        {
          title: "پروژه نمونه شش",
          category: "لندینگ پیج",
          description: "صفحه معرفی سرویس با ساختار تبدیل‌محور و طراحی مدرن.",
          tags: ["Marketing", "Design"],
          year: "۱۴۰۲",
        },
      ],
    },
    contact: {
      pageLabel: "تماس",
      title: "در ارتباط باشیم",
      subtitle:
        "اگر پروژه‌ای در ذهن دارید یا فقط می‌خواهید سلام کنید، فرم زیر را پر کنید یا از راه‌های ارتباطی استفاده کنید.",
      form: {
        name: "نام شما",
        namePlaceholder: "نام خود را وارد کنید",
        email: "ایمیل",
        emailPlaceholder: "example@email.com",
        message: "پیام",
        messagePlaceholder: "درباره پروژه یا ایده‌تان بنویسید...",
        send: "ارسال پیام",
      },
      infoTitle: "راه‌های ارتباطی",
      info: [
        { label: "ایمیل", value: "hello@tahaahmadi.com", href: "mailto:hello@tahaahmadi.com" },
        { label: "گیت‌هاب", value: "github.com/tahaahmadi", href: "https://github.com/tahaahmadi" },
        { label: "لینکدین", value: "linkedin.com/in/tahaahmadi", href: "https://linkedin.com/in/tahaahmadi" },
      ],
      noteTitle: "آماده همکاری",
      note: "من همیشه برای پروژه‌های جدید و ایده‌های جالب آماده‌ام. بیایید با هم چیزی ارزشمند بسازیم.",
    },
    footer: {
      tagline: "ساخته‌شده با دقت و علاقه.",
      rights: "تمام حقوق محفوظ است.",
      madeWith: "طراحی و توسعه توسط طاها احمدی",
      location: "مازندران، شهر نور",
      phone: "۰۹۱۲۰۰۰۰۰۰۰",
      phoneHref: "+989120000000",
      socials: [
        { label: "تلگرام", href: "https://t.me/tahaahmadi" },
        { label: "گیت‌هاب", href: "https://github.com/tahaahmadi" },
        { label: "لینکدین", href: "https://linkedin.com/in/tahaahmadi" },
      ],
    },
  },
  en: {
    dir: "ltr" as const,
    lang: "en",
    name: "Taha Ahmadi",
    role: "Designer & Web Developer",
    nav: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/projects", label: "Projects" },
      { href: "/contact", label: "Contact" },
    ],
    home: {
      badge: "Available for work",
      titleLine1: "Hi, I'm",
      titleHighlight: "Taha Ahmadi",
      titleLine2: ".",
      description:
        "I craft beautiful, fast, and meaningful digital experiences. My focus is on building modern front-end interfaces that look great and deliver real results.",
      primaryCta: "View Projects",
      secondaryCta: "About Me",
      stats: [
        { value: "3+", label: "Years of Experience" },
        { value: "10+", label: "Projects Completed" },
        { value: "100%", label: "Commitment to Quality" },
      ],
      servicesTitle: "What I Do",
      servicesSubtitle: "Services I can offer to bring your ideas to life",
      services: [
        {
          icon: "✦",
          title: "UI Design",
          description:
            "Designing clean, modern, and user-friendly interfaces that create delightful experiences.",
        },
        {
          icon: "⌘",
          title: "Front-end Development",
          description:
            "Building fast and responsive interfaces with modern web technologies.",
        },
        {
          icon: "◈",
          title: "Experience Optimization",
          description:
            "Refining performance, accessibility, and details to reach the best possible outcome.",
        },
      ],
      featuredTitle: "Selected Work",
      featuredSubtitle: "A few projects I'm proud of",
      viewAll: "View All",
      featured: [
        {
          title: "Sample Project One",
          category: "Web Design",
          description: "A modern website focused on user experience and cohesive visual identity.",
          tags: ["Next.js", "UI Design"],
        },
        {
          title: "Sample Project Two",
          category: "Web App",
          description: "A management dashboard with a clean interface and smooth performance.",
          tags: ["React", "Dashboard"],
        },
        {
          title: "Sample Project Three",
          category: "Landing Page",
          description: "A product landing page with a minimal and captivating design.",
          tags: ["Landing", "Branding"],
        },
      ],
      ctaTitle: "Let's build something remarkable",
      ctaDescription:
        "If you have an idea or you're looking to collaborate, I'd love to hear from you.",
      ctaButton: "Get in Touch",
    },
    about: {
      pageLabel: "About",
      title: "My Story",
      intro:
        "I'm Taha Ahmadi, a web designer and developer passionate about building beautiful and useful digital products. I believe small details are what turn an ordinary experience into something memorable.",
      intro2:
        "My journey is a mix of curiosity, continuous learning, and a love for building. From designing interfaces to implementing them with clean code, I'm always looking for solutions that are both beautiful and effective.",
      skillsTitle: "Skills & Tools",
      skillsSubtitle: "Technologies I work with",
      skillGroups: [
        {
          title: "Front-end",
          items: [
            { name: "JavaScript", icon: "js" },
            { name: "TypeScript", icon: "ts" },
            { name: "React", icon: "react" },
            { name: "Next.js", icon: "next" },
          ],
        },
        {
          title: "Styling",
          items: [
            { name: "HTML5", icon: "html" },
            { name: "CSS3", icon: "css" },
            { name: "Tailwind CSS", icon: "tailwind" },
            { name: "Bootstrap", icon: "bootstrap" },
            { name: "Styled Components", icon: "styled" },
            { name: "CSS Modules", icon: "modules" },
            { name: "Vanilla CSS", icon: "vanilla" },
          ],
        },
        {
          title: "Tools",
          items: [
            { name: "Git", icon: "git" },
            { name: "Figma", icon: "figma" },
            { name: "Responsive Design", icon: "responsive" },
          ],
        },
      ],
      timelineLabel: "Career Path",
      timelineTitle: "My Journey",
      timeline: [
        {
          year: "2024",
          title: "The Beginning",
          description: "Started seriously learning web development and building my first projects.",
        },
        {
          year: "2025",
          title: "Growth & Experience",
          description: "Worked on diverse projects and deepened my front-end expertise.",
        },
        {
          year: "2026",
          title: "Focus on Quality",
          description: "Crafting polished digital experiences with higher standards.",
        },
      ],
      valuesTitle: "What I Value",
      values: [
        {
          title: "Attention to Detail",
          description: "Every pixel and every line of code matters to me.",
        },
        {
          title: "Continuous Learning",
          description: "The web is always evolving, and I grow with it.",
        },
        {
          title: "Simplicity & Clarity",
          description: "The best solutions are usually the simplest and clearest ones.",
        },
      ],
    },
    projects: {
      pageLabel: "Projects",
      title: "My Work",
      subtitle:
        "A collection of projects I've built with care and passion. Each one tells a story of a problem and its solution.",
      all: "All",
      categories: ["All", "Web Design", "Web App", "Landing Page"],
      items: [
        {
          title: "Sample Project One",
          category: "Web Design",
          description: "A modern website focused on user experience and cohesive visual identity.",
          tags: ["Next.js", "UI Design"],
          year: "2025",
        },
        {
          title: "Sample Project Two",
          category: "Web App",
          description: "A management dashboard with a clean interface and smooth performance.",
          tags: ["React", "Dashboard"],
          year: "2025",
        },
        {
          title: "Sample Project Three",
          category: "Landing Page",
          description: "A product landing page with a minimal and captivating design.",
          tags: ["Landing", "Branding"],
          year: "2024",
        },
        {
          title: "Sample Project Four",
          category: "Web Design",
          description: "A personal website with a dark design and subtle visual touches.",
          tags: ["Portfolio", "Dark UI"],
          year: "2024",
        },
        {
          title: "Sample Project Five",
          category: "Web App",
          description: "An online tool interface focused on simplicity and speed.",
          tags: ["Web App", "UX"],
          year: "2024",
        },
        {
          title: "Sample Project Six",
          category: "Landing Page",
          description: "A service landing page with a conversion-focused structure and modern design.",
          tags: ["Marketing", "Design"],
          year: "2023",
        },
      ],
    },
    contact: {
      pageLabel: "Contact",
      title: "Let's Connect",
      subtitle:
        "If you have a project in mind or just want to say hello, fill out the form below or reach out through any of the channels.",
      form: {
        name: "Your Name",
        namePlaceholder: "Enter your name",
        email: "Email",
        emailPlaceholder: "example@email.com",
        message: "Message",
        messagePlaceholder: "Tell me about your project or idea...",
        send: "Send Message",
      },
      infoTitle: "Contact Info",
      info: [
        { label: "Email", value: "hello@tahaahmadi.com", href: "mailto:hello@tahaahmadi.com" },
        { label: "GitHub", value: "github.com/tahaahmadi", href: "https://github.com/tahaahmadi" },
        { label: "LinkedIn", value: "linkedin.com/in/tahaahmadi", href: "https://linkedin.com/in/tahaahmadi" },
      ],
      noteTitle: "Open to Work",
      note: "I'm always open to new projects and interesting ideas. Let's build something valuable together.",
    },
    footer: {
      tagline: "Crafted with care and passion.",
      rights: "All rights reserved.",
      madeWith: "Designed & built by Taha Ahmadi",
      location: "Noor, Mazandaran, Iran",
      phone: "+98 912 000 0000",
      phoneHref: "+989120000000",
      socials: [
        { label: "Telegram", href: "https://t.me/tahaahmadi" },
        { label: "GitHub", href: "https://github.com/tahaahmadi" },
        { label: "LinkedIn", href: "https://linkedin.com/in/tahaahmadi" },
      ],
    },
  },
} as const;

export type Content = (typeof content)[Lang];
