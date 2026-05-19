/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  ExternalLink, 
  Facebook, 
  Bed,
  MessageSquare, 
  Star,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Waves as WaveIcon,
  Anchor as AnchorIcon,
  Tent,
  UtensilsCrossed
} from 'lucide-react';
import { 
  Waves, 
  AnchorIcon as CustomAnchorIcon, 
  SeagullIcon, 
  FishIcon,
  RopeDivider,
  FolkFlower
} from './components/NauticalElements';

// Image data
const galleryImages = [
  "https://i.ibb.co/HpgWMZKn/489963614-1160119056128875-1540770022422345073-n.jpg",
  "https://i.ibb.co/HTqsVJgC/490020203-1160119076128873-5086317044044504640-n.jpg",
  "https://i.ibb.co/cS3g3GM0/601814601-1379536967520415-583677213742479715-n.jpg",
  "https://i.ibb.co/SDf46HLm/600208962-1379537110853734-5516824907181764266-n.jpg",
  "https://i.ibb.co/67P3GBZ5/611276941-1391734592967319-1360440496613571745-n.jpg",
  "https://i.ibb.co/sdFX2NYY/610902179-1391739432966835-8587194677161051880-n.jpg",
  "https://i.ibb.co/6RPvX9Wb/611918351-1391739476300164-5756044254347701674-n.jpg",
  "https://i.ibb.co/DH7JYysr/611342970-1391739519633493-8559490678267416373-n.jpg",
  "https://i.ibb.co/QjNDJzGB/610937118-1391739556300156-4798537466512686963-n.jpg",
  "https://i.ibb.co/hFFpqtWw/611215366-1391739599633485-7877258194126349792-n.jpg",
  "https://i.ibb.co/B5qqrtRN/611604865-1391739629633482-772293527520663875-n.jpg",
  "https://i.ibb.co/LDvZdyKy/612068328-1391739709633474-3358300019557011099-n.jpg",
  "https://i.ibb.co/Psgr6jMV/611233839-1391739766300135-2021165140912179246-n.jpg",
  "https://i.ibb.co/wrPg2VQh/611163595-1391739802966798-2027317187209753537-n.jpg",
  "https://i.ibb.co/GvwrjcL6/611162705-1391739842966794-5941791304768249868-n.jpg",
  "https://i.ibb.co/pjTMSRj2/612044976-1391739876300124-7831137880301862910-n.jpg",
  "https://i.ibb.co/RTyRN1nk/672695816-1481538943986883-3941801472948495418-n.jpg",
  "https://i.ibb.co/JW4P4kYp/488446972-1155716556569125-4483957848415323035-n.jpg"
];

const reviews = [
  {
    text: "Polecam z czystym sercem. Jadłam przepysznego pstrąga. Porcje duże i bardzo smaczne. Na pewno powrócę tu w przyszłym roku 😍",
    author: "Zadowolona Klientka"
  },
  {
    text: "Bardzo przytulne, klimatyczne miejsce… rybka palce lizać 😀 obsługa uśmiechnięta i bardzo życzliwa. Polecam z całego serca 😍",
    author: "Zadowolony Gość"
  },
  {
    text: "Bardzo pyszne jedzenie, prócz pysznego pstrąga polecam spróbować rosołu oraz kotleta schabowego ( jest obłędny). Na pewno odwiedzę ponownie ❗️ GORĄCO POLECAM ❗️❗️",
    author: "Wierny Klient"
  }
];

const BOOKING_URL = "https://www.booking.com/hotel/pl/zajazd-jedrus-domki-caloroczne.pl.html?aid=356980&checkin=2025-12-10&checkout=2025-12-11&dest_id=-504354&dest_type=city&group_adults=20&group_children=0&label=gog235jc-10CAsotgFCHnphamF6ZC1qZWRydXMtZG9ta2ktY2Fsb3JvY3puZUgeWANotgGIAQGYATO4ARfIAQzYAQPoAQH4AQGIAgGoAgG4ApP15ckGwAIB0gIkZTQ0Zjk2MjctMjExNC00ZmRiLThlMjItYzkwMGEzN2YyNGVj2AIB4AIB-Share-gdi13U%401765374689&no_rooms=10&req_adults=20&req_children=0&chal_t=1779188094627&force_referer=https%3A%2F%2Fl.facebook.com%2F";

