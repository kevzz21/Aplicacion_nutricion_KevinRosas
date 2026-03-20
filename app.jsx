const { useState } = React;

const USER      = window.USER;
const STEPS     = window.STEPS;
const LOGO_URL  = window.LOGO_URL;
const GOAL_MAP  = window.GOAL_MAP;
const NIVEL_MAP = window.NIVEL_MAP;

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ onExit }) {
  return (
    <nav className="navbar">
      <div className="navbar__logo"><img src={LOGO_URL} alt="Grupo Salinas" style={{height:"40px",width:"auto"}} /></div>
      <span className="navbar__center">App Nutrición</span>
      <button className="navbar__exit" onClick={onExit}>
        Salir <span className="navbar__exit-icon">⎋</span>
      </button>
    </nav>
  );
}

// ─── PANTALLA 1: BIENVENIDA ───────────────────────────────────────────────────
function WelcomeScreen({ onContinue }) {
  const [userData, setUserData] = useState({
  nombre: "",
  edad: "",
  correo: "",
  telefono: "",
  lugarTrabajo: ""
  });
  return (
    <div className="page">
      <div className="welcome">
        <div className="welcome__hero">
          <div className="welcome__hero-bg">
            <svg width="100%" height="100%" viewBox="0 0 900 220" preserveAspectRatio="xMidYMid slice"
              xmlns="http://www.w3.org/2000/svg" style={{position:"absolute",inset:0}} aria-hidden="true">
              <defs>
                <style>{`
                  .fn { font-size: 28px; font-family: sans-serif; }
                  .fn-sm { font-size: 20px; font-family: sans-serif; }
                  @keyframes floatUp {
                    0%   { transform: translateY(0px) rotate(0deg);   opacity:0.55; }
                    50%  { transform: translateY(-14px) rotate(8deg);  opacity:0.85; }
                    100% { transform: translateY(0px) rotate(0deg);   opacity:0.55; }
                  }
                  @keyframes floatDown {
                    0%   { transform: translateY(0px) rotate(0deg);   opacity:0.5; }
                    50%  { transform: translateY(12px) rotate(-6deg);  opacity:0.8; }
                    100% { transform: translateY(0px) rotate(0deg);   opacity:0.5; }
                  }
                  .f1 { animation: floatUp   3.5s ease-in-out infinite; }
                  .f2 { animation: floatDown 4.2s ease-in-out infinite; }
                  .f3 { animation: floatUp   5.0s ease-in-out infinite 0.5s; }
                  .f4 { animation: floatDown 3.8s ease-in-out infinite 1.0s; }
                  .f5 { animation: floatUp   4.6s ease-in-out infinite 0.3s; }
                  .f6 { animation: floatDown 5.2s ease-in-out infinite 0.8s; }
                  .f7 { animation: floatUp   3.9s ease-in-out infinite 1.2s; }
                  .f8 { animation: floatDown 4.4s ease-in-out infinite 0.6s; }
                  .f9 { animation: floatUp   5.5s ease-in-out infinite 0.2s; }
                  .f10{ animation: floatDown 3.6s ease-in-out infinite 1.5s; }
                  .f11{ animation: floatUp   4.8s ease-in-out infinite 0.9s; }
                  .f12{ animation: floatDown 4.1s ease-in-out infinite 0.4s; }

                  /* Yellow arc from Grupo Salinas logo */
                  @keyframes rotateArc {
                    0%   { transform: rotate(0deg);   }
                    100% { transform: rotate(360deg); }
                  }
                  .arc-group { transform-origin: 450px 110px; animation: rotateArc 18s linear infinite; opacity:0.07; }
                `}</style>
              </defs>

              {/* Slow rotating arc — nod to Grupo Salinas logo */}
              <g className="arc-group">
                <circle cx="450" cy="110" r="90" fill="none" stroke="#F5C518" strokeWidth="18"
                  strokeDasharray="200 400" strokeLinecap="round"/>
              </g>

              {/* Nutrition food emojis floating */}
              <text className="fn f1"  x="30"  y="60">🍎</text>
              <text className="fn f2"  x="110" y="170">🥑</text>
              <text className="fn-sm f3" x="185" y="40">🥦</text>
              <text className="fn f4"  x="260" y="185">🍌</text>
              <text className="fn-sm f5" x="340" y="55">🫐</text>
              <text className="fn f6"  x="420" y="190">🍊</text>
              <text className="fn-sm f7" x="510" y="35">🥕</text>
              <text className="fn f8"  x="580" y="175">🍇</text>
              <text className="fn-sm f9" x="648" y="50">🥝</text>
              <text className="fn f10" x="710" y="185">🥗</text>
              <text className="fn-sm f11" x="790" y="45">🍓</text>
              <text className="fn f12" x="845" y="160">💧</text>

              {/* Subtle yellow dots for depth */}
              <circle cx="70"  cy="150" r="5" fill="#F5C518" opacity="0.2">
                <animate attributeName="opacity" values="0.2;0.5;0.2" dur="3s" repeatCount="indefinite"/>
              </circle>
              <circle cx="380" cy="100" r="4" fill="#F5C518" opacity="0.15">
                <animate attributeName="opacity" values="0.15;0.4;0.15" dur="4s" repeatCount="indefinite"/>
              </circle>
              <circle cx="750" cy="90"  r="6" fill="#F5C518" opacity="0.2">
                <animate attributeName="opacity" values="0.2;0.45;0.2" dur="3.5s" repeatCount="indefinite"/>
              </circle>
              <circle cx="870" cy="60"  r="3" fill="#F5C518" opacity="0.18">
                <animate attributeName="opacity" values="0.18;0.4;0.18" dur="5s" repeatCount="indefinite"/>
              </circle>
            </svg>
          </div>
          <div style={{position:"relative", zIndex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:"12px"}}>
          <div className="welcome__avatar-wrap"><img src={USER.avatar} alt="Kevin" style={{width:"100%",height:"100%",objectFit:"cover"}} /></div>
          <p className="welcome__greeting">¡Bienvenido a la</p>
          <h1 className="welcome__name">App Nutricional!</h1>
          </div>
        </div>
        <div className="welcome__body">
          <p className="welcome__subtitle">Para comenzar, ayúdanos a verificar tus datos.</p>
          <div className="welcome__fields">
            <div className="field-group">
              <span className="field-group__label">
                <span className="field-group__label-icon">👤</span> Nombre
              </span>
              <input className="field-group__value" type="text" placeholder="Escribe tu nombre completo" value={userData.nombre} onChange={e => setUserData({ ...userData, nombre: e.target.value })} />
            </div>
            <div className="field-group">
              <span className="field-group__label">
                <span className="field-group__label-icon">📅</span> Edad
              </span>
              <input className="field-group__value" type="text" placeholder="Ej. 25 años" value={userData.edad} onChange={e => setUserData({...userData, edad: e.target.value})} />
            </div>
            <div className="field-group">
              <span className="field-group__label">
                <span className="field-group__label-icon">✉️</span> Correo electrónico
              </span>
              <input className="field-group__value" type="text" placeholder="tucorreo@gmail.com" value={userData.correo} onChange={e => setUserData({...userData, correo: e.target.value})} />
            </div>
            <div className="field-group">
              <span className="field-group__label">
                <span className="field-group__label-icon">📱</span> Teléfono celular
              </span>
              <input className="field-group__value" type="text" placeholder="Ej. 55 1234 5678" value={userData.telefono} onChange={e => setUserData({...userData, telefono: e.target.value})} />
            </div>
            <div className="field-group" style={{gridColumn: "span 2"}}>
              <span className="field-group__label">
                <span className="field-group__label-icon">📍</span> Lugar de trabajo
              </span>
              <input className="field-group__value" type="text" placeholder="Nombre de tu empresa" value={userData.lugarTrabajo} onChange={e => setUserData({...userData, lugarTrabajo: e.target.value})} />
            </div>
          </div>
          <div className="welcome__actions">
            <button className="btn-primary" onClick={onContinue}>Continuar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HEADER DEL CUESTIONARIO ──────────────────────────────────────────────────
function QuestionnaireHeader({ currentStep }) {
  return (
    <div className="q-header">
      <div className="q-header__left">
        <div className="q-header__avatar"><img src={USER.avatar} alt="Kevin" style={{width:"100%",height:"100%",objectFit:"cover"}} /></div>
        <div>
          <p className="q-header__module">Nutrición</p>
          <h2 className="q-header__name">Hola, {USER.primerNombre}</h2>
          <p className="q-header__desc">
            Para brindarte una mejor atención, contesta las siguientes preguntas.
            La información es confidencial y esencial para crear tu perfil.
          </p>
        </div>
      </div>
      <div className="steps-dots">
        {STEPS.map((step, i) => {
          const cls = i < currentStep
            ? "steps-dots__item steps-dots__item--done"
            : i === currentStep
            ? "steps-dots__item steps-dots__item--active"
            : "steps-dots__item";
          return (
            <React.Fragment key={i}>
              <div className={cls} title={step.label}>{step.icon}</div>
              {i < STEPS.length - 1 && <div className="steps-dots__dot" />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

// ─── PASO 1: OBJETIVOS ────────────────────────────────────────────────────────
function StepObjetivos({ data, onChange }) {
  const goals = [
    { id: "perdida", icon: "⚖️", label: "Pérdida de peso" },
    { id: "saludable", icon: "🥗", label: "Alimentación saludable" },
    { id: "muscular", icon: "💪", label: "Aumento de masa muscular" },
    { id: "enfermedades", icon: "🛡️", label: "Control de enfermedades" },
  ];
  const toggleGoal = (id) => {
    const current = data.objetivos || [];
    const next = current.includes(id)
      ? current.filter(g => g !== id)
      : [...current, id];
    onChange("objetivos", next);
  };
  return (
    <div>
      <h2 className="section-title">
        <span className="section-title__icon">⚖️</span> Objetivos
      </h2>
      <div className="form-row form-row--3">
        <div className="input-group">
          <label>¿Cuál es tu peso actual?</label>
          <input type="number" placeholder="0.00 kg" min="0" step="0.01"
            value={data.pesoActual || ""} onChange={e => onChange("pesoActual", e.target.value)} />
        </div>
        <div className="input-group">
          <label>¿Cuánto mides?</label>
          <input type="number" placeholder="0 cm" min="0" step="0.01"
            value={data.talla || ""} onChange={e => onChange("talla", e.target.value)} />
        </div>
        <div className="input-group">
          <label>¿Cuál es tu peso ideal?</label>
          <input type="number" placeholder="0.00 kg" min="0" step="0.01"
            value={data.pesoIdeal || ""} onChange={e => onChange("pesoIdeal", e.target.value)} />
        </div>
      </div>

      <p style={{fontSize:14, fontWeight:600, marginBottom:12}}>
        ¿Qué buscas al mejorar tu alimentación?
      </p>
      <div className="goal-cards" style={{marginBottom:28}}>
        {goals.map(g => (
          <div key={g.id}
            className={"goal-card" + ((data.objetivos||[]).includes(g.id) ? " goal-card--selected" : "")}
            role="button" tabIndex={0}
            onClick={() => toggleGoal(g.id)}
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleGoal(g.id); } }}>
            <span className="goal-card__icon">{g.icon}</span>
            {g.label}
          </div>
        ))}
      </div>

      <div className="form-row form-row--2">
        <div className="input-group">
          <label>¿Cuál ha sido tu peso mínimo en los últimos 5 años?</label>
          <input type="number" placeholder="0.00 kg" min="0" step="0.01"
            value={data.pesoMin || ""} onChange={e => onChange("pesoMin", e.target.value)} />
        </div>
        <div className="input-group">
          <label>¿Cuál ha sido tu peso máximo en los últimos 5 años?</label>
          <input type="number" placeholder="0.00 kg" min="0" step="0.01"
            value={data.pesoMax || ""} onChange={e => onChange("pesoMax", e.target.value)} />
        </div>
      </div>
    </div>
  );
}

// ─── RADIO COMPONENT ─────────────────────────────────────────────────────────
function RadioField({ label, value, onChange, name }) {
  return (
    <div className="radio-group">
      <label>{label}</label>
      <div className="radio-options">
        {["Sí", "No"].map(opt => (
          <div key={opt}
            className={"radio-option" + (value === opt ? " checked" : "")}
            onClick={() => onChange(opt)}>
            <div className="radio-dot" />
            <span>{opt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PASO 2: HISTORIAL MÉDICO ────────────────────────────────────────────────
function StepHistorial({ data, onChange }) {
  const familiares = data.familiares || [{ parentesco: "", afeccion: "" }];

  const updateFamiliar = (i, field, val) => {
    const arr = familiares.map((f, idx) => idx === i ? { ...f, [field]: val } : f);
    onChange("familiares", arr);
  };
  const addFamiliar = () => {
    onChange("familiares", [...familiares, { parentesco: "", afeccion: "" }]);
  };
  const removeFamiliar = (i) => {
    onChange("familiares", familiares.filter((_, idx) => idx !== i));
  };

  return (
    <div>
      <h2 className="section-title">
        <span className="section-title__icon">❤️</span> Historial médico
      </h2>

      <div className="form-row form-row--3" style={{marginBottom:24}}>
        <RadioField
          label="¿Padeces alguna enfermedad o afectación médica?"
          value={data.enfermedad}
          onChange={v => onChange("enfermedad", v)}
        />
        <RadioField
          label="¿Tienes alguna alergia?"
          value={data.alergia}
          onChange={v => {
            onChange("alergia", v);
            if (v === "No") onChange("alergiaDesc", "");
          }}
        />
        <RadioField
          label="¿Te han hecho alguna cirugía?"
          value={data.cirugia}
          onChange={v => {
            onChange("cirugia", v);
            if (v === "No") { onChange("cirugiaDesc", ""); onChange("cirugiaFecha", ""); }
          }}
        />
      </div>

      {data.alergia === "Sí" && (
        <div className="form-row form-row--1" style={{marginBottom:20}}>
          <div className="input-group">
            <label>Especifica tu alergia</label>
            <input type="text" placeholder="Ej. Fresas, nuez, mariscos"
              value={data.alergiaDesc || ""}
              onChange={e => onChange("alergiaDesc", e.target.value)} />
          </div>
        </div>
      )}

      {data.cirugia === "Sí" && (
        <div className="form-row form-row--2" style={{marginBottom:20}}>
          <div className="input-group">
            <label>Tipo de cirugía</label>
            <input type="text" placeholder="Ej. Miomectomía"
              value={data.cirugiaDesc || ""}
              onChange={e => onChange("cirugiaDesc", e.target.value)} />
          </div>
          <div className="input-group">
            <label>Fecha</label>
            <input type="date"
              value={data.cirugiaFecha || ""}
              onChange={e => onChange("cirugiaFecha", e.target.value)} />
          </div>
        </div>
      )}

      <p style={{fontSize:14, fontWeight:600, marginBottom:12}}>
        ¿Algún familiar directo ha sufrido alguna afección médica?
      </p>
      {familiares.map((fam, i) => (
        <div className="family-row" key={i}>
          <div className="input-group">
            <label>Parentesco familiar</label>
            <input type="text" placeholder="Ej. Abuelo Materno"
              value={fam.parentesco}
              onChange={e => updateFamiliar(i, "parentesco", e.target.value)} />
          </div>
          <div className="input-group">
            <label>Afectaciones médicas</label>
            <input type="text" placeholder="Ej. Cáncer de pulmón"
              value={fam.afeccion}
              onChange={e => updateFamiliar(i, "afeccion", e.target.value)} />
          </div>
          <button className="remove-btn" onClick={() => removeFamiliar(i)}>✕</button>
        </div>
      ))}
      <button className="add-row-btn" onClick={addFamiliar} style={{marginTop:10}}>
        + Agregar familiar
      </button>

      <div style={{borderTop:"1px solid var(--border)", marginTop:28, paddingTop:28}}>
        <p style={{fontSize:14, fontWeight:600, marginBottom:20}}>Antecedentes de tratamientos</p>
        <div className="form-row form-row--3" style={{marginBottom:24}}>
          <RadioField
            label="¿Has hecho dieta para bajar de peso?"
            value={data.dietaPeso}
            onChange={v => onChange("dietaPeso", v)}
          />
          <RadioField
            label="¿Has tomado medicamentos para bajar de peso?"
            value={data.medicamentosPeso}
            onChange={v => onChange("medicamentosPeso", v)}
          />
          <div>
            <RadioField
              label="¿Has tomado tratamientos reductivos anteriormente?"
              value={data.tratamientosReductivos}
              onChange={v => {
                onChange("tratamientosReductivos", v);
                if (v === "No") { onChange("tratamientoDesc", ""); onChange("tratamientoTiempo", ""); }
              }}
            />
            {data.tratamientosReductivos === "Sí" && (
              <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginTop:10}}>
                <div className="input-group">
                  <label>¿Cuál tratamiento?</label>
                  <input type="text" placeholder="ej. Cavitación"
                    value={data.tratamientoDesc || ""}
                    onChange={e => onChange("tratamientoDesc", e.target.value)} />
                </div>
                <div className="input-group">
                  <label>¿Por cuánto tiempo?</label>
                  <input type="text" placeholder="ej. 6 meses"
                    value={data.tratamientoTiempo || ""}
                    onChange={e => onChange("tratamientoTiempo", e.target.value)} />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="form-row form-row--2">
          <div>
            <RadioField
              label="¿Utilizas algún suplemento o tomas vitaminas de manera regular?"
              value={data.suplementosHist}
              onChange={v => {
                onChange("suplementosHist", v);
                if (v === "No") onChange("suplementosHistDesc", "");
              }}
            />
            {data.suplementosHist === "Sí" && (
              <div className="input-group" style={{marginTop:10}}>
                <label>¿Cuál?</label>
                <input type="text" placeholder="ej. Vitamina B, Proteínas"
                  value={data.suplementosHistDesc || ""}
                  onChange={e => onChange("suplementosHistDesc", e.target.value)} />
              </div>
            )}
          </div>
          <div>
            <RadioField
              label="¿Te has realizado estudios médicos recientes?"
              value={data.estudiosMedicos}
              onChange={v => {
                onChange("estudiosMedicos", v);
                if (v === "No") onChange("estudiosMedicosDesc", "");
              }}
            />
            {data.estudiosMedicos === "Sí" && (
              <div className="input-group" style={{marginTop:10}}>
                <label>¿Qué tipo de estudio médico?</label>
                <input type="text" placeholder="ej. Química Sanguínea, Hemoglobina, etc."
                  value={data.estudiosMedicosDesc || ""}
                  onChange={e => onChange("estudiosMedicosDesc", e.target.value)} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PASO 3: HÁBITOS ALIMENTICIOS ────────────────────────────────────────────
function StepHabitos({ data, onChange }) {
  const comidas = ["1","2","3","4","5","6+"];
  return (
    <div>
      <h2 className="section-title">
        <span className="section-title__icon">🥗</span> Hábitos alimenticios
      </h2>
      <div className="form-row form-row--2">
        <div>
          <p style={{fontSize:13, fontWeight:600, marginBottom:10}}>¿Cuántas comidas realizas al día?</p>
          <div style={{display:"flex", gap:10, flexWrap:"wrap"}}>
            {comidas.map(n => (
              <div key={n}
                role="button" tabIndex={0}
                onClick={() => onChange("comidasDia", n)}
                onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onChange("comidasDia", n); } }}
                style={{
                  width:44, height:44, borderRadius:"50%",
                  border: `2px solid ${data.comidasDia===n ? "var(--yellow)" : "var(--border)"}`,
                  background: data.comidasDia===n ? "var(--yellow)" : "var(--bg-white)",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontWeight:700, fontSize:14, cursor:"pointer",
                  transition: "all 0.2s"
                }}>{n}</div>
            ))}
          </div>
        </div>
        <RadioField
          label="¿Consumes suplementos alimenticios?"
          value={data.suplementos}
          onChange={v => {
            onChange("suplementos", v);
            if (v === "No") onChange("suplementosDesc", "");
          }}
        />
      </div>

      {data.suplementos === "Sí" && (
        <div className="form-row form-row--1">
          <div className="input-group">
            <label>¿Cuáles suplementos consumes?</label>
            <input type="text" placeholder="Ej. Proteína, vitamina D, omega 3"
              value={data.suplementosDesc || ""}
              onChange={e => onChange("suplementosDesc", e.target.value)} />
          </div>
        </div>
      )}

      <div className="form-row form-row--1" style={{marginTop:16}}>
        <div className="input-group">
          <label>Alimentos que te gustan o prefieres</label>
          <textarea rows={2} placeholder="Ej. Pollo, arroz, frutas..."
            value={data.alimentosGustan || ""}
            onChange={e => onChange("alimentosGustan", e.target.value)} />
        </div>
      </div>
      <div className="form-row form-row--1">
        <div className="input-group">
          <label>Alimentos que NO te gustan o evitas</label>
          <textarea rows={2} placeholder="Ej. Brócoli, mariscos..."
            value={data.alimentosNoGustan || ""}
            onChange={e => onChange("alimentosNoGustan", e.target.value)} />
        </div>
      </div>
      <div className="form-row form-row--2">
        <RadioField
          label="¿Consumes alcohol?"
          value={data.alcohol}
          onChange={v => onChange("alcohol", v)}
        />
        <RadioField
          label="¿Fumas?"
          value={data.fumas}
          onChange={v => onChange("fumas", v)}
        />
      </div>
    </div>
  );
}

// ─── PASO 4: ACTIVIDAD FÍSICA ─────────────────────────────────────────────────
function StepActividad({ data, onChange }) {
  const niveles = [
    { id: "sedentario", icon: "🪑", label: "Sedentario", sub: "Poco o nada de ejercicio" },
    { id: "ligero", icon: "🚶", label: "Ligero", sub: "1–3 días por semana" },
    { id: "moderado", icon: "🚴", label: "Moderado", sub: "3–5 días por semana" },
    { id: "activo", icon: "🏃", label: "Activo", sub: "6–7 días por semana" },
    { id: "muy_activo", icon: "🏋️", label: "Muy activo", sub: "Entrenamiento intenso" },
    { id: "atleta", icon: "🏅", label: "Atleta", sub: "Deporte de alto rendimiento" },
  ];
  return (
    <div>
      <h2 className="section-title">
        <span className="section-title__icon">🏃</span> Actividad física
      </h2>
      <p style={{fontSize:13, fontWeight:600, marginBottom:12}}>Nivel de actividad física</p>
      <div className="activity-cards" style={{marginBottom:28}}>
        {niveles.map(n => (
          <div key={n.id}
            className={"activity-card" + (data.nivelActividad===n.id ? " activity-card--selected" : "")}
            role="button" tabIndex={0}
            onClick={() => onChange("nivelActividad", n.id)}
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onChange("nivelActividad", n.id); } }}>
            <div className="activity-card__icon">{n.icon}</div>
            <div className="activity-card__label">{n.label}</div>
            <div className="activity-card__sub">{n.sub}</div>
          </div>
        ))}
      </div>
      <div className="form-row form-row--2">
        <div className="input-group">
          <label>¿Qué tipo de actividad o ejercicio realizas?</label>
          <input type="text" placeholder="Ej. Correr, nadar, yoga..."
            value={data.tipoEjercicio || ""}
            onChange={e => onChange("tipoEjercicio", e.target.value)} />
        </div>
        <div className="input-group">
          <label>¿Cuántos minutos dedicas por sesión?</label>
          <input type="number" placeholder="Ej. 45 min" min="0"
            value={data.minutosSesion || ""}
            onChange={e => onChange("minutosSesion", e.target.value)} />
        </div>
      </div>
    </div>
  );
}

// ─── PANTALLA DE REVISIÓN ─────────────────────────────────────────────────────
function ReviewScreen({ formData }) {
  const fmt = (v, suffix = "") => v ? v + suffix : "—";
  return (
    <div>
      <h2 className="section-title">
        <span className="section-title__icon">✅</span> Revisión de datos
      </h2>

      <div className="review-section">
        <h3>Datos personales</h3>
        <div className="review-grid">
          <div className="review-item"><label>Nombre</label><p>{USER.nombre}</p></div>
          <div className="review-item"><label>Edad</label><p>{USER.edad}</p></div>
          <div className="review-item"><label>Correo</label><p>{USER.correo}</p></div>
          <div className="review-item"><label>Teléfono</label><p>{USER.telefono}</p></div>
        </div>
      </div>

      <div className="review-section">
        <h3>Objetivos</h3>
        <div className="review-grid">
          <div className="review-item"><label>Peso actual</label><p>{fmt(formData.obj?.pesoActual, " kg")}</p></div>
          <div className="review-item"><label>Talla</label><p>{fmt(formData.obj?.talla, " cm")}</p></div>
          <div className="review-item"><label>Peso ideal</label><p>{fmt(formData.obj?.pesoIdeal, " kg")}</p></div>
          <div className="review-item">
            <label>Metas</label>
            <p>{(formData.obj?.objetivos||[]).map(g => GOAL_MAP[g]).join(", ") || "—"}</p>
          </div>
        </div>
      </div>

      <div className="review-section">
        <h3>Historial médico</h3>
        <div className="review-grid">
          <div className="review-item"><label>Enfermedad</label><p>{fmt(formData.hist?.enfermedad)}</p></div>
          <div className="review-item"><label>Alergia</label><p>{formData.hist?.alergia === "Sí" ? fmt(formData.hist?.alergiaDesc) : fmt(formData.hist?.alergia)}</p></div>
          <div className="review-item"><label>Cirugía</label><p>{formData.hist?.cirugia === "Sí" ? fmt(formData.hist?.cirugiaDesc) : fmt(formData.hist?.cirugia)}</p></div>
        </div>
      </div>

      <div className="review-section">
        <h3>Hábitos</h3>
        <div className="review-grid">
          <div className="review-item"><label>Comidas al día</label><p>{fmt(formData.hab?.comidasDia)}</p></div>
          <div className="review-item"><label>Suplementos</label><p>{fmt(formData.hab?.suplementos)}</p></div>
          <div className="review-item"><label>Alcohol</label><p>{fmt(formData.hab?.alcohol)}</p></div>
          <div className="review-item"><label>Fuma</label><p>{fmt(formData.hab?.fumas)}</p></div>
        </div>
      </div>

      <div className="review-section">
        <h3>Actividad física</h3>
        <div className="review-grid">
          <div className="review-item"><label>Nivel</label><p>{fmt(NIVEL_MAP[formData.act?.nivelActividad])}</p></div>
          <div className="review-item"><label>Ejercicio</label><p>{fmt(formData.act?.tipoEjercicio)}</p></div>
          <div className="review-item"><label>Duración</label><p>{fmt(formData.act?.minutosSesion, " min")}</p></div>
        </div>
      </div>
    </div>
  );
}

// ─── PANTALLA FINAL ───────────────────────────────────────────────────────────
function SuccessScreen({ onRestart }) {
  return (
    <div style={{
      display:"flex", flexDirection:"column", alignItems:"center",
      justifyContent:"center", minHeight:"60vh", textAlign:"center", padding:32
    }}>
      <div style={{
        width:80, height:80, borderRadius:"50%",
        background:"var(--yellow)", display:"flex",
        alignItems:"center", justifyContent:"center",
        fontSize:36, marginBottom:24
      }}>✓</div>
      <h2 style={{fontSize:24, fontWeight:700, marginBottom:12}}>¡Perfil completado!</h2>
      <p style={{color:"var(--text-secondary)", maxWidth:360, lineHeight:1.6, marginBottom:32}}>
        Tus datos han sido enviados correctamente. Tu nutricionista los revisará
        y se pondrá en contacto contigo muy pronto.
      </p>
      <button className="btn-primary" onClick={onRestart}>Volver al inicio</button>
    </div>
  );
}

// ─── APP PRINCIPAL ────────────────────────────────────────────────────────────
function App() {
  const [screen, setScreen] = useState("welcome"); // welcome | questionnaire | success
  const [step, setStep] = useState(0);             // 0-3 = pasos, 4 = revisión
  const [errors, setErrors] = useState([]);

  const [objData, setObjData] = useState({});
  const [histData, setHistData] = useState({ familiares: [{ parentesco: "", afeccion: "" }] });
  const [habData, setHabData] = useState({});
  const [actData, setActData] = useState({});

  const updateObj  = (k, v) => setObjData(d => ({...d, [k]:v}));
  const updateHist = (k, v) => setHistData(d => ({...d, [k]:v}));
  const updateHab  = (k, v) => setHabData(d => ({...d, [k]:v}));
  const updateAct  = (k, v) => setActData(d => ({...d, [k]:v}));

  const resetForm = () => {
    setScreen("welcome"); setStep(0); setErrors([]);
    setObjData({}); setHistData({ familiares: [{ parentesco: "", afeccion: "" }] });
    setHabData({}); setActData({});
  };

  const totalSteps = 4; // 0-3 pasos + revisión en step=4

  const validate = () => {
    const errs = [];
    if (step === 0) {
      if (!objData.pesoActual) errs.push("Peso actual es requerido");
      if (!objData.talla) errs.push("Talla es requerida");
      if (!(objData.objetivos && objData.objetivos.length > 0)) errs.push("Selecciona al menos un objetivo");
    }
    if (step === 3) {
      if (!actData.nivelActividad) errs.push("Selecciona tu nivel de actividad física");
    }
    return errs;
  };

  const handleNext = () => {
    const errs = validate();
    if (errs.length > 0) { setErrors(errs); return; }
    setErrors([]);
    if (step < totalSteps) setStep(s => s + 1);
    else setScreen("success");
  };
  const handleBack = () => {
    setErrors([]);
    if (step > 0) setStep(s => s - 1);
  };

  if (screen === "welcome") {
    return (
      <>
        <Navbar onExit={() => window.location.reload()} />
        <WelcomeScreen onContinue={() => setScreen("questionnaire")} />
      </>
    );
  }

  if (screen === "success") {
    return (
      <>
        <Navbar onExit={resetForm} />
        <div className="page">
          <div style={{background:"var(--bg-white)"}}>
            <SuccessScreen onRestart={resetForm} />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar onExit={resetForm} />
      <div className="page">
        <QuestionnaireHeader currentStep={step} />
        <div className="form-body">
          {step === 0 && <StepObjetivos data={objData} onChange={updateObj} />}
          {step === 1 && <StepHistorial data={histData} onChange={updateHist} />}
          {step === 2 && <StepHabitos   data={habData}  onChange={updateHab}  />}
          {step === 3 && <StepActividad data={actData}  onChange={updateAct}  />}
          {step === 4 && (
            <ReviewScreen formData={{
              obj: objData, hist: histData, hab: habData, act: actData
            }} />
          )}
        </div>
        <div className="form-footer">
          {errors.length > 0 && (
            <div style={{color:"#E24B4A", fontSize:13, fontWeight:500, textAlign:"center", marginBottom:4}}>
              {errors.map((e, i) => <div key={i}>{e}</div>)}
            </div>
          )}
          <button className="btn-primary" onClick={handleNext}>
            {step === 4 ? "Confirmar y enviar" : "Continuar"}
          </button>
          {step > 0
            ? <button className="btn-ghost" onClick={handleBack}>← Regresar</button>
            : <button className="btn-ghost" onClick={resetForm}>
                Deseo continuar después
              </button>
          }
        </div>
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

