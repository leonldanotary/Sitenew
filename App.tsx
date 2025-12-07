import React from 'react';
import Navigation from './components/Navigation';
import SEO from './components/SEO';
import ServiceCard from './components/ServiceCard';
import { ServiceItem, TestimonialItem } from './types';
import { 
  ShieldCheck, Clock, CheckCircle, Phone, ArrowRight, Quote, MapPin, Mail, Calendar, FileText
} from 'lucide-react';

const services: ServiceItem[] = [
  {
    id: 'family-law',
    title: 'Family Law',
    description: 'Professional assistance with sensitive family matters. We prepare your documents accurately to help you move forward.',
    features: ['Divorce Petitions', 'Custody Agreements', 'Support Orders', 'Settlement Agreements'],
    image: '/files/FAMILYLAWICON.png'
  },
  {
    id: 'living-trust',
    title: 'Living Trusts',
    description: 'Protect your legacy and avoid probate. Our comprehensive estate planning packages give you peace of mind.',
    features: ['Revocable Trusts', 'Wills & Testaments', 'Power of Attorney', 'Healthcare Directives'],
    image: '/files/LIVINGTRUSTICON.png'
  },
  {
    id: 'small-claims',
    title: 'Small Claims',
    description: 'Empowering you to seek justice. We guide you through the entire small claims process from filing to service.',
    features: ['Claim Preparation', 'Process Serving', 'Court Filing', 'Evidence Organization'],
    image: '/files/SMALLCLAIMICON.png'
  },
  {
    id: 'doc-serving',
    title: 'Process Serving',
    description: 'Reliable delivery of legal documents in compliance with California law. Fast, verified, and professional.',
    features: ['Same-Day Service', 'Proof of Service', 'Skip Tracing', 'Due Diligence'],
    image: '/files/DOCSERVINGICO.png'
  },
  {
    id: 'notary',
    title: 'Notary Public',
    description: 'State-commissioned mobile notary services. We verify identities and witness signatures for all legal documents.',
    features: ['Mobile Service', 'Loan Signings', 'Affidavits', 'Jurats'],
    image: '/files/NOTARYICON.png'
  },
  {
    id: 'tax',
    title: 'Tax Services',
    description: 'Maximize your refund with an authorized ADP partner. Professional tax preparation for individuals and businesses.',
    features: ['ADP Authorized', 'Max Refund Guarantee', 'Audit Protection', 'E-Filing'],
    image: '/files/TAXADPICON.png',
    isAdpPartner: true
  },
  {
    id: 'translation',
    title: 'Translations',
    description: 'Certified document translation services accepted by courts, USCIS, and government agencies.',
    features: ['Certified Accuracy', 'Legal Documents', 'Vital Records', 'Fast Turnaround'],
    image: '/files/TRANSLATIONICON.png'
  }
];

const testimonials: TestimonialItem[] = [
  {
    id: '1',
    name: 'Maria S.',
    role: 'Divorce Client',
    content: "Leon made a difficult process so much easier. He was professional, patient, and saved me thousands compared to a lawyer.",
    rating: 5
  },
  {
    id: '2',
    name: 'Robert T.',
    role: 'Estate Planning',
    content: "The Living Trust package was comprehensive and affordable. Leon explained everything clearly. Highly recommended.",
    rating: 5
  },
  {
    id: '3',
    name: 'James L.',
    role: 'Tax Services',
    content: "Being an ADP partner makes a huge difference. Efficient, accurate, and I got a great refund. I'll be back next year.",
    rating: 5
  }
];

