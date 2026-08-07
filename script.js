/* CATÁLOGO EDITABLE
   Cada producto puede modificarse aquí: nombre, precio, categoría, URL, imagen y ficha técnica.
   Las imágenes usan una captura remota de la página oficial como respaldo. Para alojarlas en tu
   proyecto, guarda cada foto dentro de assets/productos/ y cambia el campo image.
*/
const PRODUCTS = [
  {
    "id": 1,
    "name": "22 AMINOÁCIDOS 60 cap",
    "price": 329,
    "category": "Aminoácidos",
    "slug": "22-aminoacidos-60-cap",
    "image": "./22-aminoacidos-60-cap.jpg",
    "sheet": {
      "sku": "22AMI",
      "intro": "Mezcla de aminoácidos que forman parte de las proteínas y participan en funciones estructurales y metabólicas del organismo.",
      "description": [],
      "functions": [
        "Aporta distintos aminoácidos usados en la síntesis de proteínas.",
        "Incluye aminoácidos relacionados con tejido muscular, sistema nervioso, transporte y reparación de tejidos.",
        "Puede complementar la alimentación cuando se requiere un aporte adicional de aminoácidos."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 2,
    "name": "ÁCIDO ALFA LIPOICO 60 cap",
    "price": 329,
    "category": "Vitaminas",
    "slug": "acido-alfa-lipoico-60-cap",
    "image": "./acido-alfa-lipoico-60-cap.jpg",
    "sheet": {
      "sku": "ACIALFLIP",
      "intro": "El ácido alfa lipoico destaca por su capacidad antioxidante y participa en el metabolismo de la energía; también se utiliza como suplemento en nutrición deportiva.",
      "description": [],
      "functions": [
        "Ayuda a neutralizar radicales libres.",
        "Participa en procesos de producción de energía.",
        "Puede brindar apoyo al metabolismo energético, al hígado, al sistema nervioso y al sistema cardiovascular."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 3,
    "name": "ÁCIDO FÓLICO 100 tab",
    "price": 299,
    "category": "Vitaminas",
    "slug": "acido-folico-100-tab",
    "image": "./acido-folico-100-tab.jpg",
    "sheet": {
      "sku": "ACIFOL",
      "intro": "Vitamina hidrosoluble del complejo B relacionada con la formación de células sanguíneas y con procesos de división celular.",
      "description": [],
      "functions": [
        "Participa junto con la vitamina B12 en la formación de glóbulos rojos.",
        "Interviene en la formación de neurotransmisores.",
        "Favorece la digestión y la actividad hepática; durante el embarazo participa en procesos relacionados con el desarrollo del bebé."
      ],
      "deficiency": [
        "Anemia megaloblástica.",
        "Irritabilidad, insomnio, debilidad y fatiga.",
        "Alteraciones digestivas."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 4,
    "name": "ÁCIDO PANTOTÉNICO 60 tab",
    "price": 330,
    "category": "Vitaminas",
    "slug": "acido-pantotenico-60-tab",
    "image": "./acido-pantotenico-60-tab.jpg",
    "sheet": {
      "sku": "ACIPAN",
      "intro": "Nutriente del complejo B relacionado con la asimilación de carbohidratos, proteínas y grasas y con la obtención de energía celular.",
      "description": [],
      "functions": [
        "Participa en el metabolismo celular.",
        "Contribuye al funcionamiento del sistema nervioso y de las glándulas suprarrenales.",
        "Interviene en la síntesis de ácidos grasos y en procesos de reparación de tejidos."
      ],
      "deficiency": [
        "Debilidad, cansancio y apatía.",
        "Alteraciones digestivas, de piel, conducta y sueño.",
        "Ardor o dolor de pies."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 5,
    "name": "ARGININA + ORNITINA 60 cap",
    "price": 282,
    "category": "Vitaminas",
    "slug": "arginina-ornitina-60-cap",
    "image": "./arginina-ornitina-60-cap.jpg",
    "sheet": {
      "sku": "ARGORN",
      "intro": "Combinación de aminoácidos relacionados con el ciclo de la urea, el metabolismo del nitrógeno y la síntesis de creatina.",
      "description": [],
      "functions": [
        "Estimulan la secreción de la hormona del crecimiento y participan en la síntesis proteica.",
        "Participan en el ciclo de la urea y en la eliminación de amoniaco.",
        "Se asocian con circulación, recuperación de tejidos y metabolismo corporal."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 6,
    "name": "ARGININA 30 cap.",
    "price": 282,
    "category": "Aminoácidos",
    "slug": "arginina-30-cap",
    "image": "./arginina-30-cap.jpg",
    "sheet": {
      "sku": "ARG",
      "intro": "Aminoácido semi-esencial que el organismo utiliza para producir óxido nítrico y participar en distintos procesos metabólicos.",
      "description": [],
      "functions": [
        "Apoya la producción de óxido nítrico y el flujo sanguíneo.",
        "Participa en la respuesta inmunitaria y en la cicatrización.",
        "Se relaciona con el ciclo de la urea y con la liberación de hormona del crecimiento."
      ],
      "deficiency": [
        "Entre los posibles signos asociados con su deficiencia se mencionan caída del cabello, estreñimiento e hígado graso."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 7,
    "name": "B-CAROTENO 25 g",
    "price": 295,
    "category": "Vitaminas",
    "slug": "b-caroteno-25-g",
    "image": "./b-caroteno-25-g.jpg",
    "sheet": {
      "sku": "BET",
      "intro": "Provitamina A con actividad antioxidante, relacionada con la protección celular, la piel y la función inmunitaria.",
      "description": [],
      "functions": [
        "Ayuda a neutralizar radicales libres.",
        "El organismo puede convertir parte del betacaroteno en vitamina A.",
        "Contribuye a proteger la piel y participa en la respuesta inmunitaria."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 8,
    "name": "BIOFLAVONOIDES 90 tab",
    "price": 334,
    "category": "Vitaminas",
    "slug": "bioflavonoides-90-tab",
    "image": "./bioflavonoides-90-tab.jpg",
    "sheet": {
      "sku": "BIOFLA",
      "intro": "Complejo de bioflavonoides cítricos, rutina y hesperidina, soluble en agua y relacionado con la vitamina C.",
      "description": [],
      "functions": [
        "Ayuda a proteger la vitamina C de la oxidación.",
        "Contribuye a fortalecer las paredes capilares.",
        "Puede aumentar la resistencia frente a infecciones y actuar como antiinflamatorio."
      ],
      "deficiency": [
        "Mayor facilidad para sangrado y hematomas.",
        "Mayor probabilidad de infecciones."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 9,
    "name": "Cinnamon- Bioflavonoids",
    "price": 299,
    "category": "Sin categoría",
    "slug": "cinnamon-bioflavonoids",
    "image": "./cinnamon-bioflavonoids.jpg",
    "sheet": {
      "sku": "Consultar etiqueta",
      "intro": "Fórmula basada en canela que la página presenta como complemento para el control metabólico dentro de un plan de alimentación.",
      "description": [],
      "functions": [
        "Puede brindar un apoyo moderado en la disminución de la glucosa sérica.",
        "También relaciona su efecto con colesterol y triglicéridos cuando mejora el control glucémico.",
        "Debe usarse como complemento, no como sustituto del tratamiento médico."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 10,
    "name": "CISTEÍNA 40 g",
    "price": 282,
    "category": "Aminoácidos",
    "slug": "cisteina-40-g",
    "image": "./cisteina-40-g.jpg",
    "sheet": {
      "sku": "CIS",
      "intro": "Aminoácido azufrado con acción antioxidante, relacionado con la estructura de proteínas y la función inmunitaria.",
      "description": [],
      "functions": [
        "Participa en procesos antioxidantes y de desintoxicación.",
        "Puede actuar como protector hepático y favorecer la eliminación de metales pesados.",
        "Puede actuar como mucolítico y apoyar la estructura de proteínas."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 11,
    "name": "COLÁGENO HIDROLIZADO 60 cap",
    "price": 329,
    "category": "Proteína",
    "slug": "colageno-hidrolizado-60-cap",
    "image": "./colageno-hidrolizado-60-cap.jpg",
    "sheet": {
      "sku": "COLHID",
      "intro": "Proteína hidrolizada de fácil digestión con aminoácidos como glicina y prolina, relacionados con tejidos conectivos.",
      "description": [],
      "functions": [
        "Aporta aminoácidos utilizados en huesos, cartílagos, ligamentos y tendones.",
        "Puede apoyar la piel, las uñas y el cabello.",
        "Puede complementar la alimentación en rutinas de cuidado osteoarticular."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 12,
    "name": "COLINA 60 tab",
    "price": 329,
    "category": "Vitaminas",
    "slug": "colina-60-tab",
    "image": "./colina-60-tab.jpg",
    "sheet": {
      "sku": "VITCOL",
      "intro": "La colina o vitamina B4 es un nutriente lipotrópico que participa en el uso de grasas y en funciones del sistema nervioso central.",
      "description": [],
      "functions": [
        "Participa en la formación de membranas celulares.",
        "Interviene en el metabolismo y transporte de grasas.",
        "Es precursora de acetilcolina, neurotransmisor relacionado con memoria y función muscular."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 13,
    "name": "COMPLEJO VITAMINA B100 60 cap",
    "price": 410,
    "category": "Vitaminas",
    "slug": "complejo-vitamina-b100-60-cap",
    "image": "./complejo-vitamina-b100-60-cap.jpg",
    "sheet": {
      "sku": "VITB100",
      "intro": "Fórmula con vitaminas B1, B2, B3, B6, B12 y ácido fólico, relacionadas con el metabolismo energético y el sistema nervioso.",
      "description": [],
      "functions": [
        "Favorece la utilización de proteínas, grasas y carbohidratos.",
        "Participa en la formación de glóbulos rojos y anticuerpos.",
        "Contribuye al funcionamiento del sistema nervioso, la memoria y la concentración."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 14,
    "name": "INOSITOL 40 g",
    "price": 299,
    "category": "Vitaminas",
    "slug": "inositol-40-g",
    "image": "./inositol-40-g.jpg",
    "sheet": {
      "sku": "INO",
      "intro": "Nutriente relacionado con el complejo B que participa en membranas celulares y en la respuesta de las células a señales químicas.",
      "description": [],
      "functions": [
        "Participa en el metabolismo de carbohidratos y grasas.",
        "Interviene en la formación de lecitina y transporte de grasas.",
        "Participa en funciones relacionadas con la piel, el cabello, el sistema nervioso y el intestino."
      ],
      "deficiency": [
        "Dermatitis y debilidad del cabello.",
        "Alteraciones nerviosas y estreñimiento.",
        "Su deficiencia puede asociarse con alteraciones visuales."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 15,
    "name": "L – CARNITINA 30 tab",
    "price": 282,
    "category": "Aminoácidos",
    "slug": "l-carnitina-30-tab",
    "image": "./l-carnitina-30-tab.jpg",
    "sheet": {
      "sku": "LCAR",
      "intro": "Compuesto que participa en el transporte de ácidos grasos hacia el interior de las células para su utilización como energía.",
      "description": [],
      "functions": [
        "Facilita el uso de grasas como fuente energética.",
        "Participa en funciones relacionadas con el corazón y la circulación.",
        "Puede complementar dietas y actividad física, pero no se presenta como quemador de grasa por sí solo."
      ],
      "deficiency": [
        "Cansancio, debilidad muscular, mareos y confusión."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 16,
    "name": "L-TEANINA 30 cap",
    "price": 345,
    "category": "Aminoácidos",
    "slug": "l-teanina-30-cap",
    "image": "./l-teanina-30-cap.jpg",
    "sheet": {
      "sku": "LTEA",
      "intro": "Aminoácido soluble en agua que atraviesa la barrera hematoencefálica y puede influir en neurotransmisores relacionados con el estado de ánimo.",
      "description": [],
      "functions": [
        "Puede favorecer un estado de relajación sin pérdida de alerta ni concentración.",
        "Puede apoyar el control del estrés y la ansiedad.",
        "Se estudia su relación con presión arterial y respuesta inmunitaria."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 17,
    "name": "LACTOBACILOS 90 cap",
    "price": 329,
    "category": "Vitaminas",
    "slug": "lactobacilos-90-cap",
    "image": "./lactobacilos-90-cap.jpg",
    "sheet": {
      "sku": "LAC",
      "intro": "Los lactobacilos son bacterias benéficas que ayudan a preservar la flora intestinal y participan en la regulación del sistema inmune.",
      "description": [],
      "functions": [
        "Contribuye al equilibrio de la flora intestinal.",
        "Puede apoyar la digestión y la regularidad.",
        "Se utiliza como complemento después de alteraciones digestivas o uso de antibióticos, según indicación profesional."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 18,
    "name": "LISINA 30 cap",
    "price": 282,
    "category": "Aminoácidos",
    "slug": "lisina-30-cap",
    "image": "./lisina-30-cap.jpg",
    "sheet": {
      "sku": "LISCAP",
      "intro": "La lisina es un aminoácido esencial que debe obtenerse mediante la alimentación o suplementación.",
      "description": [],
      "functions": [
        "Participa en la formación y reparación de tejidos.",
        "Interviene en la producción de proteínas, hormonas y anticuerpos.",
        "Se relaciona con el aprovechamiento de calcio y formación de colágeno."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 19,
    "name": "LUTEÍNA 20 cap",
    "price": 340,
    "category": "Aminoácidos",
    "slug": "luteina-20-cap",
    "image": "./luteina-20-cap.jpg",
    "sheet": {
      "sku": "LUT",
      "intro": "La luteína es un carotenoide con propiedades antioxidantes que ayuda a proteger la vista y actúa como filtro frente a ciertos efectos de la luz.",
      "description": [],
      "functions": [
        "Contribuye a la protección de la mácula y la retina.",
        "Ayuda a filtrar parte de la luz azul.",
        "Complementa rutinas de nutrición enfocadas en salud visual."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 20,
    "name": "METIONINA 40 g",
    "price": 282,
    "category": "Aminoácidos",
    "slug": "metionina-40-g",
    "image": "./metionina-40-g.jpg",
    "sheet": {
      "sku": "MET",
      "intro": "La metionina es un aminoácido esencial relacionado con el metabolismo normal, la producción de energía y el mantenimiento de tejidos.",
      "description": [],
      "functions": [
        "Participa en la formación de proteínas.",
        "Es precursora de otros compuestos azufrados.",
        "Se relaciona con metabolismo hepático y mantenimiento de cabello, piel y uñas."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 21,
    "name": "MICROMÍN 60 cap",
    "price": 329,
    "category": "Minerales",
    "slug": "micromin-60-cap",
    "image": "./micromin-60-cap.jpg",
    "sheet": {
      "sku": "MICMIN",
      "intro": "Fórmula de minerales quelados como cromo, selenio, hierro, manganeso, zinc y cobre, unidos a aminoácidos para facilitar su aprovechamiento.",
      "description": [],
      "functions": [
        "Aporta minerales usados en reacciones enzimáticas.",
        "Contribuye al funcionamiento muscular y nervioso.",
        "Apoya el mantenimiento de tejidos y equilibrio metabólico."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 22,
    "name": "MICROMIN II 30 cap",
    "price": 329,
    "category": "Minerales",
    "slug": "micromin-ii-30-cap",
    "image": "./micromin-ii-30-cap.jpg",
    "sheet": {
      "sku": "MICMINII",
      "intro": "Fórmula de cromo, mineral involucrado en el metabolismo de la glucosa, los aminoácidos y el colesterol.",
      "description": [],
      "functions": [
        "Participa en el equilibrio mineral del organismo.",
        "Contribuye a procesos musculares y nerviosos.",
        "Complementa necesidades de micronutrientes bajo orientación profesional."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 23,
    "name": "MICROMIN III 90 tab",
    "price": 296,
    "category": "Minerales",
    "slug": "micromin-iii-90-tab",
    "image": "./micromin-iii-90-tab.jpg",
    "sheet": {
      "sku": "MICMINIII",
      "intro": "Fórmula de selenio, mineral con actividad antioxidante relacionado con la elasticidad de los tejidos y la formación de anticuerpos.",
      "description": [],
      "functions": [
        "Apoya funciones enzimáticas y metabólicas.",
        "Contribuye al mantenimiento de huesos, músculos y sistema nervioso.",
        "Debe utilizarse conforme a la etiqueta y recomendación profesional."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 24,
    "name": "MINERALE I 1 lt",
    "price": 299,
    "category": "Minerales",
    "slug": "minerale-i-1-lt",
    "image": "./minerale-i-1-lt.jpg",
    "sheet": {
      "sku": "MINI",
      "intro": "Preparación líquida de minerales para complementar la alimentación y apoyar el equilibrio de micronutrientes.",
      "description": [],
      "functions": [
        "Aporta minerales en presentación líquida.",
        "Contribuye al funcionamiento muscular y nervioso.",
        "Participa en el equilibrio de líquidos y procesos celulares."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 25,
    "name": "MINERALE II 190 g",
    "price": 345,
    "category": "Minerales",
    "slug": "minerale-ii-190-g",
    "image": "./minerale-ii-190-g.jpg",
    "sheet": {
      "sku": "MINII",
      "intro": "Fórmula de calcio y magnesio, minerales relacionados con huesos, dientes, músculos y sistema nervioso.",
      "description": [],
      "functions": [
        "El calcio participa en la estructura de huesos y dientes.",
        "El magnesio contribuye a la función muscular y nerviosa.",
        "Ambos participan en el ritmo cardiaco y en múltiples reacciones metabólicas."
      ],
      "deficiency": [
        "Calambres musculares y alteraciones óseas.",
        "Debilidad, pérdida de apetito y alteraciones neuromusculares."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 26,
    "name": "MINERALE III 190 g",
    "price": 345,
    "category": "Minerales",
    "slug": "minerale-iii-190-g",
    "image": "./minerale-iii-190-g.jpg",
    "sheet": {
      "sku": "MINIII",
      "intro": "Fórmula basada en magnesio, mineral relacionado con relajación muscular, transmisión nerviosa y metabolismo de otros minerales.",
      "description": [],
      "functions": [
        "Participa en la función muscular y nerviosa.",
        "Favorece el metabolismo de calcio, fósforo, sodio y potasio.",
        "Puede favorecer el sueño y la relajación, y participa en distintas funciones metabólicas."
      ],
      "deficiency": [
        "Calambres, espasmos y temblores.",
        "Debilidad, pérdida de apetito y confusión.",
        "Estreñimiento y mayor riesgo cardiovascular."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 27,
    "name": "MINERALIN IV 60ml",
    "price": 282,
    "category": "Minerales",
    "slug": "mineralin-iv-60ml",
    "image": "./mineralin-iv-60ml.jpg",
    "sheet": {
      "sku": "MINIV",
      "intro": "Presentación de yodo, mineral necesario para la producción de hormonas tiroideas y la regulación del metabolismo.",
      "description": [],
      "functions": [
        "Participa en la producción de hormonas tiroideas.",
        "Contribuye al crecimiento, desarrollo y metabolismo energético.",
        "Participa en funciones relacionadas con la piel, el cabello, las uñas y el aprovechamiento de carbohidratos."
      ],
      "deficiency": [
        "Bocio e hipotiroidismo.",
        "Piel y cabello secos, sensibilidad al frío y baja actividad metabólica.",
        "Alteraciones del desarrollo en deficiencias graves."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 28,
    "name": "NIACINA",
    "price": 282,
    "category": "Vitaminas",
    "slug": "niacina",
    "image": "./niacina.jpg",
    "sheet": {
      "sku": "NIA",
      "intro": "La niacina o vitamina B3 es una vitamina hidrosoluble que participa en la liberación de energía de los carbohidratos y en funciones del sistema nervioso.",
      "description": [],
      "functions": [
        "Participa en la conversión de alimentos en energía.",
        "Contribuye al funcionamiento del sistema nervioso.",
        "Apoya el mantenimiento de piel y aparato digestivo."
      ],
      "deficiency": [
        "La deficiencia grave puede causar pelagra, con alteraciones de piel, digestivas y neurológicas."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 29,
    "name": "OMEGA 3 90 cap",
    "price": 449,
    "category": "Aceites",
    "slug": "omega-3-90-cap",
    "image": "./omega-3-90-cap.jpeg",
    "sheet": {
      "sku": "OME3",
      "intro": "Los omega-3 son ácidos grasos poliinsaturados esenciales relacionados con el crecimiento cerebral y retiniano, la inflamación, la coagulación y la presión arterial.",
      "description": [],
      "functions": [
        "Aporta ácidos grasos esenciales.",
        "Contribuye al mantenimiento de una función cardiovascular normal dentro de una dieta equilibrada.",
        "Participa en la estructura de membranas y tejidos nerviosos."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 30,
    "name": "ORTO ENZIMAS",
    "price": 417,
    "category": "Enzimas",
    "slug": "orto-enzimas",
    "image": "./orto-enzimas.jpg",
    "sheet": {
      "sku": "ENZ",
      "intro": "Fórmula de enzimas digestivas destinada a complementar la descomposición de alimentos y la asimilación de nutrientes.",
      "description": [],
      "functions": [
        "Ayuda a descomponer proteínas, grasas y carbohidratos.",
        "Puede apoyar digestiones pesadas o lentas.",
        "Complementa la función digestiva cuando la producción enzimática es insuficiente."
      ],
      "deficiency": [
        "Una producción insuficiente de enzimas digestivas puede acompañarse de indigestión, digestiones pesadas o lentas y alteraciones intestinales."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 31,
    "name": "ORTO STEVIA-ERITRITOL 180 g",
    "price": 120,
    "category": "Endulzante",
    "slug": "orto-stevia-eritritol-180-g",
    "image": "./orto-stevia-eritritol-180-g.jpg",
    "sheet": {
      "sku": "PROMASNIN",
      "intro": "El eritritol es un edulcorante de buen sabor, cero calorías y sin efecto glucémico, adecuado para alimentos y bebidas sin azúcar.",
      "description": [],
      "functions": [
        "Alternativa para endulzar alimentos y bebidas.",
        "El eritritol tiene bajo impacto glucémico.",
        "Puede utilizarse dentro de un plan de alimentación controlado."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 32,
    "name": "PABA 30 g",
    "price": 282,
    "category": "Vitaminas",
    "slug": "paba-30-g",
    "image": "./paba-30-g.jpg",
    "sheet": {
      "sku": "VITPAB",
      "intro": "Ácido paraaminobenzoico, compuesto relacionado con el complejo B y con procesos asociados al ácido fólico.",
      "description": [],
      "functions": [
        "Participa en procesos metabólicos relacionados con el ácido fólico.",
        "Se utiliza en rutinas de cuidado de piel y cabello.",
        "Complementa fórmulas del complejo B."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 33,
    "name": "POTASIO 100 tab",
    "price": 295,
    "category": "Vitaminas",
    "slug": "potasio-100-tab",
    "image": "./potasio-100-tab.jpg",
    "sheet": {
      "sku": "POT",
      "intro": "El potasio participa en la contracción muscular, la actividad neuromuscular y la transmisión del impulso nervioso.",
      "description": [],
      "functions": [
        "Participa en la transmisión nerviosa y actividad neuromuscular.",
        "Ayuda a mantener el equilibrio de líquidos y ácido-base.",
        "Contribuye al funcionamiento normal del corazón y los músculos."
      ],
      "deficiency": [
        "Debilidad muscular, calambres y fatiga.",
        "Alteraciones del ritmo cardiaco en deficiencias importantes."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 34,
    "name": "PROTEÍNA EN POLVO",
    "price": 419,
    "category": "Proteína",
    "slug": "proteina-en-polvo",
    "image": "./proteina-en-polvo.jpg",
    "sheet": {
      "sku": "PROPOL",
      "intro": "Proteína en polvo sabor chocolate, sin azúcar ni conservadores, elaborada con proteínas de origen animal y vegetal.",
      "description": [],
      "functions": [
        "Aporta aminoácidos para formar y reparar tejidos.",
        "Las proteínas participan en la formación de enzimas, hormonas, anticuerpos y hemoglobina.",
        "Puede utilizarse en licuados dentro de un plan de alimentación."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 35,
    "name": "Q10",
    "price": 459,
    "category": "Vitaminas",
    "slug": "q10",
    "image": "./q10.jpg",
    "sheet": {
      "sku": "Q10",
      "intro": "La coenzima Q10 participa en procesos relacionados con la transformación de los alimentos en energía y tiene actividad antioxidante.",
      "description": [],
      "functions": [
        "Participa en la producción de energía dentro de las mitocondrias.",
        "Actúa como antioxidante celular.",
        "Se relaciona con tejidos de alta demanda energética, como corazón y músculos."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 36,
    "name": "TABLETAS DE PROTEÍNA MASTICABLE 60 tab",
    "price": 299,
    "category": "Proteína",
    "slug": "tabletas-de-proteina-masticable-60-tab",
    "image": "./tabletas-de-proteina-masticable-60-tab.jpg",
    "sheet": {
      "sku": "PROMAS",
      "intro": "Suplemento proteínico masticable sabor chocolate, elaborado con proteínas de origen animal y vegetal y pensado como complemento entre comidas.",
      "description": [],
      "functions": [
        "Aportan proteína en una presentación práctica.",
        "Pueden ayudar a aumentar saciedad entre comidas.",
        "Complementan, pero no reemplazan, una alimentación equilibrada."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 37,
    "name": "TERRY PUNCH 60 tab",
    "price": 282,
    "category": "Vitaminas",
    "slug": "terry-punch-60-tab",
    "image": "./terry-punch-60-tab.jpg",
    "sheet": {
      "sku": "TERPUN",
      "intro": "Complemento con vitamina C y potasio, de sabor limón y frutas, pensado para consumirse entre comidas.",
      "description": [],
      "functions": [
        "Participa en el equilibrio de líquidos e impulsos nerviosos.",
        "Contribuye a la formación y mantenimiento del colágeno.",
        "Puede favorecer la absorción y almacenamiento del hierro, apoyar la cicatrización y estimular el movimiento intestinal."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 38,
    "name": "TRIPTÓFANO 30 cap",
    "price": 330,
    "category": "Aminoácidos",
    "slug": "triptofano-30-cap",
    "image": "./triptofano-30-cap.jpg",
    "sheet": {
      "sku": "AMITRI",
      "intro": "Aminoácido esencial precursor de serotonina y melatonina, relacionado con estado de ánimo, apetito y ciclo sueño-vigilia.",
      "description": [],
      "functions": [
        "Participa en la síntesis de serotonina.",
        "Puede favorecer el descanso y la regulación del sueño.",
        "Contribuye a la formación de niacina y de proteínas."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 39,
    "name": "VITAMINA A + D 60 cap",
    "price": 295,
    "category": "Vitaminas",
    "slug": "vitamina-a-d-60-cap",
    "image": "./vitamina-a-d-60-cap.jpg",
    "sheet": {
      "sku": "VITAD",
      "intro": "Combinación de vitaminas liposolubles A y D, relacionadas con visión, piel, inmunidad, huesos y metabolismo del calcio.",
      "description": [],
      "functions": [
        "La vitamina A participa en la visión y mantenimiento de mucosas y piel.",
        "La vitamina D favorece la absorción de calcio y fósforo.",
        "Ambas contribuyen al mantenimiento de huesos y dientes."
      ],
      "deficiency": [
        "Ceguera nocturna y alteraciones de piel por falta de vitamina A.",
        "Raquitismo, osteomalacia y problemas de mineralización por falta de vitamina D."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 40,
    "name": "VITAMINA B1 100 tab",
    "price": 299,
    "category": "Vitaminas",
    "slug": "vitamina-b1-100-tab",
    "image": "./vitamina-b1-100-tab.jpg",
    "sheet": {
      "sku": "VITB1",
      "intro": "Tiamina o vitamina B1, vitamina hidrosoluble relacionada con el metabolismo de carbohidratos y la función nerviosa.",
      "description": [],
      "functions": [
        "Participa en la conversión de carbohidratos en energía.",
        "Contribuye al funcionamiento de músculos, corazón y sistema nervioso.",
        "Apoya la capacidad mental y la conducción de señales nerviosas."
      ],
      "deficiency": [
        "Irritabilidad, fatiga y pérdida de apetito.",
        "Confusión, pérdida de memoria y alteraciones cardiacas en deficiencias graves."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 41,
    "name": "VITAMINA B6 30 tab",
    "price": 320,
    "category": "Vitaminas",
    "slug": "vitamina-b6-30-tab",
    "image": "./vitamina-b6-30-tab.jpg",
    "sheet": {
      "sku": "VITB6POL",
      "intro": "Vitamina hidrosoluble del complejo B que participa en el metabolismo de proteínas, neurotransmisores y glóbulos rojos.",
      "description": [],
      "functions": [
        "Interviene en el metabolismo de aminoácidos y proteínas.",
        "Participa en la formación de neurotransmisores.",
        "Contribuye a la formación normal de glóbulos rojos."
      ],
      "deficiency": [
        "Alteraciones de piel, conducta y sueño.",
        "Debilidad y cambios neurológicos en deficiencias importantes."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 42,
    "name": "VITAMINA C 100 tab",
    "price": 349,
    "category": "Vitaminas",
    "slug": "vitamina-c-100-caps",
    "image": "./vitamina-c-100-caps.jpg",
    "sheet": {
      "sku": "VITC",
      "intro": "Vitamina hidrosoluble y antioxidante relacionada con formación de colágeno, cicatrización y mantenimiento de tejidos.",
      "description": [],
      "functions": [
        "Contribuye a la formación de colágeno.",
        "Favorece la absorción de hierro.",
        "Participa en la protección antioxidante y el funcionamiento inmunitario."
      ],
      "deficiency": [
        "Cansancio, encías sangrantes y mala cicatrización en deficiencias importantes."
      ],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  },
  {
    "id": 43,
    "name": "VITAMINA E 50 ml",
    "price": 362,
    "category": "Vitaminas",
    "slug": "vitamina-e-50-ml",
    "image": "./vitamina-e-50-ml.jpg",
    "sheet": {
      "sku": "VITE",
      "intro": "Vitamina liposoluble con actividad antioxidante, presentada en forma líquida.",
      "description": [],
      "functions": [
        "Ayuda a proteger las células frente a la oxidación.",
        "Puede apoyar la piel, el sistema circulatorio y el sistema inmunológico.",
        "Participa en la protección de grasas y otros nutrientes frente al daño oxidativo."
      ],
      "deficiency": [],
      "warning": "Información de carácter informativo. No sustituye diagnóstico, tratamiento ni valoración de un profesional de la salud."
    }
  }
];

const grid=document.querySelector('#productGrid'),search=document.querySelector('#searchInput'),chips=document.querySelector('#categoryFilters'),count=document.querySelector('#resultCount');
let active='Todos', cart=JSON.parse(localStorage.getItem('ortoCart')||'[]');
const money=n=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'}).format(n);
function renderChips(){chips.innerHTML='';['Todos',...new Set(PRODUCTS.map(p=>p.category))].forEach(c=>{const b=document.createElement('button');b.className='chip'+(c===active?' active':'');b.textContent=c;b.onclick=()=>{active=c;renderChips();renderProducts()};chips.appendChild(b)})}
function filtered(){const q=search.value.toLowerCase().trim();return PRODUCTS.filter(p=>(active==='Todos'||p.category===active)&&`${p.name} ${p.category}`.toLowerCase().includes(q))}
function productImage(p, cls=''){
  const src = `${p.image}?v=60`;
  return `<img class="product-photo ${cls}" src="${src}" alt="${p.name}" decoding="async" onerror="this.onerror=null;this.src='./acido-folico-100-tab.jpg?v=60'">`;
}
function renderProducts(){const list=filtered();count.textContent=list.length;grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-media"><span class="category-tag">${p.category}</span>${productImage(p)}</div><div class="product-info"><small class="product-brand">NUTRICIÓN ORTOMOLECULAR</small><h3>${p.name}</h3><p>${p.sheet.intro}</p><div class="presentation">${p.name.match(/\d+\s*(cap|tab|g|ml|lt)/i)?.[0]||'Consulta presentación'}</div><strong class="price">${money(p.price)}</strong><div class="card-actions"><button class="btn primary" onclick="openProduct(${p.id})">Ver ficha completa</button><button class="btn outline" onclick="addToCart(${p.id},1)">Agregar</button></div></div></article>`).join(''):'<div class="empty"><h3>No encontramos productos.</h3><p>Prueba con otro nombre o limpia los filtros.</p></div>'}
function openProduct(id) {
  const p = PRODUCTS.find(product => product.id === id);
  const s = p.sheet;

  const description = (s.description || [])
    .map(text => `<p>${text}</p>`)
    .join('');

  const functions = (s.functions || [])
    .map(text => `<li>${text}</li>`)
    .join('');

  const deficiency = (s.deficiency || [])
    .map(text => `<li>${text}</li>`)
    .join('');

  document.querySelector('#productModalContent').innerHTML = `
    <div class="product-detail">

      <div class="detail-media">
        ${productImage(p, 'detail-photo')}
      </div>

      <div class="detail-copy">
        <span class="eyebrow">${p.category}</span>

        <h2>${p.name}</h2>

        <div class="detail-meta">
          <span>SKU: ${s.sku}</span>
          <strong>${money(p.price)}</strong>
        </div>

        <p>${s.intro}</p>

        ${
          description
            ? `
              <h3>Descripción</h3>
              ${description}
            `
            : ''
        }

        <h3>Principales funciones</h3>

        <ul>
          ${functions}
        </ul>

        ${
          deficiency
            ? `
              <h3>Alteraciones relacionadas con su deficiencia</h3>
              <ul>
                ${deficiency}
              </ul>
            `
            : ''
        }

        <div class="quantity-row">
          <label>
            Cantidad
            <input
              id="modalQty"
              type="number"
              min="1"
              max="99"
              value="1"
            >
          </label>

          <button
            class="btn primary"
            onclick="addToCart(
              ${p.id},
              Number(document.querySelector('#modalQty').value)
            )"
          >
            Agregar al carrito
          </button>
        </div>

      </div>
    </div>
  `;

  openLayer('productModal');
}
function addToCart(id,qty=1){qty=Math.max(1,qty||1);const item=cart.find(x=>x.id===id);if(item)item.qty+=qty;else cart.push({id,qty});saveCart();closeLayer('productModal');openCart()}
function saveCart(){localStorage.setItem('ortoCart',JSON.stringify(cart));updateCart()}
function updateCart(){document.querySelector('#cartCount').textContent=cart.reduce((s,x)=>s+x.qty,0);const box=document.querySelector('#cartItems');box.innerHTML=cart.length?cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);return `<div class="cart-item"><div><h4>${p.name}</h4><small>${money(p.price)} c/u</small></div><div class="cart-controls"><button onclick="changeQty(${p.id},-1)">−</button><b>${x.qty}</b><button onclick="changeQty(${p.id},1)">+</button></div></div>`}).join(''):'<div class="empty"><p>Todavía no agregas productos.</p></div>';document.querySelector('#cartTotal').textContent=money(cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0))}
function changeQty(id,d){const item=cart.find(x=>x.id===id);item.qty+=d;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart()}
function openLayer(id){document.querySelector('#'+id).classList.add('open');document.body.style.overflow='hidden'}
function closeLayer(id){document.querySelector('#'+id).classList.remove('open');document.body.style.overflow=''}
function openCart(){updateCart();openLayer('cartDrawer')}
document.querySelector('#cartBtn').onclick=openCart;document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>closeLayer(b.dataset.close));document.querySelectorAll('.modal,.drawer').forEach(l=>l.addEventListener('click',e=>{if(e.target===l)closeLayer(l.id)}));search.oninput=renderProducts;document.querySelector('#clearFilters').onclick=()=>{search.value='';active='Todos';renderChips();renderProducts()};document.querySelector('#menuBtn').onclick=()=>document.querySelector('#nav').classList.toggle('open');document.querySelector('#checkoutBtn').onclick=()=>{if(!cart.length)return alert('Agrega al menos un producto.');const lines=cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);return `• ${p.name} x${x.qty} = ${money(p.price*x.qty)}`});const total=cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);const msg=`Hola, quiero confirmar disponibilidad de estos productos de Nutrición Ortomolecular:\n\n${lines.join('\n')}\n\nTotal de referencia: ${money(total)}\n\n¿Me ayudas con disponibilidad, entrega y forma de pago?`;window.open('https://wa.me/523343340062?text='+encodeURIComponent(msg),'_blank')};
renderChips();renderProducts();updateCart();window.openProduct=openProduct;window.addToCart=addToCart;window.changeQty=changeQty;
