import {
  Award,
  BookOpenCheck,
  BrainCircuit,
  Building2,
  CalendarCheck,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  MapPin,
  Medal,
  MessageCircle,
  Microscope,
  Phone,
  Sparkles,
  Trophy,
  UserCheck,
  Users,
} from 'lucide-react';
import Image from 'next/image';
import { AdmissionEnquiryForm } from '@/components/admission-enquiry-form';
import { AnimatedCounter } from '@/components/animated-counter';
import { FadeUp } from '@/components/fade-up';
import { Footer } from '@/components/footer';
import { GlassCard } from '@/components/glass-card';
import { Hero } from '@/components/hero';
import { Navbar } from '@/components/navbar';
import { SectionHeading } from '@/components/section-heading';
import { SiteEffects } from '@/components/site-effects';
import { TestimonialSlider } from '@/components/testimonial-slider';
import { Button } from '@/components/ui/button';

const achievements = [
  { value: 25, suffix: '+', label: 'Years Experience', icon: Trophy },
  { value: 1000, suffix: '+', label: 'Students Guided', icon: Users },
  { value: 95, suffix: '%', label: 'Board Results', icon: Medal },
  { value: 20, suffix: '+', label: 'Expert Faculties', icon: GraduationCap },
];

const courses = [
  {
    title: 'Foundation Class 6-8',
    icon: BookOpenCheck,
    text: 'Concept-first coaching that builds strong basics in Maths, Science, English and school academics.',
  },
  {
    title: 'Secondary Class 9-10',
    icon: BrainCircuit,
    text: 'Board-focused preparation with regular revision, weekly tests and confidence-building doubt support.',
  },
  {
    title: 'Science 11-12',
    icon: FlaskConical,
    text: 'Structured coaching for Physics, Chemistry, Biology and Mathematics with exam-oriented practice.',
  },
  {
    title: 'Commerce 11-12',
    icon: Microscope,
    text: 'Premium guidance for Accounts, Economics, Statistics and Business Studies with clear fundamentals.',
  },
];

const reasons = [
  { title: 'Personal Attention', icon: UserCheck },
  { title: 'Experienced Faculty', icon: GraduationCap },
  { title: 'Small Batches', icon: Users },
  { title: 'Weekly Tests', icon: CalendarCheck },
  { title: 'Modern Teaching', icon: Sparkles },
  { title: 'Career Guidance', icon: Trophy },
];

const results = [
  'Board exam strategy with disciplined practice',
  'Regular progress tracking for every student',
  'Focused revision plans before key exams',
  'Confidence-building academic mentorship',
];

const galleryItems = [
  {
    src: '/site-assets/hero-1.png',
    alt: 'Allied Institute result and admission creative',
  },
  {
    src: '/site-assets/hero-2.png',
    alt: 'Allied Institute admission open creative',
  },
  {
    src: '/site-assets/classes-6-8.jpg',
    alt: 'Students attending academic class at Allied Institute',
  },
  {
    src: '/site-assets/science.jpg',
    alt: 'Science students learning in a classroom',
  },
  {
    src: '/site-assets/commerce.jpg',
    alt: 'Commerce and higher secondary students in class',
  },
  {
    src: '/site-assets/why-choose.png',
    alt: 'Illustration representing focused learning and guidance',
  },
];

const testimonials = [
  {
    name: 'Rahil Shaikh',
    text: 'Allied Institute builds a strong foundation with supportive teachers and a serious academic environment.',
  },
  {
    name: 'Mahin Kazi',
    text: 'The faculty gives personal attention and clears doubts patiently. The atmosphere is motivating.',
  },
  {
    name: 'Bhoomi Chawla',
    text: 'My concepts became stronger and the regular guidance helped me improve my board preparation.',
  },
];

