import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wrench,
  Car,
  Cpu,
  ShieldCheck,
  Phone,
  MapPin,
  Clock3,
  MessageCircle,
  Send,
  Bot,
  ChevronRight,
  Gauge,
  Radio,
  Settings,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";

const services = [
  {
    title: "Diagnóstico electrónico automotriz",
    description:
      "Escaneo profesional, lectura de fallas y análisis preciso para detectar problemas en módulos, sensores y sistemas electrónicos.",
    icon: Cpu,
  },
  {
    title: "Reparación de computadoras automotrices",
    description:
      "Revisión, reparación y solución de fallas en ECU, PCM, TCM y otros módulos esenciales del vehículo.",
    icon: Wrench,
  },
  {
    title: "Programación y configuración",
    description:
      "Configuración, adaptación y programación de módulos para asegurar un funcionamiento correcto y estable.",
    icon: Settings,
  },
  {
    title: "Solución integral para taller o cliente final",
    description:
      "Atención tanto a talleres como a particulares con asesoría clara, seguimiento y servicio enfocado en resultados.",
    icon: ShieldCheck,
  },
];

const benefits = [
  "Atención rápida y especializada",
  "Servicio enfocado en electrónica automotriz",
  "Respuestas claras y seguimiento profesional",
  "Soporte digital y chatbot 24/7",
  "Imagen moderna y confiable para captar clientes",
  "Diseño listo para publicar en Vercel",
];

const faqs = [
  {
    q: "¿Qué tipo de vehículos atienden?",
    a: "Se puede atender una amplia variedad de vehículos dependiendo del sistema electrónico, módulo o falla presentada. El diagnóstico inicial ayuda a determinar la mejor solución.",
  },
  {
    q: "¿Reparan computadoras automotrices dañadas?",
    a: "Sí. Se revisan módulos y computadoras automotrices para detectar fallas, proponer reparación y dar seguimiento técnico al proceso.",
  },
  {
    q: "¿También ofrecen diagnóstico?",
    a: "Sí. El servicio contempla diagnóstico electrónico, lectura de códigos, revisión de síntomas y orientación sobre la solución más conveniente.",
  },
  {
    q: "¿El chatbot puede responder a cualquier hora?",
    a: "Sí. El sitio integra un chatbot 24/7 para responder dudas frecuentes, orientar al cliente y ayudar a captar contactos incluso fuera del horario laboral.",
  },
];

const quickReplies = [
  "Horarios",
  "Servicios",
  "Ubicación",
  "Cotización",
  "Diagnóstico",
];

