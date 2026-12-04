// Generated from FranprzDev/apuntes-cli (materiales/). Regenerate when notes change.
export interface NoteLink {
  title: string;
  url: string;
}

export interface NoteTopic {
  /** Folder under the subject, or null for notes at the subject root. */
  name: string | null;
  notes: NoteLink[];
}

export interface NoteSubject {
  name: string;
  count: number;
  topics: NoteTopic[];
}

export const NOTES_REPO_URL = "https://github.com/FranprzDev/apuntes-cli";
export const NOTES_TOTAL = 180;

export const NOTE_SUBJECTS: NoteSubject[] = [
  {
    "name": "Adm de Recursos",
    "count": 7,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "Calidad --- Todo (creo)",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Adm%20de%20Recursos/Calidad%20---%20Todo%20%28creo%29.md"
          }
        ]
      },
      {
        "name": "Fisica II",
        "notes": [
          {
            "title": "Examen Final 17",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Adm%20de%20Recursos/Fisica%20II/Examen%20Final%2017.md"
          }
        ]
      },
      {
        "name": "Img",
        "notes": [
          {
            "title": "parciales viejos",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Adm%20de%20Recursos/Img/parciales%20viejos.md"
          }
        ]
      },
      {
        "name": "Primer Parcial",
        "notes": [
          {
            "title": "PDF1 - Administración Estrátegica",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Adm%20de%20Recursos/Primer%20Parcial/PDF1%20-%20Administraci%C3%B3n%20Estr%C3%A1tegica.md"
          },
          {
            "title": "PDF2 - Administración Estratégica",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Adm%20de%20Recursos/Primer%20Parcial/PDF2%20-%20Administraci%C3%B3n%20Estrat%C3%A9gica.md"
          },
          {
            "title": "PDF3 - Auditora Informática (Marrón)",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Adm%20de%20Recursos/Primer%20Parcial/PDF3%20-%20Auditora%20Inform%C3%A1tica%20%28Marr%C3%B3n%29.md"
          },
          {
            "title": "PDF3 - Auditoria Informática (Azul)",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Adm%20de%20Recursos/Primer%20Parcial/PDF3%20-%20Auditoria%20Inform%C3%A1tica%20%28Azul%29.md"
          }
        ]
      }
    ]
  },
  {
    "name": "Analisis Matematico II",
    "count": 34,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "AM2 - Cálculo Integral",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/AM2%20-%20C%C3%A1lculo%20Integral.md"
          },
          {
            "title": "Demostraciones",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/Demostraciones.md"
          },
          {
            "title": "Integrales",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/Integrales.md"
          },
          {
            "title": "Repaso",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/Repaso.md"
          },
          {
            "title": "UNIDAD 10",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/UNIDAD%2010.md"
          }
        ]
      },
      {
        "name": "Cálculo Diferencial",
        "notes": [
          {
            "title": "Unidad 1",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%201.md"
          },
          {
            "title": "Unidad 10",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%2010.md"
          },
          {
            "title": "Unidad 11",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%2011.md"
          },
          {
            "title": "Unidad 12",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%2012.md"
          },
          {
            "title": "Unidad 2",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%202.md"
          },
          {
            "title": "Unidad 3",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%203.md"
          },
          {
            "title": "Unidad 4",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%204.md"
          },
          {
            "title": "Unidad 5",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%205.md"
          },
          {
            "title": "Unidad 6",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%206.md"
          },
          {
            "title": "Unidad 7",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%207.md"
          },
          {
            "title": "Unidad 8",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%208.md"
          },
          {
            "title": "Unidad 9",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Diferencial/Unidad%209.md"
          }
        ]
      },
      {
        "name": "Cálculo Integral",
        "notes": [
          {
            "title": "Unidad 13",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Integral/Unidad%2013.md"
          },
          {
            "title": "Unidad 14",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Integral/Unidad%2014.md"
          },
          {
            "title": "Unidad 15",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Integral/Unidad%2015.md"
          },
          {
            "title": "Unidad 16",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Integral/Unidad%2016.md"
          },
          {
            "title": "Unidad 17",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Integral/Unidad%2017.md"
          },
          {
            "title": "Unidad 18",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Integral/Unidad%2018.md"
          },
          {
            "title": "Unidad 19",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Integral/Unidad%2019.md"
          },
          {
            "title": "Unidad 20",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Integral/Unidad%2020.md"
          },
          {
            "title": "Unidad 21",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/C%C3%A1lculo%20Integral/Unidad%2021.md"
          }
        ]
      },
      {
        "name": "Ecuaciones Diferenciales",
        "notes": [
          {
            "title": "Unidad 22",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/Ecuaciones%20Diferenciales/Unidad%2022.md"
          },
          {
            "title": "Unidad 23",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/Ecuaciones%20Diferenciales/Unidad%2023.md"
          }
        ]
      },
      {
        "name": "excali",
        "notes": [
          {
            "title": "Integral de Línea",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/excali/Integral%20de%20L%C3%ADnea.md"
          },
          {
            "title": "Momentos Estáticos",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/excali/Momentos%20Est%C3%A1ticos.md"
          }
        ]
      },
      {
        "name": "excaliraro",
        "notes": [
          {
            "title": "Unidad 20- error",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/excaliraro/Unidad%2020-%20error.md"
          }
        ]
      },
      {
        "name": "Merged",
        "notes": [
          {
            "title": "AM2 - Cálculo Diferencial - (Primer Cuatrimestre)",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/Merged/AM2%20-%20C%C3%A1lculo%20Diferencial%20-%20%28Primer%20Cuatrimestre%29.md"
          },
          {
            "title": "Cálculo Integral U13, 14, 15",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/Merged/C%C3%A1lculo%20Integral%20U13%2C%2014%2C%2015.md"
          },
          {
            "title": "Teoría de Ecuaciones Diferenciales U22, U23",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Analisis%20Matematico%20II/Merged/Teor%C3%ADa%20de%20Ecuaciones%20Diferenciales%20U22%2C%20U23.md"
          }
        ]
      }
    ]
  },
  {
    "name": "Apuntes de Programación",
    "count": 32,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "DylanDiaz",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/DylanDiaz.md"
          },
          {
            "title": "Scrapper - Fases",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Scrapper%20-%20Fases.md"
          },
          {
            "title": "Table of Content",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Table%20of%20Content.md"
          }
        ]
      },
      {
        "name": "Big(O) Notation",
        "notes": [
          {
            "title": "Big(o)",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Big%28O%29%20Notation/Big%28o%29.md"
          }
        ]
      },
      {
        "name": "DB (NoSQL & SQL)",
        "notes": [
          {
            "title": "1. Jr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/DB%20%28NoSQL%20%26%20SQL%29/1.%20Jr.md"
          },
          {
            "title": "2. Ssr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/DB%20%28NoSQL%20%26%20SQL%29/2.%20Ssr.md"
          },
          {
            "title": "3. Sr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/DB%20%28NoSQL%20%26%20SQL%29/3.%20Sr.md"
          }
        ]
      },
      {
        "name": "Github",
        "notes": [
          {
            "title": "1. Jr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Github/1.%20Jr.md"
          },
          {
            "title": "2. Ssr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Github/2.%20Ssr.md"
          },
          {
            "title": "3. Sr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Github/3.%20Sr.md"
          },
          {
            "title": "Comandos de Git",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Github/Comandos%20de%20Git.md"
          }
        ]
      },
      {
        "name": "JavaScript Técnico",
        "notes": [
          {
            "title": "1. JR",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/JavaScript%20T%C3%A9cnico/1.%20JR.md"
          },
          {
            "title": "2. SSR",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/JavaScript%20T%C3%A9cnico/2.%20SSR.md"
          },
          {
            "title": "3. SR",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/JavaScript%20T%C3%A9cnico/3.%20SR.md"
          }
        ]
      },
      {
        "name": "Node.js - Express",
        "notes": [
          {
            "title": "1. Jr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Node.js%20-%20Express/1.%20Jr.md"
          },
          {
            "title": "2. Ssr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Node.js%20-%20Express/2.%20Ssr.md"
          },
          {
            "title": "3. Sr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Node.js%20-%20Express/3.%20Sr.md"
          }
        ]
      },
      {
        "name": "Patrones de Arquitectura",
        "notes": [
          {
            "title": "Patrones",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Patrones%20de%20Arquitectura/Patrones.md"
          }
        ]
      },
      {
        "name": "React / Hooks De React",
        "notes": [
          {
            "title": "1. Jr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/React/Hooks%20De%20React/1.%20Jr.md"
          },
          {
            "title": "2. Ssr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/React/Hooks%20De%20React/2.%20Ssr.md"
          },
          {
            "title": "3. Sr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/React/Hooks%20De%20React/3.%20Sr.md"
          }
        ]
      },
      {
        "name": "React / Manejador de Estados Globales",
        "notes": [
          {
            "title": "Context",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/React/Manejador%20de%20Estados%20Globales/Context.md"
          }
        ]
      },
      {
        "name": "React / Manejador de Estados Globales / Redux Toolkit",
        "notes": [
          {
            "title": "1. Jr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/React/Manejador%20de%20Estados%20Globales/Redux%20Toolkit/1.%20Jr.md"
          },
          {
            "title": "2. Ssr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/React/Manejador%20de%20Estados%20Globales/Redux%20Toolkit/2.%20Ssr.md"
          },
          {
            "title": "3. Sr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/React/Manejador%20de%20Estados%20Globales/Redux%20Toolkit/3.%20Sr.md"
          }
        ]
      },
      {
        "name": "React / Manejador de Estados Globales / ZUstand",
        "notes": [
          {
            "title": "1. Jr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/React/Manejador%20de%20Estados%20Globales/ZUstand/1.%20Jr.md"
          },
          {
            "title": "2. Ssr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/React/Manejador%20de%20Estados%20Globales/ZUstand/2.%20Ssr.md"
          },
          {
            "title": "3. Sr",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/React/Manejador%20de%20Estados%20Globales/ZUstand/3.%20Sr.md"
          }
        ]
      },
      {
        "name": "React / Técnicas de React",
        "notes": [
          {
            "title": "Técnicas",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/React/T%C3%A9cnicas%20de%20React/T%C3%A9cnicas.md"
          }
        ]
      },
      {
        "name": "Testing (Jest)",
        "notes": [
          {
            "title": "Testing Back",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Testing%20%28Jest%29/Testing%20Back.md"
          },
          {
            "title": "Testing Front",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/Testing%20%28Jest%29/Testing%20Front.md"
          }
        ]
      },
      {
        "name": "TypeScript",
        "notes": [
          {
            "title": "TypeScript",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Apuntes%20de%20Programaci%C3%B3n/TypeScript/TypeScript.md"
          }
        ]
      }
    ]
  },
  {
    "name": "Comunicaciones 3er Parcial",
    "count": 9,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "D",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Comunicaciones%203er%20Parcial/D.md"
          },
          {
            "title": "Hamming Manual de Usuario",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Comunicaciones%203er%20Parcial/Hamming%20Manual%20de%20Usuario.md"
          },
          {
            "title": "U5 - Manual de Usuario",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Comunicaciones%203er%20Parcial/U5%20-%20Manual%20de%20Usuario.md"
          },
          {
            "title": "U7 - Cuestionario - Transmission Mode",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Comunicaciones%203er%20Parcial/U7%20-%20Cuestionario%20-%20Transmission%20Mode.md"
          },
          {
            "title": "Unidad 10",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Comunicaciones%203er%20Parcial/Unidad%2010.md"
          },
          {
            "title": "Unidad 7",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Comunicaciones%203er%20Parcial/Unidad%207.md"
          },
          {
            "title": "Unidad 8",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Comunicaciones%203er%20Parcial/Unidad%208.md"
          },
          {
            "title": "Unidad 9",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Comunicaciones%203er%20Parcial/Unidad%209.md"
          },
          {
            "title": "Untitled",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Comunicaciones%203er%20Parcial/Untitled.md"
          }
        ]
      }
    ]
  },
  {
    "name": "Data Eng",
    "count": 2,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "Data Eng Clase 1",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Data%20Eng/Data%20Eng%20Clase%201.md"
          },
          {
            "title": "Data Eng Clase 2",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Data%20Eng/Data%20Eng%20Clase%202.md"
          }
        ]
      }
    ]
  },
  {
    "name": "Diseño de Sistemas",
    "count": 29,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "09.  Interfaces. Sustitución. Organización de Componentes. Puertos. Partes. Estructura Interna. Arquitecturas de Sistemas Distribuidos. Conflictos",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/09.%20%20Interfaces.%20Sustituci%C3%B3n.%20Organizaci%C3%B3n%20de%20Componentes.%20Puertos.%20Partes.%20Estructura%20Interna.%20Arquitecturas%20de%20Sistemas%20Distribuidos.%20Conflictos.md"
          },
          {
            "title": "12. Diseño de Salida Efectiva. Objetivos . Tecnologías de Salida. Factores a considerar. Diseño de Salida Impresa y para pantallas",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/12.%20Dise%C3%B1o%20de%20Salida%20Efectiva.%20Objetivos%20.%20Tecnolog%C3%ADas%20de%20Salida.%20Factores%20a%20considerar.%20Dise%C3%B1o%20de%20Salida%20Impresa%20y%20para%20pantallas.md"
          },
          {
            "title": "13. Diseño de Salida Efectiva. Diseño de Sitios Web. Mantenimiento de Sitios Web. Blogs",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/13.%20Dise%C3%B1o%20de%20Salida%20Efectiva.%20Dise%C3%B1o%20de%20Sitios%20Web.%20Mantenimiento%20de%20Sitios%20Web.%20Blogs.md"
          },
          {
            "title": "14. Casos de Uso Reales. Diseño de entrada efectiva. Buenos Formularios Web y de Pantalla. Interfaz Gráfica (GUI). Color",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/14.%20Casos%20de%20Uso%20Reales.%20Dise%C3%B1o%20de%20entrada%20efectiva.%20Buenos%20Formularios%20Web%20y%20de%20Pantalla.%20Interfaz%20Gr%C3%A1fica%20%28GUI%29.%20Color.md"
          },
          {
            "title": "15. Diseño de Experiencia de Usuario",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/15.%20Dise%C3%B1o%20de%20Experiencia%20de%20Usuario.md"
          },
          {
            "title": "16. Diagramas de Interacción o Colaboración. Notación. Patrones GRASP",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/16.%20Diagramas%20de%20Interacci%C3%B3n%20o%20Colaboraci%C3%B3n.%20Notaci%C3%B3n.%20Patrones%20GRASP.md"
          },
          {
            "title": "17. Notación del Diagrama de Clases. Experto. Creador. Alta Cohesión. Bajo Acoplamiento y 18. Controlador. Polimorfismo. Fabricación Pura. Indirección. Variaciones Protegidas",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/17.%20Notaci%C3%B3n%20del%20Diagrama%20de%20Clases.%20Experto.%20Creador.%20Alta%20Cohesi%C3%B3n.%20Bajo%20Acoplamiento%20y%2018.%20Controlador.%20Polimorfismo.%20Fabricaci%C3%B3n%20Pura.%20Indirecci%C3%B3n.%20Variaciones%20Protegidas.md"
          },
          {
            "title": "19. Patrones GoF. Adaptador. Factoría. Singleton. Fachada. Diseño de Procesos",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/19.%20Patrones%20GoF.%20Adaptador.%20Factor%C3%ADa.%20Singleton.%20Fachada.%20Dise%C3%B1o%20de%20Procesos.md"
          },
          {
            "title": "20. Visibilidad. Diagramas de Clases de Diseño (DCD)",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/20.%20Visibilidad.%20Diagramas%20de%20Clases%20de%20Dise%C3%B1o%20%28DCD%29.md"
          },
          {
            "title": "2024-12-10",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/2024-12-10.md"
          },
          {
            "title": "21. Diferencia entre validación y verificación. Pruebas estáticas y dinámicas. Calidad del Diseño. Pruebas de Unidad. Diseño de Casos de Pruebas de Unidad",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/21.%20Diferencia%20entre%20validaci%C3%B3n%20y%20verificaci%C3%B3n.%20Pruebas%20est%C3%A1ticas%20y%20din%C3%A1micas.%20Calidad%20del%20Dise%C3%B1o.%20Pruebas%20de%20Unidad.%20Dise%C3%B1o%20de%20Casos%20de%20Pruebas%20de%20Unidad.md"
          },
          {
            "title": "22. Prueba de Componentes. Pruebas del Sistema. Desarrollo dirigido por Pruebas. Pruebas de Versión, basadas en requerimientos. De Escenario y Rendimiento",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/22.%20Prueba%20de%20Componentes.%20Pruebas%20del%20Sistema.%20Desarrollo%20dirigido%20por%20Pruebas.%20Pruebas%20de%20Versi%C3%B3n%2C%20basadas%20en%20requerimientos.%20De%20Escenario%20y%20Rendimiento.md"
          },
          {
            "title": "23. Pruebas de Usuario. Depuración. Planificación de la Prueba. Diseño para la Seguridad",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/23.%20Pruebas%20de%20Usuario.%20Depuraci%C3%B3n.%20Planificaci%C3%B3n%20de%20la%20Prueba.%20Dise%C3%B1o%20para%20la%20Seguridad.md"
          },
          {
            "title": "Diag Interacción pt2",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Diag%20Interacci%C3%B3n%20pt2.md"
          },
          {
            "title": "Diagramas de Interacción PARCIAL",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Diagramas%20de%20Interacci%C3%B3n%20PARCIAL.md"
          },
          {
            "title": "Diseño de Sistemas",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Dise%C3%B1o%20de%20Sistemas.md"
          },
          {
            "title": "Métodos a Colecciones para Diagramas de Colaboración de Vicente",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/M%C3%A9todos%20a%20Colecciones%20para%20Diagramas%20de%20Colaboraci%C3%B3n%20de%20Vicente.md"
          },
          {
            "title": "Parcial Teórico",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Parcial%20Te%C3%B3rico.md"
          },
          {
            "title": "PRACTICA VICENTE 2",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/PRACTICA%20VICENTE%202.md"
          },
          {
            "title": "Preguntas de 2do Parcial Diseño - Bustos Thames",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Preguntas%20de%202do%20Parcial%20Dise%C3%B1o%20-%20Bustos%20Thames.md"
          },
          {
            "title": "PRÁCTICA - Caso de uso real",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/PR%C3%81CTICA%20-%20Caso%20de%20uso%20real.md"
          },
          {
            "title": "PRÁCTICA PARA VICENTE",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/PR%C3%81CTICA%20PARA%20VICENTE.md"
          },
          {
            "title": "Testing para Vicentín",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Testing%20para%20Vicent%C3%ADn.md"
          }
        ]
      },
      {
        "name": "Unidad número 1",
        "notes": [
          {
            "title": "1. Teoría U1",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Unidad%20n%C3%BAmero%201/1.%20Teor%C3%ADa%20U1.md"
          },
          {
            "title": "2. Práctica U1",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Unidad%20n%C3%BAmero%201/2.%20Pr%C3%A1ctica%20U1.md"
          }
        ]
      },
      {
        "name": "Unidad número 2",
        "notes": [
          {
            "title": "1. Teoría U2",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Unidad%20n%C3%BAmero%202/1.%20Teor%C3%ADa%20U2.md"
          },
          {
            "title": "2. Práctica U2",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Unidad%20n%C3%BAmero%202/2.%20Pr%C3%A1ctica%20U2.md"
          }
        ]
      },
      {
        "name": "Unidad número 4",
        "notes": [
          {
            "title": "1. Teoría U4",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Unidad%20n%C3%BAmero%204/1.%20Teor%C3%ADa%20U4.md"
          },
          {
            "title": "2. Práctica U4",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Dise%C3%B1o%20de%20Sistemas/Unidad%20n%C3%BAmero%204/2.%20Pr%C3%A1ctica%20U4.md"
          }
        ]
      }
    ]
  },
  {
    "name": "Economía",
    "count": 5,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "1. Dinero",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Econom%C3%ADa/1.%20Dinero.md"
          },
          {
            "title": "2. Funciones del Banco Central de la República Argentina",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Econom%C3%ADa/2.%20Funciones%20del%20Banco%20Central%20de%20la%20Rep%C3%BAblica%20Argentina.md"
          },
          {
            "title": "3. Estimación de la Actividad Económica",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Econom%C3%ADa/3.%20Estimaci%C3%B3n%20de%20la%20Actividad%20Econ%C3%B3mica.md"
          },
          {
            "title": "4. Inflación",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Econom%C3%ADa/4.%20Inflaci%C3%B3n.md"
          },
          {
            "title": "5. Desigualdad y Pobreza",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Econom%C3%ADa/5.%20Desigualdad%20y%20Pobreza.md"
          }
        ]
      }
    ]
  },
  {
    "name": "Ing. de Software",
    "count": 7,
    "topics": [
      {
        "name": "2do Parcial / Unidad 3",
        "notes": [
          {
            "title": "PPTX-VICENTÍN - Mejora de Procesos",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Ing.%20de%20Software/2do%20Parcial/Unidad%203/PPTX-VICENT%C3%8DN%20-%20Mejora%20de%20Procesos.md"
          }
        ]
      },
      {
        "name": "2do Parcial / Unidad 4",
        "notes": [
          {
            "title": "1.PPTX-VICENTÍN - Administración del Cambio",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Ing.%20de%20Software/2do%20Parcial/Unidad%204/1.PPTX-VICENT%C3%8DN%20-%20Administraci%C3%B3n%20del%20Cambio.md"
          },
          {
            "title": "2.PPTX-VICENTÍN - Despliegue",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Ing.%20de%20Software/2do%20Parcial/Unidad%204/2.PPTX-VICENT%C3%8DN%20-%20Despliegue.md"
          },
          {
            "title": "3.PPTX-VICENTÍN - Auditoria",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Ing.%20de%20Software/2do%20Parcial/Unidad%204/3.PPTX-VICENT%C3%8DN%20-%20Auditoria.md"
          },
          {
            "title": "4.PPTX-VICENTÍN - IEEE Std 1028-2008, IEEE Standard for Software Reviews and Audits",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Ing.%20de%20Software/2do%20Parcial/Unidad%204/4.PPTX-VICENT%C3%8DN%20-%20IEEE%20Std%201028-2008%2C%20IEEE%20Standard%20for%20Software%20Reviews%20and%20Audits.md"
          }
        ]
      },
      {
        "name": "2do Parcial / Unidad 5",
        "notes": [
          {
            "title": "PPTX-VICENTÍN - El proyecto de software y métricas del software",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Ing.%20de%20Software/2do%20Parcial/Unidad%205/PPTX-VICENT%C3%8DN%20-%20El%20proyecto%20de%20software%20y%20m%C3%A9tricas%20del%20software.md"
          }
        ]
      },
      {
        "name": "Ejercicios de Vicente",
        "notes": [
          {
            "title": "Control de Calidad - Vicente",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Ing.%20de%20Software/Ejercicios%20de%20Vicente/Control%20de%20Calidad%20-%20Vicente.md"
          }
        ]
      }
    ]
  },
  {
    "name": "Investigacion Operativa",
    "count": 9,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "Auditoría COBIT & ISO 27001",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Investigacion%20Operativa/Auditor%C3%ADa%20COBIT%20%26%20ISO%2027001.md"
          },
          {
            "title": "Distribuciones de Probabilidad",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Investigacion%20Operativa/Distribuciones%20de%20Probabilidad.md"
          },
          {
            "title": "Inv Operativa TP1",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Investigacion%20Operativa/Inv%20Operativa%20TP1.md"
          },
          {
            "title": "PL",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Investigacion%20Operativa/PL.md"
          },
          {
            "title": "Redes 2-6-26",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Investigacion%20Operativa/Redes%202-6-26.md"
          },
          {
            "title": "Sin título",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Investigacion%20Operativa/Sin%20t%C3%ADtulo.md"
          },
          {
            "title": "Sin título 1",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Investigacion%20Operativa/Sin%20t%C3%ADtulo%201.md"
          }
        ]
      },
      {
        "name": "Inventario",
        "notes": [
          {
            "title": "Inventarios Determinísticos",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Investigacion%20Operativa/Inventario/Inventarios%20Determin%C3%ADsticos.md"
          },
          {
            "title": "Inventarios Probabilísticos",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Investigacion%20Operativa/Inventario/Inventarios%20Probabil%C3%ADsticos.md"
          }
        ]
      }
    ]
  },
  {
    "name": "Legislación",
    "count": 15,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "Primera Reu - Notas 24-6-25",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Primera%20Reu%20-%20Notas%2024-6-25.md"
          },
          {
            "title": "Rebase",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Rebase.md"
          }
        ]
      },
      {
        "name": "Primer Parcial",
        "notes": [
          {
            "title": "Parcial",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Primer%20Parcial/Parcial.md"
          },
          {
            "title": "U1 El Derecho",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Primer%20Parcial/U1%20El%20Derecho.md"
          },
          {
            "title": "U2 Sujeto de Derecho",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Primer%20Parcial/U2%20Sujeto%20de%20Derecho.md"
          },
          {
            "title": "U3 Objeto de Derecho",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Primer%20Parcial/U3%20Objeto%20de%20Derecho.md"
          },
          {
            "title": "U4",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Primer%20Parcial/U4.md"
          },
          {
            "title": "U5 La Constitución Nacional. Sistema Normativo",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Primer%20Parcial/U5%20La%20Constituci%C3%B3n%20Nacional.%20Sistema%20Normativo.md"
          }
        ]
      },
      {
        "name": "Primera Revisión",
        "notes": [
          {
            "title": "Legislación",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Primera%20Revisi%C3%B3n/Legislaci%C3%B3n.md"
          }
        ]
      },
      {
        "name": "Segundo Parcial",
        "notes": [
          {
            "title": "Unidad 10",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Segundo%20Parcial/Unidad%2010.md"
          },
          {
            "title": "Unidad 11",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Segundo%20Parcial/Unidad%2011.md"
          },
          {
            "title": "Unidad 6",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Segundo%20Parcial/Unidad%206.md"
          },
          {
            "title": "Unidad 7",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Segundo%20Parcial/Unidad%207.md"
          },
          {
            "title": "Unidad 8",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Segundo%20Parcial/Unidad%208.md"
          },
          {
            "title": "Unidad 9",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Legislaci%C3%B3n/Segundo%20Parcial/Unidad%209.md"
          }
        ]
      }
    ]
  },
  {
    "name": "Matematica Superior",
    "count": 6,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "Preguntas",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Matematica%20Superior/Preguntas.md"
          },
          {
            "title": "Unidad Número 1",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Matematica%20Superior/Unidad%20N%C3%BAmero%201.md"
          },
          {
            "title": "Unidad Número 2",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Matematica%20Superior/Unidad%20N%C3%BAmero%202.md"
          },
          {
            "title": "Unidad Número 3",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Matematica%20Superior/Unidad%20N%C3%BAmero%203.md"
          },
          {
            "title": "Unidad Número 4",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Matematica%20Superior/Unidad%20N%C3%BAmero%204.md"
          },
          {
            "title": "Unidad Número 5",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/Matematica%20Superior/Unidad%20N%C3%BAmero%205.md"
          }
        ]
      }
    ]
  },
  {
    "name": "redes",
    "count": 1,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "subnetting",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/redes/subnetting.md"
          }
        ]
      }
    ]
  },
  {
    "name": "SSL",
    "count": 24,
    "topics": [
      {
        "name": null,
        "notes": [
          {
            "title": "Merge Unity",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/Merge%20Unity.md"
          }
        ]
      },
      {
        "name": "Merge Unity",
        "notes": [
          {
            "title": "U1-merged",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/Merge%20Unity/U1-merged.md"
          },
          {
            "title": "U2-merged",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/Merge%20Unity/U2-merged.md"
          },
          {
            "title": "U3-merged",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/Merge%20Unity/U3-merged.md"
          },
          {
            "title": "U4-merged",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/Merge%20Unity/U4-merged.md"
          }
        ]
      },
      {
        "name": "U1",
        "notes": [
          {
            "title": "Clase 1",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U1/Clase%201.md"
          },
          {
            "title": "Clase 2",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U1/Clase%202.md"
          },
          {
            "title": "Clase 3",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U1/Clase%203.md"
          },
          {
            "title": "Clase 5",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U1/Clase%205.md"
          }
        ]
      },
      {
        "name": "U2",
        "notes": [
          {
            "title": "Clase 11",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U2/Clase%2011.md"
          },
          {
            "title": "Clase 13",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U2/Clase%2013.md"
          },
          {
            "title": "Clase 15",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U2/Clase%2015.md"
          },
          {
            "title": "Clase 19",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U2/Clase%2019.md"
          },
          {
            "title": "Clase 21",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U2/Clase%2021.md"
          },
          {
            "title": "Clase 23",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U2/Clase%2023.md"
          },
          {
            "title": "Clase 9",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U2/Clase%209.md"
          }
        ]
      },
      {
        "name": "U3",
        "notes": [
          {
            "title": "Clase 27",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U3/Clase%2027.md"
          },
          {
            "title": "Clase 28",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U3/Clase%2028.md"
          },
          {
            "title": "Clase 29",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U3/Clase%2029.md"
          },
          {
            "title": "Clase 31",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U3/Clase%2031.md"
          },
          {
            "title": "Clase 33",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U3/Clase%2033.md"
          },
          {
            "title": "Clase 35",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U3/Clase%2035.md"
          }
        ]
      },
      {
        "name": "U4",
        "notes": [
          {
            "title": "Clase 39",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U4/Clase%2039.md"
          },
          {
            "title": "Clase 41",
            "url": "https://github.com/FranprzDev/apuntes-cli/blob/main/materiales/SSL/U4/Clase%2041.md"
          }
        ]
      }
    ]
  }
];
