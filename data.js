window.REHAB_DATA = {
  surgeryDate: "2026-08-14",
  title: "Rehabilitación",

  measurements: [
    {
      date: "2026-10-30",
      label: "Medición de fuerza de rotadores",
      measuredBy: "Wenchi",
      operated: {
        side: "Hombro derecho operado",
        externalRotation: 70.5,
        internalRotation: 98
      },
      healthy: {
        side: "Hombro izquierdo sano",
        externalRotation: 98,
        internalRotation: 143
      },
      analysis: {
        externalRotationSymmetry: 71.9,
        internalRotationSymmetry: 68.5,
        operatedErIrRatio: 71.9,
        healthyErIrRatio: 68.5,
        externalRotationDifference: 28.1,
        internalRotationDifference: 31.5,
        targetErIrMin: 66,
        targetErIrMax: 75,
        targetLsi: 90,
        retestLabel: "Semanas 16–18"
      }
    },
    {
      date: "2026-12-04",
      dateLabel: "04/12/2026",
      label: "Evaluación de fuerza · semanas 15–16",
      measuredBy: "Wenchi",
      operated: {
        side: "Hombro derecho operado",
        externalRotation: 91,
        internalRotation: 115
      },
      healthy: {
        side: "Hombro izquierdo sano",
        externalRotation: 110,
        internalRotation: 145
      },
      analysis: {
        metricMode: "deficit",
        externalRotationSymmetry: 82.7,
        internalRotationSymmetry: 79.3,
        externalRotationDeficit: 17,
        internalRotationDeficit: 21,
        previousExternalRotationDeficit: 28,
        previousInternalRotationDeficit: 31,
        targetDeficitMax: 10,
        retestLabel: "Nuevo control en 4–6 semanas"
      }
    }
  ],

  modes: {
    to: {
      id: "to",
      short: "TO",
      name: "Terapia ocupacional",
      currentWeek: 12,
      accent: "to",
      summary: "Movilidad, hombro, control escapular y core. Reparte la carga técnica de Kine.",
      weeks: {
        "11": {
          week: 11,
          routineNumber: 2,
          status: "historico",
          actualDate: "2026-11-02",
          dateLabel: "02/11/2026",
          postopLabel: "Postop ~13 semanas",
          title: "Movilidad + rotación + control",
          intro: "Rutina de martes/jueves orientada a movilidad, rotación y control. Absorbe parte del trabajo escapular y de rotación externa para descargar los días de kinesio pesada.",
          circuits: [
            {
              id: "to-warmup",
              label: "Entrada en calor",
              title: "Movilidad torácica",
              subtitle: "Opcional. Usarla si venís rígido antes de arrancar.",
              exercises: [
                {n:"01",name:"Rotación torácica parado",dose:"8–10 por lado",how:"Con brazos cómodos al frente, rotar suavemente el torso hacia ambos lados sin forzar el hombro.",note:"Entrada en calor opcional."}
              ]
            },
            {
              id: "to-c1",
              label: "Bloque 01",
              title: "Rotación externa y movilidad",
              subtitle: "Ganar rango y preparar el hombro sin fatigar.",
              exercises: [
                {n:"01",name:"Rotación externa con bastón",dose:"3 × 30–45 s",how:"Trabajar la rotación externa con bastón en tres posiciones: 45°, 60° y 90° de abducción. Llegar al rango final cómodo y sostener sin dolor."},
                {n:"02",name:"Estiramiento en marco de puerta",dose:"3 × 30 s",how:"Abrir suavemente el pecho y hombro en el marco para favorecer la rotación externa. Sin rebotes ni dolor."},
                {n:"03",name:"Rotación externa isométrica con banda roja",dose:"3 × 10 s",how:"Hacer el gesto de rotación externa con banda roja y mantener la posición 10 segundos, sin ir y volver."},
                {n:"04",name:"CARs de hombro · rotación circular",dose:"2 × 5",how:"Hacer círculos completos y lentos con el hombro, recorriendo el mayor arco cómodo y evitando compensar con el tronco."}
              ]
            },
            {
              id: "to-c2",
              label: "Bloque 02",
              title: "Movilidad por arriba de la cabeza",
              subtitle: "Amplitud y control, sin convertirlo en trabajo pesado.",
              exercises: [
                {n:"01",name:"Bastón acostado + peso, llevando brazos arriba",dose:"10 repeticiones",how:"Acostado, llevar ambos brazos por encima de la cabeza con el bastón y la carga ya pautada.",note:"Recorrido amplio y controlado. No aumentar peso por tu cuenta."},
                {n:"02",name:"Espaldar + banda liviana",dose:"8–10 repeticiones",how:"Subir progresivamente los brazos en el espaldar. La banda agrega tensión suave sin perder movilidad."},
                {n:"03",name:"Pelota contra la pared subiendo",dose:"8–10 repeticiones",how:"Hacer rodar la pelota por la pared hacia arriba y acompañar el recorrido hasta el máximo cómodo."},
                {n:"04",name:"Wall slide frontal",dose:"8–10 repeticiones",how:"Deslizar los brazos recto hacia arriba y hacia abajo sobre la pared, manteniendo control escapular.",note:"No usarlo como primer ejercicio en frío."}
              ]
            },
            {
              id: "to-c3",
              label: "Bloque 03",
              title: "Rotadores + control escapular",
              subtitle: "Trabajo técnico que sale de kinesio para repartir mejor la fatiga.",
              exercises: [
                {n:"01",name:"Rotación interna + externa en 90/90",dose:"8–10 de cada una",how:"Brazo a la altura del hombro y codo a 90°. Trabajar rotación interna y externa con resistencia mínima o asistida, priorizando rango y control."},
                {n:"02",name:"RE acostado de costado",dose:"3 × 12",how:"Acostado de costado, codo pegado al cuerpo, abrir el antebrazo hacia afuera y volver lento, con foco en la excéntrica.",note:"Movido desde kinesio para no acumular tanta fatiga del manguito el mismo día. Última carga real registrada en kinesio: 5 kg."},
                {n:"03",name:"Remo bajo con banda (low row)",dose:"3 × 12",how:"Con banda anclada a la altura del pecho, llevar los codos hacia la cadera y los omóplatos abajo y al centro.",note:"Última ejecución registrada: banda negra."},
                {n:"04",name:"Alcances con banda (serratus reach)",dose:"3 × 12",how:"Con banda anclada y un brazo, alcanzar al frente llevando el hombro hacia adelante en protracción, sin encogerlo.",note:"Última ejecución registrada: banda amarilla."}
              ]
            },
            {
              id: "to-c4",
              label: "Bloque 04",
              title: "Escápula + core",
              subtitle: "Control escapular y zona media, sin repetir la fuerza pesada de kinesio.",
              exercises: [
                {n:"01",name:"Y-T-W en banco boca abajo",dose:"3 × 8 por posición",how:"Elevar los brazos formando una Y, una T y una W, activando trapecio medio e inferior con carga liviana."},
                {n:"02",name:"Pallof press",dose:"3 × 10 por lado",how:"Con banda o polea, llevar las manos al frente sin permitir que el tronco rote.",note:"Podés hacerlo también en kinesio; no hace falta llevarlo al agotamiento."},
                {n:"03",name:"Press-out de banda a dos brazos",dose:"3 × 12",how:"Con la banda a la altura del pecho, empujar al frente y volver sin arquear la espalda.",note:"Última ejecución registrada: banda negra, metido dentro de la banda y empujando como un press de pecho."}
              ]
            }
          ],
          rules: [
            "Dolor siempre por debajo de 4/10.",
            "No forzar rotación externa ni hacer estiramientos bruscos.",
            "TO reparte parte del trabajo de manguito y escápula para descargar los días de fuerza pesada.",
            "Pallof puede repetirse con frecuencia si se mantiene técnico y sin fatiga excesiva.",
            "Si el dolor aumenta al día siguiente, reducir la carga en la próxima sesión."
          ]
        },

        "12": {
          week: 12,
          routineNumber: 3,
          status: "vigente",
          actualDate: "2026-12-07",
          startDate: "2026-12-07",
          dateLabel: "07/12/2026",
          postopLabel: "Postop ~16 semanas",
          title: "Movilidad + hombro + control",
          intro: "Rutina actual de martes/jueves. Prioriza movilidad y control del hombro, y absorbe ejercicios técnicos de Kine para repartir mejor la carga semanal.",
          circuits: [
            {
              id:"to3-c1",label:"Bloque 01",title:"Movilidad",subtitle:"Recuperar y controlar el rango antes de cargar.",
              exercises:[
                {n:"01",name:"Rotación externa con bastón",dose:"2–3 × 10",how:"Parado, usar el brazo sano para guiar suavemente la rotación externa del hombro operado. Llegar al rango cómodo sin forzar."},
                {n:"02",name:"Mano detrás de la espalda · movilidad",dose:"2–3 × 10",how:"Llevar la mano detrás de la espalda hacia la zona baja de la cintura, como si quisieras rascarte, y ganar recorrido progresivamente sin dolor."},
                {n:"03",name:"Rotación bilateral 90/90 · tipo saludo",dose:"2–3 × 10",how:"Con ambos codos a la altura de los hombros y flexionados a 90°, rotar los antebrazos de forma controlada llevando las palmas hacia abajo y volviendo."},
                {n:"04",name:"CARs / círculos amplios de hombro",dose:"2 × 5 por sentido",how:"Hacer círculos lentos y amplios con ambos hombros, usando el mayor recorrido cómodo sin compensar con el tronco."}
              ]
            },
            {
              id:"to3-c2",label:"Bloque 02",title:"Hombro + escápula",subtitle:"Fuerza técnica y control sin convertir TO en una sesión pesada.",
              exercises:[
                {n:"01",name:"Rotación externa acostado de costado",dose:"3 × 12",how:"Codo pegado al cuerpo. Subir controlado y bajar lento, priorizando la calidad de la vuelta."},
                {n:"02",name:"Remo bajo con banda (low row)",dose:"3 × 12",how:"Banda anclada baja. Llevar los codos hacia la cadera, juntar los omóplatos sin encoger los hombros y volver lento."},
                {n:"03",name:"Full can",dose:"3 × 10",how:"Elevar los brazos en plano escapular con pulgares arriba, usando carga liviana y controlando todo el recorrido."},
                {n:"04",name:"Y-T-W en banco boca abajo",dose:"3 × 8 por posición",how:"Elevar los brazos formando Y, T y W, con foco en el control de la escápula y carga liviana."}
              ]
            },
            {
              id:"to3-c3",label:"Bloque 03",title:"Control + serrato + core",subtitle:"Cerrar la sesión con coordinación, serrato y zona media.",
              exercises:[
                {n:"01",name:"Pelota contra la pared · movilidad/control",dose:"8–10 repeticiones",how:"Mover la pelota sobre la pared con recorrido controlado, buscando amplitud y coordinación sin cargar de más."},
                {n:"02",name:"Serratus reach / alcance de serrato con banda",dose:"3 × 10 por lado",how:"Con banda anclada, alcanzar lejos hacia adelante separando el omóplato de la espalda, sin elevar el hombro."},
                {n:"03",name:"Press-out con banda",dose:"3 × 12",how:"Con la banda rodeando el tronco a la altura del pecho, empujar ambos brazos hacia adelante y volver con control sin arquear la espalda."},
                {n:"04",name:"Pallof press",dose:"3 × 10 por lado",how:"Con banda a la altura del pecho, extender los brazos al frente sin dejar que el tronco rote. Pausa breve y volver."}
              ]
            }
          ],
          rules:[
            "Prioridad: movilidad y control antes que fatiga.",
            "La RE acostado, low row y serratus reach se distribuyen acá para descargar los días de Kine.",
            "Full can queda como trabajo liviano de hombro; no llevarlo al fallo.",
            "Dolor siempre por debajo de 4/10.",
            "Si el dolor aumenta al día siguiente, bajar la carga en la próxima sesión."
          ]
        }
      }
    },

    kine: {
      id: "kine",
      short: "Kine",
      name: "Kinesiología",
      currentWeek: 9,
      accent: "kine",
      summary: "Fuerza, rotadores y pliometría suave. Preparación progresiva para volver al pádel.",
      weeks: {
        "1": {
          week: 1,
          routineNumber: 1,
          status: "historico",
          actualDate: "2026-09-07",
          pdfDate: "2026-09-07",
          dateLabel: "07/09/2026",
          postopLabel: "Postop 3 semanas",
          title: "Fase protegida",
          intro: "Primera rutina formal de kinesio. Trabajo protegido hasta 90°, control escapular y rotación externa suave, todavía cuidando especialmente el ancla del bíceps.",
          circuits: [
            {
              id:"k1-c1",label:"Bloque 01",title:"Movilidad articular",subtitle:"Rango protegido hasta 90°, suave y sin dolor.",
              exercises:[
                {n:"01",name:"Pendulares (Codman)",dose:"3 × 30–60 s",how:"Dejar el brazo relajado y generar el movimiento desde el cuerpo, sin contraer activamente el hombro."},
                {n:"02",name:"Movilidad con pelota",dose:"3 × 10–15",how:"Sobre camilla o pared, hacer círculos y desplazamientos suaves y controlados."},
                {n:"03",name:"Elevación asistida con bastón",dose:"3 × 10",how:"Flexión o plano escapular hasta 90°. El brazo sano guía el movimiento."},
                {n:"04",name:"Escalera en espaldar",dose:"3 × 8–10",how:"Trepar barrote a barrote hasta llegar aproximadamente a 90°."}
              ]
            },
            {
              id:"k1-c2",label:"Bloque 02",title:"Control escapular",subtitle:"Activar y controlar la escápula sin cargar la articulación.",
              exercises:[
                {n:"01",name:"Retracción escapular",dose:"3 × 12",how:"Juntar los omóplatos hacia atrás sin encoger ni subir los hombros."},
                {n:"02",name:"Depresor lateral",dose:"3 × 12",how:"Llevar el hombro abajo y atrás de manera controlada."},
                {n:"03",name:"Depresor frontal",dose:"3 × 12",how:"Descender la escápula hacia abajo al frente, sostener y soltar sin dolor."}
              ]
            },
            {
              id:"k1-c3",label:"Bloque 03",title:"Rotación externa",subtitle:"Progresión suave con el brazo al costado.",
              exercises:[
                {n:"01",name:"RE asistida con bastón",dose:"3 × 10",how:"Codo pegado al cuerpo, idealmente con toalla en la axila. Llevar la mano hacia afuera en rango cómodo."},
                {n:"02",name:"Isométrico de RE submáximo",dose:"3 × 5–10 s",how:"Con el brazo al costado, empujar suavemente contra pared o toalla al 30–50% de fuerza, sin dolor."}
              ]
            }
          ],
          rules:[
            "Evitar flexión de codo y supinación resistidas.",
            "Evitar contracción fuerte o activa del bíceps.",
            "No elevar activamente por encima de 90°.",
            "No hacer RE en abducción ni cruzar el brazo por delante.",
            "Cabestrillo hasta la 4.ª semana; retirarlo solo para ejercicios."
          ]
        },

        "2": {
          week: 2,
          routineNumber: 2,
          status: "historico",
          actualDate: "2026-09-12",
          pdfDate: "2026-09-15",
          dateLabel: "12/09/2026",
          postopLabel: "Postop 4–5 semanas",
          title: "Fuerza inicial",
          intro: "Inicio de fuerza liviana de manguito y escápula, ya sin cabestrillo y buscando ampliar el rango activo sin cargar todavía el bíceps.",
          circuits: [
            {
              id:"k2-c1",label:"Bloque 01",title:"Movilidad y rango",subtitle:"Buscar rango amplio e indoloro.",
              exercises:[
                {n:"01",name:"Elevación activa asistida con bastón",dose:"3 × 10",how:"Flexión o plano escapular buscando superar 120° sin dolor."},
                {n:"02",name:"Escalera en espaldar",dose:"3 × 8–10",how:"Trepar barrote a barrote y progresar la altura sin dolor."},
                {n:"03",name:"Elevación activa en plano escapular",dose:"3 × 10",how:"Elevar sin asistencia, controlando todo el rango disponible."},
                {n:"04",name:"Movilidad RE / RI con bastón al costado",dose:"3 × 10",how:"Codo pegado al cuerpo para mantener y ampliar suavemente el rango rotacional."}
              ]
            },
            {
              id:"k2-c2",label:"Bloque 02",title:"Fuerza inicial de manguito",subtitle:"Banda liviana y trabajo submáximo.",
              exercises:[
                {n:"01",name:"RE con banda al costado",dose:"3 × 12",how:"Codo pegado al cuerpo, banda liviana, recorrido controlado y sin dolor."},
                {n:"02",name:"RI con banda al costado",dose:"3 × 12",how:"Misma posición, carga suave y control de la vuelta."},
                {n:"03",name:"Isométrico de deltoides",dose:"3 × 8–10 s",how:"Empujar contra la pared en abducción al 30–50% de fuerza, sin dolor."},
                {n:"04",name:"Isométrico en plano escapular",dose:"3 × 8–10 s",how:"Sostener el brazo a 30–45° en plano escapular, sin dolor."}
              ]
            },
            {
              id:"k2-c3",label:"Bloque 03",title:"Control escapular y cadena",subtitle:"Estabilidad escapular sin cargar el bíceps.",
              exercises:[
                {n:"01",name:"Retracción escapular con banda",dose:"3 × 12",how:"Con codos casi estirados, juntar omóplatos sin encoger ni tirar con los brazos."},
                {n:"02",name:"Serrato con banda (punch)",dose:"3 × 12",how:"Empujar hacia adelante sacando el hombro para activar el serrato."},
                {n:"03",name:"Depresor lateral con banda",dose:"3 × 12",how:"Llevar el hombro abajo y atrás con control."},
                {n:"04",name:"Depresor frontal con banda",dose:"3 × 12",how:"Descender la escápula al frente, sostener y soltar."},
                {n:"05",name:"Paso lateral con banda",dose:"3 × 10 por lado",how:"Banda en rodillas o tobillos, tronco estable. Trabajo de cadena sin cargar el hombro."}
              ]
            }
          ],
          rules:[
            "Todavía evitar cargar el bíceps.",
            "Evitar remos, dominadas y tracciones con el brazo.",
            "Evitar RE en abducción máxima y cruzar el brazo por delante.",
            "Nada de cargas máximas ni gesto de pádel.",
            "Sí a fuerza liviana de manguito, escápula, tren inferior y core."
          ]
        },

        "3": {
          week: 3,
          routineNumber: 3,
          status: "historico",
          actualDate: "2026-09-29",
          pdfDate: "2026-09-29",
          dateLabel: "29/09/2026",
          postopLabel: "Fuerza progresiva · bíceps aún protegido",
          title: "Fuerza progresiva",
          intro: "Más trabajo dinámico de manguito, control excéntrico y estabilidad escapular, manteniendo todavía protegido el bíceps.",
          circuits: [
            {
              id:"k3-c1",label:"Bloque 01",title:"Movilidad y rango",subtitle:"Rango completo activo, con control en la bajada.",
              exercises:[
                {n:"01",name:"Elevación activa en flexión",dose:"3 × 12",how:"Rango completo sin asistencia, controlando especialmente la bajada."},
                {n:"02",name:"Elevación activa en plano escapular",dose:"3 × 12",how:"Buscar rango completo con foco en el control excéntrico."},
                {n:"03",name:"Escalera en espaldar",dose:"3 × 10",how:"Trepar barrote a barrote hasta el tope cómodo de rango."},
                {n:"04",name:"Movilidad RE / RI con bastón",dose:"3 × 10",how:"Mantener el rango rotacional y llevar la RE hacia 45° de abducción si sale cómodo."}
              ]
            },
            {
              id:"k3-c2",label:"Bloque 02",title:"Fuerza de manguito",subtitle:"Trabajo dinámico con banda y mancuerna liviana.",
              exercises:[
                {n:"01",name:"RE dinámica con banda al costado",dose:"3 × 12",how:"Banda algo más dura que antes, recorrido completo y control concéntrico/excéntrico."},
                {n:"02",name:"RI dinámica con banda al costado",dose:"3 × 12",how:"Codo pegado al cuerpo, progresando carga y controlando la vuelta."},
                {n:"03",name:"Full can en plano escapular",dose:"3 × 12",how:"Mancuerna de 0,5–1 kg, pulgar arriba, elevar hasta 90° sin dolor."},
                {n:"04",name:"RE acostado de costado",dose:"3 × 12",how:"Mancuerna de 0,5–1 kg, codo al costado y bajada lenta."}
              ]
            },
            {
              id:"k3-c3",label:"Bloque 03",title:"Control escapular y cadena",subtitle:"Más carga escapular, todavía sin carga de bíceps.",
              exercises:[
                {n:"01",name:"Retracción escapular con banda",dose:"3 × 12",how:"Usar una banda más dura, juntar omóplatos sin encoger."},
                {n:"02",name:"Serrato con banda (punch)",dose:"3 × 12",how:"Empujar al frente y sumar rango para activar serrato."},
                {n:"03",name:"Wall slide con banda",dose:"3 × 12",how:"Deslizar antebrazos por la pared manteniendo activación escapular."},
                {n:"04",name:"Paso lateral con banda",dose:"3 × 12 por lado",how:"Banda en rodillas o tobillos, tronco estable y progresión de carga."}
              ]
            },
            {
              id:"k3-c4",label:"Bloque 04",title:"Propiocepción y control",subtitle:"Cadena cerrada para estabilidad del hombro.",
              exercises:[
                {n:"01",name:"Plus de serrato en cuadrupedia",dose:"3 × 12",how:"Empujar el piso separando las escápulas sin doblar los codos."},
                {n:"02",name:"Círculos con pelota contra la pared",dose:"3 × 20–30 s",how:"Círculos y ochos controlados con la mano sobre la pelota, activando manguito y serrato."}
              ]
            }
          ],
          rules:[
            "Bíceps aún protegido hasta confirmación médica.",
            "Todavía sin remos, dominadas ni curls.",
            "Evitar RE en abducción máxima y estiramientos bruscos.",
            "Nada de cargas máximas ni saque/remate de pádel.",
            "Sí a manguito dinámico, full can, RE lateral, tren inferior y core."
          ]
        },

        "4": {
          week: 4,
          routineNumber: 4,
          status: "historico",
          actualDate: "2026-10-13",
          pdfDate: "2026-09-29",
          dateLabel: "13/10/2026",
          postopLabel: "Postop ~8 semanas",
          title: "Fuerza progresiva + bíceps",
          intro: "El cirujano ya había habilitado bíceps y patrones de tracción. Entra una fase más completa de fuerza en rango amplio, con progresión de banda a mancuerna.",
          circuits: [
            {
              id:"k4-c1",label:"Bloque 01",title:"Movilidad y activación",subtitle:"Rango completo e incorporación de RE en abducción.",
              exercises:[
                {n:"01",name:"Movilidad activa en todos los planos",dose:"3 × 10",how:"Flexión, abducción y rotaciones en rango completo indoloro."},
                {n:"02",name:"RE / RI con bastón en plano escapular",dose:"3 × 10",how:"Rotaciones a unos 45° de abducción, ganando amplitud de a poco."},
                {n:"03",name:"Movilidad torácica",dose:"3 × 10",how:"Extensión y rotación sobre rulo o sentado, acompañando el gesto del hombro."},
                {n:"04",name:"Activación de manguito con banda",dose:"2 × 15",how:"RE y RI con banda liviana como entrada en calor."}
              ]
            },
            {
              id:"k4-c2",label:"Bloque 02",title:"Fuerza de manguito y rotadores",subtitle:"Progresar carga de banda a mancuerna.",
              exercises:[
                {n:"01",name:"RE en abducción 45°",dose:"3 × 12",how:"En plano escapular con banda o polea, controlar la vuelta y progresar hacia 90/90 según tolerancia."},
                {n:"02",name:"RI en abducción 45°",dose:"3 × 12",how:"Misma posición, con control de la vuelta."},
                {n:"03",name:"Full can con mancuerna",dose:"3 × 12",how:"Pulgar arriba, elevar en plano escapular y subir carga respecto de la banda."},
                {n:"04",name:"RE acostado de costado con mancuerna",dose:"3 × 12",how:"Codo al costado, progresar carga y bajar lento."}
              ]
            },
            {
              id:"k4-c3",label:"Bloque 03",title:"Empuje y tracción",subtitle:"Ya habilitados remo, dorsal, bíceps y press.",
              exercises:[
                {n:"01",name:"Remo con mancuerna o banda",dose:"3 × 12",how:"Llevar el codo atrás, juntar la escápula y completar el rango."},
                {n:"02",name:"Jalón dorsal con banda",dose:"3 × 12",how:"Tracción vertical controlada sin encoger el hombro."},
                {n:"03",name:"Curl de bíceps",dose:"3 × 12",how:"Reactivar el bíceps con carga liviana a moderada y sin dolor."},
                {n:"04",name:"Press de hombro controlado",dose:"3 × 12",how:"Con banda o mancuerna liviana, empujar hasta donde el control lo permita."}
              ]
            },
            {
              id:"k4-c4",label:"Bloque 04",title:"Control escapular",subtitle:"Estabilidad con banda y trabajo en pared.",
              exercises:[
                {n:"01",name:"Plus de serrato en cuadrupedia",dose:"3 × 12",how:"Empujar el piso separando la escápula sin doblar codos."},
                {n:"02",name:"Círculos con pelota contra la pared",dose:"3 × 20–30 s",how:"Círculos y ochos controlados activando manguito y serrato."},
                {n:"03",name:"Wall slide con banda",dose:"3 × 12",how:"Espalda contra la pared y banda en antebrazos. Subir manteniendo rotación externa y contacto con la pared."},
                {n:"04",name:"Face pull con banda",dose:"3 × 12",how:"Tirar hacia la cara con codos atrás y afuera, terminando en rotación externa."}
              ]
            }
          ],
          rules:[
            "No trabajar con cargas máximas ni llegar al fallo.",
            "Todavía no saque o remate de pádel a máxima intensidad.",
            "Evitar RE forzada en abducción y estiramientos bruscos.",
            "Dolor por debajo de 4/10.",
            "Sí a remo, tracción y curl con carga controlada."
          ]
        },

        "5": {
          week: 5,
          routineNumber: 5,
          status: "historico",
          actualDate: "2026-11-01",
          pdfDate: "2026-10-29",
          startDate: "2026-11-02",
          dateLabel: "01/11/2026",
          postopLabel: "Postop ~12 semanas",
          title: "Fuerza + movilidad de RE",
          intro: "Rutina ajustada después de la medición de fuerza. El foco es ganar rotación externa y cerrar el déficit respecto del hombro sano, todavía sin gesto de pádel ni pliometría.",
          circuits: [
            {
              id:"k5-c1",label:"Bloque 01",title:"Movilidad de rotación externa",subtitle:"Ganar rango de RE progresivamente y sin dolor.",
              exercises:[
                {n:"01",name:"Rotación externa con bastón",dose:"3 × 30–45 s",how:"Trabajar la rotación externa con bastón en tres posiciones: 45°, 60° y 90° de abducción. Llegar al rango final cómodo y sostener sin dolor.",note:"Ejecución real 02/11: Wenchi indicó 45°, 60° y 90°."},
                {n:"02",name:"Estiramiento en marco de puerta",dose:"3 × 30 s",how:"Abrir suavemente el pecho en el marco para ganar rotación externa, sin rebotes ni dolor."},
                {n:"03",name:"Contracción–relajación en RE (PNF)",dose:"3 × 10 s",how:"Hacer el gesto de rotación externa con banda roja, pero en vez de ir y volver, mantener la posición durante 10 segundos.",note:"Ejecución real 02/11: banda roja, isométrico de rotación externa mantenido 10 segundos."},
                {n:"04",name:"CARs de hombro · foco RE",dose:"2 × 5",how:"Hacer una rotación circular completa y controlada de todo el hombro, recorriendo el mayor arco cómodo.",note:"Ejecución real 02/11: rotación circular de todo el hombro."}
              ]
            },
            {
              id:"k5-c2",label:"Bloque 02",title:"Fuerza de rotadores y manguito",subtitle:"Acercarse a los valores del lado sano sin llevar el manguito a máxima carga.",
              exercises:[
                {n:"01",name:"RE en abducción 60°",dose:"3 × 10",how:"Con banda, hacer RE con el brazo a 60° de abducción y controlar la vuelta lenta.",note:"Ejecución real 02/11: banda roja."},
                {n:"02",name:"RI en abducción 60°",dose:"3 × 10",how:"Con banda, hacer RI con el brazo a 60° de abducción y controlar también la vuelta.",note:"Ejecución real 02/11: banda roja."},
                {n:"03",name:"Full can con mancuerna",dose:"3 × 10",how:"Elevar en plano escapular con el pulgar hacia arriba, controlando todo el recorrido.",note:"Ejecución real 02/11: 3 kg."},
                {n:"04",name:"RE acostado de costado con mancuerna",dose:"3 × 12",how:"Codo pegado al cuerpo, abrir hacia afuera y bajar lento, con foco en la fase excéntrica.",note:"Ejecución real 02/11: 4 kg."}
              ]
            },
            {
              id:"k5-c3",label:"Bloque 03",title:"Fuerza: empuje y tracción",subtitle:"Cargas altas y controladas, con técnica estricta.",
              exercises:[
                {n:"01",name:"Remo con mancuerna pesado",dose:"4 × 8",how:"Traccionar llevando el codo hacia atrás sin perder el control de la escápula.",note:"Última ejecución registrada: 12 kg."},
                {n:"02",name:"Jalón dorsal con banda o polea",dose:"4 × 8",how:"Hacer una tracción vertical controlada, sin encoger el hombro.",note:"Ejecución real 02/11: banda negra."},
                {n:"03",name:"Press de hombro con mancuerna",dose:"4 × 8",how:"Hacer el press con recorrido controlado y sin dolor.",note:"Ejecución real 02/11: 2,5 kg en hombro derecho operado y 7,5 kg en hombro izquierdo sano."},
                {n:"04",name:"Curl de bíceps / flexo-extensión de codo",dose:"3 × 10",how:"Flexo-extensión de codo controlada, sin balancear el cuerpo.",note:"Ejecución real 02/11: 10 kg."}
              ]
            },
            {
              id:"k5-c4",label:"Bloque 04",title:"Estabilidad escapular",subtitle:"Más demanda de escápula y serrato para sostener mejor la carga.",
              exercises:[
                {n:"01",name:"Shoulder taps en plancha",dose:"3 × 10 por lado",how:"Hacerlo arrodillado con una sola rodilla apoyada, tocando el hombro opuesto alternadamente y evitando que rote el tronco.",note:"Ejecución real 02/11: variante con una sola rodilla apoyada."},
                {n:"02",name:"Face pull con banda o polea",dose:"3 × 12",how:"Tirar hacia la cara y terminar con rotación externa, manteniendo el control de la escápula.",note:"Ejecución real 02/11: banda negra."},
                {n:"03",name:"Wall slide con banda",dose:"3 × 12",how:"Deslizar los brazos por la pared manteniendo rotación externa y tensión constante en la banda."},
                {n:"04",name:"Y-T-W en banco boca abajo",dose:"3 × 8 por posición",how:"Boca abajo, elevar los brazos formando una Y, una T y una W. Activar trapecio medio e inferior con carga liviana."}
              ]
            }
          ],
          rules:[
            "Dolor siempre por debajo de 4/10; por encima de 5/10 durante el ejercicio, frenar.",
            "Si el dolor aumenta al día siguiente, bajar la carga en la próxima sesión.",
            "Fuerza pesada controlada sí; fallo muscular y cargas máximas sin control técnico, no.",
            "Todavía no gesto de pádel, lanzamientos, saque, remate ni pliometría.",
            "RE en abducción progresa a 60° y más adelante hacia 90/90.",
            "Objetivo de fuerza: LSI 90%; re-test previsto entre semanas postoperatorias 16–18."
          ]
        },

        "6": {
          week: 6,
          routineNumber: 6,
          status: "historico",
          actualDate: "2026-11-15",
          pdfDate: "2026-11-15",
          startDate: "2026-11-16",
          dateLabel: "15/11/2026",
          postopLabel: "Postop ~13 semanas",
          title: "Fuerza pesada + zona media",
          intro: "Nueva fase de fuerza pesada controlada. El objetivo sigue siendo cerrar el déficit de fuerza de rotadores antes de habilitar la transición al gesto de pádel, todavía sin gesto deportivo ni pliometría.",
          circuits: [
            {
              id:"k6-c1",label:"Bloque 01",title:"Movilidad de rotación externa",subtitle:"Seguir ganando el rango de RE que todavía falta, sin dolor.",
              exercises:[
                {n:"01",name:"Movilización en RE con bastón",dose:"3 × 30–45 s",how:"En 0°, 45° y 90° de abducción, llevar el hombro a rotación externa y sostener el rango final sin dolor.",note:"Ejecución real 16/11: igual que la rutina anterior."},
                {n:"02",name:"Estiramiento de cápsula anterior (marco)",dose:"3 × 30 s",how:"En el marco de la puerta, abrir el pecho suavemente para ganar rotación externa.",note:"Ejecución real 16/11: igual que la rutina anterior."},
                {n:"03",name:"Contracción–relajación en RE (PNF)",dose:"3 × 8–10 s",how:"En el rango final de RE, sostener una contracción isométrica submáxima durante 8–10 segundos, relajar y avanzar suavemente al nuevo rango.",note:"Ejecución real 16/11: igual que la rutina anterior."},
                {n:"04",name:"CARs de hombro · foco RE",dose:"2 × 5",how:"Hacer rotaciones articulares controladas enfatizando el arco de rotación externa.",note:"Ejecución real 16/11: círculos completos con los brazos / hombros."}
              ]
            },
            {
              id:"k6-c2",label:"Bloque 02",title:"Fuerza de rotadores y manguito",subtitle:"Acercarse a los valores del lado sano con carga controlada; el manguito no va a máxima.",
              exercises:[
                {n:"01",name:"RE en abducción 60°",dose:"3 × 10",how:"Con polea o banda, subir la carga respecto de la fase previa y controlar la excéntrica.",note:"Ejecución real 16/11: banda roja."},
                {n:"02",name:"RI en abducción 60°",dose:"3 × 10",how:"En la misma posición, progresar la carga y controlar especialmente la vuelta.",note:"Ejecución real 16/11: banda roja."},
                {n:"03",name:"Full can con mancuerna",dose:"3 × 10",how:"Pulgar arriba en plano escapular, con más carga y control de todo el recorrido.",note:"Ejecución real 16/11: mancuerna de 4 kg."},
                {n:"04",name:"RE en decúbito lateral con mancuerna",dose:"3 × 12",how:"Progresar la carga y hacer foco en una fase excéntrica lenta y controlada.",note:"Ejecución real 16/11: mancuerna de 5 kg."}
              ]
            },
            {
              id:"k6-c3",label:"Bloque 03",title:"Fuerza: empuje y tracción",subtitle:"Cargas altas y controladas, con técnica estricta y dolor hasta 4/10.",
              exercises:[
                {n:"01",name:"Remo a 1 brazo con mancuerna (pesado)",dose:"4 × 8",how:"Trabajo unilateral con carga alta. Llevar el codo atrás sin perder el control de la escápula y mantener el tronco estable.",note:"Ejecución real 16/11: 17,5 kg."},
                {n:"02",name:"Jalón con banda o polea (dorsal)",dose:"4 × 8",how:"Usar más resistencia y hacer una tracción vertical controlada.",note:"Ejecución real 16/11: banda negra + banda amarilla."},
                {n:"03",name:"Landmine press en plano escapular",dose:"4 × 6–8",how:"Empujar en plano escapular. Todavía no hacer overhead estricto; progresar a press de pie cuando se tolere sin dolor.",note:"Ejecución real 16/11: arrodillado en el piso, con barra grande y disco de 5 kg."},
                {n:"04",name:"Press de pecho con mancuerna o banda",dose:"3 × 10",how:"Usar rango controlado: no bajar los codos más allá del plano del torso. El empuje con banda es la opción más amable.",note:"Ejecución real 16/11: acostado en banco con mancuerna de 7,5 kg."}
              ]
            },
            {
              id:"k6-c4",label:"Bloque 04",title:"Estabilidad escapular",subtitle:"Más demanda para sostener mejor la carga y controlar la escápula.",
              exercises:[
                {n:"01",name:"Shoulder taps en plancha",dose:"3 × 10 por lado",how:"Desde rodillas o pies, tocar el hombro opuesto alternando sin dejar que roten las caderas. Foco en serrato y control escapular.",note:"Ejecución real 16/11: misma variante que venías haciendo."},
                {n:"02",name:"Remo bajo con banda (low row)",dose:"3 × 12",how:"Banda anclada a la altura del pecho. Traccionar llevando los codos hacia la cadera y los omóplatos abajo y al centro.",note:"Ejecución real 16/11: banda negra, llevando los codos hacia la cadera."},
                {n:"03",name:"Alcances con banda (serratus reach)",dose:"3 × 12",how:"Con banda anclada y un brazo, alcanzar al frente llevando el hombro hacia adelante en protracción, sin encogerlo.",note:"Ejecución real 16/11: banda amarilla; gesto de alcanzar hacia adelante como intentando agarrar algo."},
                {n:"04",name:"Y-T-W en banco boca abajo",dose:"3 × 8 por posición",how:"Elevar los brazos formando una Y, una T y una W, activando trapecio medio e inferior con carga liviana.",note:"Ejecución real 16/11: acostado boca abajo en el banco."}
              ]
            },
            {
              id:"k6-c5",label:"Bloque 05",title:"Zona media y brazo",subtitle:"Core anti-rotación y trabajo de brazo para integrar fuerza y proteger el hombro.",
              exercises:[
                {n:"01",name:"Pallof press",dose:"3 × 10 por lado",how:"De frente a la polea o banda, llevar las manos al frente sin permitir que el tronco rote. Progresar con paso lateral.",note:"Ejecución real 16/11: banda negra."},
                {n:"02",name:"Press-out de banda a dos brazos",dose:"3 × 12",how:"Con la banda a la altura del pecho, empujar al frente y volver sin arquear la espalda. Trabajo de serrato y core anti-extensión.",note:"Ejecución real 16/11: metido dentro de una banda negra, empujar hacia adelante como un press de pecho."},
                {n:"03",name:"Curl martillo alternado con isométrico",dose:"3 × 8 por brazo",how:"Con agarre neutro, un brazo hace el curl mientras el otro sostiene un isométrico a 90°. Alternar.",note:"Ejecución real 16/11: 10 kg."},
                {n:"04",name:"Suitcase carry",dose:"3 × 20–30 m",how:"Caminar sosteniendo una mancuerna de un solo lado sin inclinar el tronco. Trabajo de anti-inclinación lateral y zona media.",note:"Ejecución real 16/11: pesa rusa de 4 kg; caminar dando un par de vueltas en círculo con el brazo elevado aproximadamente a 90°, llevando la pesa cerca y algo por encima de la altura de la cabeza. Esta variante real difiere de la descripción del PDF."}
              ]
            }
          ],
          rules:[
            "Dolor siempre por debajo de 4/10; por encima de 5/10 durante el ejercicio, frenar.",
            "Si el dolor aumenta al día siguiente, bajar la carga en la próxima sesión.",
            "Fuerza pesada controlada sí; fallo muscular y cargas máximas sin control técnico, no.",
            "Todavía no gesto de pádel, lanzamientos, saque, remate ni pliometría.",
            "Landmine press y empuje horizontal están habilitados; progresar a overhead sin dolor.",
            "Objetivo de fuerza: LSI 90%; re-test previsto entre semanas postoperatorias 16–18."
          ]
        },

        "7": {
          week: 7,
          routineNumber: "6_B",
          status: "historico",
          actualDate: "2026-11-16",
          startDate: "2026-11-16",
          dateLabel: "16/11/2026",
          postopLabel: "Postop ~13 semanas",
          title: "Rutina repartida · 4 bloques",
          intro: "Versión 6_B: conserva la base de la Rutina 6 de Wenchi pero redistribuye parte del trabajo hacia Terapia Ocupacional para reducir la fatiga del manguito y acortar la sesión de kinesio.",
          circuits: [
            {
              id:"k6b-c1",label:"Bloque 01",title:"Movilidad de rotación externa",subtitle:"Mantener el trabajo de movilidad antes de la fuerza.",
              exercises:[
                {n:"01",name:"Movilización en RE con bastón",dose:"3 × 30–45 s",how:"En 0°, 45° y 90° de abducción, llevar el hombro a rotación externa y sostener el rango final sin dolor."},
                {n:"02",name:"Estiramiento de cápsula anterior (marco)",dose:"3 × 30 s",how:"En el marco de la puerta, abrir el pecho suavemente para ganar rotación externa."},
                {n:"03",name:"Contracción–relajación en RE (PNF)",dose:"3 × 8–10 s",how:"En el rango final de RE, hacer una contracción isométrica submáxima 8–10 segundos, relajar y avanzar suavemente al nuevo rango.",note:"Pendiente confirmar con Wenchi la técnica exacta; no confundir con un simple isométrico de RE con banda."},
                {n:"04",name:"CARs de hombro · foco RE",dose:"2 × 5",how:"Hacer círculos completos y controlados con el hombro, enfatizando el arco de rotación externa."}
              ]
            },
            {
              id:"k6b-c2",label:"Bloque 02",title:"Fuerza de rotadores",subtitle:"Menos volumen concentrado para no agotar el manguito.",
              exercises:[
                {n:"01",name:"RE en abducción 60°",dose:"3 × 10",how:"Con banda, hacer RE a 60° de abducción y controlar la vuelta.",note:"Última ejecución real: banda roja."},
                {n:"02",name:"RI en abducción 60°",dose:"3 × 10",how:"En la misma posición, hacer RI y controlar especialmente la vuelta.",note:"Última ejecución real: banda roja."},
                {n:"03",name:"Full can con mancuerna",dose:"3 × 10",how:"Pulgar arriba en plano escapular, controlando todo el recorrido.",note:"Última ejecución real: 4 kg."}
              ]
            },
            {
              id:"k6b-c3",label:"Bloque 03",title:"Fuerza: empuje y tracción",subtitle:"Mantener concentrada acá la fuerza pesada.",
              exercises:[
                {n:"01",name:"Remo a 1 brazo con mancuerna (pesado)",dose:"4 × 8",how:"Llevar el codo atrás sin perder el control de la escápula y mantener el tronco estable.",note:"Última ejecución real: 17,5 kg."},
                {n:"02",name:"Jalón con banda o polea (dorsal)",dose:"4 × 8",how:"Tracción vertical controlada con resistencia alta.",note:"Última ejecución real: banda negra + banda amarilla."},
                {n:"03",name:"Landmine press en plano escapular",dose:"4 × 6–8",how:"Empujar en plano escapular con técnica estricta, sin convertirlo todavía en overhead estricto.",note:"Última ejecución real: arrodillado, barra grande + disco de 5 kg."},
                {n:"04",name:"Press de pecho con mancuerna",dose:"3 × 10",how:"Acostado en banco, rango controlado y sin bajar los codos más allá del plano del torso.",note:"Última ejecución real: 7,5 kg."}
              ]
            },
            {
              id:"k6b-c4",label:"Bloque 04",title:"Estabilidad + core + brazo",subtitle:"Cerrar la sesión con control, zona media y brazo.",
              exercises:[
                {n:"01",name:"Shoulder taps en plancha",dose:"3 × 10 por lado",how:"Tocar el hombro opuesto alternando sin dejar que roten las caderas.",note:"Mantener la variante real que venías usando."},
                {n:"02",name:"Pallof press",dose:"3 × 10 por lado",how:"Llevar las manos al frente sin permitir que el tronco rote.",note:"Última ejecución real: banda negra. Puede repetirse también en TO sin llevarlo al agotamiento."},
                {n:"03",name:"Curl martillo alternado con isométrico",dose:"3 × 8 por brazo",how:"Un brazo hace el curl mientras el otro sostiene a 90°. Alternar.",note:"Última ejecución real: 10 kg."},
                {n:"04",name:"Carry con pesa rusa · variante real",dose:"3 × 20–30 m",how:"Caminar dando vueltas controladas con la pesa de un solo lado, manteniendo el tronco estable.",note:"Última ejecución real: pesa rusa de 4 kg, brazo elevado aproximadamente a 90° y pesa cerca/algo por encima de la cabeza."}
              ]
            }
          ],
          rules:[
            "Rutina 6 original de Wenchi queda conservada en el historial.",
            "La RE acostado, low row, serratus reach, Y-T-W y press-out se reparten hacia TO para reducir la duración y la fatiga de esta sesión.",
            "Dolor siempre por debajo de 4/10; por encima de 5/10 durante el ejercicio, frenar.",
            "Si el dolor aumenta al día siguiente, bajar la carga en la próxima sesión.",
            "Todavía no gesto de pádel, lanzamientos, saque, remate ni pliometría.",
            "Objetivo de fuerza: LSI 90%; re-test previsto entre semanas postoperatorias 16–18."
          ]
        },

        "8": {
          week: 8,
          routineNumber: 7,
          status: "historico",
          actualDate: "2026-12-07",
          pdfDate: "2026-12-04",
          startDate: "2026-12-07",
          dateLabel: "07/12/2026",
          postopLabel: "Postop ~15–16 semanas",
          title: "Fuerza + pliometría · original Wenchi",
          intro: "Rutina original del plan de Wenchi fechado 04/12/2026. Se conserva completa como referencia antes de redistribuir parte del trabajo hacia Terapia Ocupacional.",
          circuits:[
            {
              id:"k7-c1",label:"Bloque 01",title:"Movilidad y activación",subtitle:"Entrada en calor antes de la pliometría y la fuerza.",
              exercises:[
                {n:"01",name:"CARs / círculos amplios del hombro",dose:"2 × 5 por sentido · ambos brazos",how:"Círculos lentos, lo más grandes posible sin dolor."},
                {n:"02",name:"Rotación externa con bastón, acostado",dose:"2 × 10",how:"El brazo sano guía el movimiento. Pausa de 3 segundos al final del recorrido."},
                {n:"03",name:"Elevación en pared con estiramiento",dose:"3 × 30 s",how:"Deslizar los brazos por la pared hasta sentir una tensión suave, sin dolor."},
                {n:"04",name:"Plus de serrato en cuadrupedia",dose:"2 × 12",how:"Empujar el piso y separar los omóplatos sin doblar los codos."}
              ]
            },
            {
              id:"k7-c2",label:"Bloque 02",title:"Pliometría suave",subtitle:"Rebotes livianos, pocos contactos y buena calidad. Siempre debajo de la altura del hombro.",
              exercises:[
                {n:"01",name:"Rebote de pelota liviana en pared · dos manos",dose:"3 × 8",how:"Pelota de 1–2 kg a la altura del pecho. Recibir y devolver rápido. Descansar 60–90 segundos entre series."},
                {n:"02",name:"Rebote en pared a una mano",dose:"3 × 6 por lado",how:"Empezar por el lado sano y seguir con el operado. Pelota de 0,5–1 kg, con el codo por debajo del hombro."},
                {n:"03",name:"Empuje explosivo en pared",dose:"3 × 8",how:"Hacer una flexión contra la pared, empujar rápido hasta despegar las manos y amortiguar al volver. Ambos brazos juntos."},
                {n:"04",name:"Lanzamiento lateral desde la cadera",dose:"3 × 6 por lado",how:"De costado a la pared, generar el impulso desde piernas y tronco. Sumarlo cuando los anteriores salen sin dolor."}
              ]
            },
            {
              id:"k7-c3",label:"Bloque 03",title:"Fuerza de rotadores",subtitle:"Bajada lenta de 3 segundos y dolor hasta 4/10.",
              exercises:[
                {n:"01",name:"Rotación externa con banda · codo pegado",dose:"4 × 10 por lado",how:"Codo apoyado sobre una toalla enrollada. Subir en 1 segundo y bajar en 3."},
                {n:"02",name:"Rotación externa acostado de lado con mancuerna",dose:"3 × 12 por lado",how:"Subir en 2 segundos y bajar en 3. Aumentar peso solo si todas las repeticiones salen sin dolor."},
                {n:"03",name:"Rotación interna con banda · codo pegado",dose:"4 × 10 por lado",how:"Subir en 1 segundo y bajar en 3. Es la rotación que más fuerza tiene que ganar todavía."},
                {n:"04",name:"Rotación externa con banda · brazo a 45°",dose:"3 × 8 por lado",how:"Brazo separado 45° del cuerpo en el plano escapular. Hacerla solo si la RE con codo pegado sale sin dolor."}
              ]
            },
            {
              id:"k7-c4",label:"Bloque 04",title:"Empuje y tracción",subtitle:"Cargas más pesadas y controladas, con rango que se amplía de a poco.",
              exercises:[
                {n:"01",name:"Press de pecho con mancuernas",dose:"4 × 6–8",how:"Ambos brazos a la vez. Bajar en 3 segundos hasta que el codo llegue a la altura del torso, sin pasarse."},
                {n:"02",name:"Remo con mancuerna apoyado en banco",dose:"4 × 8 por lado",how:"Espalda firme y codo hacia la cadera. Pausa de 1 segundo arriba y bajada de 3."},
                {n:"03",name:"Pullover controlado",dose:"3 × 8–10",how:"Peso liviano y rango cómodo que se amplía de a poco. Bajada de 3 segundos."},
                {n:"04",name:"Remo bajo con banda",dose:"3 × 12",how:"Banda a la altura de la cintura. Juntar los omóplatos sin encoger los hombros y volver lento."}
              ]
            },
            {
              id:"k7-c5",label:"Bloque 05",title:"Escápula, brazo y tronco",subtitle:"Estabilidad del omóplato, bíceps y tronco con ambos lados.",
              exercises:[
                {n:"01",name:"Alcance de serrato con banda anclada",dose:"3 × 10 por lado",how:"Estirar el brazo hacia adelante separando el omóplato de la espalda, sin elevar el hombro."},
                {n:"02",name:"Curl martillo con pausa",dose:"3 × 8",how:"Subir hasta 90° de codo, mantener 5 segundos y bajar en 3. Ambos brazos."},
                {n:"03",name:"Caminata con carga a una mano · maleta",dose:"3 × 20 m por lado",how:"Mancuerna o kettlebell pesado de un solo lado. Caminar derecho, sin inclinar el tronco ni subir el hombro."},
                {n:"04",name:"Pallof press",dose:"3 × 10 por lado",how:"Banda a la altura del pecho. Extender los brazos al frente sin dejar que el tronco gire. Pausa de 2 segundos."}
              ]
            }
          ],
          rules:[
            "Rutina original de Wenchi; se conserva completa como referencia.",
            "Pliometría siempre antes de la fuerza, con pocos contactos y buena calidad.",
            "Evitar gesto de pádel por encima de la cabeza, pelotas pesadas y lanzamientos overhead.",
            "Pullover con peso liviano y rango cómodo.",
            "Dolor siempre por debajo de 4/10; por encima de 5/10 durante el ejercicio, frenar."
          ]
        },

        "9": {
          week: 9,
          routineNumber: "7_B",
          status: "vigente",
          actualDate: "2026-12-07",
          startDate: "2026-12-07",
          pdfDate: "2026-12-04",
          dateLabel: "07/12/2026",
          postopLabel: "Postop ~15–16 semanas",
          title: "Fuerza + pliometría · distribuida",
          intro: "Versión 7_B: conserva la pliometría y la fuerza principal del plan nuevo, pero redistribuye ejercicios técnicos hacia TO para que la sesión sea realizable sin perder calidad.",
          circuits:[
            {
              id:"k7b-c1",label:"Bloque 01",title:"Movilidad + activación",subtitle:"Entrada en calor antes de la pliometría.",
              exercises:[
                {n:"01",name:"CARs / círculos amplios de hombro",dose:"2 × 5 por sentido",how:"Círculos lentos y amplios con ambos brazos, usando el mayor rango cómodo sin dolor."},
                {n:"02",name:"Rotación externa con bastón",dose:"2 × 10",how:"Parado, usar el brazo sano para guiar suavemente la rotación externa y hacer una pausa breve al final del recorrido.",note:"Ejecución real indicada el 07/12: parado. El PDF original dice acostado."},
                {n:"03",name:"Elevación en pared + estiramiento",dose:"3 × 30 s",how:"Deslizar los brazos por la pared hasta sentir una tensión suave, sin dolor. Es la progresión del trabajo que antes hacías en marco de puerta."},
                {n:"04",name:"Plus de serrato en cuadrupedia",dose:"2 × 12",how:"Empujar el piso y separar los omóplatos sin doblar los codos."}
              ]
            },
            {
              id:"k7b-c2",label:"Bloque 02",title:"Pliometría suave",subtitle:"Bloque completo del plan nuevo. Hacerlo antes de la fuerza.",
              exercises:[
                {n:"01",name:"Rebote de pelota liviana en pared · dos manos",dose:"3 × 8",how:"Pelota de 1–2 kg a la altura del pecho. Recibir y devolver rápido. Descanso de 60–90 segundos."},
                {n:"02",name:"Rebote en pared a una mano",dose:"3 × 6 por lado",how:"Pelota de 0,5–1 kg, codo por debajo del hombro. Empezar por el lado sano y seguir con el operado."},
                {n:"03",name:"Empuje explosivo en pared",dose:"3 × 8",how:"Empujar rápido hasta despegar las manos de la pared y amortiguar al volver."},
                {n:"04",name:"Lanzamiento lateral desde la cadera",dose:"3 × 6 por lado",how:"De costado a la pared, generar el impulso desde piernas y tronco, siempre por debajo de la altura del hombro."}
              ]
            },
            {
              id:"k7b-c3",label:"Bloque 03",title:"Rotadores",subtitle:"Trabajo específico antes del bloque pesado.",
              exercises:[
                {n:"01",name:"Rotación externa + interna con codo pegado",dose:"4 × 10 de cada una",how:"Con el codo apoyado sobre una toalla, hacer primero una dirección y luego la otra. Subir controlado y volver en 3 segundos.",note:"Se agrupan RE + RI como una sola estación para simplificar la sesión."},
                {n:"02",name:"Rotación externa con banda · brazo a 45°",dose:"3 × 8 por lado",how:"Brazo separado 45° del cuerpo, en plano escapular. Hacerla solo si la rotación con codo pegado sale sin dolor."}
              ]
            },
            {
              id:"k7b-c4",label:"Bloque 04",title:"Fuerza en banco",subtitle:"Los cuatro ejercicios juntos para resolver el bloque en la misma estación.",
              exercises:[
                {n:"01",name:"Press de pecho con mancuernas",dose:"4 × 6–8",how:"Ambos brazos a la vez. Bajar en 3 segundos hasta la altura del torso y subir con control."},
                {n:"02",name:"Remo con mancuerna apoyado en banco",dose:"4 × 8 por lado",how:"Espalda firme, codo hacia la cadera, pausa de 1 segundo arriba y bajada lenta."},
                {n:"03",name:"Pullover controlado",dose:"3 × 8–10",how:"Peso liviano y rango cómodo que se amplía de a poco. Bajar en 3 segundos."},
                {n:"04",name:"Curl martillo con pausa",dose:"3 × 8",how:"Subir hasta 90° de codo, mantener 5 segundos y bajar en 3. Ambos brazos."}
              ]
            },
            {
              id:"k7b-c5",label:"Bloque 05",title:"Core + estabilidad",subtitle:"Cierre corto de la sesión.",
              exercises:[
                {n:"01",name:"Caminata con carga a una mano · maleta",dose:"3 × 20 m por lado",how:"Caminar derecho con una carga pesada de un solo lado, sin inclinar el tronco ni subir el hombro."},
                {n:"02",name:"Pallof press",dose:"3 × 10 por lado",how:"Extender los brazos al frente sin dejar que el tronco rote. Pausa de 2 segundos y volver."}
              ]
            }
          ],
          rules:[
            "La Rutina 7 original de Wenchi queda guardada en el historial.",
            "RE acostado, low row y serratus reach se hacen en TO para repartir la carga semanal.",
            "Pliometría siempre antes de la fuerza y por debajo de la altura del hombro.",
            "Pullover liviano y con rango cómodo; no buscar rango completo ni peso alto de entrada.",
            "Dolor siempre por debajo de 4/10; si aumenta al día siguiente, bajar la carga en la próxima sesión.",
            "Todavía evitar remate, saque y lanzamientos por encima del hombro."
          ]
        }
      }
    }
  }
};