function getBotReply(message: string) {
  const text = message.toLowerCase();

  if (text.includes("horario") || text.includes("horarios")) {
    return "Nuestro horario de atención puede mostrarse aquí como: Lunes a Viernes de 9:00 AM a 6:00 PM y Sábados de 9:00 AM a 2:00 PM. También puedes dejarnos tu mensaje y te contactamos.";
  }

  if (
    text.includes("servicio") ||
    text.includes("servicios") ||
    text.includes("hacen") ||
    text.includes("reparan")
  ) {
    return "Ofrecemos diagnóstico electrónico, reparación de computadoras automotrices, programación de módulos y solución integral para fallas electrónicas en vehículos.";
  }

  if (
    text.includes("ubicacion") ||
    text.includes("ubicación") ||
    text.includes("donde") ||
    text.includes("dónde")
  ) {
    return "Puedes colocar aquí la dirección exacta del negocio, junto con Google Maps, WhatsApp y referencias para llegar fácilmente.";
  }

  if (
    text.includes("cotizacion") ||
    text.includes("cotización") ||
    text.includes("precio") ||
    text.includes("costa") ||
    text.includes("cuanto") ||
    text.includes("cuánto")
  ) {
    return "Para una cotización más precisa, compártenos el modelo del vehículo, la falla detectada y si ya cuenta con diagnóstico previo. Así te orientamos más rápido.";
  }

  if (text.includes("diagnostico") || text.includes("diagnóstico") || text.includes("scanner")) {
    return "El diagnóstico electrónico permite detectar fallas en sensores, módulos y sistemas del vehículo. Es el primer paso para encontrar una solución precisa y evitar gastos innecesarios.";
  }

  if (
    text.includes("hola") ||
    text.includes("buenas") ||
    text.includes("buenos dias") ||
    text.includes("buenos días")
  ) {
    return "¡Hola! Bienvenido a Computadoras Automotrices Soluciones Integrales. Estoy aquí para ayudarte con información sobre diagnóstico, reparación de módulos, horarios, ubicación y cotizaciones.";
  }

  return "Gracias por escribirnos. Podemos ayudarte con diagnóstico electrónico, reparación de computadoras automotrices, programación de módulos y orientación para cotizaciones. También puedes dejarnos tu nombre y número para contactarte.";
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hola, soy el asistente virtual de Computadoras Automotrices Soluciones Integrales. Estoy disponible 24/7 para ayudarte con dudas sobre servicios, horarios, ubicación y cotizaciones.",
    },
  ]);

  const navItems = useMemo(
    () => [
      { label: "Inicio", href: "#inicio" },
      { label: "Servicios", href: "#servicios" },
      { label: "Nosotros", href: "#nosotros" },
      { label: "Proceso", href: "#proceso" },
      { label: "FAQ", href: "#faq" },
      { label: "Contacto", href: "#contacto" },
    ],
    []
  );

  const sendMessage = (textParam?: string) => {
    const finalText = (textParam ?? input).trim();
    if (!finalText) return;

    const userMessage = { from: "user", text: finalText };
    const botMessage = { from: "bot", text: getBotReply(finalText) };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600/70 selection:text-white">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.24),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(127,29,29,0.22),transparent_25%),linear-gradient(180deg,#050505_0%,#0b0b0b_45%,#120707_100%)]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:34px_34px]" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <a href="#inicio" className="max-w-[260px] sm:max-w-none">
            <div className="text-sm uppercase tracking-[0.35em] text-red-500">Automotriz</div>
            <div className="bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-lg font-black leading-tight text-transparent sm:text-2xl">
              Computadoras Automotrices
              <span className="block text-base sm:text-lg">Soluciones Integrales</span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-white/80 transition hover:text-red-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#contacto"
              className="rounded-full border border-red-500/40 bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(220,38,38,0.25)] transition hover:bg-red-500"
            >
              Solicitar información
            </a>
          </div>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 lg:hidden"
            aria-label="Abrir menú"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/10 lg:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-white/85"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contacto"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl bg-red-600 px-4 py-3 text-center font-semibold"
                >
                  Solicitar información
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="inicio" className="mx-auto grid max-w-7xl gap-12 px-4 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300">
              <Bot size={16} /> Integración de chatbot 24/7
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Soluciones profesionales para la
              <span className="block bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-transparent">
                electrónica automotriz
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              En Computadoras Automotrices Soluciones Integrales nos enfocamos en resolver fallas electrónicas reales de vehículos, desde diagnósticos precisos hasta reparación de módulos. Este sitio está diseñado para que encuentres rápidamente la información que necesitas y puedas contactarnos sin complicaciones, en cualquier momento.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 py-4 font-semibold text-white shadow-[0_0_35px_rgba(220,38,38,0.35)] transition hover:bg-red-500"
              >
                Ver servicios <ChevronRight size={18} />
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-4 font-semibold text-white transition hover:border-red-400/50 hover:bg-white/10"
              >
                Contactar ahora
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Atención", value: "24/7" },
                { label: "Especialidad", value: "ECU & Módulos" },
                { label: "Enfoque", value: "Diagnóstico preciso" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                >
                  <div className="text-2xl font-black text-white">{item.value}</div>
                  <div className="mt-1 text-sm text-white/60">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[2rem] bg-red-600/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-4 shadow-2xl backdrop-blur-md">
              <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.4),transparent_35%),linear-gradient(135deg,#0f0f0f,#1a0606,#0a0a0a)] p-6">
                  <div className="flex items-center gap-3 text-red-400">
                    <Gauge />
                    <span className="text-sm font-semibold uppercase tracking-[0.2em]">
                      Taller digital
                    </span>
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {[
                      { icon: Cpu, text: "Diagnóstico avanzado" },
                      { icon: Car, text: "Módulos y ECU" },
                      { icon: Radio, text: "Sensores y señales" },
                      { icon: ShieldCheck, text: "Soluciones confiables" },
                    ].map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <motion.div
                          key={item.text}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 + index * 0.1 }}
                          className="rounded-2xl border border-white/10 bg-black/30 p-4"
                        >
                          <Icon className="mb-3 text-red-400" size={22} />
                          <div className="text-sm font-medium text-white/85">{item.text}</div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-[1.5rem] border border-red-500/20 bg-black/60 p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-600/20 text-red-400">
                      <MessageCircle size={22} />
                    </div>
                    <div>
                      <div className="font-bold">Chatbot 24/7</div>
                      <div className="text-sm text-white/55">Asistencia inmediata para clientes</div>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-red-600 px-4 py-3 text-sm text-white">
                      Hola, necesito información sobre reparación de computadoras automotrices.
                    </div>
                    <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3 text-sm text-white/90">
                      Claro. Podemos ayudarte con diagnóstico electrónico, revisión de módulos y reparación especializada. ¿Deseas cotización o información de contacto?
                    </div>
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-red-600 px-4 py-3 text-sm text-white">
                      Quiero una cotización.
                    </div>
                    <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3 text-sm text-white/90">
                      Perfecto. Compártenos el modelo del vehículo, la falla y tu número de contacto. Nuestro equipo dará seguimiento.
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm text-white/65">
                    <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-red-400" /> Respuestas automáticas</div>
                    <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-red-400" /> Captación de clientes potenciales</div>
                    <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-red-400" /> Atención incluso fuera del horario</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="servicios" className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-red-400">
              Servicios principales
            </div>
            <h2 className="text-3xl font-black sm:text-4xl">Una página pensada para vender confianza y servicio técnico</h2>
            <p className="mt-4 text-white/70">
              Aquí encontrarás de forma clara los servicios que ofrecemos, cómo trabajamos y en qué casos podemos ayudarte. La idea es que tengas toda la información necesaria antes de tomar una decisión y sepas exactamente qué esperar de nuestro servicio.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-red-500/40 hover:bg-white/[0.07]"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600/15 text-red-400 transition group-hover:bg-red-600/25">
                    <Icon size={26} />
                  </div>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/68">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="nosotros" className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div className="rounded-[2rem] border border-red-500/20 bg-gradient-to-br from-red-600/10 to-white/5 p-8">
              <div className="text-sm font-semibold uppercase tracking-[0.25em] text-red-400">Sobre el negocio</div>
              <h2 className="mt-4 text-3xl font-black">Presencia digital con imagen fuerte y profesional</h2>
              <p className="mt-5 leading-8 text-white/72">
                En Computadoras Automotrices Soluciones Integrales trabajamos directamente con fallas electrónicas en vehículos, enfocándonos en diagnóstico, revisión y solución de problemas en computadoras automotrices y módulos.

