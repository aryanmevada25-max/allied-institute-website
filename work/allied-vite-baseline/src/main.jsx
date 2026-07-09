import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock3,
  GraduationCap,
  MapPin,
  Menu,
  Phone,
  Quote,
  Sparkles,
  Star,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import './styles.css';

const navItems = [
  ['About', 'about'],
  ['Courses', 'courses'],
  ['Why Allied', 'why'],
  ['Admissions', 'scholarship'],
  ['Gallery', 'gallery'],
  ['Branches', 'branches'],
  ['Contact', 'contact'],
];

const courses = [
  {
    title: 'Classes 6th to 8th',
    image: '/site-assets/classes-6-8.jpg',
    detail: 'This program focuses on strengthening the basic concepts of core subjects to prepare students for higher classes.',
    points: ['Mathematics', 'Science', 'English', 'Social Science'],
    link: 'https://wa.me/916352165344?text=I%20want%20to%20know%20about%206th%20to%208th%20class',
  },
  {
    title: 'Classes 9th to 10th',
    image: '/site-assets/classes-9-10.jpg',
    detail: 'Specially designed to help students prepare effectively for school exams and board examinations.',
    points: ['Mathematics', 'Science', 'English', 'Social Science'],
    link: 'https://wa.me/916352165344?text=I%20want%20to%20know%20about%209th%20and%2010th%20class',
  },
  {
    title: 'Classes 11th to 12th Science',
    image: '/site-assets/science.jpg',
    detail: 'Advanced coaching to help students prepare for higher secondary exams and strengthen their subject knowledge.',
    points: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'JEE, NEET, GUJCET'],
    link: 'https://wa.me/916352165344?text=I%20want%20to%20know%20about%2011th%20and%2012th%20science%20class',
  },
  {
    title: 'Classes 11th to 12th Commerce',
    image: '/site-assets/commerce.jpg',
    detail: 'Advanced coaching to help students prepare for higher secondary exams and strengthen their subject knowledge.',
    points: ['Accounts', 'Economics', 'Statistics', 'Business Studies', 'Hindi, Gujarati & English medium'],
    link: 'https://wa.me/916352165344?text=I%20want%20to%20know%20about%2011th%20and%2012th%20commerce%20class',
  },
];

const features = [
  ['25+ Years of Experience', 'Established in 2001, Allied Institute has been guiding students toward academic success for more than two decades.', GraduationCap],
  ['Personalized Guidance', 'We maintain small batch sizes so that every student receives individual attention and proper guidance.', Users],
  ['Strong Foundation for Boards & Competitive Exams', 'Our teaching approach focuses on concept clarity and structured preparation, helping students perform better in school and board examinations.', BookOpenCheck],
  ['Expert Faculty', 'Students learn from experienced teachers who specialize in Science and Commerce subjects.', Sparkles],
  ['Regular Tests & Progress Tracking', 'Frequent tests and assessments help students stay prepared and improve their academic performance.', Award],
  ['Supportive Learning Environment', 'We provide a disciplined and motivating environment where students feel comfortable asking questions and clearing doubts.', Star],
];

const achievements = [
  ['25+', 'Years Experience'],
  ['1000+', 'Students and parents trust Allied every year'],
  ['6-12', 'Classes coached'],
  ['GSEB', 'CBSE | NCERT curriculum covered'],
];

const gallery = [
  '/site-assets/hero-1.png',
  '/site-assets/hero-2.png',
  '/site-assets/classes-6-8.jpg',
  '/site-assets/classes-9-10.jpg',
  '/site-assets/science.jpg',
  '/site-assets/commerce.jpg',
  '/site-assets/why-choose.png',
  '/site-assets/about-quote.png',
];

