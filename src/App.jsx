
import { useState } from 'react'
import './App.css'

const opciones = [
  'Datos Personales',
  'Certificados',
  'Histórico',
  'Avance Académico',
  'Boleta de Inscripción',
  'Casos Especiales',
  'Postulación a Beca Estudio de Apoyo y Práctica Preprofesional',
  'Malla Curricular',
  'Notas Semestrales',
  'Consulta Libros',
  'Pagos en Caja',
  'Bloqueos'
]

function App() {
  const [pantalla, setPantalla] = useState('inicio')
  const [registro, setRegistro] = useState('')
  const [clave, setClave] = useState('')
  const [facultadLibro, setFacultadLibro] = useState('(T) CS. EXACTAS Y TECNOLOGIA')
  const [codigoLibro, setCodigoLibro] = useState('')
  const [tituloLibro, setTituloLibro] = useState('')
  const [autorLibro, setAutorLibro] = useState('')
  const [palabraClaveLibro, setPalabraClaveLibro] = useState('')
  const [buscarLibros, setBuscarLibros] = useState(false)
  const [seccion, setSeccion] = useState('Datos Personales')
  const [menuAbierto, setMenuAbierto] = useState(true)
  const [semestreConsulta, setSemestreConsulta] = useState('')
  const [anioConsulta, setAnioConsulta] = useState('')
  const [consultaNotas, setConsultaNotas] = useState(false)
  const [pagosAbiertos, setPagosAbiertos] = useState([false, false])
  const [datos, setDatos] = useState({
    
    nombre: 'COPA ALGARANAZ CARMELO ELID',
    registro: '222152771',
    cedula: '8252837',
    carrera: 'MEDICINA',
    facultad: 'CIENCIAS DE LA SALUD HUMANA',
    correo: 'CARMELOCOPA790@GMAIL.COM',
    telefono: '62213582',
    direccion: ''
  })

  function entrar(e) {
    e.preventDefault()
    if (!registro.trim() || !clave.trim()) return

    setDatos(prev => ({ ...prev, registro }))
    setPantalla('perfil')
    setClave('')
  }

  function actualizar(campo, valor) {
    setDatos(prev => ({ ...prev, [campo]: valor }))
  }

  function contenido() {
    
if (seccion === 'Datos Personales') {
  const campos = [
    ['Registro', datos.registro || 'REGISTRO DE PRUEBA'],
    ['Apellidos y Nombres', datos.nombre],
    ['Cédula de Identidad', '8252837'],
    ['Sexo', 'MASCULINO'],
    ['Estado Civil', 'SOLTERO'],
    ['Fecha de Nacimiento', '30/12/2003'],
    ['País', 'BOLIVIA'],
    ['Departamento', 'SANTA CRUZ'],
    ['Provincia', 'ANDRES IBANEZ'],
    ['Nacionalidad', 'BOLIVIANA'],
    ['Dirección', 'AV.ANGEL SANDOVAL C/LOS CEIBOS'],
    ['Teléfono', '62213582'],
    ['Celular', '0'],
    ['Email', datos.correo || 'Carmelocopa790@gmail.com'],
    ['Modalidad de Ingreso', 'P.A.B.'],
    ['Periodo', '2/2022'],
    ['Tipo de Sangre', '?? RH+'],
    ['Título de Bachiller', '146517']
  ]

  return (
    <div className="datos-personales">
      <h2 className="datos-titulo">▮ DATOS PERSONALES</h2>

      <div className="datos-grid">
        {campos.map(([etiqueta, valor]) => (
          <label className="dato-campo" key={etiqueta}>
            <strong>{etiqueta}</strong>
            <div>{valor}</div>
          </label>
        ))}
      </div>

      <div className="foto-estudiante">
        <strong>Foto</strong>
        <div className="foto-marco">
          <img src="/imagenes/foto7.png" alt="Fotografía de demostración" />
        </div>
      </div>

      
    </div>
  )
}


    
if (seccion === 'Histórico') {
  const materias = [
  [1, '106 - 1', 'BIO108 - BIOLOGIA CELULAR', '08', '2-2022', '2022-06-24', 90, 80],
  [1, '106 - 1', 'BQM100 - FUNDAM. DE LA BIOQUIMICA', '08', '2-2022', '2022-06-24', 70, 80],
  [1, '106 - 1', 'ECO100 - ECOLOGIA', '08', '2-2022', '2022-06-24', 80, 80],

  [1, '129 - 1', 'MED100 - ANATOMIA HUMANA', '03', '1-2024', '2024-03-08', 78, 80.93],
  [1, '129 - 1', 'MED101 - HISTOLOGIA Y EMBRIOLOGIA', '03', '1-2024', '2024-03-08', 79, 80.93],
  [1, '129 - 1', 'SAP100 - SALUD PUBLICA I', 'M1', '1-2024', '2024-03-21', 80, 80.93],
  [1, '129 - 1', 'MAF100 - FORMACION SOCIOCULTURAL BOLIVIANA', 'A', '1-2024', '2024-03-21', 100, 80.93],

  [2, '129 - 1', 'SAP200 - SALUD PUBLICA II', 'VM', '3-2024', '2024-05-13', 97, 80.93],

  [2, '129 - 1', 'MED203 - BIOQUIMICA MEDICA', 'B', '1-2025', '2025-05-11', 69, 80.50],
  [2, '129 - 1', 'MED202 - FISIOLOGIA HUMANA', 'B', '1-2025', '2025-03-07', 79, 80.50],
  [2, '129 - 1', 'MED200 - ANATOMIA PATOLOGICA', 'A3', '1-2025', '2025-03-02', 82, 80.50],
  [2, '129 - 1', 'MED209 - PARASIT. Y MICOLOGIA MEDICA', 'A3', '1-2025', '2025-03-11', 80, 80.50],
  [2, '129 - 1', 'MED201 - BACTER. Y VIROLOGIA MEDICA', 'M0', '1-2025', '2025-03-16', 76, 80.50],

  [3, '129 - 1', 'CIR305 - CIRUGIA I', 'C1', '1-2026', '2026-05-15', 79, 79.32],
  [3, '129 - 1', 'MED304 - INFECTOLOGIA Y MED. TROPICAL', 'D1', '1-2026', '2026-03-25', 78, 79.32],
  [3, '129 - 1', 'SAP300 - SALUD PUBLICA III', 'D', '1-2026', '2026-05-26', 72, 79.32],
  [3, '129 - 1', 'MED301 - FISIOPATOLOGIA', 'B', '1-2026', '2026-03-27', 81, 79.32],
  [3, '129 - 1', 'MED302 - SEMIOLOGIA GENERAL', 'A3', '1-2026', '2026-03-28', 77, 79.32],
  [3, '129 - 1', 'MED303 - FARMACOLOGIA Y TERAPEUTICA', 'C4', '1-2026', '2026-03-29', 75, 79.32]
]

  return (
    <div className="historico-page">
      <div className="historico-top">
        <div className="historico-heading">Histórico</div>
        <button className="imprimir-historico"
          onClick={() => window.print()}>
          ▣ Imprimir
        </button>
      </div>

      <div className="historico-resumen">
        <div className="estudiante-resumen">
          <span>ESTUDIANTE:</span>
          <strong>{datos.registro || 'REGISTRO DE DEMOSTRACIÓN'}</strong>
          <b>{datos.nombre}</b>
          <small>Semestre/Año: 2-2022</small>
        </div>

        <div className="ppac-resumen">
          <strong>P.P.A.C. 79.32</strong>
          <span>P.P.A. 80 | P.P.A.E. 80</span>
          <span>(129 - 1) MEDICINA</span>
          <span>Ingreso: 1-2024 | PRESENCIAL | SANTA CRUZ</span>
        </div>
      </div>

      <div className="historico-scroll">
        <table className="historico-tabla">
          <thead>
            <tr>
              <th>NIVEL</th>
              <th>CARRERA</th>
              <th>MATERIA</th>
              <th>PERIODO</th>
              <th>NOTA</th>
            </tr>
          </thead>

          <tbody>
            {materias.map((m, i) => (
              <tr key={i}>
                <td>{m[0]}</td>
                <td>{m[1]}</td>
                <td className="materia-celda">
                  <strong>{m[2]}</strong>
                  <small>Grupo: {m[3]} | PRESENCIAL | SANTA CRUZ</small>
                </td>
                <td className="periodo-celda">
                  <strong>{m[4]}</strong>
                  <small>Fecha: {m[5]} | PPS: {m[7].toFixed(2).replace('.', ',')}</small>
                </td>
                <td className="nota-celda">{m[6]}</td>
              </tr>
            ))}
          </tbody>
                </table>
      </div>

      {/* Explicaciones de promedios */}
      <div className="historico-explicaciones">

        <div className="formula">
          <strong>PPA = Σ crédito de la materia x notas / Σ créditos</strong>
          <p>* Se toma en cuenta las materias con nota cero.</p>
          <p>* Se toma en cuenta todas las materias inscritas sin importar si tuvo más de una carrera.</p>
        </div>

        <div className="formula">
          <strong>PPAC = Σ crédito de la materia x notas / Σ créditos</strong>
          <p>* Se toma en cuenta las materias con nota cero.</p>
          <p>* Se toma en cuenta las materias de una carrera.</p>
        </div>

        <div className="formula">
          <strong>PPASC = Σ crédito de la materia x notas / Σ créditos</strong>
          <p>* No se toma en cuenta las materias con nota cero.</p>
        </div>

        <div className="historico-aviso">
          <span>AVISO:</span>
          <p>Documento no válido para trámites.</p>
        </div>

      </div>
    </div>
  )
}

if (seccion === 'Avance Académico') {
  const semestres = [
    {
      titulo: '1° SEMESTRE',
      materias: [
        ['MED100', 'ANATOMIA HUMANA', 'A2', 78, 'Aprobada'],
        ['MED101', 'HISTOLOGIA Y EMBRIOLOGIA', 'D2', 79, 'Aprobada'],
        ['MAF100', 'FORMACION SOCIOCULT. BOLIVIANA', 'BM', 100, 'Aprobada'],
        ['SAP100', 'SALUD PUBLICA I', 'HM', 80, 'Aprobada']
      ]
    },
    {
      titulo: '2° SEMESTRE',
      materias: [
        ['MED201', 'BACTER. Y VIROLOGIA MEDICA', 'M0', 76, 'Aprobada'],
        ['MED202', 'FISIOLOGIA HUMANA', 'E3', 79, 'Aprob/Corr.'],
        ['MED200', 'ANATOMIA PATOLOGICA', 'A3', 82, 'Aprobada'],
        ['MED203', 'BIOQUIMICA MEDICA', 'E3', 69, 'Aprob/Corr.'],
        ['SAP200', 'SALUD PUBLICA II', 'VM', 97, 'Aprobada'],
        ['MED209', 'PARASIT. Y MICOLOGIA MEDICA', 'A3', 80, 'Aprob/Corr.']
      ]
    },
    {
      titulo: '3° SEMESTRE',
      materias: [
        ['MED304', 'INFECTOLOGIA Y MED. TROPICAL', 'D1', 78, 'Aprobada'],
        ['CIR305', 'CIRUGIA I', 'C1', 79, 'Aprobada'],
        ['MED301', 'FISIOPATOLOGIA', 'B2', 81, 'Aprobada'],
        ['SAP300', 'SALUD PUBLICA III', 'D', 72, 'Aprobada'],
        ['MED302', 'SEMIOLOGIA GENERAL', 'A3', 77, 'Aprobada'],
        ['MED303', 'FARMACOLOGIA Y TERAPEUTICA', 'C4', 75, 'Aprobada']
      ]
    },
    {
      titulo: '4° SEMESTRE',
      materias: [
        ['CIR400', 'CIRUGIA II', '', null, 'Pendiente'],
        ['MED400', 'MEDICINA INTERNA I', '', null, 'Pendiente'],
        ['MED413', 'DERMATOLOGIA', '', null, 'Pendiente'],
        ['CIR401', 'TRAUMATOLOGIA Y ORTOPEDIA', '', null, 'Pendiente'],
        ['CIR402', 'OFTALMOLOGIA', '', null, 'Pendiente'],
        ['CIR403', 'ANESTESIOLOGIA', '', null, 'Pendiente'],
        ['SAP400', 'SALUD PUBLICA IV', '', null, 'Pendiente'],
        ['MED415', 'PSICOPATOLOGIA', '', null, 'Pendiente'],
        ['MED405', 'NEUROLOGIA', '', null, 'Pendiente']
      ]
    },
    {
      titulo: '5° SEMESTRE',
      materias: [
        ['CIR506', 'OTORRINOLARINGOLOGIA', '', null, 'Pendiente'],
        ['MED508', 'MEDICINA LEGAL Y ETICA MEDICA', '', null, 'Pendiente'],
        ['MED504', 'PEDIATRIA', '', null, 'Pendiente'],
        ['CIR505', 'GINECOLOGIA Y OBSTETRICIA', '', null, 'Pendiente'],
        ['MED500', 'MEDICINA INTERNA II', '', null, 'Pendiente'],
        ['MED501', 'PSIQUIATRIA Y SALUD MENTAL', '', null, 'Pendiente'],
        ['CIR500', 'CIRUGIA III', '', null, 'Pendiente']
      ]
    },
    {
      titulo: '6° SEMESTRE',
      materias: [
  ['MED600', 'INTERNADO ROTATORIO', '', null, 'Pendiente'],
  ['GRL001', 'MODALIDAD DE GRADUACION', '', null, 'Pendiente'],
  ['GDI001', 'GRADUACION DIRECTA', '', null, 'Pendiente']
]
    }
  ]

  return (
    <div className="avance-tabla-page">
      <div className="avance-tabla-encabezado">
        <h2>Avance Académico</h2>
        <button onClick={() => window.print()}>▣ Imprimir</button>
      </div>

      <div className="avance-estudiante">
        <div>
          <span>ESTUDIANTE:</span>
          <h2>{datos.registro}</h2>
          <strong>{datos.nombre}</strong>
        </div>
        <div className="avance-promedio">
          <strong>P.P.A.C. 79.32</strong>
          <span>(129-1) MEDICINA</span>
        </div>
      </div>

      <div className="avance-aviso">
        
      </div>

      {semestres.map((semestre) => (
        <section className="avance-semestre" key={semestre.titulo}>
          <h2>{semestre.titulo}</h2>

          <table>
            <thead>
              <tr>
                <th>SIGLA</th>
                <th>MATERIA</th>
                <th>GRUPO</th>
                <th>NOTA</th>
                <th>ESTADO</th>
              </tr>
            </thead>
            <tbody>
              {semestre.materias.map((materia) => (
                <tr key={materia[0]}>
                  <td>{materia[0]}</td>
                  <td>{materia[1]}</td>
                  <td>{materia[2]}</td>
                  <td>{materia[3] ?? ''}</td>
                  <td>{materia[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}

      <div className="avance-aviso-final">
        AVISO:
        <p>Documento no valido para tramites.</p>
      </div>
    </div>
  )
}

    if (seccion === 'Casos Especiales') {
  return (
    <div className="casos-especiales">
      <h2>
        <span className="casos-icono">▮</span>
        CASOS ESPECIALES
      </h2>

      <p>
        Consulte en esta sección la cantidad de casos especiales solicitados y ejecutados.
      </p>

      <div className="casos-vacio">
        No se encontraron registros de solicitud de caso especial.
      </div>

      <div className="casos-demo">
        
      </div>
    </div>
  )
}

  if (seccion === 'Postulación a Beca Estudio de Apoyo y Práctica Preprofesional') {
  return (
    <div className="postulacion-beca">
      <h2>
        <span>▮</span>
        POSTULACIÓN A BECA ESTUDIO DE APOYO Y PRÁCTICA PREPROFESIONAL
      </h2>

      <p className="beca-descripcion">
        Utiliza esta sección para enviar tu formulario de postulación a la Beca
        Estudio de Apoyo y Práctica Preprofesional. Asegúrate de cumplir con
        todos los requisitos antes de enviar tu solicitud.
      </p>

      <div className="beca-panel">
        <div className="beca-panel-titulo">
          Solicitudes de postulación registradas
        </div>

        <div className="beca-alerta">
          <h3>No se encontraron postulaciones</h3>
          <p>
            Actualmente no tiene ninguna postulación registrada.
            Cuando se solicite, aparecerá aquí.
          </p>
        </div>
      </div>

      <div className="beca-convocatoria">
        <h3>No existe convocatoria</h3>
        <p>Actualmente no existe ninguna convocatoria vigente.</p>
      </div>

      <div className="beca-demo">
        
      </div>
    </div>
  )
}
if (seccion === 'Notas Semestrales') {
  return (
    <div className="notas-semestrales">
      <h2>Notas semestrales</h2>

      <div className="notas-instrucciones">
        Ingrese el semestre y año (Gestión) que inscribió materias de las
        cuales desea ver sus notas.
        <br /><br />
        <strong>OBS:</strong> Si su carrera es anualizada, debe colocar
        <strong> Sem:1 </strong> y Año el que desea ver.
        (Verano Sem:3 y Mesa Sem:4)
      </div>

      <form
        className="notas-formulario"
        onSubmit={(e) => {
          e.preventDefault()
          setConsultaNotas(true)
        }}
      >
        <div className="notas-campo">
          <label>Sem.</label>
          <input
            type="number"
            min="1"
            max="4"
            value={semestreConsulta}
            onChange={(e) => {
              setSemestreConsulta(e.target.value)
              setConsultaNotas(false)
            }}
            required
          />
        </div>

        <div className="notas-campo">
          <label>Año</label>
          <input
            type="number"
            min="2000"
            max="2100"
            value={anioConsulta}
            onChange={(e) => {
              setAnioConsulta(e.target.value)
              setConsultaNotas(false)
            }}
            required
          />
        </div>

        <button type="submit">Aceptar</button>
      </form>

      {consultaNotas && (
        <div className="notas-mensaje">
          Consulta de demostración: no hay registros de notas conectados
          para el semestre {semestreConsulta} de la gestión {anioConsulta}.
        </div>
      )}

      <div className="notas-demo">
        
      </div>
    </div>
  )
}
if (seccion === 'Consulta Libros') {
  return (
    <div className="consulta-libros">
      <h2>CONSULTA DE LIBROS</h2>

      <h4>Elegir el criterio de búsqueda</h4>

      <div className="libros-formulario">
        <div className="libros-fila">
          <label>Facultad :</label>
          <select
            value={facultadLibro}
            onChange={(e) => setFacultadLibro(e.target.value)}
          >
            <option>(T) CS. EXACTAS Y TECNOLOGIA</option>
          </select>
        </div>

        <div className="libros-fila">
          <label>Codigo :</label>
          <input
            className="libro-codigo"
            value={codigoLibro}
            onChange={(e) => setCodigoLibro(e.target.value)}
          />
          <span className="libros-ejemplo">p.ej.: TES</span>
        </div>

        <div className="libros-fila">
          <label>Titulo :</label>
          <input
            value={tituloLibro}
            onChange={(e) => setTituloLibro(e.target.value)}
          />
          <button onClick={() => setBuscarLibros(true)}>Buscar</button>
          <span className="libros-ejemplo">p.ej.: *FISICA*</span>
        </div>

        <div className="libros-fila">
          <label>Autor :</label>
          <input
            value={autorLibro}
            onChange={(e) => setAutorLibro(e.target.value)}
          />
          <span className="libros-ejemplo">p.ej.: R*</span>
        </div>

        <div className="libros-fila">
          <label>Palabra Clave :</label>
          <input
            value={palabraClaveLibro}
            onChange={(e) => setPalabraClaveLibro(e.target.value)}
          />
          <button
            onClick={() => {
              setFacultadLibro('(T) CS. EXACTAS Y TECNOLOGIA')
              setCodigoLibro('')
              setTituloLibro('')
              setAutorLibro('')
              setPalabraClaveLibro('')
              setBuscarLibros(false)
            }}
          >
            Limpiar
          </button>
        </div>
      </div>

      <div className="libros-resultados">
        <strong>Resultado del Criterio de Busqueda</strong>
        <strong>Total Libros :</strong>
      </div>

      {buscarLibros && (
        <div className="libros-sin-resultados">
          No hay registros disponibles para esta consulta de demostración.
        </div>
      )}

      <div className="libros-demo">
        
      </div>
    </div>
  )
}
if (seccion === 'Pagos en Caja') {
  const alternarPago = (indice) => {
    setPagosAbiertos((actuales) =>
      actuales.map((abierto, i) => i === indice ? !abierto : abierto)
    )
  }

  const expandirTodos = () => setPagosAbiertos([true, true])
  const colapsarTodos = () => setPagosAbiertos([false, false])

  return (
    <div className="pagos-caja">
      <div className="pagos-encabezado">
        Reporte de PAGOS UAGRM
      </div>

      <div className="pagos-contenedor">
        <div className="pagos-datos">
          <div>
            <strong>Cédula de Identidad</strong>
            <span>8252837 SCZ</span>
          </div>

          <div>
            <strong>Nombre</strong>
            <span>COPA ALGARANAZ CARMELO ELID</span>
          </div>

          <div>
            <strong>Registro</strong>
            <span>222152771</span>
          </div>
        </div>

        <div className="pagos-botones">
          <button onClick={expandirTodos}>Expandir todos</button>
          <button onClick={colapsarTodos}>Colapsar todos</button>
        </div>

        <div className="pagos-lista">
          {['8252837', '222152771'].map((codigo, indice) => (
            <div className="pago-acordeon" key={indice}>
              <button
                className="pago-acordeon-cabecera"
                onClick={() => alternarPago(indice)}
              >
                <strong>
                  Pagos con Código: <span>{codigo}</span>
                </strong>

                <div className="pago-derecha">
                  <span className="pago-cantidad">0</span>
                  <span className={`pago-flecha ${pagosAbiertos[indice] ? 'abierta' : ''}`}>
                    ﹀
                  </span>
                </div>
              </button>

              {pagosAbiertos[indice] && (
                <div className="pago-contenido">
                  No hay registros de pagos disponibles en esta demostración.
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="pagos-aviso">
          Copyright DTIC-UAGRM © 2026
        </div>
      </div>
    </div>
  )
}
if (seccion === 'Bloqueos') {
  return (
    <div className="bloqueos-pagina">
      <div className="bloqueos-encabezado">
        <h2>Bloqueos</h2>

        <button
          className="bloqueos-imprimir"
          onClick={() => window.print()}
        >
          <span>▣</span> Imprimir
        </button>
      </div>

      <div className="bloqueos-tabla">
        <div className="bloqueos-fila bloqueos-cabecera">
          <div>CÓDIGO</div>
          <div>DESCRIPCIÓN</div>
          <div>PRÓRROGA</div>
          <div>PROCESO PARA DESBLOQUEO</div>
          <div>SEMESTRE</div>
          <div>AÑO</div>
          <div>CARR-PLAN</div>
        </div>

        <div className="bloqueos-fila bloqueos-vacio">
          <div>NO TIENE NINGÚN BLOQUEO</div>
        </div>
      </div>

      <div className="bloqueos-nota">
        <div>NOTA:</div>
        <div>
          Cualquier reclamo o consulta, por favor apersonarse por su CPD
          Facultativo, con las disculpas del caso.
        </div>
      </div>

      <div className="bloqueos-demo">
       
      </div>
    </div>
  )
}
    if (seccion === 'Malla Curricular') {
      const avances = [
        {
          año: 'Año 1',
          materias: [
            ['MED100', 'ANATOMIA HUMANA', 78, 'Aprobada'],
            ['MED101', 'HISTOLOGIA Y EMBRIOLOGIA', 79, 'Aprobada'],
            ['MAF100', 'FORMACION SOCIOCULT. BOLIVIANA', 100, 'Aprobada'],
            ['SAP100', 'SALUD PUBLICA I', 80, 'Aprobada']
          ]
        },
        {
          año: 'Año 2',
          materias: [
            ['MED201', 'BACTER. Y VIROLOGIA MEDICA', 76, 'Aprobada'],
            ['MED202', 'FISIOLOGIA HUMANA', 79, 'Aprob/Corr.'],
            ['MED200', 'ANATOMIA PATOLOGICA', 82, 'Aprobada'],
            ['MED203', 'BIOQUIMICA MEDICA', 69, 'Aprob/Corr.'],
            ['MED209', 'PARASIT. Y MICOLOGIA MEDICA', 80, 'Aprob/Corr.'],
            ['SAP200', 'SALUD PUBLICA II', 97, 'Aprobada']
          ]
        },
        {
          año: 'Año 3',
          materias: [
            ['MED304', 'INFECTOLOGIA Y MED. TROPICAL', 78, 'Aprobada'],
            ['CIR305', 'CIRUGIA I', 79, 'Aprobada'],
            ['MED301', 'FISIOPATOLOGIA', 81, 'Aprobada'],
            ['SAP300', 'SALUD PUBLICA III', 72, 'Aprobada'],
            ['MED302', 'SEMIOLOGIA GENERAL', 77, 'Aprobada'],
            ['MED303', 'FARMACOLOGIA Y TERAPEUTICA', 75, 'Aprobada']
          ]
        },
        {
          año: 'Año 4',
          materias: [
            ['CIR400', 'CIRUGIA II', null, 'Pendiente'],
            ['MED400', 'MEDICINA INTERNA I', null, 'Pendiente'],
            ['MED413', 'DERMATOLOGIA', null, 'Pendiente'],
            ['CIR401', 'TRAUMATOLOGIA Y ORTOPEDIA', null, 'Pendiente'],
            ['CIR402', 'OFTALMOLOGIA', null, 'Pendiente'],
            ['CIR403', 'ANESTESIOLOGIA', null, 'Pendiente'],
            ['SAP400', 'SALUD PUBLICA IV', null, 'Pendiente'],
            ['MED415', 'PSICOPATOLOGIA', null, 'Pendiente'],
            ['MED405', 'NEUROLOGIA', null, 'Pendiente']
          ]
        },
        {
          año: 'Año 5',
          materias: [
            ['CIR506', 'OTORRINOLARINGOLOGIA', null, 'Pendiente'],
            ['MED508', 'MEDICINA LEGAL Y ETICA MEDICA', null, 'Pendiente'],
            ['MED504', 'PEDIATRIA', null, 'Pendiente'],
            ['CIR505', 'GINECOLOGIA Y OBSTETRICIA', null, 'Pendiente'],
            ['MED500', 'MEDICINA INTERNA II', null, 'Pendiente'],
            ['MED501', 'PSIQUIATRIA Y SALUD MENTAL', null, 'Pendiente'],
            ['CIR500', 'CIRUGIA III', null, 'Pendiente']
          ]
        },
        {
          año: 'Año 6',
          materias: [
            ['MED600', 'INTERNADO ROTATORIO', null, 'Pendiente']
          ]
        }
      ]

      const titulacion = [
        ['GRL001', 'MODALIDAD DE GRADUACION'],
        ['GDI001', 'GRADUACION DIRECTA']
      ]

      return (
        <div className="avance-academico">
          {avances.map((grupo) => (
            <section className="bloque-anio" key={grupo.año}>
              <h2>▢ {grupo.año}</h2>

              <div className="materias-grid">
                {grupo.materias.map((materia) => (
                  <article className="materia-card" key={materia[0]}>
                    <div className="materia-superior">
                      <strong>{materia[0]}</strong>
                      <span className="materia-nota">
                        {materia[2] ?? '-'}
                        {materia[2] !== null && materia[2] >= 70 && (
                          <span className="aprobado-icono">✓</span>
                        )}
                      </span>
                    </div>

                    <span className="materia-tipo">Obligatoria</span>
                    <p>{materia[1]}</p>
                    <div className="materia-estado">
                      {materia[3]}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}

          <section className="bloque-anio bloque-titulacion">
            <h2>♙ Materias de Titulación</h2>
            <h3>Año 6</h3>

            <div className="materias-grid">
              {titulacion.map((materia) => (
                <article className="materia-card titulacion-card" key={materia[0]}>
                  <div className="materia-superior">
                    <strong>{materia[0]}</strong>
                    <span className="materia-nota">-</span>
                  </div>
                  <span className="materia-tipo">Titulación</span>
                  <p>{materia[1]}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )
    }
if (seccion === 'Boleta de Inscripción') {
  return (
    <div className="boleta-demo">

      <div className="boleta-encabezado">
        <h2>Boleta de Inscripción</h2>
        <button onClick={() => window.print()}>
          Imprimir
        </button>
      </div>

      <div className="boleta-titulo">
        <h1>Boleta de Inscripción</h1>
        <div className="boleta-estudiante">
          <strong>222152771</strong>
          <span>COPA ALGARAÑAZ CARMELO ELID</span>
          <span>8252837-SCZ</span>
        </div>
      </div>

      <div className="boleta-carrera">
        <div>
          <h2>129-1  MEDICINA</h2>
          <p>MODALIDAD: PRESENCIAL</p>
          <p>LOCALIDAD: SANTA CRUZ</p>
        </div>
        <strong>ORIGEN</strong>
      </div>

      <div className="boleta-tabla-contenedor">
        <table className="boleta-tabla">
          <thead>
            <tr>
              <th>PERIODO</th>
              <th>SIGLA</th>
              <th>GRUPO</th>
              <th>MATERIA</th>
              <th>MODALIDAD</th>
              <th>NIVEL</th>
              <th>HORARIO</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="7">
                No tiene materias inscritas.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="boleta-aviso">
        AVISO:
        <p>Documento no válido para trámites.</p>
      </div>

    </div>
  )
}

if (seccion === 'Certificados') {
  return (
    <div className="certificados-demo">
      <h2 className="certificados-titulo">
        <span>▮</span> CERTIFICADOS
      </h2>

      <p className="certificados-descripcion">
        Utiliza esta sección para emitir certificaciones oficiales de manera rápida y sencilla. Cada certificado tiene un tiempo de vigencia específico y puede ser verificado mediante un código QR impreso en el documento.
      </p>

      <div className="certificados-tarjeta">
        <div className="certificados-cabecera">
          Certificados emitidos
        </div>

        <div className="certificados-alerta">
          <h3>No se encontraron certificados emitidos</h3>
          <p>
            Actualmente no tiene certificados emitidos y con vigencia. Cuando se emitan certificados, aparecerán aquí.
      
          </p>
        </div>
      </div>
    </div>
  )
}

return (
      <>
        <h2>{seccion}</h2>
        <div className="seccion-vacia">
          <h3>{seccion}</h3>
          <p>
            Esta sección está preparada para incorporar su contenido
            siguiendo las capturas originales del PDF.
          </p>
        </div>
      </>
    )
  }

  
  
  if (pantalla === 'estudiante') {
    return (
      <main className="login-page">
        <header className="login-header">
          <div className="login-brand">
  <div className="login-seal">U</div>
  <div>
    <span>Universidad Autónoma</span>
    <strong>Gabriel René Moreno</strong>
  </div>
</div>
        </header>

        <section className="login-card">
          <div className="login-card-heading">
            Inicio de sesión
          </div>

          <form onSubmit={entrar}>
            <h2>Estudiantes</h2>

            <input
              value={registro}
              onChange={e => setRegistro(e.target.value)}
              placeholder="Código"
              aria-label="Código"
              required
            />

            <input
              type="password"
              value={clave}
              onChange={e => setClave(e.target.value)}
              placeholder="Contraseña"
              aria-label="Contraseña"
              required
            />

            <button type="submit">Iniciar sesión</button>

            <a href="#recuperacion">
              ¿Olvidaste tu contraseña?
            </a>

            <div className="login-divider">
              Acceso directo a:
            </div>

            <a href="#inscripcion">Inscripción Web</a>
            <a href="#seguimiento">Formulario de seguimiento a Titulados</a>
          </form>

          <button
            className="volver"
            onClick={() => setPantalla('inicio')}
          >
            Volver
          </button>
        </section>

        <footer className="login-footer">
          
        </footer>
      </main>
    )
  }



  if (pantalla === 'perfil') {
    return (
      <main className={`portal-demo ${menuAbierto ? '' : 'menu-cerrado'}`}>
  <header className="portal-header">

    <button
      className="portal-menu-toggle"
      onClick={() => setMenuAbierto(!menuAbierto)}
    >
      ☰ {menuAbierto ? 'Ocultar menú' : 'Mostrar menú'}
    </button>

    <div className="portal-fotos">
  <img src="/imagenes/foto1.png" alt="Estudiantes" />
  <img src="/imagenes/foto2.png" alt="Estudiantes" />
  <img src="/imagenes/foto3.png" alt="Estudiantes" />
</div>
</header>

        <aside className={`portal-sidebar ${menuAbierto ? '' : 'sidebar-oculto'}`}>
          <h3>Consultas<br />Estudiantes</h3>
          {opciones.map(opcion => (
            <button
              key={opcion}
              className={seccion === opcion ? 'activo' : ''}
              onClick={() => setSeccion(opcion)}
            >
              {opcion}
            </button>
          ))}
          <button onClick={() => setPantalla('inicio')}>
            Volver al inicio
          </button>
        </aside>

        <section className="portal-content">
          {contenido()}
        </section>
      </main>
    )
  }

  return (
    <main className="welcome-page">
      <header className="university-logo">
        <div className="seal">U</div>
        <div className="university-name">
          <span>Universidad Autónoma</span>
          <strong>Gabriel René Moreno</strong>
        </div>
      </header>

      <section className="welcome-content">
        <h1>Bienvenido al Perfil</h1>
        <h2>Elige tu tipo de cuenta</h2>

       <div className="account-options">
  <button className="account-option" onClick={() => setPantalla('estudiante')}>
    <img src="/imagenes/foto4.png" alt="Estudiante" />
  </button>

  <button className="account-option">
    <img src="/imagenes/foto5.png" alt="Docente" />
  </button>

  <button className="account-option">
    <img src="/imagenes/foto6.png" alt="Cuenta" />
  </button>
</div>

        <div className="bottom-links">
          <a href="#recuperacion">¿Olvidaste tu contraseña?</a>
          <a href="#servicios">
            Habilitación de servicios de cobros para personas externas
          </a>
        </div>
      </section>

    </main>
  )
}

export default App