const App: React.FC = () => {
  return (
    <div className="font-sans antialiased text-gray-900 bg-brand-cream selection:bg-brand-gold selection:text-white">
      <SEO />
      <Navigation />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-navy">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-[#2a0a0a] to-brand-burgundy mix-blend-multiply opacity-90"></div>
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-[120px] transform translate-x-1/3 -translate-y-1/4 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-burgundy/20 rounded-full blur-[100px] transform -translate-x-1/4 translate-y-1/4"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 backdrop-blur-sm mb-8">
                <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
                <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">West Covina's Trusted LDA</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6 leading-[1.1]">
                Legal Solutions <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-goldLight to-brand-gold">
                  Without the Fees
                </span>
              </h1>
              
              <p className="text-lg text-gray-300 mb-10 leading-relaxed max-w-lg font-light border-l-2 border-brand-gold pl-6">
                Professional, licensed assistance for Divorce, Living Trusts, and Tax Preparation. Expert guidance at a fraction of the cost of an attorney.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:+13233265357" className="group px-8 py-4 bg-brand-gold text-brand-burgundy font-bold rounded-sm shadow-gold hover:shadow-glow hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
                  <Phone className="w-5 h-5" />
                  Free Consultation
                </a>
                <a href="#services" className="px-8 py-4 border border-white/20 text-white font-medium rounded-sm hover:bg-white/5 transition-all flex items-center justify-center gap-3">
                  View Services
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="mt-12 flex items-center gap-8 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
                 <img src="/files/ADPLOGO.png" alt="ADP Partner" className="h-8 brightness-0 invert" />
                 <div className="h-8 w-[1px] bg-white/20"></div>
                 <div className="flex items-center gap-2 text-white/80 text-sm">
                    <ShieldCheck className="w-5 h-5 text-brand-gold" />
                    <span>Bonded & Registered LDA</span>
                 </div>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="absolute inset-0 bg-brand-gold/20 transform translate-x-4 translate-y-4 rounded-sm"></div>
              <img 
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Legal Documents" 
                className="relative z-10 w-full rounded-sm shadow-2xl filter brightness-90 contrast-110"
              />
              {/* Floating Card */}
              <div className="absolute -bottom-10 -left-10 z-20 bg-white p-6 rounded-sm shadow-xl max-w-xs border-l-4 border-brand-gold">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-brand-gold text-lg">★★★★★</div>
                </div>
                <p className="text-gray-600 text-sm italic">"Leon saved us thousands on our Living Trust. Highly recommended!"</p>
                <div className="mt-3 text-xs font-bold text-brand-navy uppercase tracking-wider">- The Johnson Family</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid (Bento Style) */}
      <section id="services" className="py-32 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-brand-burgundy font-bold tracking-widest uppercase text-sm mb-4">Our Expertise</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-navy">
                Comprehensive Legal Services
              </h3>
            </div>
            <a href="tel:+13233265357" className="text-brand-burgundy font-bold border-b-2 border-brand-burgundy pb-1 hover:text-brand-gold hover:border-brand-gold transition-colors">
              Speak with an Expert &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-24 bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-burgundy/10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-6">Why Leon LDA?</h2>
              <h3 className="text-4xl font-serif font-bold mb-8">Bridging the Gap Between <span className="text-brand-gold italic">Cost</span> & <span className="text-brand-gold italic">Quality</span></h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                We understand that legal matters are stressful and attorneys are expensive. As a registered Legal Document Assistant, we are authorized to prepare legal documents for clients representing themselves.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                   <div className="w-12 h-12 bg-white/5 flex items-center justify-center text-brand-gold border border-brand-gold/20">
                     <FileText className="w-6 h-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-lg">Licensed Professional</h4>
                     <p className="text-sm text-gray-500">Fully registered and bonded in Los Angeles County.</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-12 h-12 bg-white/5 flex items-center justify-center text-brand-gold border border-brand-gold/20">
                     <Clock className="w-6 h-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-lg">Fast Turnaround</h4>
                     <p className="text-sm text-gray-500">Most documents prepared within 24-48 hours.</p>
                   </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 p-8 border border-white/10 rounded-sm">
               <h4 className="text-xl font-serif font-bold mb-6">We Handle:</h4>
               <ul className="grid grid-cols-2 gap-4">
                 {[
                   'Divorce & Custody', 'Living Trusts', 'Small Claims', 
                   'Evictions', 'Name Changes', 'Deeds', 
                   'Business Formation', 'Notary Services'
                 ].map((item) => (
                   <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                     <CheckCircle className="w-4 h-4 text-brand-gold" />
                     {item}
                   </li>
                 ))}
               </ul>
               <div className="mt-8 pt-8 border-t border-white/10">
                 <p className="text-sm text-gray-400 mb-4">Ready to get started?</p>
                 <a href="tel:+13233265357" className="block w-full text-center bg-brand-gold text-brand-burgundy font-bold py-3 hover:bg-white transition-colors">
                   Call for a Quote
                 </a>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <footer className="bg-brand-burgundy text-white pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-12">
            <div className="col-span-1 md:col-span-2">
               <img src="/files/LEONLOGO.png" alt="Leon LDA" className="h-16 w-auto mb-6 brightness-0 invert filter drop-shadow-lg" />
               <p className="max-w-md text-white/80 leading-relaxed mb-6 font-light">
                 Your trusted partner for affordable legal document preparation in West Covina. We make the complex simple, empowering you to handle your legal matters with confidence.
               </p>
               <div className="flex items-center gap-4">
                 <div className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-brand-burgundy transition-colors cursor-pointer">
                   <Phone className="w-4 h-4" />
                 </div>
                 <div className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-brand-burgundy transition-colors cursor-pointer">
                   <Mail className="w-4 h-4" />
                 </div>
                 <div className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-brand-burgundy transition-colors cursor-pointer">
                   <MapPin className="w-4 h-4" />
                 </div>
               </div>
            </div>
            
            <div>
              <h4 className="font-serif font-bold text-lg mb-6 text-brand-gold">Services</h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Family Law</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Living Trusts</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Small Claims</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tax Preparation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Notary Public</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-lg mb-6 text-brand-gold">Contact</h4>
              <ul className="space-y-4 text-sm text-white/70">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
                  <span>West Covina, CA 91790<br/>Serving LA County</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                  <a href="tel:+13233265357" className="hover:text-white font-bold">(323) 326-5357</a>
                </li>
                <li className="flex items-center gap-3">
                   <Calendar className="w-5 h-5 text-brand-gold shrink-0" />
                   <span>Mon-Fri: 9am - 5pm</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pb-8 text-center text-xs text-white/40 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} Leon LDA Services & Notary. All rights reserved.</p>
            <p>I am not an attorney. I can only provide self-help services at your specific direction.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;