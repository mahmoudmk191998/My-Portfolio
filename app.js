/**
 * Mahmoud Mohamed Portfolio
 * Core logic for interactions, development timeline, testimonials, FAQ and contact section
 */

class PortfolioApp {
    constructor() {
        this.bgAudio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3');
        this.isMuted = true;
        this.bgAudio.loop = true;
        this.bgAudio.volume = 0.2;
        
        this.init();
    }

    async init() {
        try {
            const response = await fetch('data.json');
            this.data = await response.json();

            this.renderSkills();
            this.renderProjects();
            this.renderProcess();
            this.renderTestimonials();
            this.renderFAQ();
            this.setupAudioControls();
            this.setupAnimations();
            this.setupNavigation();
            this.setupCVDownload();
            this.setupFormHandling();
            
            lucide.createIcons();
        } catch (error) {
            console.error("Portfolio initialization failed:", error);
        }
    }

    renderSkills() {
        const container = document.getElementById('skills-container');
        if (!container) return;
        this.data.skills.forEach(skill => {
            const div = document.createElement('div');
            div.className = 'glass-card p-8 rounded-2xl flex flex-col items-center gap-4 skill-card reveal';
            div.style.setProperty('--glow-color', skill.hex_color);
            
            div.innerHTML = `
                <div class="w-16 h-16 rounded-2xl flex items-center justify-center" style="background: ${skill.hex_color}15; color: ${skill.hex_color}">
                    <i data-lucide="${skill.icon}" stroke-width="1.5" size="32"></i>
                </div>
                <h3 class="font-bold text-lg mt-2">${skill.name}</h3>
                <div class="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-2">
                    <div class="h-full transition-all duration-1000" style="width: ${skill.level}; background: ${skill.hex_color}"></div>
                </div>
                <span class="text-[10px] text-white/40 font-mono uppercase tracking-widest">${skill.level} Efficiency</span>
            `;
            container.appendChild(div);
        });
    }

    renderProjects() {
        const container = document.getElementById('projects-container');
        if (!container) return;
        this.data.projects.forEach(project => {
            const div = document.createElement('div');
            div.className = 'glass-card rounded-3xl overflow-hidden project-card reveal flex flex-col group';
            div.style.setProperty('--accent-color', project.accent);

            div.innerHTML = `
                <div class="relative h-64 overflow-hidden project-image-container">
                    <img src="${project.image}" alt="لقطة شاشة لمشروع ${project.title}" loading="lazy" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-deep-black via-transparent to-transparent"></div>
                    <div class="absolute top-4 left-4 flex gap-2">
                        ${project.tech.map(t => `<span class="text-[10px] font-mono px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 text-white rounded-full">${t}</span>`).join('')}
                    </div>
                </div>
                <div class="p-8 flex-1 flex flex-col">
                    <h3 class="text-2xl font-bold mb-3 font-mono tracking-tight group-hover:text-cyber-cyan transition-colors" style="color: ${project.accent}">
                        ${project.title}
                    </h3>
                    <p class="text-white/60 text-sm leading-relaxed mb-8 flex-1">
                        ${project.desc}
                    </p>
                    <div class="flex items-center gap-4 font-mono text-xs">
                        <a href="${project.link}" target="_blank" rel="noopener noreferrer" aria-label="زيارة موقع المشروع: ${project.title}" class="flex-1 py-3 px-4 glass-card rounded-xl text-center border border-white/5 hover:border-cyber-cyan transition-all font-bold flex items-center justify-center gap-2 group/btn">
                            عرض المشروع <i data-lucide="external-link" size="14" class="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"></i>
                        </a>
                    </div>
                </div>
            `;
            container.appendChild(div);
        });
    }

    renderProcess() {
        const container = document.getElementById('process-timeline');
        if (!container) return;
        this.data.process.forEach((step, index) => {
            const isEven = index % 2 === 0;
            const div = document.createElement('div');
            div.className = `flex flex-col md:flex-row items-center justify-between w-full mb-16 process-card-container reveal`;
            
            div.innerHTML = `
                <div class="w-full md:w-5/12 ${isEven ? 'md:order-1' : 'md:order-2'}">
                    <div class="glass-card p-8 rounded-3xl border-white/5 process-card relative group">
                        <div class="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-cyber-cyan to-electric-purple rounded-full flex items-center justify-center font-mono font-bold text-white shadow-lg">
                            ${step.step}
                        </div>
                        <div class="flex items-center gap-4 mb-4">
                            <div class="p-3 bg-white/5 rounded-xl text-cyber-cyan group-hover:bg-cyber-cyan/10 transition-colors">
                                <i data-lucide="${step.icon}" size="24"></i>
                            </div>
                            <h3 class="text-2xl font-bold">${step.title}</h3>
                        </div>
                        <p class="text-white/60 leading-relaxed">${step.desc}</p>
                    </div>
                </div>
                <div class="hidden md:flex w-2/12 justify-center items-center md:order-2 z-10">
                    <div class="w-4 h-4 rounded-full bg-electric-purple shadow-[0_0_15px_#BC00FF]"></div>
                </div>
                <div class="hidden md:block w-5/12 md:order-3"></div>
            `;
            container.appendChild(div);
        });
    }