export default function App() {
  const [activeImage, setActiveImage] = useState(0);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const nextImage = () => setActiveImage((prev) => (prev + 1) % galleryImages.length);
  const prevImage = () => setActiveImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-bg-primary/95 backdrop-blur-sm border-b-2 border-sun-yellow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center shadow-md">
                <img 
                  src="https://i.ibb.co/VWHkz7pn/585590960-1355724299901682-716394625733469304-n.jpg" 
                  alt="Zajazd Jędruś Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-serif font-bold italic text-text-primary leading-tight">
                  Zajazd Jędruś
                </h1>
                <p className="text-[10px] font-display font-bold text-sea-primary uppercase tracking-widest -mt-1">
                  Smażalnia & Domki
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-8 text-sm font-display font-bold">
              {['Start', 'O nas', 'Galeria', 'Opinie', 'Kontakt'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-text-secondary hover:text-sea-primary transition-colors flex items-center gap-1"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">⚓</span>
                  {item}
                </a>
              ))}
              <a 
                href="https://www.facebook.com/zajazdjedrus" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sea-primary hover:text-sea-deep flex items-center gap-1 border-l pl-8 border-border-light"
              >
                <Facebook className="w-4 h-4" />
                Facebook
              </a>
              <a 
                href={BOOKING_URL}
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#003580] hover:text-blue-900 flex items-center gap-1 border-l pl-8 border-border-light"
              >
                <Bed className="w-4 h-4" />
                Booking.com
              </a>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2 text-text-primary"
              onClick={() => setIsNavOpen(!isNavOpen)}
            >
              {isNavOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isNavOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-bg-primary border-b border-border-light overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-4">
                {['Start', 'O nas', 'Galeria', 'Opinie', 'Kontakt'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="block text-lg font-display font-bold text-text-primary py-2"
                    onClick={() => setIsNavOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <a 
                  href="https://www.facebook.com/zajazdjedrus" 
                  className="flex items-center gap-2 text-sea-primary font-bold py-2"
                >
                  <Facebook className="w-5 h-5" />
                  Facebook
                </a>
                <a 
                  href={BOOKING_URL}
                  className="flex items-center gap-2 text-[#003580] font-bold py-2"
                >
                  <Bed className="w-5 h-5" />
                  Booking.com
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="start" className="relative min-h-[85vh] flex items-center bg-bg-secondary pt-20 overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute inset-0 net-texture opacity-20 pointer-events-none" />
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-20 left-[10%] opacity-20 pointer-events-none"
          >
            <SeagullIcon className="w-24 h-12 text-sea-primary" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute top-40 right-[15%] opacity-30 pointer-events-none"
          >
            <SeagullIcon className="w-16 h-8 text-sea-primary" />
          </motion.div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="section-label mb-6">
                  <WaveIcon className="w-3 h-3" />
                  Witaj w Zajeździe Jędruś
                </div>
                <h1 className="text-5xl sm:text-7xl font-bold text-text-primary leading-tight mb-6">
                  Pyszny <span className="text-sea-primary italic font-serif">Pstrąg</span> i Domki Całoroczne
                </h1>
                <p className="text-xl text-text-secondary mb-10 max-w-xl">
                  Odkryj smak świeżo smażonej ryby w malowniczym Idzikowie, nieopodal Czarnej Góry. 
                  Zapraszamy na pyszny posiłek i wypoczynek w naszych komfortowych domkach.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="#kontakt" className="btn-yellow flex items-center justify-center gap-2 text-center">
                    <Phone className="w-5 h-5" />
                    Zarezerwuj stolik
                  </a>
                  <a 
                    href={BOOKING_URL} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-[#003580] text-white font-display font-bold rounded-lg hover:bg-blue-900 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  >
                    <Bed className="w-5 h-5" />
                    Zarezerwuj nocleg
                  </a>
                  <a href="#galeria" className="px-6 py-3 border-2 border-sea-primary text-sea-primary font-display font-bold rounded-lg hover:bg-sea-pale transition-all flex items-center justify-center gap-2 shadow-sm text-center">
                    Galeria
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl relative z-10 rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src={galleryImages[0]} 
                    alt="Zajazd Jędruś Pstrąg" 
                    className="w-full h-auto aspect-[4/3] object-cover"
                    loading="eager"
                  />
                </div>
                {/* Decorative border behind image */}
                <div className="absolute -inset-4 border-2 border-sand-dark rounded-2xl -z-10 translate-x-4 translate-y-4" />
              </motion.div>
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 w-full z-20">
             <Waves />
          </div>
        </section>

        {/* Benefits / Fast Info */}
        <section id="o-nas" className="py-24 bg-bg-secondary relative folk-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <UtensilsCrossed className="w-8 h-8" />,
                  title: "Pyszny Pstrąg",
                  text: "Najświeższa ryba przygotowywana według tradycyjnych receptur."
                },
                {
                  icon: <Tent className="w-8 h-8" />,
                  title: "Domki Całoroczne",
                  text: "Przytulne noclegi w sercu Sudetów, idealne na każdą porę roku."
                },
                {
                  icon: <MapPin className="w-8 h-8" />,
                  title: "Świetna Lokalizacja",
                  text: "Idzików to oaza spokoju tuż obok kurortu Czarna Góra."
                }
              ].map((benefit, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="nautical-card p-8 group transition-all"
                >
                  <div className="w-16 h-16 bg-sea-pale rounded-2xl flex items-center justify-center text-sea-primary mb-6 group-hover:bg-sea-primary group-hover:text-white transition-colors">
                    {benefit.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                  <p className="text-text-secondary leading-relaxed">{benefit.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="galeria" className="py-24 bg-bg-primary relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none -mr-16 -mt-16">
            <FolkFlower className="w-full h-full" />
          </div>
          <div className="absolute bottom-0 left-0 w-48 h-48 opacity-10 pointer-events-none -ml-24 -mb-24">
            <FolkFlower className="w-full h-full" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="section-label-yellow justify-center mb-4">
                <FolkFlower className="w-4 h-4" />
                Nasza Galeria
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold">Nasze Miejsce w <span className="italic">Obiektywie</span></h2>
            </div>

            <div className="relative group">
              <div className="min-h-[300px] md:min-h-[500px] max-h-[80vh] rounded-3xl overflow-hidden relative shadow-2xl flex items-center justify-center bg-bg-secondary/50">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    src={galleryImages[activeImage]}
                    alt={`Galeria ${activeImage + 1}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    className="max-w-full max-h-[80vh] w-auto h-auto object-contain"
                  />
                </AnimatePresence>
                
                {/* Controls */}
                <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={prevImage}
                    className="p-3 bg-white/80 backdrop-blur-sm rounded-full text-sea-primary hover:bg-white transition-all shadow-lg"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={nextImage}
                    className="p-3 bg-white/80 backdrop-blur-sm rounded-full text-sea-primary hover:bg-white transition-all shadow-lg"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                  {galleryImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        activeImage === idx ? 'bg-white w-6' : 'bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Thumbnail grid */}
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-9 gap-4 mt-8">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-sea-primary scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Miniatura ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="opinie" className="py-24 bg-bg-dark text-text-light relative overflow-hidden">
          <div className="absolute inset-0 net-texture opacity-5 pointer-events-none" />
          <div className="absolute top-0 left-0 w-full opacity-10">
             <Waves color="white" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <div className="section-label justify-center !text-sea-light mb-4">
                <Star className="w-3 h-3 fill-current" />
                Opinie naszych gości
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">Co o nas <span className="italic">mówią?</span></h2>
              <a 
                href="https://www.facebook.com/zajazdjedrus/reviews/?id=100063923744885&sk=reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sea-light hover:underline flex items-center justify-center gap-2"
              >
                Zobacz wszystkie opinie na Facebooku
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {reviews.map((review, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-bg-dark-secondary p-8 rounded-2xl relative border border-white/10"
                >
                  <MessageSquare className="w-10 h-10 text-sea-light opacity-30 absolute top-6 right-6" />
                  <div className="flex gap-1 mb-6 text-sun-yellow">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-lg italic font-serif leading-relaxed mb-8 opacity-90">
                    "{review.text}"
                  </p>
                  <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                    <div className="w-10 h-10 bg-sea-light/20 rounded-full flex items-center justify-center text-sea-light">
                      <Facebook className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">{review.author}</p>
                      <p className="text-xs text-text-light-muted">Opinia z Facebooka</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 w-full opacity-10 rotate-180">
             <Waves color="white" />
          </div>
        </section>

        {/* Contact Section */}
        <section id="kontakt" className="py-24 bg-bg-primary relative overflow-hidden folk-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <div className="section-label-yellow mb-4">
                  <FolkFlower className="w-4 h-4" />
                  Zapraszamy Serdecznie
                </div>
                <h2 className="text-4xl sm:text-5xl font-bold mb-8">Kontakt i <span className="italic">Lokalizacja</span></h2>
                
                <div className="space-y-8 mb-12">
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-sea-primary/10 rounded-2xl flex items-center justify-center text-sea-primary shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">Telefon</h4>
                      <p className="text-2xl font-serif text-text-primary">723 002 432</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-sea-primary/10 rounded-2xl flex items-center justify-center text-sea-primary shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">Adres</h4>
                      <p className="text-lg text-text-secondary leading-tight">
                        Idzików 3C<br />
                        Bystrzyca Kłodzka 57-500
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-sea-primary/10 rounded-2xl flex items-center justify-center text-sea-primary shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-4">Godziny otwarcia</h4>
                      <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-text-secondary">
                        <span className="font-bold">Poniedziałek</span> <span className="text-red-500 font-bold">ZAMKNIĘTE</span>
                        <span className="font-bold">Wtorek</span> <span className="text-red-500 font-bold">ZAMKNIĘTE</span>
                        <span className="font-bold">Środa</span> <span className="text-red-500 font-bold">ZAMKNIĘTE</span>
                        <span className="font-bold">Czwartek</span> <span className="text-red-500 font-bold">ZAMKNIĘTE</span>
                        <span className="font-bold">Piątek</span> <span className="text-red-500 font-bold">ZAMKNIĘTE</span>
                        <span className="font-bold text-sea-primary">Sobota</span> <span className="font-bold text-text-primary">12:00 - 19:00</span>
                        <span className="font-bold text-sea-primary">Niedziela</span> <span className="font-bold text-text-primary">12:00 - 19:00</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <a 
                    href="https://www.facebook.com/zajazdjedrus" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#1877F2] text-white px-8 py-4 rounded-xl font-bold hover:brightness-110 transition-all shadow-lg hover:shadow-[#1877F2]/30"
                  >
                    <Facebook className="w-6 h-6" />
                    Facebook
                  </a>
                  <a 
                    href={BOOKING_URL} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#003580] text-white px-8 py-4 rounded-xl font-bold hover:brightness-110 transition-all shadow-lg hover:shadow-[#003580]/30"
                  >
                    <Bed className="w-6 h-6" />
                    Booking.com
                  </a>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square sm:aspect-video lg:aspect-square w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative z-10">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2550.3581222211724!2d16.75359587702205!3d50.26657150058574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470e030d61b7447d%3A0xada11191fecc89a8!2sIdzik%C3%B3w%203c%2C%2057-512%20Idzik%C3%B3w!5e0!3m2!1spl!2spl!4v1779187867350!5m2!1spl!2spl" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps"
                  />
                </div>
                {/* Decorative rope around map */}
                <div className="absolute -inset-4 border-4 border-dashed border-sand-dark rounded-[40px] -z-10 group-hover:rotate-1 transition-transform" />
                
                {/* Nautical markers */}
                <div className="absolute top-10 -right-8 opacity-20 rotate-45">
                   <CustomAnchorIcon className="w-32 h-32 text-sea-primary" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-bg-dock text-white py-16 relative overflow-hidden">
        {/* Dock plank texture */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, #000, #000 2px, transparent 2px, transparent 40px)',
          backgroundSize: '100% 40px'
        }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-white shadow-sm">
                  <img 
                    src="https://i.ibb.co/VWHkz7pn/585590960-1355724299901682-716394625733469304-n.jpg" 
                    alt="Zajazd Jędruś Logo" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="text-3xl font-serif font-bold italic">Zajazd Jędruś</h2>
              </div>
              <p className="text-text-light-muted text-lg max-w-md leading-relaxed">
                Najlepsza smażalnia pstrąga w regionie i komfortowe domki całoroczne. 
                Poczuj atmosferę gór i smaki, które zostają w pamięci na lata.
              </p>
            </div>

            <div>
              <h4 className="font-display font-bold uppercase tracking-widest text-sea-light mb-6">Szybkie linki</h4>
              <ul className="space-y-3 font-bold">
                <li><a href="#o-nas" className="hover:text-sea-light transition-colors">O nas</a></li>
                <li><a href="#galeria" className="hover:text-sea-light transition-colors">Galeria</a></li>
                <li><a href="#opinie" className="hover:text-sea-light transition-colors">Opinie</a></li>
                <li><a href="#kontakt" className="hover:text-sea-light transition-colors">Kontakt</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold uppercase tracking-widest text-sea-light mb-6">Obserwuj nas</h4>
              <div className="flex flex-col gap-3">
                <a 
                  href="https://www.facebook.com/zajazdjedrus" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all font-bold"
                >
                  <Facebook className="w-6 h-6 text-[#1877F2]" />
                  Facebook
                </a>
                <a 
                  href={BOOKING_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all font-bold"
                >
                  <Bed className="w-6 h-6 text-[#003580]" />
                  Booking.com
                </a>
              </div>
            </div>
          </div>

          <RopeDivider className="mb-8" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/10">
            <p className="text-text-light-muted text-sm italic font-serif">
              &copy; {new Date().getFullYear()} Zajazd Jędruś. Wszystkie prawa zastrzeżone.
            </p>
            <div className="flex items-center gap-4 text-text-light-muted">
               <span className="text-xs uppercase tracking-widest font-display">Wypoczynek w Idzikowie</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