const testimonials = [
  {
    name: 'DR. Rahil Razil Shaikh',
    role: 'BDS, Dental Therapist (UK)',
    image: '/site-assets/testimonial-rahil.png',
    text: 'My experience with Allied Institute was excellent. The teachers are very supportive and create a strong foundation during 10th standard, which is crucial for future career growth. The friendly environment and constant guidance make it a great place for students. I highly recommend it.',
  },
  {
    name: 'Mahin Kazi',
    role: '12th Grade Student',
    image: '/site-assets/testimonial-mahin.png',
    text: 'Allied Institute provided me with excellent guidance throughout my 12th journey. The experienced faculty gives personal attention to every student, helping build confidence and clear doubts easily. The positive environment and great facilities make it an ideal place to study. Highly recommended!',
  },
  {
    name: 'Bhoomi Chawla',
    role: 'B.Tech (CSE) Student',
    image: '/site-assets/testimonial-bhoomi.png',
    text: 'I studied at Allied Institute during my 8th to 10th standard, and it played a key role in building my academic foundation. The teachers are very supportive and focus strongly on concepts. With their guidance, I scored 85% in my 10th boards, including 97 in Mathematics and 92 in Science. Truly grateful for the support and motivation!',
  },
  {
    name: 'Rishi Keshmanyar',
    role: 'CA Final Student',
    image: '/site-assets/testimonial-rishi.png',
    text: 'I completed my studies up to 12th standard at Allied Institute, and it played a key role in building my strong academic foundation. The guidance and support from the teachers helped me develop clear concepts and confidence in my studies.',
  },
];

const branches = [
  {
    name: 'Ghodasar Branch',
    address: '409/A Kansas, Ghodasar Canal Rd, Ghodasar, Ahmedabad, Gujarat 380050',
    map: 'https://www.google.com/maps/place/Allied+institute/@22.9783972,72.6090606,17z/data=!3m1!4b1!4m6!3m5!1s0x395e85abd77a9c69:0xd26805dbb5b10822!8m2!3d22.9783972!4d72.6116355!16s%2Fg%2F11fpjgkt5j?entry=ttu',
  },
  {
    name: 'Vatva Branch',
    address: 'Shop No: 4, Sarthak Shopping Centre, P D Pandya College Road, Opposite Smaruti Park Society, Vatva.',
    map: 'https://maps.app.goo.gl/LFQDMPDxpKJ5LydAA',
  },
];

const whatsappAdmission = 'https://wa.me/916352165344?text=I%20want%20to%20know%20more%20about%202025-26%20admission';
const whatsappDemo = 'https://wa.me/916352165344?text=I%20want%20to%20book%20a%20demo%20class';

function App() {
  const [open, setOpen] = React.useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <main className="min-h-screen bg-allied-black text-white">
      <Navbar open={open} setOpen={setOpen} closeMenu={closeMenu} />
      <Hero />
      <About />
      <Courses />
      <WhyChooseUs />
      <Results />
      <Scholarship />
      <Gallery />
      <Testimonials />
      <Branches />
      <Contact />
      <Footer />
      <a
        href={whatsappAdmission}
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <Phone size={24} />
      </a>
    </main>
  );
}