Sabemos que muchas veces los problemas eléctricos o electrónicos no se detectan fácilmente, por eso nuestro enfoque es analizar bien cada caso antes de proponer una solución.

Este sitio refleja la forma en la que trabajamos: directo, claro y sin rodeos. Aquí puedes ver qué hacemos, cómo te podemos ayudar y la manera más rápida de contactarnos para revisar tu vehículo.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 text-white/80"
                >
                  <CheckCircle2 className="mb-3 text-red-400" size={22} />
                  <p className="leading-7">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="proceso" className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-red-400">Cómo funciona</div>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Proceso de atención sugerido</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                step: "01",
                title: "El cliente contacta",
                text: "Puede escribir por WhatsApp, formulario o chatbot en cualquier momento del día.",
              },
              {
                step: "02",
                title: "Se identifica la falla",
                text: "Se solicitan datos del vehículo, síntomas o diagnóstico previo para orientar mejor el servicio.",
              },
              {
                step: "03",
                title: "Se brinda solución",
                text: "Se propone revisión, reparación, programación o seguimiento según el caso.",
              },
              {
                step: "04",
                title: "Se da seguimiento",
                text: "El cliente mantiene comunicación clara y rápida hasta concretar atención o cotización.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
              >
                <div className="text-5xl font-black text-red-500/85">{item.step}</div>
                <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/68">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-5xl px-4 py-16 lg:px-8">
          <div className="mb-10 text-center">
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-red-400">Preguntas frecuentes</div>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Información clave para tus clientes</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((item, index) => (
              <motion.details
                key={item.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group rounded-[1.5rem] border border-white/10 bg-white/5 p-6"
              >
                <summary className="cursor-pointer list-none text-lg font-semibold">
                  {item.q}
                </summary>
                <p className="mt-4 leading-8 text-white/72">{item.a}</p>
              </motion.details>
            ))}
          </div>
        </section>

        <section id="contacto" className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/8 to-white/5 p-8">
              <div className="text-sm font-semibold uppercase tracking-[0.25em] text-red-400">Contacto</div>
              <h2 className="mt-3 text-3xl font-black">Convierte visitas en clientes</h2>
              

              <div className="mt-8 space-y-4 text-white/80">
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                  <Phone className="mt-1 text-red-400" size={20} />
                  <div>
                    <div className="font-semibold">Teléfono / WhatsApp</div>
                    <div className="text-white/65">+52 81 0000 0000</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                  <MapPin className="mt-1 text-red-400" size={20} />
                  <div>
                    <div className="font-semibold">Ubicación</div>
                    <div className="text-white/65">Agrega aquí tu dirección o zona de servicio</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                  <Clock3 className="mt-1 text-red-400" size={20} />
                  <div>
                    <div className="font-semibold">Horario</div>
                    <div className="text-white/65">Lunes a Viernes 9:00 AM - 6:00 PM | Sábado 9:00 AM - 2:00 PM</div>
                  </div>
                </div>
              </div>
            </div>

            <form className="rounded-[2rem] border border-red-500/20 bg-black/60 p-8">
              <div className="mb-6 text-xl font-bold">Solicita información</div>
              <div className="grid gap-4">
                <input
                  type="text"
                  placeholder="Nombre"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none ring-0 placeholder:text-white/35 focus:border-red-500/40"
                />
                <input
                  type="tel"
                  placeholder="Teléfono o WhatsApp"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none ring-0 placeholder:text-white/35 focus:border-red-500/40"
                />
                <input
                  type="text"
                  placeholder="Modelo del vehículo"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none ring-0 placeholder:text-white/35 focus:border-red-500/40"
                />
                <textarea
                  placeholder="Describe la falla o el servicio que necesitas"
                  rows={5}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none ring-0 placeholder:text-white/35 focus:border-red-500/40"
                />
                <button
                  type="button"
                  className="rounded-2xl bg-red-600 px-6 py-4 font-semibold text-white shadow-[0_0_30px_rgba(220,38,38,0.25)] transition hover:bg-red-500"
                >
                  Enviar solicitud
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-white/55 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            © 2026 Computadoras Automotrices Soluciones Integrales. Sitio con imagen profesional y chatbot 24/7.
          </div>
         
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-50">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              className="mb-4 w-[340px] overflow-hidden rounded-[1.75rem] border border-red-500/20 bg-[#0b0b0b] shadow-[0_25px_80px_rgba(0,0,0,0.6)] sm:w-[380px]"
            >
              <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-red-700 to-red-600 px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                    <Bot size={22} />
                  </div>
                  <div>
                    <div className="font-bold text-white">Asistente virtual</div>
                    <div className="text-xs text-white/80">Disponible 24/7</div>
                  </div>
                </div>
                <button onClick={() => setChatOpen(false)} className="rounded-xl bg-white/10 p-2 text-white">
                  <X size={18} />
                </button>
              </div>

              <div className="h-[360px] space-y-3 overflow-y-auto bg-[linear-gradient(180deg,#0b0b0b,#130606)] p-4">
                {messages.map((msg, i) => (
                  <div
                    key={`${msg.from}-${i}`}
                    className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                        msg.from === "user"
                          ? "rounded-br-sm bg-red-600 text-white"
                          : "rounded-bl-sm bg-white/10 text-white/90"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 p-4">
                <div className="mb-3 flex flex-wrap gap-2">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply}
                      onClick={() => sendMessage(reply)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/75 transition hover:border-red-400/40 hover:text-white"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") sendMessage();
                    }}
                    placeholder="Escribe tu mensaje..."
                    className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/35 focus:border-red-500/40"
                  />
                  <button
                    onClick={() => sendMessage()}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-600 text-white transition hover:bg-red-500"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setChatOpen((v) => !v)}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-[0_0_35px_rgba(220,38,38,0.45)] transition hover:scale-105 hover:bg-red-500"
          aria-label="Abrir chatbot"
        >
          <MessageCircle size={28} />
        </button>
      </div>
    </div>
  );
}
