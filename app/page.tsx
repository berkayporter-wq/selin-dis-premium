"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Smile,
  ShieldCheck,
  Sparkles,
  Star,
  Phone,
  MapPin,
  Clock,
  ChevronDown,
  Check,
  Zap,
  Heart,
  Microscope,
  Baby,
  Layers,
} from "lucide-react";

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

const animOnMount = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="overflow-x-hidden">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-serif text-xl font-bold text-gray-900">Selin <span className="text-[#3B82F6]">Diş</span></span>
          <div className="hidden md:flex gap-8 text-sm text-gray-600">
            <a href="#hizmetler" className="hover:text-[#3B82F6] transition-colors">Hizmetler</a>
            <a href="#hakkimizda" className="hover:text-[#3B82F6] transition-colors">Hakkımızda</a>
            <a href="#yorumlar" className="hover:text-[#3B82F6] transition-colors">Yorumlar</a>
            <a href="#sss" className="hover:text-[#3B82F6] transition-colors">SSS</a>
          </div>
          <a href="tel:+905551234567" className="bg-[#3B82F6] text-white text-sm px-5 py-2.5 rounded-full hover:bg-blue-600 transition-colors font-medium">
            Randevu Al
          </a>
        </div>
      </nav>

      {/* 1. HERO */}
      <section className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-white via-blue-50/30 to-white">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.p {...animOnMount(0)} className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4">
              Premium Diş Kliniği
            </motion.p>
            <motion.h1 {...animOnMount(0.15)} className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Mükemmel Bir<br />
              <span className="text-[#3B82F6]">Gülüş</span> Sizin<br />
              Hakkınız
            </motion.h1>
            <motion.p {...animOnMount(0.3)} className="text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
              Modern teknoloji ve uzman dokunuşla diş sağlığınızı en iyi ellere bırakın. Konforlu, steril ve güvenilir ortamda premium diş tedavisi.
            </motion.p>
            <motion.div {...animOnMount(0.4)} className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+905551234567" className="bg-[#3B82F6] text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-blue-600 transition-all hover:shadow-lg hover:shadow-blue-200 text-center">
                Ücretsiz Konsültasyon
              </a>
              <a href="#hizmetler" className="border border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-full text-base font-semibold hover:bg-amber-50 transition-colors text-center">
                Hizmetlerimiz
              </a>
            </motion.div>
            <motion.div {...animOnMount(0.55)} className="flex gap-8 mt-12">
              {[["2500+", "Mutlu Hasta"], ["15+", "Yıl Deneyim"], ["98%", "Memnuniyet"]].map(([n, l]) => (
                <div key={l}>
                  <div className="font-serif text-2xl font-bold text-gray-900">{n}</div>
                  <div className="text-gray-500 text-sm">{l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-transparent rounded-3xl" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80"
                alt="Dr. Selin - Diş Hekimi"
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-[#3B82F6] fill-current" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm">Google Puanı</div>
                <div className="text-[#D4AF37] text-sm font-bold">4.9 / 5.0 ⭐</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. SORUN / ÇÖZÜM */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p {...anim(0)} className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-3">Neden Biz?</motion.p>
            <motion.h2 {...anim(0.1)} className="font-serif text-3xl md:text-4xl font-bold text-gray-900">
              Diş Sağlığında Fark Yaratan Yaklaşım
            </motion.h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Steril & Güvenli", desc: "ISO standartlarında sterilizasyon protokolleri ile her hastamıza sıfır risk ortamı sunuyoruz." },
              { icon: Zap, title: "Ağrısız Tedavi", desc: "Gelişmiş anestezi tekniklerimiz ile tedavi sürecinde konforunuz her zaman önceliğimizdir." },
              { icon: Sparkles, title: "Dijital Teknoloji", desc: "3D tarama, dijital röntgen ve CAD/CAM sistemleri ile en hassas sonuçları elde ediyoruz." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} {...anim(i * 0.15)} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-[#3B82F6]" />
                </div>
                <h3 className="font-serif text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HİZMETLER */}
      <section id="hizmetler" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p {...anim(0)} className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-3">Hizmetlerimiz</motion.p>
            <motion.h2 {...anim(0.1)} className="font-serif text-3xl md:text-4xl font-bold text-gray-900">
              Kapsamlı Diş Bakım Çözümleri
            </motion.h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Smile, title: "Estetik Diş Hekimliği", desc: "Veneer, beyazlatma ve gülüş tasarımı ile hayalinizdeki gülüşe kavuşun." },
              { icon: Layers, title: "İmplant Tedavisi", desc: "Eksik dişlerinizi doğal görünümlü implantlarla tamamlayın, özgüveninizi geri kazanın." },
              { icon: Microscope, title: "Ortodonti", desc: "Şeffaf plaklar ve geleneksel tel tedavisi ile düzgün ve sağlıklı bir gülüş." },
              { icon: Heart, title: "Periodontoloji", desc: "Diş eti hastalıklarının teşhis ve tedavisinde uzman yaklaşım ve kalıcı çözümler." },
              { icon: Baby, title: "Çocuk Diş Hekimliği", desc: "Çocukların diş korkusunu yenecek oyuncu ve güvenli bir klinik ortamı." },
              { icon: Zap, title: "Acil Diş Tedavisi", desc: "Ani diş ağrısı veya kırık dişler için hızlı ve etkili acil tedavi hizmetimiz." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                {...anim(i * 0.1)}
                whileHover={{ y: -4 }}
                className="group border border-gray-100 rounded-2xl p-7 hover:border-[#D4AF37] transition-all hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-blue-50 group-hover:bg-blue-100 rounded-xl flex items-center justify-center mb-5 transition-colors">
                  <Icon className="w-6 h-6 text-[#3B82F6]" />
                </div>
                <div className="w-8 h-0.5 bg-[#D4AF37] mb-4" />
                <h3 className="font-serif text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div {...anim(0.2)} className="text-center mt-12">
            <a href="tel:+905551234567" className="inline-block bg-[#3B82F6] text-white px-10 py-4 rounded-full font-semibold hover:bg-blue-600 transition-all hover:shadow-lg hover:shadow-blue-200">
              Randevu Al
            </a>
          </motion.div>
        </div>
      </section>

      {/* 4. HAKKIMIZDA / DOKTOR */}
      <section id="hakkimizda" className="py-20 bg-gradient-to-br from-blue-50/50 to-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[3/4]">
              <Image
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700&q=80"
                alt="Dr. Selin Yılmaz"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 max-w-[200px]">
              <div className="text-[#D4AF37] font-bold text-3xl font-serif">15+</div>
              <div className="text-gray-600 text-sm mt-1">Yıllık Klinik Deneyim</div>
            </div>
          </motion.div>

          <div>
            <motion.p {...anim(0)} className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-3">Hakkımızda</motion.p>
            <motion.h2 {...anim(0.1)} className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Dr. Selin Yılmaz
            </motion.h2>
            <motion.p {...anim(0.2)} className="text-gray-500 leading-relaxed mb-4">
              Hacettepe Üniversitesi Diş Hekimliği Fakültesi mezunu olan Dr. Selin Yılmaz, estetik diş hekimliği alanında 15 yılı aşkın deneyime sahiptir.
            </motion.p>
            <motion.p {...anim(0.3)} className="text-gray-500 leading-relaxed mb-8">
              Her hastasına özel tedavi planı hazırlayan Dr. Yılmaz, uluslararası kongrelere katılım ve sürekli eğitim anlayışıyla sektördeki gelişmeleri yakından takip etmektedir.
            </motion.p>
            <ul className="space-y-3">
              {[
                "Hacettepe Üniversitesi - Diş Hekimliği Fakültesi",
                "İstanbul Üniversitesi - Estetik Diş Hekimliği Uzmanlığı",
                "ITI International Team for Implantology Üyesi",
                "Türk Ortodonti Derneği Üyesi",
              ].map((item, i) => (
                <motion.li key={item} {...anim(0.35 + i * 0.1)} className="flex items-center gap-3 text-gray-600">
                  <Check className="w-5 h-5 text-[#3B82F6] flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. YORUMLAR */}
      <section id="yorumlar" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p {...anim(0)} className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-3">Hasta Yorumları</motion.p>
            <motion.h2 {...anim(0.1)} className="font-serif text-3xl md:text-4xl font-bold text-gray-900">
              Hastalarımız Ne Diyor?
            </motion.h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Ayşe K.", role: "Veneer Tedavisi", text: "Dr. Selin Hanım'ın uzmanlığı ve ilgisi inanılmaz. Veneer sonrası gülümsemekten kendimi alamıyorum. Kesinlikle tavsiye ediyorum!" },
              { name: "Mehmet T.", role: "İmplant Tedavisi", text: "İmplant konusundaki endişelerim tamamen yersizmiş. Ağrısız bir süreç ve mükemmel bir sonuç. Klinik çok steril ve modern." },
              { name: "Zeynep A.", role: "Ortodonti", text: "Şeffaf plak tedavim 8 ayda tamamlandı. Süreç boyunca çok iyi takip edildim. Artık sırıtmaktan çekinmiyorum!" },
            ].map(({ name, role, text }, i) => (
              <motion.div key={name} {...anim(i * 0.15)} className="bg-gray-50 rounded-2xl p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-[#D4AF37] fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 italic">&ldquo;{text}&rdquo;</p>
                <div>
                  <div className="font-semibold text-gray-900">{name}</div>
                  <div className="text-sm text-[#3B82F6]">{role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SSS */}
      <section id="sss" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p {...anim(0)} className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-3">SSS</motion.p>
            <motion.h2 {...anim(0.1)} className="font-serif text-3xl md:text-4xl font-bold text-gray-900">
              Sık Sorulan Sorular
            </motion.h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "Randevu almak için ne yapmalıyım?", a: "Telefon, WhatsApp veya web sitemiz üzerinden kolayca randevu alabilirsiniz. Size en uygun saati birlikte belirleriz." },
              { q: "Diş beyazlatma işlemi ne kadar sürer ve kalıcı mıdır?", a: "Klinik beyazlatma işlemi yaklaşık 60-90 dakika sürer. Sonuçlar düzenli bakım ile 1-3 yıl kalıcı olabilir. Ev tipi uygulama seçeneğimiz de mevcuttur." },
              { q: "İmplant tedavisi ağrılı mıdır?", a: "İmplant yerleştirme işlemi lokal anestezi altında yapıldığından işlem sırasında ağrı hissedilmez. İşlem sonrası hafif rahatsızlık normal olup kısa süre içinde geçer." },
              { q: "Sigorta kapsamında tedavi yapıyor musunuz?", a: "SGK anlaşmalı kurumuz. Ayrıca pek çok özel sigorta şirketi ile anlaşmamız bulunmaktadır. Detaylar için kliniğimizi arayabilirsiniz." },
              { q: "Çocuklar için diş muayenesi ne zaman başlamalı?", a: "İlk diş muayenesi ilk dişin çıkmasıyla birlikte ya da en geç 1 yaşında yapılmalıdır. Erken yaşta başlayan düzenli kontroller, ilerleyen dönemdeki sorunları önler." },
            ].map(({ q, a }, i) => (
              <motion.div key={i} {...anim(i * 0.1)} className="bg-white rounded-2xl overflow-hidden shadow-sm">
                <button
                  className="w-full text-left px-7 py-5 flex items-center justify-between font-medium text-gray-900 hover:text-[#3B82F6] transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{q}</span>
                  <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform text-[#3B82F6] ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-7 pb-6 text-gray-500 leading-relaxed border-t border-gray-50 pt-4">
                    {a}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FOOTER + SON CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p {...anim(0)} className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4">Hemen Başlayın</motion.p>
            <motion.h2 {...anim(0.1)} className="font-serif text-3xl md:text-5xl font-bold mb-6">
              Sağlıklı Bir Gülüşe<br />
              <span className="text-[#3B82F6]">Bir Adım</span> Uzaktasınız
            </motion.h2>
            <motion.p {...anim(0.2)} className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
              Ücretsiz ilk konsültasyon için hemen arayın veya online randevu formumuzu doldurun.
            </motion.p>
            <motion.a
              {...anim(0.3)}
              href="tel:+905551234567"
              className="inline-block bg-[#3B82F6] text-white px-12 py-5 rounded-full text-lg font-semibold hover:bg-blue-500 transition-all hover:shadow-lg hover:shadow-blue-900"
            >
              Ücretsiz Randevu Al
            </motion.a>
          </div>

          <div className="border-t border-gray-800 pt-12 grid md:grid-cols-3 gap-10">
            <div>
              <div className="font-serif text-2xl font-bold mb-4">Selin <span className="text-[#3B82F6]">Diş</span></div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Premium diş sağlığı hizmetlerinde güvenilir adresiniz. Sağlığınız ve gülüşünüz için buradayız.
              </p>
            </div>
            <div>
              <div className="font-semibold mb-4 text-[#D4AF37]">İletişim</div>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#3B82F6]" /> +90 555 123 45 67</li>
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#3B82F6]" /> Bağcılar Mah. No:14, İstanbul</li>
                <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#3B82F6]" /> Pzt–Cts: 09:00 – 19:00</li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-4 text-[#D4AF37]">Hızlı Erişim</div>
              <ul className="space-y-2 text-gray-400 text-sm">
                {["Hizmetler", "Hakkımızda", "Hasta Yorumları", "SSS", "İletişim"].map((l) => (
                  <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-600 text-sm">
            © 2024 Selin Diş Kliniği. Tüm hakları saklıdır.
          </div>
        </div>
      </section>
    </main>
  );
}