function Navbar({ open, setOpen, closeMenu }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-black/75 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-3" onClick={closeMenu}>
          <img
            src="/allied-logo-mark.png"
            alt="Allied Institute logo"
            className="h-12 w-12 rounded-full object-contain"
          />
          <span>
            <span className="block text-sm font-semibold uppercase tracking-[0.22em] text-allied-lightGold">
              Allied
            </span>
            <span className="block text-xs text-white/60">Institute</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="nav-link">
              {label}
            </a>
          ))}
        </div>

        <a href={whatsappAdmission} className="hidden rounded-full bg-allied-gold px-5 py-2.5 text-sm font-bold text-black shadow-gold transition hover:bg-allied-lightGold lg:inline-flex">
          Apply Now
        </a>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-white/20 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-black px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={closeMenu} className="rounded-lg px-3 py-2 text-white/80 hover:bg-white/10">
                {label}
              </a>
            ))}
            <a href={whatsappAdmission} onClick={closeMenu} className="rounded-lg bg-allied-gold px-3 py-3 text-center font-bold text-black">
              Apply Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden pt-24">
      <div className="absolute inset-0 -z-20">
        <img
          src="/site-assets/hero-1.png"
          alt="Allied Institute students and classroom"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
      </div>
      <div className="gold-orb left-10 top-28" />
      <div className="gold-orb bottom-16 right-12 animation-delay" />

      <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="animate-reveal">
          <img
            src="/allied-logo-full.png"
            alt="Allied Institute - Building Futures Since 2001"
            className="mb-6 h-36 w-auto object-contain object-left md:h-48 lg:h-56"
          />
          <p className="eyebrow">Admissions Open 2025-26 • Class 6-12</p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-tight text-white md:text-7xl">
            Excel the Future
            <span className="block text-allied-lightGold">Building Futures Since 2001</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Best coaching classes for Class 6-12 in Ahmedabad. Science & Commerce coaching for GSEB, CBSE and NCERT with 25+ years of experience.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href={whatsappDemo} className="btn-primary">
              Book Demo Class <ArrowRight size={18} />
            </a>
            <a href="tel:916352165344" className="btn-secondary">
              Call Now
            </a>
            <a href="#courses" className="btn-secondary">
              Our Classes
            </a>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
            {achievements.map(([num, label]) => (
              <div key={label} className="stat-tile">
                <strong>{num}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-float">
          <div className="hero-panel">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-sm text-white/50">Admissions Open 2025-26</p>
                <h2 className="mt-1 text-2xl font-bold text-allied-lightGold">Class 6-12</h2>
              </div>
              <Trophy className="text-allied-gold" size={34} />
            </div>
            <div className="mt-6 space-y-4">
              {['Science & Commerce', 'GSEB | CBSE | NCERT', 'Visit your nearest branch'].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl bg-white/[0.06] p-4">
                  <CheckCircle2 className="shrink-0 text-allied-gold" size={20} />
                  <span className="text-white/80">{item}</span>
                </div>
              ))}
            </div>
            <a href={whatsappAdmission} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-allied-lightGold">
              Chat on WhatsApp <ChevronRight size={17} />
            </a>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              {branches.map((branch) => (
                <a key={branch.name} href={branch.map} className="rounded-full border border-white/10 px-4 py-2 text-white/75 transition hover:border-allied-gold/60 hover:text-allied-lightGold">
                  {branch.name.replace(' Branch', '')}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About Us" title="The Allied Institute">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex min-h-[420px] items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-black/60">
          <img
            src="/site-assets/hero-2.png"
            alt="Allied Institute learning environment"
            className="h-full max-h-[760px] w-full object-contain p-2"
          />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-lg leading-8 text-white/70">
            Founded in 2001, Allied Institute has been a trusted name in academic coaching for over 25 years, helping students build strong foundations and achieve academic success. Under the guidance of Aryan Mewada, the institute focuses on quality education, personalized attention, and concept-based learning.
          </p>
          <p className="mt-5 text-lg leading-8 text-white/70">
            Allied Institute offers coaching for students from Class 6 to Class 12 across Science and Commerce streams, following GSEB, CBSE, and NCERT curricula. Small batch sizes, personalized guidance, and structured teaching methods help every student improve academically and gain confidence.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {['Class 6 to Class 12', 'Science and Commerce', 'GSEB | CBSE | NCERT', 'School, board and competitive preparation'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <Star className="text-allied-gold" size={18} />
                <span className="text-white/75">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="text-lg font-bold text-allied-lightGold">Our Mission</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                To provide quality education that builds strong academic foundations for students from Class 6 to Class 12, creating a learning environment where students understand concepts clearly, develop confidence, and achieve excellent results.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="text-lg font-bold text-allied-lightGold">Our Vision</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                To become one of the most trusted and respected coaching institutes for school students by delivering consistent academic excellence and shaping future-ready learners with strong knowledge, critical thinking, and lifelong learning skills.
              </p>
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-allied-gold/25 bg-allied-gold/10 p-5">
            <p className="font-display text-2xl text-white">The future depends on what you do today.</p>
            <p className="mt-2 text-sm font-bold uppercase tracking-[0.2em] text-allied-lightGold">Mahatma Gandhi</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Courses() {
  return (
    <Section id="courses" eyebrow="Academics" title="A commitment to excellence for every important school stage.">
      <p className="-mt-4 mb-8 max-w-3xl leading-8 text-white/65">
        Advanced coaching designed to help students prepare for Secondary and Higher Secondary education, build a strong foundation for competitive exams, and strengthen subject knowledge. Curriculum covered: GSEB | CBSE | NCERT.
      </p>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {courses.map((course, index) => (
          <article key={course.title} className="course-card" style={{ animationDelay: `${index * 90}ms` }}>
            <div className="-mx-6 -mt-6 mb-6 flex h-48 w-[calc(100%+3rem)] items-center justify-center rounded-t-[1.5rem] bg-black/60">
              <img src={course.image} alt={course.title} className="h-full w-full object-contain p-2" />
            </div>
            <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-allied-gold/20 text-allied-lightGold">
              <BookOpenCheck />
            </div>
            <h3 className="text-2xl font-bold">{course.title}</h3>
            <p className="mt-4 min-h-24 text-sm leading-7 text-white/60">{course.detail}</p>
            <ul className="mt-6 space-y-3">
              {course.points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-white/75">
                  <CheckCircle2 size={16} className="text-allied-gold" />
                  {point}
                </li>
              ))}
            </ul>
            <a href={course.link} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-allied-lightGold">
              Inquiry Now <ChevronRight size={17} />
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}

function WhyChooseUs() {
  return (
    <Section id="why" eyebrow="Why Choose Allied Institute?" title="Disciplined learning, experienced teachers and measurable progress.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map(([title, text, Icon]) => (
          <div key={title} className="feature-card">
            <Icon className="text-allied-gold" size={32} />
            <h3 className="mt-5 text-xl font-bold">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/60">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Results() {
  return (
    <Section id="results" eyebrow="Experience" title="Learning begins with trusted academic systems.">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="rounded-[2rem] border border-allied-gold/25 bg-allied-gold/10 p-8">
          <Award className="text-allied-lightGold" size={46} />
          <h3 className="mt-6 text-3xl font-bold">1000+ students and parents trust Allied Institute every year.</h3>
          <p className="mt-4 leading-8 text-white/70">
            The institute is known for a disciplined learning environment, experienced teachers, concept clarity and a consistent commitment to strong academic results.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {achievements.map(([num, label]) => (
            <div key={label} className="result-box">
              <strong>{num}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Scholarship() {
  return (
    <section id="scholarship" className="px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-allied-gold/30 bg-gradient-to-br from-allied-gold/20 via-white/[0.06] to-black p-8 shadow-gold lg:p-12">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="eyebrow">Admissions Open 2025-26</p>
            <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">Book your demo class and speak with Allied Institute today.</h2>
            <p className="mt-5 max-w-2xl leading-8 text-white/70">
              Class 6-12 | Science & Commerce | GSEB | CBSE | NCERT. Walk in during office hours, call the team, or send your enquiry on WhatsApp.
            </p>
          </div>
          <div className="rounded-2xl bg-black/40 p-6">
            <div className="flex items-center gap-3 text-white/80">
              <Clock3 className="text-allied-gold" />
              <span>Monday to Saturday 1:30 pm to 7:30 pm</span>
            </div>
            <div className="mt-4 flex items-center gap-3 text-white/80">
              <Clock3 className="text-allied-gold" />
              <span>Sunday 9:00 am to 12:00 pm</span>
            </div>
            <a href={whatsappDemo} className="btn-primary mt-6 w-full justify-center">
              Book Demo Class <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <Section id="gallery" eyebrow="Photos" title="Images from Allied Institute's current website.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {gallery.map((src, index) => (
          <div key={src} className={`gallery-frame ${index === 0 ? 'lg:col-span-2' : ''}`}>
            <img src={src} alt="Allied Institute gallery" className="h-full w-full object-contain p-2 transition duration-500 hover:scale-[1.02]" />
          </div>
        ))}
      </div>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section id="testimonials" eyebrow="Testimonials" title="What students say about Allied.">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {testimonials.map((item) => (
          <article key={item.name} className="testimonial-card">
            <img src={item.image} alt={item.name} className="mb-5 h-28 w-28 rounded-2xl object-cover object-top" />
            <Quote className="text-allied-gold" />
            <p className="mt-5 leading-8 text-white/70">“{item.text}”</p>
            <h3 className="mt-6 font-bold text-allied-lightGold">{item.name}</h3>
            <p className="text-sm text-white/40">{item.role}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Branches() {
  return (
    <Section id="branches" eyebrow="Branches" title="Find an Allied branch near you.">
      <div className="grid gap-5 md:grid-cols-2">
        {branches.map((branch) => (
          <div key={branch.name} className="branch-card">
            <Building2 className="text-allied-gold" />
            <h3 className="mt-4 text-xl font-bold">{branch.name}</h3>
            <p className="mt-3 text-sm leading-7 text-white/60">{branch.address}</p>
            <a href={branch.map} className="mt-5 flex items-center gap-2 text-sm font-bold text-allied-lightGold">
              <MapPin size={16} /> View location
            </a>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Start the admission conversation today.">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h3 className="text-2xl font-bold">Allied Institute</h3>
          <p className="mt-4 leading-8 text-white/60">
            Wish to enquire about admissions, syllabus, or anything else? You can walk in during office hours, give us a call or submit the form here.
          </p>
          <div className="mt-8 space-y-4 text-white/75">
            <a href="tel:916352165344" className="flex items-center gap-3 hover:text-allied-lightGold"><Phone className="text-allied-gold" size={18} /> +91 63521 65344</a>
            <a href="tel:919687113178" className="flex items-center gap-3 hover:text-allied-lightGold"><Phone className="text-allied-gold" size={18} /> +91 96871 13178</a>
            <a href="mailto:alliedinstitute25@gmail.com" className="flex items-center gap-3 hover:text-allied-lightGold"><Sparkles className="text-allied-gold" size={18} /> alliedinstitute25@gmail.com</a>
            <p className="flex items-start gap-3"><MapPin className="mt-1 text-allied-gold" size={18} /> 409/A Kansas, Ghodasar Canal Rd, Ghodasar, Ahmedabad, Gujarat 380050</p>
            <p className="flex items-start gap-3"><Clock3 className="mt-1 text-allied-gold" size={18} /> Monday to Saturday 1:30 pm to 7:30 pm<br />Sunday 9:00 am to 12:00 pm</p>
          </div>
        </div>
        <form className="contact-form">
          <div className="grid gap-4 md:grid-cols-2">
            <input placeholder="Name *" />
            <input placeholder="Contact Number *" />
            <input placeholder="Email *" />
            <select defaultValue="">
              <option value="" disabled>Inquiry for which class *</option>
              <option>Classes 6th to 8th</option>
              <option>Classes 9th to 10th</option>
              <option>Classes 11th to 12th Science</option>
              <option>Classes 11th to 12th Commerce</option>
            </select>
          </div>
          <textarea placeholder="Message *" rows="5" />
          <button type="button" className="btn-primary">
            Submit Enquiry <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 text-sm text-white/55 md:grid-cols-[1.2fr_1fr_1.2fr]">
        <div>
          <img src="/allied-logo-full.png" alt="Allied Institute" className="mb-4 h-28 w-auto object-contain" />
          <p>Dedicated to providing quality education and fostering holistic growth. We strive to create a supportive environment where every student learns and grows.</p>
        </div>
        <div className="flex flex-col gap-3">
          <a href="#home" className="hover:text-allied-lightGold">Home</a>
          <a href="#about" className="hover:text-allied-lightGold">About</a>
          <a href="#courses" className="hover:text-allied-lightGold">Courses</a>
          <a href="#testimonials" className="hover:text-allied-lightGold">Testimonials</a>
          <a href="#contact" className="hover:text-allied-lightGold">Contact</a>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-bold text-white">Contact us</h3>
          <p>409/A Kansas, Ghodasar Canal Rd, Ghodasar, Ahmedabad, Gujarat 380050</p>
          <p className="mt-3">+91 96871 13178</p>
          <p>+91 63521 65344</p>
          <p>alliedinstitute25@gmail.com</p>
        </div>
        <p className="border-t border-white/10 pt-6 md:col-span-3">Copyright © 2026 alliedinstitute.in | Powered by alliedinstitute.in</p>
        <p className="-mt-5 text-xs text-white/35 md:col-span-3">Website designed by Mohini Sharma Digital</p>
      </div>
    </footer>
  );
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white md:text-5xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

createRoot(document.getElementById('root')).render(<App />);
