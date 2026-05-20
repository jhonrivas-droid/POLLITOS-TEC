import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Thermometer, Wifi, Droplets, Wheat, Fan, Cpu, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

export default function SitioWebProyectoAvicola() {
  const [rotX, setRotX] = useState(-18);
  const [rotY, setRotY] = useState(28);
  const [zoom, setZoom] = useState(1);
  const [show, setShow] = useState({ sensores: true, actuadores: true, estructura: true });

  const components = useMemo(() => [
    { key: "sensores", label: "Sensor DHT22", style: "left-[44%] top-[22%]", icon: Thermometer },
    { key: "sensores", label: "Sensor HC-SR04", style: "left-[64%] top-[18%]", icon: Droplets },
    { key: "actuadores", label: "Foco calefactor", style: "left-[22%] top-[30%]", icon: Thermometer },
    { key: "actuadores", label: "Ventilador", style: "left-[75%] top-[38%]", icon: Fan },
    { key: "actuadores", label: "Faja / alimento", style: "left-[35%] top-[70%]", icon: Wheat },
    { key: "sensores", label: "ESP32 + WiFi", style: "left-[52%] top-[52%]", icon: Cpu },
  ], []);

  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <section className="relative px-6 py-20 md:px-16 bg-gradient-to-br from-emerald-900 via-slate-950 to-slate-900">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <p className="text-emerald-300 font-semibold mb-3">TECSUP · Proyecto de Automatización</p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">Sistema Automatizado Avícola con Control PID</h1>
            <p className="mt-6 text-slate-200 text-lg">Sitio web educativo e interactivo para explicar el funcionamiento del prototipo: alimentación, agua, temperatura, sensores, actuadores, ESP32 y monitoreo WiFi en tiempo real.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#modelo"><Button className="rounded-2xl">Ver modelo 3D</Button></a>
              <a href="#teoria"><Button variant="secondary" className="rounded-2xl">Parte teórica</Button></a>
            </div>
          </motion.div>

          <Card className="bg-white/10 border-white/10 backdrop-blur-xl rounded-3xl shadow-2xl">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <Info icon={Thermometer} title="PID" text="Control estable de temperatura." />
                <Info icon={Wifi} title="WiFi" text="Supervisión en tiempo real." />
                <Info icon={Droplets} title="Agua" text="Control de nivel automático." />
                <Info icon={Wheat} title="Alimento" text="Dosificación por etapas." />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="teoria" className="px-6 py-16 md:px-16 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Parte teórica del proyecto</h2>
        <div className="grid md:grid-cols-3 gap-5">
          <Theory title="Problema" text="La crianza manual puede generar desperdicio de alimento, variaciones de temperatura y mayor intervención del operario." />
          <Theory title="Solución" text="El prototipo automatiza alimentación, agua y temperatura usando sensores, actuadores, Arduino y ESP32." />
          <Theory title="Control PID" text="El PID corrige el error entre la temperatura medida y la deseada para mantener un ambiente estable." />
          <Theory title="Sensores" text="El DHT22 mide temperatura y humedad, mientras el HC-SR04 permite medir nivel sin contacto directo." />
          <Theory title="Actuadores" text="Motores, ventiladores, focos, bomba y servos ejecutan las acciones físicas del sistema." />
          <Theory title="Monitoreo" text="El ESP32 permite enviar datos por WiFi para visualizar el estado del criadero en una plataforma digital." />
        </div>
      </section>

      <section id="modelo" className="px-6 py-16 md:px-16 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">Modelo 3D interactivo</h2>
              <p className="text-slate-300 mt-2">Gira, acerca y activa capas para explicar el prototipo en la exposición.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => setRotY(rotY - 15)} className="rounded-2xl">⟲ Izquierda</Button>
              <Button onClick={() => setRotY(rotY + 15)} className="rounded-2xl">Derecha ⟳</Button>
              <Button onClick={() => setRotX(rotX - 10)} className="rounded-2xl">Arriba</Button>
              <Button onClick={() => setRotX(rotX + 10)} className="rounded-2xl">Abajo</Button>
              <Button onClick={() => setZoom(Math.min(1.5, zoom + .1))} className="rounded-2xl"><ZoomIn size={16}/></Button>
              <Button onClick={() => setZoom(Math.max(.7, zoom - .1))} className="rounded-2xl"><ZoomOut size={16}/></Button>
              <Button onClick={() => { setRotX(-18); setRotY(28); setZoom(1); }} variant="secondary" className="rounded-2xl"><RotateCcw size={16}/></Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_280px] gap-6">
            <div className="relative h-[520px] bg-slate-950 rounded-3xl border border-white/10 overflow-hidden shadow-2xl perspective-[1200px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,.22),transparent_55%)]" />
              <div
                className="absolute left-1/2 top-1/2 w-[420px] h-[280px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-500"
                style={{ transform: `translate(-50%, -50%) scale(${zoom}) rotateX(${rotX}deg) rotateY(${rotY}deg)`, transformStyle: "preserve-3d" }}
              >
                {show.estructura && <>
                  <Box className="absolute left-[80px] top-[60px] w-[270px] h-[150px] bg-emerald-500/30 border-emerald-300" transform="translateZ(60px)" label="Criadero" />
                  <Box className="absolute left-[135px] top-[10px] w-[70px] h-[80px] bg-yellow-500/50 border-yellow-200" transform="translateZ(95px) rotateX(8deg)" label="Silo" />
                  <Box className="absolute left-[250px] top-[0px] w-[80px] h-[90px] bg-sky-500/45 border-sky-200" transform="translateZ(95px)" label="Tanque" />
                  <Box className="absolute left-[100px] top-[205px] w-[230px] h-[28px] bg-orange-500/50 border-orange-200" transform="translateZ(80px)" label="Faja" />
                </>}

                {components.map((c, i) => show[c.key] ? <Marker key={i} {...c} /> : null)}
              </div>
            </div>

            <Card className="bg-white/10 border-white/10 rounded-3xl">
              <CardContent className="p-5 space-y-4">
                <h3 className="text-xl font-bold text-white">Capas del modelo</h3>
                <Toggle label="Estructura" active={show.estructura} onClick={() => setShow({ ...show, estructura: !show.estructura })} />
                <Toggle label="Sensores y control" active={show.sensores} onClick={() => setShow({ ...show, sensores: !show.sensores })} />
                <Toggle label="Actuadores" active={show.actuadores} onClick={() => setShow({ ...show, actuadores: !show.actuadores })} />
                <div className="pt-4 border-t border-white/10 text-sm text-slate-300">
                  <p><b>Idea:</b> aquí luego puedes reemplazar este prototipo por un archivo real .glb o .gltf exportado desde SketchUp, Blender o Tinkercad.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Panel de monitoreo simulado</h2>
        <div className="grid md:grid-cols-4 gap-5">
          <Metric title="Temperatura" value="32.5 °C" note="Rango inicial óptimo" />
          <Metric title="Humedad" value="62 %" note="Ambiente estable" />
          <Metric title="Nivel de agua" value="78 %" note="Tanque suficiente" />
          <Metric title="Estado WiFi" value="Online" note="Datos en tiempo real" />
        </div>
      </section>
    </main>
  );
}