    renderTestimonials() {
        const container = document.getElementById('testimonials-container');
        if (!container) return;
        this.data.testimonials.forEach(t => {
            const div = document.createElement('div');
            div.className = 'flex-shrink-0 w-[280px] sm:w-[450px] glass-card p-8 md:p-10 rounded-3xl border-cyber-cyan/10 hover:border-cyber-cyan/40 transition-all duration-500 testimonial-card group relative';
            div.innerHTML = `
                <div class="absolute -top-6 -right-6 text-cyber-cyan/10 group-hover:text-cyber-cyan/20 transition-colors">
                    <i data-lucide="quote" size="80"></i>
                </div>
                <div class="flex items-center gap-4 mb-8">
                    <div class="w-14 h-14 rounded-full bg-gradient-to-br from-cyber-cyan to-electric-purple p-[2px]">
                        <div class="w-full h-full rounded-full bg-deep-black flex items-center justify-center overflow-hidden">
                             <span class="text-xl font-bold font-mono text-white">${t.name.charAt(0)}</span>
                        </div>
                    </div>
                    <div>
                        <h4 class="font-bold text-lg text-white text-right">${t.name}</h4>
                        <p class="text-xs text-cyber-cyan font-mono uppercase tracking-wide text-right">${t.role}</p>
                    </div>
                </div>
                <p class="text-white/70 italic leading-relaxed text-base md:text-lg font-light text-right">
                    "${t.feedback}"
                </p>
            `;
            container.appendChild(div);
        });
    }

    renderFAQ() {
        const container = document.getElementById('faq-container');
        if (!container) return;
        this.data.faq.forEach((item, index) => {
            const div = document.createElement('div');
            div.id = `faq-item-${index + 1}`;
            div.className = 'faq-item reveal group glass-card rounded-2xl border-white/5 overflow-hidden transition-all duration-500';
            div.innerHTML = `
                <button class="w-full flex items-center justify-between p-6 text-right focus:outline-none faq-trigger" aria-expanded="false" aria-controls="faq-content-${index}">
                    <span class="text-lg font-bold group-hover:text-cyber-cyan transition-colors">${item.question}</span>
                    <i data-lucide="plus" class="text-cyber-cyan transition-transform duration-500 faq-icon"></i>
                </button>
                <div id="faq-content-${index}" class="faq-content overflow-hidden max-h-0 transition-all duration-500 ease-in-out bg-white/[0.02]">
                    <div class="p-6 pt-0 text-white/60 leading-relaxed border-t border-white/5 mt-4">
                        ${item.answer}
                    </div>
                </div>
            `;
            container.appendChild(div);

            const trigger = div.querySelector('.faq-trigger');
            const content = div.querySelector('.faq-content');
            const icon = div.querySelector('.faq-icon');

            trigger.addEventListener('click', () => {
                const isActive = content.style.maxHeight !== '0px' && content.style.maxHeight !== '';
                trigger.setAttribute('aria-expanded', !isActive);
                if (isActive) {
                    content.style.maxHeight = '0px';
                    icon.style.transform = 'rotate(0deg)';
                    div.classList.remove('border-cyber-cyan/40', 'shadow-[0_0_20px_rgba(0,242,255,0.05)]');
                } else {
                    content.style.maxHeight = content.scrollHeight + 'px';
                    icon.style.transform = 'rotate(45deg)';
                    div.classList.add('border-cyber-cyan/40', 'shadow-[0_0_20px_rgba(0,242,255,0.05)]');
                }
            });
        });
    }

    setupAudioControls() {
        const toggleBtn = document.getElementById('audio-toggle');
        const icon = document.getElementById('audio-icon');
        const viz = document.getElementById('audio-visualizer');

        const toggle = () => {
            this.isMuted = !this.isMuted;
            if (this.isMuted) {
                this.bgAudio.pause();
                icon.setAttribute('data-lucide', 'volume-x');
                viz.style.opacity = '0';
                toggleBtn.setAttribute('aria-label', 'تشغيل الموسيقى');
            } else {
                this.bgAudio.play().catch(() => console.log('Autoplay blocked'));
                icon.setAttribute('data-lucide', 'volume-2');
                viz.style.opacity = '1';
                toggleBtn.setAttribute('aria-label', 'إيقاف الموسيقى');
            }
            lucide.createIcons();
        };

        if (toggleBtn) toggleBtn.addEventListener('click', toggle);
    }

