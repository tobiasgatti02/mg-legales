export type LegalSource = { title:string; url:string }

export const legalSources: Record<string,LegalSource[]> = {
  "/amparos-de-salud":[
    {title:"Constitución Nacional · artículo 43",url:"https://www.argentina.gob.ar/normativa/nacional/ley-24430-804/texto"},
    {title:"Ley 23.660 · Obras sociales",url:"https://www.argentina.gob.ar/normativa/nacional/ley-23660-62/actualizacion"},
    {title:"Ley 26.682 · Medicina prepaga",url:"https://www.argentina.gob.ar/normativa/nacional/ley-26682-182180/actualizacion"},
    {title:"Ley 24.901 · Prestaciones por discapacidad",url:"https://www.argentina.gob.ar/normativa/nacional/ley-24901-47677/actualizacion"},
  ],
  "/accidentes-de-trabajo":[
    {title:"SRT · Intervención de las Comisiones Médicas",url:"https://www.argentina.gob.ar/srt/trabajadores/cuando-solicitar-intervenci%C3%B3n-de-las-comisiones-medicas"},
    {title:"Ley 24.557 · Riesgos del trabajo",url:"https://www.argentina.gob.ar/normativa/nacional/ley-24557-27971/actualizacion"},
    {title:"Ley 20.744 · Contrato de trabajo",url:"https://www.argentina.gob.ar/normativa/nacional/ley-20744-25552/actualizacion"},
  ],
  "/sucesiones-y-derecho-inmobiliario":[
    {title:"Código Civil y Comercial de la Nación",url:"https://www.argentina.gob.ar/normativa/nacional/ley-26994-235975/actualizacion"},
    {title:"Ley 17.801 · Registro de la propiedad inmueble, artículo 16",url:"https://www.argentina.gob.ar/normativa/nacional/ley-17801-53050/actualizacion"},
  ],
  "/alcoholemias":[
    {title:"Ley provincial 13.927 · Tránsito",url:"https://normas.gba.gob.ar/documentos/0YqDnfd0.html"},
    {title:"Ley nacional 24.449 · Tránsito",url:"https://www.argentina.gob.ar/normativa/nacional/ley-24449-818/actualizacion"},
    {title:"InfraccionesBA · Juzgados administrativos",url:"https://infraccionesba.gba.gob.ar/ubicacion-juzgado"},
  ],
  "/familia":[
    {title:"Código Civil y Comercial de la Nación · Libro Segundo, relaciones de familia",url:"https://www.argentina.gob.ar/normativa/nacional/ley-26994-235975/actualizacion"},
  ],
  "/otros-servicios":[
    {title:"Código Civil y Comercial de la Nación",url:"https://www.argentina.gob.ar/normativa/nacional/ley-26994-235975/actualizacion"},
  ]
}