// Actualización de rutinas · 29/12/2026. Se mantienen todas las entradas y sus claves históricas.
{
  const { kine, to } = window.REHAB_DATA.modes;
  kine.weeks["9"].status = "historico";
  to.weeks["12"].status = "historico";
  kine.weeks["10"] = {
  "week": 10,
  "routineNumber": "8_A",
  "status": "vigente",
  "actualDate": "2026-12-29",
  "startDate": "2026-12-29",
  "dateLabel": "29/12/2026",
  "postopLabel": "Postop ~19–20 semanas",
  "title": "Empuje y tracción",
  "intro": "Sesión A basada en el plan del 22/12. Incluye el curl martillo como complemento pendiente de validación.",
  "circuits": [
    {
      "id": "k8a-c1",
      "label": "Bloque 01",
      "title": "Activación y pliometría",
      "subtitle": "Común a A y B.",
      "exercises": [
        {
          "n": "01",
          "name": "CARs / círculos amplios de hombro",
          "dose": "2 × 5 por sentido, ambos brazos",
          "how": "Círculos lentos, amplios dentro del rango cómodo, sin dolor."
        },
        {
          "n": "02",
          "name": "Rebote de pelota en pared a una mano",
          "dose": "3 × 6 por lado",
          "how": "Pelota de 0,5–1 kg y codo por debajo del hombro. Descansar 60–90 segundos entre series."
        },
        {
          "n": "03",
          "name": "Lanzamiento lateral desde la cadera",
          "dose": "3 × 8 por lado",
          "how": "De costado a la pared, generar el impulso desde piernas y tronco, con pelota liviana."
        },
        {
          "n": "04",
          "name": "Gestos de pádel · volea, revés y globo de revés",
          "dose": "2 × 10 en seco + 3 × 8 con banda liviana",
          "how": "Primero gesto con paleta en seco, después banda liviana. Frenar el retorno de la banda. Todo por debajo del hombro."
        }
      ]
    },
    {
      "id": "k8a-c2",
      "label": "Bloque 02",
      "title": "Fuerza de rotadores",
      "subtitle": "Común a A y B.",
      "exercises": [
        {
          "n": "01",
          "name": "Rotación interna con banda · codo pegado",
          "dose": "3 × 10 por lado",
          "how": "Subir en 1 segundo y volver en 3 segundos. Mantener el codo al costado."
        },
        {
          "n": "02",
          "name": "Rotación externa a 90° con banda",
          "dose": "3 × 8 por lado",
          "how": "Hombro y codo a 90°, con banda liviana. Subir en 1 segundo y volver en 4–5 segundos, con rango progresivo.",
          "note": "Requiere el visto bueno del Dr. Pazos según el plan original."
        },
        {
          "n": "03",
          "name": "Elevación en plano escapular con mancuerna",
          "dose": "3 × 10",
          "how": "Brazos unos 30° hacia adelante, palmas hacia adentro. Elevar hasta el hombro y bajar en 3 segundos."
        },
        {
          "n": "04",
          "name": "Rotación interna con banda · brazo a 45°",
          "dose": "3 × 8 por lado",
          "how": "Brazo separado 45° en el plano escapular. Solo si la RI con codo pegado sale sin dolor."
        }
      ]
    },
    {
      "id": "k8a-c3",
      "label": "Bloque 03",
      "title": "Fuerza en banco",
      "subtitle": "Fuerza progresiva y controlada.",
      "exercises": [
        {
          "n": "01",
          "name": "Press de pecho alternado con mancuernas",
          "dose": "4 × 6–8 por lado",
          "how": "Empezar con las dos mancuernas arriba. Bajar una en 3 segundos mientras la otra queda arriba. Alternar. Menos peso que el press bilateral."
        },
        {
          "n": "02",
          "name": "Press inclinado alternado con mancuernas",
          "dose": "3 × 8 por lado",
          "how": "Banco a 30°, no más. Bajar una mancuerna en 3 segundos mientras la otra queda arriba."
        },
        {
          "n": "03",
          "name": "Remo con mancuerna apoyado en banco",
          "dose": "4 × 8 por lado",
          "how": "Espalda firme, codo hacia la cadera. Pausa de 1 segundo arriba y bajada de 3."
        },
        {
          "n": "04",
          "name": "Pullover controlado",
          "dose": "3 × 8–10",
          "how": "Peso liviano, rango cómodo y bajada de 3 segundos. No buscar rango completo ni peso alto.",
          "note": "Requiere el visto bueno del Dr. Pazos según el plan original."
        },
        {
          "n": "05",
          "name": "Curl martillo con pausa",
          "dose": "3 × 8 · si se valida",
          "how": "Subir hasta 90° de codo, sostener 5 segundos y bajar en 3. Mantener técnica y peso controlado.",
          "note": "Recuperado de la rutina anterior. Incorporación acordada como propuesta, pendiente de confirmación de Wenchi; no aumentar la carga."
        }
      ]
    }
  ],
  "rules": [
    "Alternar A y B en cada sesión de kinesio: lunes, miércoles y viernes. Ciclo A–B–A / B–A–B.",
    "Pliometría y rotadores en ambas sesiones. Gestos por debajo del hombro; sin bandeja, víbora, remate ni saque hasta nuevo aviso.",
    "Trabajar por debajo de 4/10. Frenar ante dolor mayor a 4/10, pinchazo o chasquido. Si aumenta el dolor al día siguiente, reducir la carga.",
    "Rotación externa a 90°, pullover y landmine requieren visto bueno de Pazos. Progresar un solo parámetro por semana."
  ],
  "pdfDate": "2026-12-22"
};
  kine.weeks["11"] = {
  "week": 11,
  "routineNumber": "8_B",
  "status": "vigente",
  "actualDate": "2026-12-29",
  "startDate": "2026-12-29",
  "dateLabel": "29/12/2026",
  "postopLabel": "Postop ~19–20 semanas",
  "title": "Escápula, brazo y tronco",
  "intro": "Sesión B del plan del 22/12. Alternar con A, manteniendo los bloques comunes.",
  "circuits": [
    {
      "id": "k8b-c1",
      "label": "Bloque 01",
      "title": "Activación y pliometría",
      "subtitle": "Común a A y B.",
      "exercises": [
        {
          "n": "01",
          "name": "CARs / círculos amplios de hombro",
          "dose": "2 × 5 por sentido, ambos brazos",
          "how": "Círculos lentos, amplios dentro del rango cómodo, sin dolor."
        },
        {
          "n": "02",
          "name": "Rebote de pelota en pared a una mano",
          "dose": "3 × 6 por lado",
          "how": "Pelota de 0,5–1 kg y codo por debajo del hombro. Descansar 60–90 segundos entre series."
        },
        {
          "n": "03",
          "name": "Lanzamiento lateral desde la cadera",
          "dose": "3 × 8 por lado",
          "how": "De costado a la pared, generar el impulso desde piernas y tronco, con pelota liviana."
        },
        {
          "n": "04",
          "name": "Gestos de pádel · volea, revés y globo de revés",
          "dose": "2 × 10 en seco + 3 × 8 con banda liviana",
          "how": "Primero gesto con paleta en seco, después banda liviana. Frenar el retorno de la banda. Todo por debajo del hombro."
        }
      ]
    },
    {
      "id": "k8b-c2",
      "label": "Bloque 02",
      "title": "Fuerza de rotadores",
      "subtitle": "Común a A y B.",
      "exercises": [
        {
          "n": "01",
          "name": "Rotación interna con banda · codo pegado",
          "dose": "3 × 10 por lado",
          "how": "Subir en 1 segundo y volver en 3 segundos. Mantener el codo al costado."
        },
        {
          "n": "02",
          "name": "Rotación externa a 90° con banda",
          "dose": "3 × 8 por lado",
          "how": "Hombro y codo a 90°, con banda liviana. Subir en 1 segundo y volver en 4–5 segundos, con rango progresivo.",
          "note": "Requiere el visto bueno del Dr. Pazos según el plan original."
        },
        {
          "n": "03",
          "name": "Elevación en plano escapular con mancuerna",
          "dose": "3 × 10",
          "how": "Brazos unos 30° hacia adelante, palmas hacia adentro. Elevar hasta el hombro y bajar en 3 segundos."
        },
        {
          "n": "04",
          "name": "Rotación interna con banda · brazo a 45°",
          "dose": "3 × 8 por lado",
          "how": "Brazo separado 45° en el plano escapular. Solo si la RI con codo pegado sale sin dolor."
        }
      ]
    },
    {
      "id": "k8b-c3",
      "label": "Bloque 03",
      "title": "Escápula y tronco",
      "subtitle": "Alcance, empuje, rotación y estabilidad.",
      "exercises": [
        {
          "n": "01",
          "name": "Serratus reach / alcance de serrato con banda",
          "dose": "3 × 10 por lado",
          "how": "Con banda anclada, alcanzar hacia adelante separando el omóplato de la espalda sin elevar el hombro."
        },
        {
          "n": "02",
          "name": "Press landmine unilateral",
          "dose": "3 × 8 por lado",
          "how": "Barra anclada en el piso. Empujar arriba y adelante sin bloquear arriba. Bajar en 3 segundos.",
          "note": "Requiere el visto bueno del Dr. Pazos según el plan original."
        },
        {
          "n": "03",
          "name": "Leñador ascendente y descendente con banda",
          "dose": "3 × 10 por lado",
          "how": "Diagonales entre cadera y hombro contrario, con brazos casi estirados. Impulso desde tronco y piernas; no pasar la altura del hombro."
        },
        {
          "n": "04",
          "name": "Suitcase carry · caminata con carga",
          "dose": "3 × 20 m por lado",
          "how": "Caminar con carga de un solo lado, tronco recto, sin inclinarse ni elevar el hombro."
        }
      ]
    },
    {
      "id": "k8b-c4",
      "label": "Bloque 04",
      "title": "Antebrazo y muñeca",
      "subtitle": "Control del brazo y la muñeca.",
      "exercises": [
        {
          "n": "01",
          "name": "Supinación y pronación con banda",
          "dose": "3 × 10 por lado",
          "how": "Antebrazo apoyado. Girar la palma hacia arriba y hacia abajo venciendo la banda. Volver en 4 segundos; codo y muñeca controlados."
        },
        {
          "n": "02",
          "name": "Extensores y flexores de muñeca con mancuerna",
          "dose": "3 × 12 por lado",
          "how": "Antebrazo apoyado, muñeca libre. Primero palma hacia abajo y luego hacia arriba. Subir en 1 segundo y bajar en 4. Peso liviano."
        }
      ]
    }
  ],
  "rules": [
    "Alternar A y B en cada sesión de kinesio: lunes, miércoles y viernes. Ciclo A–B–A / B–A–B.",
    "Pliometría y rotadores en ambas sesiones. Gestos por debajo del hombro; sin bandeja, víbora, remate ni saque hasta nuevo aviso.",
    "Trabajar por debajo de 4/10. Frenar ante dolor mayor a 4/10, pinchazo o chasquido. Si aumenta el dolor al día siguiente, reducir la carga.",
    "Rotación externa a 90°, pullover y landmine requieren visto bueno de Pazos. Progresar un solo parámetro por semana."
  ],
  "pdfDate": "2026-12-22"
};
  to.weeks["13"] = {
  "week": 13,
  "routineNumber": 4,
  "status": "vigente",
  "actualDate": "2026-12-29",
  "startDate": "2027-01-05",
  "dateLabel": "29/12/2026",
  "postopLabel": "Postop ~19–20 semanas",
  "title": "Movilidad + control + core",
  "intro": "Propuesta acordada para TO una vez por semana (martes) desde el 05/01/2027. Prioridad a movilidad y control; validar los cambios con la terapista.",
  "circuits": [
    {
      "id": "to4-c1",
      "label": "Bloque 01",
      "title": "Movilidad articular",
      "subtitle": "Recuperar amplitud progresiva, sin forzar.",
      "exercises": [
        {
          "n": "01",
          "name": "Rotación externa con bastón · tres variantes",
          "dose": "2–3 × 10, según pauta de TO",
          "how": "Parado, usar el brazo sano para guiar la rotación externa. Retomar las tres posiciones ya indicadas (45°, 60° y 90°) solo en rango cómodo."
        },
        {
          "n": "02",
          "name": "Mano detrás de la espalda · rascar cintura",
          "dose": "2–3 × 10",
          "how": "Llevar la mano hacia la zona baja de la cintura buscando recorrido progresivo, sin dolor."
        },
        {
          "n": "03",
          "name": "Rotación bilateral a 90° · tipo saludo",
          "dose": "2–3 × 10",
          "how": "Codos a la altura del hombro y flexionados. Girar los antebrazos con control, sin resistencia."
        },
        {
          "n": "04",
          "name": "CARs de hombro",
          "dose": "2 × 5 por sentido",
          "how": "Círculos lentos con ambos hombros, sin compensar con el tronco."
        }
      ]
    },
    {
      "id": "to4-c2",
      "label": "Bloque 02",
      "title": "Amplitud y control",
      "subtitle": "Movilidad activa, torácica y escapular.",
      "exercises": [
        {
          "n": "01",
          "name": "Elevación en pared y estiramiento",
          "dose": "3 × 30 s",
          "how": "Deslizar los brazos por la pared hasta una tensión suave y cómoda, sin dolor."
        },
        {
          "n": "02",
          "name": "Pelota contra la pared · movilidad/control",
          "dose": "8–10 repeticiones",
          "how": "Mover la pelota sobre la pared con recorrido controlado, buscando amplitud sin cargar de más."
        },
        {
          "n": "03",
          "name": "Rotación torácica",
          "dose": "8–10 por lado",
          "how": "Rotar suavemente el tronco hacia ambos lados, con los brazos en una posición cómoda."
        },
        {
          "n": "04",
          "name": "Y-T-W acostado en banco",
          "dose": "3 × 8 por posición",
          "how": "Boca abajo, formar Y, T y W con control y carga liviana."
        }
      ]
    },
    {
      "id": "to4-c3",
      "label": "Bloque 03",
      "title": "Fuerza técnica y core",
      "subtitle": "Calidad de movimiento antes que fatiga.",
      "exercises": [
        {
          "n": "01",
          "name": "Rotación externa acostado de costado",
          "dose": "3 × 12",
          "how": "Codo pegado al cuerpo; abrir el antebrazo y controlar el retorno. Usar el peso previamente tolerado, sin aumentarlo."
        },
        {
          "n": "02",
          "name": "Plus de serrato en cuadrupedia",
          "dose": "2 × 12",
          "how": "Empujar suavemente el piso y separar los omóplatos sin doblar los codos."
        },
        {
          "n": "03",
          "name": "Press-out con banda",
          "dose": "3 × 12",
          "how": "Con banda rodeando el tronco a la altura del pecho, empujar al frente y volver con control sin arquear la espalda."
        },
        {
          "n": "04",
          "name": "Pallof press",
          "dose": "3 × 10 por lado",
          "how": "Extender brazos al frente con la banda sin permitir que el tronco rote. Pausa breve y volver."
        }
      ]
    }
  ],
  "rules": [
    "TO los martes desde el 05/01/2027.",
    "Prioridad: movilidad y control, sin acumular fatiga antes de la próxima kinesio.",
    "Mantener cargas ya toleradas; validar cambios y dosis con la terapista.",
    "Dolor por debajo de 4/10. Si aparece dolor al día siguiente, reducir la carga de la próxima sesión."
  ]
};
  kine.currentWeek = 10;
  kine.currentWeeks = [10, 11];
  to.currentWeek = 13;
  kine.summary = "Alternar A y B · lunes, miércoles y viernes. A–B–A / B–A–B.";
  to.summary = "Martes · movilidad, amplitud, control escapular y core (desde el 05/01).";
}