    setupNavigation() {
        const mobileBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileBtn && mobileMenu) {
            mobileBtn.addEventListener('click', () => {
                const isHidden = mobileMenu.classList.contains('hidden');
                mobileMenu.classList.toggle('hidden');
                mobileMenu.classList.toggle('flex');
                mobileBtn.setAttribute('aria-expanded', isHidden);
            });

            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('flex');
                    mobileBtn.setAttribute('aria-expanded', 'false');
                });
            });
        }
    }

    setupCVDownload() {
        const downloadBtns = [
            document.getElementById('download-cv-nav'),
            document.getElementById('download-cv-mobile'),
            document.getElementById('cv-btn-hero'),
            document.getElementById('cv-btn-about')
        ];

        const cvContent = `
# محمود محمد | مهندس حلول رقمية ومطور ويب متكامل

مهندس برمجيات متخصص في صياغة حلول رقمية مبتكرة تجمع بين القوة التقنية والجماليات البصرية الفائقة.

## القدرات التقنية الجوهرية
- Frontend: React.js, Next.js 15, TypeScript, Tailwind CSS
- Backend: Node.js, Express, PostgreSQL, MongoDB
- UI/UX: Glassmorphism, Framer Motion, Adaptive Design
- DevOps: Docker, AWS, Vercel, Git

## المشاريع الرئيسية
1. منصة إيليت كارت (E-commerce)
2. تطبيق تاسك مايند (AI Task Manager)
3. نظام داتا فيجن (Analytics Dashboard)

تواصل معي: mahmoud.dev@example.com
        `;

        const triggerDownload = () => {
            const blob = new Blob([cvContent], { type: 'text/markdown' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Mahmoud_Mohamed_CV.md';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
            this.showToast('تم بدء تحميل السيرة الذاتية بنجاح!');
        };

        downloadBtns.forEach(btn => {
            if (btn) btn.addEventListener('click', triggerDownload);
        });
    }

    setupFormHandling() {
        const form = document.getElementById('contact-form');
        const submitBtn = document.getElementById('contact-submit-btn');
        if (!form || !submitBtn) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<span class="relative z-10">جاري الإرسال...</span>';
            submitBtn.disabled = true;
            submitBtn.setAttribute('aria-busy', 'true');

            setTimeout(() => {
                this.showToast('تم إرسال رسالتك بنجاح! سأقوم بالتواصل معك قريباً.');
                submitBtn.innerHTML = '<span class="relative z-10">تم الإرسال بنجاح!</span>';
                submitBtn.classList.replace('from-cyber-cyan', 'from-green-500');
                form.reset();
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.classList.replace('from-green-500', 'from-cyber-cyan');
                    submitBtn.disabled = false;
                    submitBtn.setAttribute('aria-busy', 'false');
                }, 3000);
            }, 1500);
        });
    }

    showToast(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.setAttribute('role', 'alert');
        toast.className = 'toast-message w-fit max-w-[90vw] bg-deep-black/90 backdrop-blur-xl border border-cyber-cyan/30 text-white px-6 py-4 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex items-center gap-4 animate-slide-in';
        toast.innerHTML = `
            <div class="flex-shrink-0 w-8 h-8 rounded-full bg-cyber-cyan/20 flex items-center justify-center text-cyber-cyan">
                <i data-lucide="check-circle" size="18"></i>
            </div>
            <p class="text-sm font-bold">${message}</p>
        `;
        
        container.appendChild(toast);
        lucide.createIcons();


        setTimeout(() => {
            toast.classList.add('animate-slide-out');
            setTimeout(() => toast.remove(), 500);
        }, 5000);
    }

    setupAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        const heroTl = gsap.timeline();
        heroTl.from('.hero-content > *', {
            opacity: 0,
            x: -30,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out'
        })
        .from('.hero-3d', {
            opacity: 0,
            scale: 0.9,
            duration: 1.5,
            ease: 'expo.out'
        }, "-=0.8");

        document.querySelectorAll('.reveal').forEach((el) => {
            gsap.fromTo(el, 
                { opacity: 0, y: 40 },
                {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none none"
                    },
                    opacity: 1,
                    y: 0,
                    visibility: 'visible',
                    duration: 1,
                    ease: "power2.out"
                }
            );
        });

        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav .glass-card');
            if (!nav) return;
            if (window.scrollY > 50) {
                gsap.to(nav, { backgroundColor: 'rgba(5, 5, 5, 0.9)', padding: '8px 24px', duration: 0.3 });
            } else {
                gsap.to(nav, { backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '12px 32px', duration: 0.3 });
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
});