const branches = [
  {
    name: 'Ghodasar Branch',
    address: '409/A Kansas, Ghodasar Canal Rd, Ghodasar, Ahmedabad, Gujarat 380050',
    mapLabel: 'Google Map - Ghodasar Branch',
    mapEmbed:
      'https://www.google.com/maps?q=409%2FA%20Kansas%2C%20Ghodasar%20Canal%20Rd%2C%20Ghodasar%2C%20Ahmedabad%2C%20Gujarat%20380050&output=embed',
  },
  {
    name: 'Vatva Branch',
    address: 'Sarthak Shopping Centre, P D Pandya College Road, Vatva, Ahmedabad',
    mapLabel: 'Google Map - Vatva Branch',
    mapEmbed:
      'https://www.google.com/maps?q=Sarthak%20Shopping%20Centre%2C%20P%20D%20Pandya%20College%20Road%2C%20Vatva%2C%20Ahmedabad&output=embed',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-white">
      <SiteEffects />
      <Navbar />
      <Hero />

      <section id="achievements" className="container-shell section-spacing" aria-labelledby="achievements-title">
        <h2 id="achievements-title" className="sr-only">
          Allied Institute achievements
        </h2>
        <FadeUp>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {achievements.map((item, index) => (
              <GlassCard
                key={item.label}
                className="group h-full p-6 transition duration-300 hover:-translate-y-2 hover:border-gold/45 hover:shadow-gold"
              >
                <div className="flex items-center justify-between">
                  <item.icon className="text-gold transition group-hover:scale-110" size={30} />
                  <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs text-accentGold">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-8 text-5xl font-extrabold text-accentGold">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-gray">{item.label}</p>
              </GlassCard>
            ))}
          </div>
        </FadeUp>
      </section>

      <section id="about" className="container-shell section-spacing" aria-labelledby="about-title">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <FadeUp>
            <GlassCard className="p-3">
              <div className="relative min-h-[420px] overflow-hidden rounded-[1.35rem] border border-white/10 bg-future-grid bg-[length:44px_44px]">
                <Image
                  src="/site-assets/hero-2.png"
                  alt="Allied Institute admission open creative"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-contain p-6 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-black/20 to-black/80" />
                <div className="absolute left-8 top-8 rounded-full border border-gold/25 bg-black/50 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-accentGold">
                  Since 2001
                </div>
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="font-display text-4xl font-semibold text-white">Allied Institute</h3>
                  <p className="mt-3 max-w-md leading-7 text-gray">
                    Ahmedabad&apos;s trusted learning destination for school students, Science and Commerce.
                  </p>
                </div>
              </div>
            </GlassCard>
          </FadeUp>

          <FadeUp delay={0.08}>
            <SectionHeading
              headingId="about-title"
              eyebrow="About Allied"
              title="A premium coaching ecosystem built around clarity, confidence and results."
              description="Allied Institute guides students from Class 6 to 12 with a disciplined academic system, personal attention, concept-based teaching and future-focused mentoring."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {['Science & Commerce', 'Class 6 to 12', 'Board Preparation', 'Ahmedabad Branches'].map((item) => (
                <GlassCard key={item} className="p-4 transition hover:border-gold/40">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-gold" size={20} />
                    <span className="font-semibold text-white">{item}</span>
                  </div>
                </GlassCard>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      <section id="courses" className="container-shell section-spacing" aria-labelledby="courses-title">
        <FadeUp>
          <SectionHeading
            headingId="courses-title"
            eyebrow="Courses"
            title="Focused programs for every academic stage."
            description="From foundation learning to higher secondary specialization, Allied courses are designed for structured progress and strong exam readiness."
          />
        </FadeUp>
        <div className="mt-12 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
          {courses.map((course, index) => (
            <FadeUp key={course.title} delay={index * 0.06}>
              <GlassCard className="group h-full p-6 transition duration-300 hover:-translate-y-2 hover:border-gold/45 hover:shadow-gold">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-gold">
                  <course.icon size={28} />
                </div>
                <h3 className="mt-7 text-2xl font-bold text-white">{course.title}</h3>
                <p className="mt-4 text-sm leading-7 text-gray">{course.text}</p>
              </GlassCard>
            </FadeUp>
          ))}
        </div>
      </section>

      <section id="why" className="container-shell section-spacing" aria-labelledby="why-title">
        <FadeUp>
          <SectionHeading
            headingId="why-title"
            eyebrow="Why Choose Allied"
            title="A smarter, more personal way to prepare."
            description="The Allied experience combines faculty expertise, small batches and modern teaching systems so every student gets the attention they deserve."
          />
        </FadeUp>
        <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <FadeUp key={reason.title} delay={index * 0.04}>
              <GlassCard className="group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-gold">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/10 text-gold">
                    <reason.icon size={24} />
                  </span>
                  <h3 className="text-xl font-bold text-white">{reason.title}</h3>
                </div>
              </GlassCard>
            </FadeUp>
          ))}
        </div>
      </section>

      <section id="results" className="container-shell section-spacing" aria-labelledby="results-title">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <FadeUp>
            <SectionHeading
              headingId="results-title"
              eyebrow="Results"
              title="Result-focused preparation with a premium academic rhythm."
              description="Allied combines tests, revision and mentoring into a consistent performance system for school and board success."
            />
          </FadeUp>
          <FadeUp delay={0.08}>
            <GlassCard className="p-7 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {results.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <Award className="text-gold" size={24} />
                    <p className="mt-4 text-sm leading-7 text-gray">{item}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </FadeUp>
        </div>
      </section>

      <section id="scholarship" className="container-shell section-spacing" aria-labelledby="scholarship-title">
        <FadeUp>
          <GlassCard className="overflow-hidden p-8 md:p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-transparent to-transparent" />
            <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <SectionHeading
                headingId="scholarship-title"
                eyebrow="Scholarship Test"
                title="Unlock merit-based opportunities with Allied."
                description="A premium admission pathway for ambitious students. Register interest, meet our counsellors and understand the right academic track."
              />
              <div className="rounded-3xl border border-gold/25 bg-black/45 p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-accentGold">Admissions Focus</p>
                <p className="mt-4 text-3xl font-extrabold text-white">Class 6-12</p>
                <Button asChild className="mt-6 w-full">
                  <a href="#contact">Register Interest</a>
                </Button>
              </div>
            </div>
          </GlassCard>
        </FadeUp>
      </section>

      <section id="gallery" className="container-shell section-spacing" aria-labelledby="gallery-title">
        <FadeUp>
          <SectionHeading
            headingId="gallery-title"
            eyebrow="Gallery Preview"
            title="A glimpse of Allied's academic energy."
            description="A premium preview grid for institute photos, results creatives, classrooms and student moments."
          />
        </FadeUp>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <FadeUp key={item.src} delay={index * 0.04}>
              <GlassCard className="group flex min-h-72 items-center justify-center p-3 transition duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-gold">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={900}
                  height={620}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="max-h-72 w-full rounded-2xl object-contain transition duration-300 group-hover:scale-[1.02]"
                />
              </GlassCard>
            </FadeUp>
          ))}
        </div>
      </section>

      <section id="testimonials" className="container-shell section-spacing" aria-labelledby="testimonials-title">
        <FadeUp>
          <SectionHeading
            headingId="testimonials-title"
            eyebrow="Testimonials"
            title="Trusted by students and families."
            description="Student voices that reflect Allied's attention, structure and consistent academic support."
          />
        </FadeUp>
        <FadeUp delay={0.08} className="mt-12">
          <TestimonialSlider testimonials={testimonials} />
        </FadeUp>
      </section>

      <section id="branches" className="container-shell section-spacing" aria-labelledby="branches-title">
        <FadeUp>
          <SectionHeading
            headingId="branches-title"
            eyebrow="Branches"
            title="Visit Allied Institute in Ahmedabad."
            description="Two accessible branches for students and parents seeking premium coaching support."
          />
        </FadeUp>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {branches.map((branch, index) => (
            <FadeUp key={branch.name} delay={index * 0.06}>
              <GlassCard className="p-7 transition duration-300 hover:-translate-y-2 hover:border-gold/45 hover:shadow-gold">
                <Building2 className="text-gold" size={34} />
                <h3 className="mt-6 text-2xl font-bold text-white">{branch.name}</h3>
                <p className="mt-4 leading-7 text-gray">{branch.address}</p>
                <p className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-accentGold">
                  <MapPin size={17} /> Ahmedabad
                </p>
                <div className="mt-6 overflow-hidden rounded-3xl border border-gold/20 bg-black/50">
                  <iframe
                    title={branch.mapLabel}
                    src={branch.mapEmbed}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-64 w-full grayscale invert-[0.9] contrast-125"
                  />
                </div>
              </GlassCard>
            </FadeUp>
          ))}
        </div>
      </section>

      <section id="contact" className="container-shell section-spacing" aria-labelledby="contact-title">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <FadeUp>
            <GlassCard className="h-full p-8">
              <SectionHeading
                headingId="contact-title"
                eyebrow="Contact"
                title="Start the admission conversation."
                description="Book a free demo, ask about courses or speak with Allied Institute's counselling team."
              />
              <div className="mt-8 space-y-4 text-gray">
                <p className="flex items-center gap-3">
                  <Phone className="text-gold" size={18} /> +91 63521 65344
                </p>
                <p className="flex items-center gap-3">
                  <MessageCircle className="text-gold" size={18} /> WhatsApp enquiry available
                </p>
              </div>
            </GlassCard>
          </FadeUp>
          <FadeUp delay={0.08}>
            <AdmissionEnquiryForm />
          </FadeUp>
        </div>
      </section>

      <Footer />
    </main>
  );
}
