"use client"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  CheckCircle2,
  Clock,
  Target,
  TrendingUp,
  Users,
  FileText,
  Settings,
  BookOpen,
  CheckSquare,
  AlertCircle,
  BarChart3,
} from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"

export default function DocumentVisualizationsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-12 px-6 shadow-xl">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 text-balance">
            SISTEMA INTEGRAL DE CONTROL INTERNO Y PROCEDIMIENTOS ADMINISTRATIVOS
          </h1>
          <div className="flex flex-wrap gap-6 text-sm mt-6">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              <span>Institución: (Insertar Nombre aquí)</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>Fecha: 27 de noviembre de 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span>Preparado por: Consultoría</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6 md:p-12 space-y-12">
        <section className="bg-white rounded-xl shadow-lg p-8 border-l-8 border-blue-600">
          <div className="flex items-start gap-4 mb-6">
            <div className="h-14 w-14 rounded-lg bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
              <Target className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">I. Resumen Ejecutivo y Objetivo General</h2>
              <p className="text-slate-600">Establecer un Sistema Integral de Control Interno</p>
            </div>
          </div>

          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Establecer e implementar un Sistema Integral de Control Interno que garantice la eficiencia operativa, la
            estandarización administrativa y el cumplimiento normativo en todos los niveles educativos (Kinder a
            Preparatoria). Este sistema permitirá una gestión clara, ordenada y verificable de mantenimiento,
            documentación, procesos administrativos y requerimientos gubernamentales.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <ObjectiveCard
              icon={TrendingUp}
              title="Gestión de Alto Nivel"
              description="Alineación total a estándares de prestigio"
              color="blue"
            />
            <ObjectiveCard
              icon={CheckCircle2}
              title="Trazabilidad"
              description="Procesos homogéneos y verificables"
              color="green"
            />
            <ObjectiveCard icon={FileText} title="Cumplimiento" description="Adherencia puntual a SEP" color="violet" />
            <ObjectiveCard
              icon={BookOpen}
              title="Transparencia"
              description="Máxima claridad documental"
              color="cyan"
            />
            <ObjectiveCard icon={BarChart3} title="Mejora Continua" description="Análisis de KPIs" color="amber" />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 border-b-4 border-slate-900 pb-3">
            II. Alcance del Proyecto
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-blue-600" />
                Niveles a Intervenir
              </h3>
              <div className="space-y-3">
                {["Kinder", "Primaria", "Secundaria", "Preparatoria"].map((nivel) => (
                  <div
                    key={nivel}
                    className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border-2 border-blue-200"
                  >
                    <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span className="font-semibold text-slate-900">{nivel}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Settings className="h-6 w-6 text-violet-600" />
                Áreas Clave a Intervenir
              </h3>
              <div className="space-y-2">
                {[
                  "Procesos administrativos clave (Inscripciones, pagos)",
                  "Control y flujo documental institucional",
                  "Gestión de mantenimiento preventivo y correctivo",
                  "Seguimiento de requerimientos gubernamentales (SEP)",
                  "Control de certificados y documentación oficial",
                  "Organización estructural (Nivel → Grado → Ciclo)",
                ].map((area, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-2">
                    <div className="h-6 w-6 rounded-full bg-violet-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <span className="text-slate-700">{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 border-b-4 border-slate-900 pb-3">
            III. Entregables Principales
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { num: 1, text: "Diagnóstico institucional detallado y realista" },
              { num: 2, text: "Mapa integral de procesos" },
              { num: 3, text: "Manual de Procedimientos Operativos Estándar (POEs)" },
              { num: 4, text: "Calendarios maestros (mantenimiento, trámites SEP)" },
              { num: 5, text: "Checklists de control por área" },
              { num: 6, text: "Dashboard de cumplimiento e indicadores" },
              { num: 7, text: "Plan de mejora continua y auditoría interna" },
            ].map((item) => (
              <div
                key={item.num}
                className="flex items-start gap-3 p-4 bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg border-2 border-slate-200 hover:border-blue-400 transition-colors"
              >
                <div className="h-8 w-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold flex-shrink-0">
                  {item.num}
                </div>
                <span className="text-slate-700 font-medium text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* GRÁFICA 1: Cronograma del Proyecto */}
        <section className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center pb-6 border-b-4 border-slate-900 mb-8">
            <h2 className="text-3xl font-bold text-slate-900">IV. CRONOGRAMA PROPUESTO</h2>
            <p className="text-slate-600 mt-2">Planificación y Progreso</p>
          </div>

          <div className="grid gap-6">
            <TimelinePhase
              phase="1"
              title="Diagnóstico y Levantamiento"
              responsible="Equipo Administrativo + Consultor"
              duration="1-2 semanas"
              progress={60}
              focus="🎯 Análisis Inicial"
              color="blue"
            />
            <TimelinePhase
              phase="2"
              title="Diseño del Sistema y Procedimientos"
              responsible="Dirección + Administración"
              duration="2-3 semanas"
              progress={40}
              focus="📋 Estructuración"
              color="indigo"
            />
            <TimelinePhase
              phase="3"
              title="Implementación Operativa"
              responsible="Secretaría + IT"
              duration="2 semanas"
              progress={20}
              focus="🚀 Ejecución/Lanzamiento"
              color="violet"
            />
            <TimelinePhase
              phase="4"
              title="Capacitación y Monitoreo Inicial"
              responsible="Dirección + Consultor"
              duration="1 semana"
              progress={0}
              focus="✅ Validación y Cierre"
              color="green"
            />
          </div>
        </section>

        {/* GRÁFICA 2: Diagrama de Flujo */}
        <section className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center pb-6 border-b-4 border-slate-900 mb-8">
            <h2 className="text-3xl font-bold text-slate-900">V. DIAGRAMA DE FLUJO INTEGRAL</h2>
            <p className="text-slate-600 mt-2">Sistema de Control Interno</p>
          </div>

          <div className="space-y-3">
            <FlowStep
              number="1"
              phase="INICIO"
              title="DIAGNÓSTICO Y LEVANTAMIENTO"
              description="Documentar procesos actuales y detectar riesgos"
              icon={Target}
              color="blue"
            />
            <FlowArrow />
            <FlowStep
              number="2"
              phase="DISEÑO"
              title="DISEÑO Y ESTRUCTURACIÓN"
              description="Creación de Mapas de Proceso y POEs"
              icon={Users}
              color="indigo"
            />
            <FlowArrow />
            <FlowStep
              number="3"
              phase="EJECUCIÓN"
              title="PUESTA EN MARCHA SIMULTÁNEA"
              description="Instalación de procedimientos en Gestión Documental, Mantenimiento y SEP"
              icon={TrendingUp}
              color="violet"
            />
            <FlowArrow />
            <FlowStep
              number="4"
              phase="ROLLOUT"
              title="CAPACITACIÓN Y LANZAMIENTO"
              description="Entrenamiento formal y activación del sistema operativo"
              icon={Users}
              color="purple"
            />
            <FlowArrow />
            <FlowStep
              number="5"
              phase="CONTROL"
              title="CONTROL Y MEDICIÓN"
              description="Monitoreo de procesos y Medición de KPIs"
              icon={Clock}
              color="cyan"
            />
            <FlowArrow />
            <FlowStep
              number="6"
              phase="FIN"
              title="CIERRE Y MEJORA CONTINUA"
              description="Auditoría, ajuste de POEs y definición de metas futuras"
              icon={CheckCircle2}
              color="green"
              isLast
            />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 border-b-4 border-slate-900 pb-3">
            VI. Componentes del Sistema de Control Interno
          </h2>

          <Tabs defaultValue="raci" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 gap-2 bg-slate-100 p-2">
              <TabsTrigger value="raci" className="font-semibold">
                Matriz RACI
              </TabsTrigger>
              <TabsTrigger value="sipoc" className="font-semibold">
                Proceso SIPOC
              </TabsTrigger>
              <TabsTrigger value="checklists" className="font-semibold">
                Checklists
              </TabsTrigger>
              <TabsTrigger value="kpis" className="font-semibold">
                Dashboard KPIs
              </TabsTrigger>
            </TabsList>

            {/* Matriz RACI */}
            <TabsContent value="raci" className="mt-6">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-900">
                      <th className="text-left px-4 py-3 text-white font-bold border border-slate-700">
                        Actividad / Proceso
                      </th>
                      <th className="text-center px-3 py-3 text-white font-bold border border-slate-700 text-sm">
                        Dirección
                      </th>
                      <th className="text-center px-3 py-3 text-white font-bold border border-slate-700 text-sm">
                        Administración
                      </th>
                      <th className="text-center px-3 py-3 text-white font-bold border border-slate-700 text-sm">
                        Coordinaciones
                      </th>
                      <th className="text-center px-3 py-3 text-white font-bold border border-slate-700 text-sm">
                        Mantenimiento
                      </th>
                      <th className="text-center px-3 py-3 text-white font-bold border border-slate-700 text-sm">TI</th>
                      <th className="text-center px-3 py-3 text-white font-bold border border-slate-700 text-sm">
                        Consultor
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <RACIRow activity="Diagnóstico Inicial" roles={["A", "R", "C", "C", "C", "R"]} />
                    <RACIRow activity="Diseño de Procedimientos" roles={["A", "R", "C", "C", "C", "R"]} isHighlight />
                    <RACIRow activity="Implementación del Sistema" roles={["C", "A/R", "C", "C", "R", "R"]} />
                    <RACIRow activity="Control Documental" roles={["A", "R", "R", "I", "C", "C"]} isHighlight />
                    <RACIRow activity="Mantenimiento Preventivo" roles={["C", "C", "C", "A/R", "I", "C"]} />
                    <RACIRow activity="Capacitación del Personal" roles={["A", "R", "R", "C", "C", "R"]} isHighlight />
                    <RACIRow activity="Mejora Continua" roles={["A", "R", "C", "C", "C", "R"]} />
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap gap-4 mt-6 justify-center p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded bg-blue-600 flex items-center justify-center text-white font-bold">
                    A
                  </div>
                  <span className="text-slate-700 font-semibold">Aprueba</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded bg-green-600 flex items-center justify-center text-white font-bold">
                    R
                  </div>
                  <span className="text-slate-700 font-semibold">Responsable</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded bg-amber-600 flex items-center justify-center text-white font-bold">
                    C
                  </div>
                  <span className="text-slate-700 font-semibold">Consultado</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded bg-slate-600 flex items-center justify-center text-white font-bold">
                    I
                  </div>
                  <span className="text-slate-700 font-semibold">Informado</span>
                </div>
              </div>
            </TabsContent>

            {/* SIPOC */}
            <TabsContent value="sipoc" className="mt-6">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                B. Desglose de Proceso (Gestión Documental y SEP)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-600 to-violet-600">
                      <th className="px-4 py-3 text-white font-bold border border-blue-700 text-left">
                        S (Proveedores)
                      </th>
                      <th className="px-4 py-3 text-white font-bold border border-blue-700 text-left">I (Entradas)</th>
                      <th className="px-4 py-3 text-white font-bold border border-blue-700 text-left">P (Proceso)</th>
                      <th className="px-4 py-3 text-white font-bold border border-blue-700 text-left">O (Salidas)</th>
                      <th className="px-4 py-3 text-white font-bold border border-blue-700 text-left">C (Clientes)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white border-b-2 border-slate-300">
                      <td className="px-4 py-4 border border-slate-300">
                        <div className="space-y-2">
                          <div className="font-semibold text-slate-900">Dirección</div>
                          <div className="font-semibold text-slate-900">Administración</div>
                          <div className="font-semibold text-slate-900">SEP</div>
                        </div>
                      </td>
                      <td className="px-4 py-4 border border-slate-300">
                        <div className="space-y-2">
                          <div className="text-slate-700">Documentos</div>
                          <div className="text-slate-700">Formatos</div>
                          <div className="text-slate-700">Solicitudes</div>
                        </div>
                      </td>
                      <td className="px-4 py-4 border border-slate-300">
                        <div className="flex flex-col gap-2">
                          <Badge className="bg-blue-600 justify-center">Recepción</Badge>
                          <div className="text-center text-slate-400">↓</div>
                          <Badge className="bg-indigo-600 justify-center">Validación</Badge>
                          <div className="text-center text-slate-400">↓</div>
                          <Badge className="bg-violet-600 justify-center">Registro</Badge>
                          <div className="text-center text-slate-400">↓</div>
                          <Badge className="bg-purple-600 justify-center">Archivo</Badge>
                          <div className="text-center text-slate-400">↓</div>
                          <Badge className="bg-cyan-600 justify-center">Envío</Badge>
                          <div className="text-center text-slate-400">↓</div>
                          <Badge className="bg-green-600 justify-center">Acuse</Badge>
                        </div>
                      </td>
                      <td className="px-4 py-4 border border-slate-300">
                        <div className="space-y-2">
                          <div className="text-slate-700">Certificados</div>
                          <div className="text-slate-700">Reportes</div>
                          <div className="text-slate-700">Evidencia SEP</div>
                        </div>
                      </td>
                      <td className="px-4 py-4 border border-slate-300">
                        <div className="space-y-2">
                          <div className="font-semibold text-slate-900">Alumnos</div>
                          <div className="font-semibold text-slate-900">Padres</div>
                          <div className="font-semibold text-slate-900">SEP</div>
                          <div className="font-semibold text-slate-900">Dirección</div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TabsContent>

            {/* Checklists */}
            <TabsContent value="checklists" className="mt-6 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <CheckSquare className="h-6 w-6 text-blue-600" />
                  C. Checklists Profesionales
                </h3>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Checklist Mantenimiento */}
                  <Card className="p-6 border-2 border-blue-200 bg-blue-50">
                    <h4 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-blue-600">
                      1. Mantenimiento y Activos
                    </h4>
                    <div className="space-y-3">
                      <ChecklistItem
                        label="Inventario general actualizado"
                        responsible="Mantenimiento"
                        frequency="Mensual"
                      />
                      <ChecklistItem label="Alertas automáticas configuradas" responsible="TI" frequency="Una vez" />
                      <ChecklistItem label="Bitácora de correctivos" responsible="Mantenimiento" frequency="Diario" />
                    </div>
                  </Card>

                  {/* Checklist Certificados */}
                  <Card className="p-6 border-2 border-green-200 bg-green-50">
                    <h4 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-green-600">
                      2. Certificados y Documentación
                    </h4>
                    <div className="space-y-3">
                      <ChecklistItem label="Validar documentos entregados" responsible="Admin" frequency="Recepción" />
                      <ChecklistItem
                        label="Organizar por nivel y grado"
                        responsible="Control Doc."
                        frequency="Archivo"
                      />
                      <ChecklistItem label="Registrar salida de certificados" responsible="Admin" frequency="Entrega" />
                    </div>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Dashboard KPIs */}
            <TabsContent value="kpis" className="mt-6">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-violet-600" />
                D. Dashboard de Indicadores (KPIs Propuestos)
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <KPICard
                  title="Documentación Entregada en Tiempo"
                  value="95%"
                  target="≥95%"
                  status="✅ Meta Alta"
                  statusColor="green"
                  responsible="Administración"
                  frequency="Mensual"
                />
                <KPICard
                  title="Mantenimiento Preventivo Cumplido"
                  value="90%"
                  target="≥90%"
                  status="✅ Enfoque Estratégico"
                  statusColor="blue"
                  responsible="Mantenimiento"
                  frequency="Mensual"
                />
                <KPICard
                  title="Incidencias Correctivas"
                  value="↓20%"
                  target="↓20% anual"
                  status="⚠️ Reducción Crítica"
                  statusColor="red"
                  responsible="Mantenimiento"
                  frequency="Mensual"
                />
                <KPICard
                  title="Tiempo Promedio Respuesta SEP"
                  value="<5 días"
                  target="<5 días"
                  status="⏱️ Objetivo Táctico"
                  statusColor="amber"
                  responsible="Control Escolar"
                  frequency="Mensual"
                />
                <KPICard
                  title="Cumplimiento Procesos Administrativos"
                  value="95%"
                  target="≥95%"
                  status="🎯 Control Global"
                  statusColor="violet"
                  responsible="Dirección/Admin"
                  frequency="Trimestral"
                />
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <section className="bg-gradient-to-br from-slate-900 to-blue-900 text-white rounded-xl shadow-2xl p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="h-14 w-14 rounded-lg bg-white text-slate-900 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-2">VII. Actividades Inmediatas</h2>
              <p className="text-blue-200">Siguiente Paso</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Presentar este plan preliminar a la Dirección",
              "Agendar visita de diagnóstico",
              "Levantar información operativa y documental actual",
              "Identificar procesos existentes y áreas de oportunidad",
              "Definir herramientas (Google Workspace, Excel, Notion o software escolar)",
            ].map((activity, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 bg-white/10 backdrop-blur rounded-lg border border-white/20"
              >
                <div className="h-8 w-8 rounded-full bg-white text-slate-900 flex items-center justify-center font-bold flex-shrink-0">
                  {idx + 1}
                </div>
                <span className="text-white leading-relaxed">{activity}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 px-6 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">
            Sistema Integral de Control Interno y Procedimientos Administrativos - Consultoría Educativa 2025
          </p>
        </div>
      </footer>
    </div>
  )
}

// Componentes optimizados para impresión
function TimelinePhase({
  phase,
  title,
  responsible,
  duration,
  progress,
  focus,
  color,
}: {
  phase: string
  title: string
  responsible: string
  duration: string
  progress: number
  focus: string
  color: string
}) {
  const colorClasses = {
    blue: "bg-blue-600",
    indigo: "bg-indigo-600",
    violet: "bg-violet-600",
    green: "bg-green-600",
  }

  const bgColors = {
    blue: "bg-blue-50",
    indigo: "bg-indigo-50",
    violet: "bg-violet-50",
    green: "bg-green-50",
  }

  return (
    <div className={`border-2 border-slate-300 rounded-lg ${bgColors[color as keyof typeof bgColors]} p-5`}>
      <div className="flex items-start gap-4 mb-4">
        <div
          className={`h-14 w-14 rounded-lg ${colorClasses[color as keyof typeof colorClasses]} flex items-center justify-center text-white font-bold text-2xl flex-shrink-0`}
        >
          {phase}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-slate-700">
            <div>
              <span className="font-semibold">Responsable:</span>
            </div>
            <div>{responsible}</div>
            <div>
              <span className="font-semibold">Duración:</span>
            </div>
            <div>{duration}</div>
            <div>
              <span className="font-semibold">Foco:</span>
            </div>
            <div className="font-medium">{focus}</div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span className="text-slate-700">Progreso</span>
          <span className="text-slate-900 text-lg">{progress}%</span>
        </div>
        <Progress value={progress} className="h-3 bg-slate-200" />
      </div>
    </div>
  )
}

function FlowStep({
  number,
  phase,
  title,
  description,
  icon: Icon,
  color,
  isLast,
}: {
  number: string
  phase: string
  title: string
  description: string
  icon: any
  color: string
  isLast?: boolean
}) {
  const colorClasses = {
    blue: "bg-blue-600",
    indigo: "bg-indigo-600",
    violet: "bg-violet-600",
    purple: "bg-purple-600",
    cyan: "bg-cyan-600",
    green: "bg-green-600",
  }

  return (
    <div
      className={`border-2 ${isLast ? "border-green-600 bg-green-50" : "border-slate-300 bg-slate-50"} rounded-lg p-5`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`h-16 w-16 rounded-lg ${colorClasses[color as keyof typeof colorClasses]} flex items-center justify-center text-white flex-shrink-0`}
        >
          <Icon className="h-9 w-9" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <Badge className="bg-slate-900 hover:bg-slate-900 text-white font-bold">{phase}</Badge>
            {isLast && <Badge className="bg-green-600 hover:bg-green-600 text-white font-bold">✅ FIN</Badge>}
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
          <p className="text-slate-700 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  )
}

function FlowArrow() {
  return (
    <div className="flex items-center justify-center">
      <div className="text-4xl text-slate-400 font-bold">↓</div>
    </div>
  )
}

function RACIRow({
  activity,
  roles,
  isHighlight,
}: {
  activity: string
  roles: string[]
  isHighlight?: boolean
}) {
  const getRoleStyle = (role: string) => {
    const styles = {
      A: "bg-blue-600 text-white",
      R: "bg-green-600 text-white",
      C: "bg-amber-600 text-white",
      I: "bg-slate-600 text-white",
      "A/R": "bg-violet-600 text-white",
    }
    return styles[role as keyof typeof styles] || styles["C"]
  }

  return (
    <tr className={`${isHighlight ? "bg-blue-50" : "bg-white"} border-b border-slate-300`}>
      <td className="px-4 py-3 font-semibold text-slate-900 border-r border-slate-300">{activity}</td>
      {roles.map((role, index) => (
        <td key={index} className="px-3 py-3 text-center border-r border-slate-300">
          <div className="flex justify-center">
            <div className={`${getRoleStyle(role)} w-10 h-10 rounded flex items-center justify-center font-bold`}>
              {role}
            </div>
          </div>
        </td>
      ))}
    </tr>
  )
}

function KPICard({
  title,
  value,
  target,
  status,
  statusColor,
  responsible,
  frequency,
}: {
  title: string
  value: string
  target: string
  status: string
  statusColor: string
  responsible: string
  frequency: string
}) {
  const colorClasses = {
    green: "border-green-600 bg-green-50",
    blue: "border-blue-600 bg-blue-50",
    red: "border-red-600 bg-red-50",
    amber: "border-amber-600 bg-amber-50",
    violet: "border-violet-600 bg-violet-50",
  }

  const badgeColors = {
    green: "bg-green-600",
    blue: "bg-blue-600",
    red: "bg-red-600",
    amber: "bg-amber-600",
    violet: "bg-violet-600",
  }

  return (
    <div className={`border-2 ${colorClasses[statusColor as keyof typeof colorClasses]} rounded-lg p-5`}>
      <div className="flex items-start justify-between gap-3 mb-4">
        <h3 className="text-base font-bold text-slate-900 leading-tight flex-1">{title}</h3>
        <Badge className={`${badgeColors[statusColor as keyof typeof badgeColors]} text-white text-xs`}>{status}</Badge>
      </div>

      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-4xl font-bold text-slate-900">{value}</span>
        <span className="text-slate-600 text-sm">Meta: {target}</span>
      </div>

      <div className="space-y-2 pt-3 border-t-2 border-slate-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600 font-medium">Responsable:</span>
          <span className="font-bold text-slate-900">{responsible}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600 font-medium">Frecuencia:</span>
          <span className="font-bold text-slate-900">{frequency}</span>
        </div>
      </div>
    </div>
  )
}

function ObjectiveCard({
  icon: Icon,
  title,
  description,
  color,
}: {
  icon: any
  title: string
  description: string
  color: string
}) {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    violet: "from-violet-500 to-violet-600",
    cyan: "from-cyan-500 to-cyan-600",
    amber: "from-amber-500 to-amber-600",
  }

  return (
    <div className="p-5 bg-white rounded-lg border-2 border-slate-200 hover:border-slate-400 transition-all hover:shadow-lg">
      <div
        className={`h-12 w-12 rounded-lg bg-gradient-to-br ${colorClasses[color as keyof typeof colorClasses]} flex items-center justify-center mb-3`}
      >
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  )
}

function ChecklistItem({
  label,
  responsible,
  frequency,
}: {
  label: string
  responsible: string
  frequency: string
}) {
  return (
    <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-slate-200">
      <Checkbox id={label} className="mt-1" />
      <div className="flex-1">
        <label htmlFor={label} className="text-sm font-semibold text-slate-900 cursor-pointer block mb-1">
          {label}
        </label>
        <div className="flex flex-wrap gap-2 text-xs">
          <Badge variant="secondary" className="bg-slate-200">
            {responsible}
          </Badge>
          <Badge variant="outline">{frequency}</Badge>
        </div>
      </div>
    </div>
  )
}
