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
          title: "تکواندو سونامی",
          description:
            "طراحی و توسعه وب‌سایت باشگاه تکواندو سونامی برای معرفی مجموعه و دوره‌های آموزشی با رابط کاربری مدرن و طراحی واکنش‌گرا.",
          tags: ["Next.js", "Tailwind CSS", "Responsive Design", "TypeScript"],
          image: "/sunami-ov.png",
          href: "https://tsunami-front.vercel.app/",
          repo: "https://github.com/TahaSrn/tsunami-front",
        },
        {
          title: "داده نگار اقتصاد",
          description:
            "توسعه وب‌سایت معرفی و فروش محصولات داده نگار اقتصاد با تمرکز بر نمایش حرفه‌ای محصولات و تجربه کاربری ساده و روان.",
          tags: ["Next.js", "Tailwind CSS", "Responsive Design", "TypeScript"],
          image: "/dadeh-ov.png",
          href: "https://staging.dadehnegar.daraei.vip/",
        },
        {
          title: "فروشگاه اینترنتی Taha Wear",
          description:
            "طراحی فروشگاه اینترنتی پوشاک همراه با دسته‌بندی محصولات، منوی اختصاصی و وبلاگ با رابط کاربری جذاب و واکنش‌گرا.",
          tags: ["React", "Tailwind CSS", "Responsive Design", "JavaScript"],
          image: "/wear-ov.png",
          href: "https://taha-wear-co.vercel.app/",
          repo: "https://github.com/TahaSrn/taha-wear-co",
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
            { name: "HTML5", icon: "html" },
            { name: "CSS3", icon: "css" },
            { name: "JavaScript", icon: "js" },
            { name: "TypeScript", icon: "ts" },
            { name: "React", icon: "react" },
            { name: "Next.js", icon: "next" },
          ],
        },
        {
          title: "استایل‌دهی",
          items: [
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
          description:
            "ساخت تجربه‌های دیجیتال خوش‌ساخت با استانداردهای بالاتر.",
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
          description:
            "دنیای وب همیشه در حال تغییر است و من همراه آن رشد می‌کنم.",
        },
        {
          title: "سادگی و وضوح",
          description:
            "بهترین راه‌حل‌ها معمولا ساده‌ترین و شفاف‌ترین آن‌ها هستند.",
        },
      ],
    },
    projects: {
      pageLabel: "پروژه‌ها",
      title: "کارهای من",
      subtitle:
        "مجموعه‌ای از پروژه‌هایی که با دقت و علاقه ساخته‌ام. هر پروژه داستانی از یک مسئله و راه‌حل آن است.",
      githubMore: "پروژه های بیشتر در گیت هاب",
      items: [
        {
          title: "تکواندو سونامی",
          description:
            "طراحی و توسعه وب‌سایت باشگاه تکواندو سونامی برای معرفی مجموعه و دوره‌های آموزشی با رابط کاربری مدرن و طراحی واکنش‌گرا.",
          tags: ["Next.js", "Tailwind CSS", "Responsive Design", "TypeScript"],
          image: "/sunami-ov.png",
          href: "https://tsunami-front.vercel.app/",
          repo: "https://github.com/TahaSrn/tsunami-front",
        },
        {
          title: "داده نگار اقتصاد",
          description:
            "توسعه وب‌سایت معرفی و فروش محصولات داده نگار اقتصاد با تمرکز بر نمایش حرفه‌ای محصولات و تجربه کاربری ساده و روان.",
          tags: ["Next.js", "Tailwind CSS", "Responsive Design", "TypeScript"],
          image: "/dadeh-ov.png",
          href: "https://staging.dadehnegar.daraei.vip/",
        },
        {
          title: "فروشگاه اینترنتی Taha Wear",
          description:
            "طراحی فروشگاه اینترنتی پوشاک همراه با دسته‌بندی محصولات، منوی اختصاصی و وبلاگ با رابط کاربری جذاب و واکنش‌گرا.",
          tags: ["React", "Tailwind CSS", "Responsive Design", "JavaScript"],
          image: "/wear-ov.png",
          href: "https://taha-wear-co.vercel.app/",
          repo: "https://github.com/TahaSrn/taha-wear-co",
        },
        {
          title: "پلتفرم آگهی محصولات آگهینو",
          description:
            "توسعه پلتفرم ثبت و مشاهده آگهی مشابه دیوار با امکان انتشار آگهی محصولات و جستجو در میان آگهی‌ها.",
          tags: ["React", "Tailwind CSS", "Responsive Design", "JavaScript"],
          image: "/agahino-ov.png",
          href: "https://agahino.vercel.app/",
          repo: "https://github.com/TahaSrn/agahino",
        },
        {
          title: "داشبورد مدیریت هتل The Wild Oasis",
          description:
            "پیاده‌سازی پنل مدیریت هتل برای کنترل کابین‌ها، رزروها و کارکنان با رابط کاربری منظم و کاربردی.",
          tags: ["React", "Tailwind CSS", "Responsive Design", "JavaScript"],
          image: "/wild-ov.jpg",
          href: "https://the-wild-oasis-one-nu.vercel.app/",
          repo: "https://github.com/TahaSrn/the-wild-oasis",
        },
        {
          title: "فست‌فود آنلاین React Pizza Co",
          description:
            "طراحی وب‌سایت سفارش آنلاین پیتزا با امکان مشاهده منو و ثبت سفارش در محیطی ساده و واکنش‌گرا.",
          tags: ["React", "Tailwind CSS", "Responsive Design", "JavaScript"],
          image: "/pizza-ov.jpg",
          href: "https://react-pizza-co-bay.vercel.app/",
          repo: "https://github.com/TahaSrn/React-pizza-co",
        },
      ],
    },
    contact: {
      pageLabel: "تماس",
      title: "در ارتباط باشیم",
      subtitle:
        "اگر پروژه‌ای در ذهن دارید یا فقط می‌خواهید سلام کنید، فرم زیر را پر کنید.",
      form: {
        name: "نام شما",
        namePlaceholder: "نام خود را وارد کنید",
        email: "ایمیل",
        emailPlaceholder: "example@email.com",
        message: "پیام",
        messagePlaceholder: "درباره پروژه یا ایده‌تان بنویسید...",
        send: "ارسال پیام",
      },
      noteTitle: "آماده همکاری",
      note: "من همیشه برای پروژه‌های جدید و ایده‌های جالب آماده‌ام. بیایید با هم چیزی ارزشمند بسازیم.",
    },
    footer: {
      tagline: "ساخته‌شده با دقت و علاقه.",
      location: "مازندران، نور",
      phone: "۰۹۳۰۴۱۳۰۲۲۹",
      phoneHref: "+989304130229",
      email: "tahaahmadi0403@gmail.com",
      socials: [
        { label: "تلگرام", href: "https://t.me/taha_tnt" },
        { label: "گیت‌هاب", href: "https://github.com/TahaSrn" },
        {
          label: "لینکدین",
          href: "https://www.linkedin.com/in/tahaahmadi0403/",
        },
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
          title: "Sunami Taekwondo",
          description:
            "A modern, responsive website for Sunami Taekwondo Club, showcasing the academy and its training programs.",
          tags: ["Next.js", "Tailwind CSS", "Responsive Design", "TypeScript"],
          image: "/sunami-ov.png",
          href: "https://tsunami-front.vercel.app/",
          repo: "https://github.com/TahaSrn/tsunami-front",
        },
        {
          title: "Dadeh Negar Eghtesad",
          description:
            "A product showcase and e-commerce website focused on professional product presentation and a smooth browsing experience.",
          tags: ["Next.js", "Tailwind CSS", "Responsive Design", "TypeScript"],
          image: "/dadeh-ov.png",
          href: "https://staging.dadehnegar.daraei.vip/",
        },
        {
          title: "Taha Wear E-commerce",
          description:
            "An online clothing store featuring product categories, custom navigation, and a dedicated blog with a modern interface.",
          tags: ["React", "Tailwind CSS", "Responsive Design", "JavaScript"],
          image: "/wear-ov.png",
          href: "https://taha-wear-co.vercel.app/",
          repo: "https://github.com/TahaSrn/taha-wear-co",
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
            { name: "HTML5", icon: "html" },
            { name: "CSS3", icon: "css" },
            { name: "JavaScript", icon: "js" },
            { name: "TypeScript", icon: "ts" },
            { name: "React", icon: "react" },
            { name: "Next.js", icon: "next" },
          ],
        },
        {
          title: "Styling",
          items: [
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
          description:
            "Started seriously learning web development and building my first projects.",
        },
        {
          year: "2025",
          title: "Growth & Experience",
          description:
            "Worked on diverse projects and deepened my front-end expertise.",
        },
        {
          year: "2026",
          title: "Focus on Quality",
          description:
            "Crafting polished digital experiences with higher standards.",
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
          description:
            "The best solutions are usually the simplest and clearest ones.",
        },
      ],
    },
    projects: {
      pageLabel: "Projects",
      title: "My Work",
      subtitle:
        "A collection of projects I've built with care and passion. Each one tells a story of a problem and its solution.",
      githubMore: "More projects on my GitHub",
      items: [
        {
          title: "Sunami Taekwondo",
          description:
            "A modern, responsive website for Sunami Taekwondo Club, showcasing the academy and its training programs.",
          tags: ["Next.js", "Tailwind CSS", "Responsive Design", "TypeScript"],
          image: "/sunami-ov.png",
          href: "https://tsunami-front.vercel.app/",
          repo: "https://github.com/TahaSrn/tsunami-front",
        },
        {
          title: "Dadeh Negar Eghtesad",
          description:
            "A product showcase and e-commerce website focused on professional product presentation and a smooth browsing experience.",
          tags: ["Next.js", "Tailwind CSS", "Responsive Design", "TypeScript"],
          image: "/dadeh-ov.png",
          href: "https://staging.dadehnegar.daraei.vip/",
        },
        {
          title: "Taha Wear E-commerce",
          description:
            "An online clothing store featuring product categories, custom navigation, and a dedicated blog with a modern interface.",
          tags: ["React", "Tailwind CSS", "Responsive Design", "JavaScript"],
          image: "/wear-ov.png",
          href: "https://taha-wear-co.vercel.app/",
          repo: "https://github.com/TahaSrn/taha-wear-co",
        },
        {
          title: "Agahino Classified Ads Platform",
          description:
            "A classified ads platform inspired by Divar, allowing users to publish and browse product listings.",
          tags: ["React", "Tailwind CSS", "Responsive Design", "JavaScript"],
          image: "/agahino-ov.png",
          href: "https://agahino.vercel.app/",
          repo: "https://github.com/TahaSrn/agahino",
        },
        {
          title: "The Wild Oasis – Hotel Dashboard",
          description:
            "A hotel management dashboard for managing cabins, reservations, and staff through an organized interface.",
          tags: ["React", "Tailwind CSS", "Responsive Design", "JavaScript"],
          image: "/wild-ov.jpg",
          href: "https://the-wild-oasis-one-nu.vercel.app/",
          repo: "https://github.com/TahaSrn/the-wild-oasis",
        },
        {
          title: "React Pizza Co. – Online Ordering",
          description:
            "An online pizza ordering website featuring an interactive menu and a simple, responsive ordering experience.",
          tags: ["React", "Tailwind CSS", "Responsive Design", "JavaScript"],
          image: "/pizza-ov.jpg",
          href: "https://react-pizza-co-bay.vercel.app/",
          repo: "https://github.com/TahaSrn/React-pizza-co",
        },
      ],
    },
    contact: {
      pageLabel: "Contact",
      title: "Let's Connect",
      subtitle:
        "If you have a project in mind or just want to say hello, fill out the form below.",
      form: {
        name: "Your Name",
        namePlaceholder: "Enter your name",
        email: "Email",
        emailPlaceholder: "example@email.com",
        message: "Message",
        messagePlaceholder: "Tell me about your project or idea...",
        send: "Send Message",
      },
      noteTitle: "Open to Work",
      note: "I'm always open to new projects and interesting ideas. Let's build something valuable together.",
    },
    footer: {
      tagline: "Crafted with care and passion.",
      location: "Noor, Mazandaran",
      phone: "+98 930 413 0229",
      phoneHref: "+989304130229",
      email: "tahaahmadi0403@gmail.com",
      socials: [
        { label: "Telegram", href: "https://t.me/taha_tnt" },
        { label: "GitHub", href: "https://github.com/TahaSrn" },
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/tahaahmadi0403/",
        },
      ],
    },
  },
} as const;

export type Content = (typeof content)[Lang];
