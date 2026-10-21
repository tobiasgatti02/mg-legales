export function AmparoGuideQuestions({ className = "" }: { className?: string }) {
  return (
      <div className={`about-section__questions faq-list ${className}`}>
        <details className="faq-item"><summary className="faq-question">¿Qué podés reclamar con un Amparo de Salud?</summary><div className="faq-answer"><ul>
          <li>Medicación de alto costo</li><li>Estudios médicos (resonancias, análisis complejos, etc)</li><li>Cirugías Urgentes, intervenciones demoradas</li><li>Psicología, fonoaudiología, kinesiología, Terapia Ocupacional</li><li>Acompañante Terapéutico (AT)</li><li>Prótesis, audífonos, sillas de ruedas e insumos</li><li>Internación y atención domiciliaria</li><li>Tratamientos de fertilización</li><li>Traslados</li><li>Otro tipo de prestaciones</li>
        </ul></div></details>
        <details className="faq-item"><summary className="faq-question">¿Por qué iniciar un Amparo de Salud?</summary><div className="faq-answer"><ul>
          <li>Respuestas judiciales rápidas</li><li>Medidas cautelares que ordenan la cobertura en días</li><li>Alto nivel de efectividad</li><li>Presentación completamente gestionada por profesionales</li>
        </ul></div></details>
        <details className="faq-item"><summary className="faq-question">¿Cómo trabajamos?</summary><div className="faq-answer"><ol>
          <li>Analizamos tu caso y la viabilidad en una entrevista personal</li><li>Reunimos la prescripción y documentación médica</li><li>Redactamos y enviamos nota o carta documento a la Obra Social o Prepaga</li><li>Presentamos la demanda de Amparo de Salud</li><li>Solicitamos una Medida Cautelar Urgente</li><li>Acompañamos todo el proceso hasta la cobertura efectiva</li>
        </ol></div></details>
        <details className="faq-item"><summary className="faq-question">¿Cuándo corresponde un amparo?</summary><div className="faq-answer"><ul>
          <li>Cuando te rechazan una prestación médica</li><li>Cuando no hay respuestas de parte de la Obra Social o Prepaga</li><li>Cuando tu médico tratante indica algo y la Obra social no lo cubre</li><li>Cuando está en riesgo tu salud o calidad de vida y necesitás una respuesta urgente</li>
        </ul></div></details>
      </div>
  )
}