function Info({ icon: Icon, title, text }) {
  return <div className="p-4 rounded-2xl bg-white/10 border border-white/10"><Icon className="text-emerald-300 mb-3"/><h3 className="font-bold text-white">{title}</h3><p className="text-slate-300 text-sm">{text}</p></div>;
}

function Theory({ title, text }) {
  return <Card className="bg-slate-900 border-white/10 rounded-3xl"><CardContent className="p-6"><h3 className="text-xl font-bold text-emerald-300 mb-3">{title}</h3><p className="text-slate-300">{text}</p></CardContent></Card>;
}

function Metric({ title, value, note }) {
  return <Card className="bg-white/10 border-white/10 rounded-3xl"><CardContent className="p-5"><p className="text-slate-400 text-sm">{title}</p><h3 className="text-3xl font-bold mt-2">{value}</h3><p className="text-emerald-300 text-sm mt-2">{note}</p></CardContent></Card>;
}

function Toggle({ label, active, onClick }) {
  return <button onClick={onClick} className={`w-full flex justify-between items-center px-4 py-3 rounded-2xl border ${active ? "bg-emerald-500/20 border-emerald-300 text-white" : "bg-white/5 border-white/10 text-slate-400"}`}><span>{label}</span><span>{active ? "Activo" : "Oculto"}</span></button>;
}

function Box({ className, transform, label }) {
  return <div className={`${className} border rounded-xl absolute flex items-center justify-center text-xs font-bold text-white shadow-xl`} style={{ transform, transformStyle: "preserve-3d" }}>{label}</div>;
}

function Marker({ label, style, icon: Icon }) {
  return <div className={`absolute ${style} -translate-x-1/2 -translate-y-1/2`} style={{ transform: "translateZ(150px)" }}>
    <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white text-slate-900 text-xs font-bold shadow-xl whitespace-nowrap">
      <Icon size={14}/>{label}
    </div>
  </div>;
}
