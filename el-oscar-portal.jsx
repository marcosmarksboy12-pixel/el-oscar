import { useState, useEffect, useRef } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, CartesianGrid } from "recharts";

const C = {
  navy: "#0D1F5C",
  navyDark: "#081240",
  navyMid: "#162876",
  accent: "#1E40AF",
  gold: "#C9920A",
  goldLight: "#F5C842",
  white: "#FFFFFF",
  bg: "#F3F6FD",
  surface: "#EBF0FB",
  border: "rgba(13,31,92,0.1)",
  text: "#1A1A3E",
  muted: "#5A6785",
  success: "#059669",
  danger: "#DC2626",
  warn: "#D97706",
};

const STUDENTS = [
  { id:"2024001", name:"Ana Beatriz Santos", pass:"aluno123", class:"12ª A", year:"2024/2025",
    avatar:"AB", gender:"F",
    grades:[
      {sub:"Matemática",    t1:16, t2:17, t3:15, ex:16},
      {sub:"Física",        t1:14, t2:15, t3:16, ex:15},
      {sub:"Química",       t1:13, t2:14, t3:14, ex:14},
      {sub:"Língua Port.",  t1:17, t2:18, t3:17, ex:17},
      {sub:"História",      t1:15, t2:16, t3:15, ex:15},
      {sub:"Inglês",        t1:18, t2:17, t3:18, ex:18},
    ],
    schedule:[
      {day:"2ª",  slots:["Matemática","Física","","Inglês","Química"]},
      {day:"3ª",  slots:["Port.","História","","Matemática","Física"]},
      {day:"4ª",  slots:["Inglês","Química","","Port.","História"]},
      {day:"5ª",  slots:["Matemática","Port.","","Física","Inglês"]},
      {day:"6ª",  slots:["Química","História","","Matemática",""]},
    ],
    messages:[
      {from:"Direção", date:"15 Mai", text:"Parabéns pelo seu excelente desempenho no 3º trimestre!", read:true},
      {from:"Prof. Silva", date:"12 Mai", text:"Lembre-se da avaliação de Física na próxima semana.", read:false},
    ]
  },
  { id:"2024002", name:"Carlos Mendes Sousa", pass:"aluno123", class:"12ª B", year:"2024/2025",
    avatar:"CM", gender:"M",
    grades:[
      {sub:"Matemática",    t1:12, t2:13, t3:11, ex:12},
      {sub:"Física",        t1:10, t2:11, t3:12, ex:11},
      {sub:"Química",       t1:11, t2:10, t3:12, ex:11},
      {sub:"Língua Port.",  t1:14, t2:13, t3:14, ex:13},
      {sub:"História",      t1:13, t2:12, t3:13, ex:12},
      {sub:"Inglês",        t1:15, t2:14, t3:15, ex:14},
    ],
    schedule:[],
    messages:[]
  }
];

const TEACHERS = [
  { id:"prof.silva", pass:"prof123", name:"Dr. José Silva", avatar:"JS", subject:"Física & Química",
    classes:["12ª A","12ª B","11ª A"],
    students: STUDENTS
  }
];

const ADMIN = { id:"direcao", pass:"admin123" };

function avg(g){ return Math.round(((g.t1+g.t2+g.t3)*0.3+g.ex*0.4+g.t1*0.1+g.t2*0.1+g.t3*0.1)/1.4*10)/10; }
function finalAvg(grades){ return (grades.reduce((a,g)=>a+avg(g),0)/grades.length).toFixed(1); }

const COURSES = [
  {icon:"ti-cpu", name:"Engenharia Informática", desc:"Programação, redes, sistemas e inteligência artificial aplicada."},
  {icon:"ti-bolt", name:"Engenharia Electrónica", desc:"Electrónica analógica, digital, telecomunicações e automação."},
  {icon:"ti-building-bank", name:"Gestão de Empresas", desc:"Finanças, marketing, recursos humanos e empreendedorismo."},
  {icon:"ti-heartbeat", name:"Saúde & Biomédica", desc:"Ciências da saúde, laboratório clínico e biomedicina."},
  {icon:"ti-chart-line", name:"Contabilidade & Fisc.", desc:"Contabilidade pública, fiscal e auditoria empresarial."},
  {icon:"ti-tools", name:"Engenharia Civil", desc:"Estruturas, urbanismo, hidráulica e construção civil."},
];

const NEWS = [
  {date:"18 Mai 2025", title:"Inscrições abertas para o Ano Letivo 2025/2026", cat:"Institucional"},
  {date:"10 Mai 2025", title:"Instituto El-Óscar entre os melhores de Angola", cat:"Destaque"},
  {date:"02 Mai 2025", title:"Workshop de Inteligência Artificial para estudantes", cat:"Evento"},
];

const STATS_OVERVIEW = {
  students: 1247, teachers: 89, courses: 24, approved: 91,
  monthly:[
    {m:"Set",a:210},{m:"Out",a:198},{m:"Nov",a:225},{m:"Dez",a:187},
    {m:"Jan",a:240},{m:"Fev",a:228},{m:"Mar",a:215},{m:"Abr",a:232},{m:"Mai",a:244},
  ],
  byClass:[
    {c:"10ª",ap:88},{c:"11ª",ap:91},{c:"12ª",ap:93},
  ]
};

const PIE_DATA=[{name:"Aprovados",v:91},{name:"Reprovados",v:6},{name:"Desistências",v:3}];
const PIE_COLORS=[C.success,"#EF4444","#94A3B8"];

export default function App() {
  const [view, setView] = useState("landing");
  const [loginRole, setLoginRole] = useState(null);
  const [user, setUser] = useState(null);
  const [dashTab, setDashTab] = useState("overview");
  const [loginError, setLoginError] = useState("");
  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [dark, setDark] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [gradeEdit, setGradeEdit] = useState(null);

  const bg = dark ? "#0D1220" : C.bg;
  const cardBg = dark ? "#141E3A" : C.white;
  const textPrimary = dark ? "#E8EEFF" : C.text;
  const textSec = dark ? "#8B9BC8" : C.muted;

  function doLogin() {
    setLoginError("");
    if(loginRole==="student"){
      const s = STUDENTS.find(s=>s.id===loginId && s.pass===loginPass);
      if(s){ setUser({role:"student",...s}); setView("dashboard"); setDashTab("grades"); }
      else setLoginError("Número de aluno ou palavra-passe incorrectos.");
    } else if(loginRole==="teacher"){
      const t = TEACHERS.find(t=>t.id===loginId && t.pass===loginPass);
      if(t){ setUser({role:"teacher",...t}); setView("dashboard"); setDashTab("classes"); }
      else setLoginError("Credenciais inválidas.");
    } else if(loginRole==="admin"){
      if(loginId===ADMIN.id && loginPass===ADMIN.pass){ setUser({role:"admin",name:"Direcção Geral"}); setView("dashboard"); setDashTab("overview"); }
      else setLoginError("Acesso não autorizado.");
    }
  }

  function doLogout(){ setUser(null); setView("landing"); setLoginRole(null); setLoginId(""); setLoginPass(""); }

  const styles = {
    app:{ fontFamily:"'Segoe UI',system-ui,sans-serif", minHeight:"100vh", background:bg, color:textPrimary, transition:"background 0.3s" },
  };

  if(view==="landing") return <div style={styles.app}><LandingPage dark={dark} setDark={setDark} cardBg={cardBg} textPrimary={textPrimary} textSec={textSec} navOpen={navOpen} setNavOpen={setNavOpen} onPortal={()=>setView("login")} /></div>;
  if(view==="login") return <div style={styles.app}><LoginPage dark={dark} cardBg={cardBg} textPrimary={textPrimary} textSec={textSec} role={loginRole} setRole={setLoginRole} id={loginId} setId={setLoginId} pass={loginPass} setPass={setLoginPass} error={loginError} onLogin={doLogin} onBack={()=>setView("landing")} /></div>;
  if(view==="dashboard"){
    if(user?.role==="student") return <div style={styles.app}><StudentDash user={user} dark={dark} setDark={setDark} cardBg={cardBg} textPrimary={textPrimary} textSec={textSec} tab={dashTab} setTab={setDashTab} onLogout={doLogout} /></div>;
    if(user?.role==="teacher") return <div style={styles.app}><TeacherDash user={user} dark={dark} setDark={setDark} cardBg={cardBg} textPrimary={textPrimary} textSec={textSec} tab={dashTab} setTab={setDashTab} onLogout={doLogout} gradeEdit={gradeEdit} setGradeEdit={setGradeEdit} /></div>;
    if(user?.role==="admin") return <div style={styles.app}><AdminDash user={user} dark={dark} setDark={setDark} cardBg={cardBg} textPrimary={textPrimary} textSec={textSec} tab={dashTab} setTab={setDashTab} onLogout={doLogout} /></div>;
  }
  return null;
}

function LandingPage({dark,setDark,cardBg,textPrimary,textSec,navOpen,setNavOpen,onPortal}){
  const [scroll,setScroll]=useState(0);
  useEffect(()=>{ const h=()=>setScroll(window.scrollY); window.addEventListener("scroll",h); return()=>window.removeEventListener("scroll",h); },[]);
  const navBg = scroll>60 ? `rgba(13,31,92,0.97)` : `rgba(13,31,92,0.15)`;

  return (
    <div>
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,backdropFilter:"blur(16px)",background:navBg,borderBottom:"1px solid rgba(255,255,255,0.1)",transition:"background 0.4s",padding:"0 5%"}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",height:68}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:40,height:40,borderRadius:10,background:`linear-gradient(135deg,${C.goldLight},${C.gold})`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:16,color:C.navyDark}}>EO</div>
            <span style={{color:"#fff",fontWeight:700,fontSize:15,letterSpacing:0.5}}>Instituto El-Óscar</span>
          </div>
          <div style={{display:"flex",gap:28,alignItems:"center"}}>
            {["Início","Sobre","Cursos","Professores","Notícias","Contactos"].map(n=>(
              <a key={n} href="#" style={{color:"rgba(255,255,255,0.85)",fontSize:13,textDecoration:"none",fontWeight:500,transition:"color 0.2s"}}
                onMouseEnter={e=>e.target.style.color="#fff"} onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.85)"}>{n}</a>
            ))}
            <button onClick={onPortal} style={{background:`linear-gradient(135deg,${C.gold},${C.goldLight})`,color:C.navyDark,border:"none",borderRadius:8,padding:"8px 20px",fontWeight:700,fontSize:13,cursor:"pointer"}}>
              Portal Acadêmico
            </button>
            <button onClick={()=>setDark(d=>!d)} style={{background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:8,width:36,height:36,cursor:"pointer",color:"#fff",fontSize:14}}>
              <i className={dark?"ti ti-sun":"ti ti-moon"} />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <div style={{minHeight:"100vh",background:`linear-gradient(145deg, ${C.navyDark} 0%, ${C.navyMid} 45%, #1E3A8A 100%)`,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden",paddingTop:68}}>
        {/* Decorative circles */}
        {[{s:600,x:"70%",y:"10%",o:0.05},{s:400,x:"80%",y:"60%",o:0.07},{s:300,x:"5%",y:"70%",o:0.05},{s:200,x:"20%",y:"15%",o:0.06}].map((c,i)=>(
          <div key={i} style={{position:"absolute",width:c.s,height:c.s,borderRadius:"50%",border:`1px solid rgba(255,255,255,${c.o})`,left:c.x,top:c.y,transform:"translate(-50%,-50%)",pointerEvents:"none"}} />
        ))}
        <div style={{position:"absolute",top:"15%",right:"8%",width:280,height:280,opacity:0.06,background:`radial-gradient(circle, ${C.goldLight}, transparent)`,borderRadius:"50%"}} />
        <div style={{maxWidth:1200,width:"100%",padding:"0 5%",display:"flex",alignItems:"center",gap:60,zIndex:2}}>
          <div style={{flex:1}}>
            <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(201,146,10,0.15)",border:"1px solid rgba(201,146,10,0.3)",borderRadius:100,padding:"6px 16px",marginBottom:24}}>
              <div style={{width:6,height:6,borderRadius:"50%",background:C.goldLight}} />
              <span style={{color:C.goldLight,fontSize:12,fontWeight:600,letterSpacing:1}}>ANO LETIVO 2024/2025</span>
            </div>
            <h1 style={{color:"#fff",fontSize:"clamp(32px,4.5vw,56px)",fontWeight:800,lineHeight:1.15,margin:"0 0 16px"}}>
              Formando os<br/><span style={{background:`linear-gradient(90deg,${C.goldLight},#FDE68A)`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Profissionais</span><br/>do Futuro
            </h1>
            <p style={{color:"rgba(255,255,255,0.7)",fontSize:17,lineHeight:1.7,maxWidth:520,margin:"0 0 36px"}}>
              Excelência académica, tecnologia avançada e formação de qualidade internacional. O seu futuro começa aqui.
            </p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              <button onClick={onPortal} style={{background:`linear-gradient(135deg,${C.gold},${C.goldLight})`,color:C.navyDark,border:"none",borderRadius:10,padding:"14px 32px",fontWeight:700,fontSize:15,cursor:"pointer",display:"flex",alignItems:"center",gap:8}}>
                <i className="ti ti-login" /> Entrar no Portal Acadêmico
              </button>
              <button style={{background:"rgba(255,255,255,0.08)",color:"#fff",border:"1px solid rgba(255,255,255,0.2)",borderRadius:10,padding:"14px 24px",fontWeight:600,fontSize:15,cursor:"pointer"}}>
                Conhecer os Cursos
              </button>
            </div>
          </div>
          <div style={{flex:0.85,display:"flex",justifyContent:"flex-end"}}>
            <HeroVisual />
          </div>
        </div>
        <div style={{position:"absolute",bottom:0,left:0,right:0,height:80,background:`linear-gradient(transparent, ${dark?"#0D1220":C.bg})`}} />
      </div>

      {/* STATS */}
      <div style={{background:C.navy,padding:"28px 5%"}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:0}}>
          {[{v:"1.247",l:"Estudantes Activos",i:"ti-users"},{v:"89",l:"Professores Qualificados",i:"ti-school"},{v:"24",l:"Cursos Disponíveis",i:"ti-book"},{v:"91%",l:"Taxa de Aprovação",i:"ti-trophy"}].map((s,i)=>(
            <div key={i} style={{textAlign:"center",padding:"16px 24px",borderRight:i<3?"1px solid rgba(255,255,255,0.1)":"none"}}>
              <i className={`ti ${s.i}`} style={{fontSize:22,color:C.goldLight,display:"block",marginBottom:6}} />
              <div style={{color:"#fff",fontSize:26,fontWeight:800}}>{s.v}</div>
              <div style={{color:"rgba(255,255,255,0.6)",fontSize:12,marginTop:2}}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <Section id="sobre" bg={dark?"#0D1220":C.bg}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center"}}>
          <div>
            <Tag>SOBRE NÓS</Tag>
            <h2 style={{fontSize:36,fontWeight:800,color:dark?"#E8EEFF":C.text,margin:"12px 0 20px",lineHeight:1.25}}>Uma instituição de referência em Angola</h2>
            <p style={{color:dark?"#8B9BC8":C.muted,lineHeight:1.8,marginBottom:16}}>
              O Instituto Privado Politécnico El-Óscar foi fundado com a missão de proporcionar educação de excelência, preparando os estudantes para os desafios do mercado global com sólida formação técnica e científica.
            </p>
            <p style={{color:dark?"#8B9BC8":C.muted,lineHeight:1.8,marginBottom:28}}>
              Com infraestruturas modernas, corpo docente altamente qualificado e parcerias internacionais, somos referência nacional em ensino politécnico de qualidade.
            </p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              {["Laboratórios equipados","Biblioteca digital","Parcerias internacionais","Ensino bilíngue"].map(f=>(
                <div key={f} style={{display:"flex",alignItems:"center",gap:8}}>
                  <i className="ti ti-circle-check-filled" style={{color:C.success,fontSize:16}} />
                  <span style={{fontSize:13,color:dark?"#CBD5E1":C.text}}>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
            {[{v:"15+",l:"Anos de Excelência"},{v:"4.8★",l:"Avaliação dos Alunos"},{v:"200+",l:"Empresas Parceiras"},{v:"95%",l:"Empregabilidade"}].map((c,i)=>(
              <div key={i} style={{background:i===1?C.navy:dark?"#141E3A":C.white,borderRadius:14,padding:"24px 20px",textAlign:"center",border:`1px solid ${dark?"rgba(255,255,255,0.07)":C.border}`}}>
                <div style={{fontSize:28,fontWeight:800,color:i===1?C.goldLight:C.navy}}>{c.v}</div>
                <div style={{fontSize:12,color:i===1?"rgba(255,255,255,0.7)":dark?"#8B9BC8":C.muted,marginTop:4}}>{c.l}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* COURSES */}
      <Section bg={dark?"#111827":C.surface}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:48}}>
            <Tag>FORMAÇÃO</Tag>
            <h2 style={{fontSize:36,fontWeight:800,color:dark?"#E8EEFF":C.text,margin:"12px 0 12px"}}>Cursos & Programas</h2>
            <p style={{color:dark?"#8B9BC8":C.muted,maxWidth:500,margin:"0 auto"}}>Programas académicos de nível superior alinhados com as exigências do mercado internacional.</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}}>
            {COURSES.map((c,i)=>(
              <div key={i} style={{background:dark?"#141E3A":C.white,borderRadius:14,padding:"28px 24px",border:`1px solid ${dark?"rgba(255,255,255,0.07)":C.border}`,cursor:"pointer",transition:"transform 0.2s",}}
                onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"} onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
                <div style={{width:48,height:48,borderRadius:12,background:`${C.navy}15`,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:16}}>
                  <i className={`ti ${c.icon}`} style={{fontSize:22,color:C.navy}} />
                </div>
                <div style={{fontWeight:700,fontSize:15,color:dark?"#E8EEFF":C.text,marginBottom:8}}>{c.name}</div>
                <div style={{fontSize:13,color:dark?"#8B9BC8":C.muted,lineHeight:1.6}}>{c.desc}</div>
                <div style={{marginTop:16,display:"flex",alignItems:"center",gap:4,color:C.navy,fontSize:13,fontWeight:600}}>
                  <span>Saber mais</span><i className="ti ti-arrow-right" style={{fontSize:14}} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* NEWS */}
      <Section bg={dark?"#0D1220":C.bg}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:40}}>
            <Tag>ACTUALIDADES</Tag>
            <h2 style={{fontSize:36,fontWeight:800,color:dark?"#E8EEFF":C.text,margin:"12px 0"}}>Notícias & Eventos</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}}>
            {NEWS.map((n,i)=>(
              <div key={i} style={{background:dark?"#141E3A":C.white,borderRadius:14,overflow:"hidden",border:`1px solid ${dark?"rgba(255,255,255,0.07)":C.border}`}}>
                <div style={{height:6,background:`linear-gradient(90deg,${C.navy},${C.accent})`}} />
                <div style={{padding:"20px 20px 24px"}}>
                  <span style={{background:`${C.navy}15`,color:C.navy,fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:100}}>{n.cat}</span>
                  <div style={{color:dark?"#E8EEFF":C.text,fontWeight:700,fontSize:15,margin:"12px 0 8px",lineHeight:1.4}}>{n.title}</div>
                  <div style={{color:dark?"#8B9BC8":C.muted,fontSize:12}}><i className="ti ti-calendar" style={{marginRight:4}} />{n.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <div style={{background:`linear-gradient(135deg,${C.navyDark},${C.navy})`,padding:"64px 5%",textAlign:"center"}}>
        <h2 style={{color:"#fff",fontSize:36,fontWeight:800,margin:"0 0 12px"}}>Pronto para começar?</h2>
        <p style={{color:"rgba(255,255,255,0.7)",marginBottom:32,fontSize:16}}>Faça parte da nossa família académica e construa o seu futuro.</p>
        <div style={{display:"flex",gap:12,justifyContent:"center"}}>
          <button onClick={onPortal} style={{background:`linear-gradient(135deg,${C.gold},${C.goldLight})`,color:C.navyDark,border:"none",borderRadius:10,padding:"14px 32px",fontWeight:700,fontSize:15,cursor:"pointer"}}>
            <i className="ti ti-login" style={{marginRight:8}} />Aceder ao Portal
          </button>
          <button style={{background:"rgba(255,255,255,0.08)",color:"#fff",border:"1px solid rgba(255,255,255,0.2)",borderRadius:10,padding:"14px 24px",fontWeight:600,fontSize:15,cursor:"pointer"}}>
            Mais Informações
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{background:C.navyDark,padding:"40px 5% 24px",color:"rgba(255,255,255,0.6)",fontSize:13}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:40,marginBottom:32}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
              <div style={{width:36,height:36,borderRadius:8,background:`linear-gradient(135deg,${C.goldLight},${C.gold})`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:14,color:C.navyDark}}>EO</div>
              <span style={{color:"#fff",fontWeight:700}}>Instituto El-Óscar</span>
            </div>
            <p style={{lineHeight:1.7,maxWidth:260}}>Formando profissionais de excelência para os desafios do século XXI em Angola e no mundo.</p>
          </div>
          {[{t:"Ensino",links:["Licenciatura","Pós-Graduação","Cursos Técnicos","E-Learning"]},{t:"Instituição",links:["Sobre Nós","Missão","Corpo Docente","Parcerias"]},{t:"Contacto",links:["Luanda, Angola","Tel: +244 923 000 000","geral@el-oscar.ao","Seg–Sex: 08h–18h"]}].map(col=>(
            <div key={col.t}>
              <div style={{color:"#fff",fontWeight:700,marginBottom:12}}>{col.t}</div>
              {col.links.map(l=><div key={l} style={{marginBottom:6}}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,0.08)",paddingTop:20,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span>© 2025 Instituto Privado Politécnico El-Óscar. Todos os direitos reservados.</span>
          <span>🇦🇴 Luanda, Angola</span>
        </div>
      </footer>
    </div>
  );
}

function HeroVisual(){
  return (
    <div style={{width:380,height:420,position:"relative"}}>
      {/* Main card */}
      <div style={{position:"absolute",top:20,left:20,right:0,bottom:0,background:"rgba(255,255,255,0.06)",backdropFilter:"blur(10px)",borderRadius:20,border:"1px solid rgba(255,255,255,0.12)",padding:24}}>
        <div style={{borderBottom:"1px solid rgba(255,255,255,0.1)",paddingBottom:16,marginBottom:16}}>
          <div style={{color:"rgba(255,255,255,0.5)",fontSize:11,fontWeight:600,letterSpacing:1,marginBottom:4}}>DESEMPENHO ACADÉMICO</div>
          <div style={{color:"#fff",fontSize:22,fontWeight:800}}>Ana Beatriz Santos</div>
          <div style={{color:"rgba(255,255,255,0.6)",fontSize:12}}>12ª Classe A · Nº 2024001</div>
        </div>
        {[{s:"Matemática",v:16,c:C.goldLight},{s:"Física",v:15,c:"#60A5FA"},{s:"Língua Port.",v:17,c:"#34D399"},{s:"Inglês",v:18,c:"#F472B6"}].map((g,i)=>(
          <div key={i} style={{marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
              <span style={{color:"rgba(255,255,255,0.7)",fontSize:12}}>{g.s}</span>
              <span style={{color:g.c,fontWeight:700,fontSize:13}}>{g.v}/20</span>
            </div>
            <div style={{background:"rgba(255,255,255,0.1)",borderRadius:100,height:4}}>
              <div style={{width:`${(g.v/20)*100}%`,height:"100%",borderRadius:100,background:g.c}} />
            </div>
          </div>
        ))}
        <div style={{marginTop:20,background:"rgba(201,146,10,0.2)",borderRadius:10,padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{color:C.goldLight,fontSize:13,fontWeight:600}}>Média Geral</span>
          <span style={{color:C.goldLight,fontSize:22,fontWeight:800}}>16.5 / 20</span>
        </div>
      </div>
      {/* Floating badge */}
      <div style={{position:"absolute",top:0,right:-10,background:C.gold,borderRadius:10,padding:"8px 14px",color:"#fff",fontWeight:700,fontSize:12,boxShadow:"0 4px 20px rgba(201,146,10,0.4)"}}>
        ★ Aprovado
      </div>
    </div>
  );
}

function Tag({children}){
  return <span style={{display:"inline-block",background:`${C.navy}12`,color:C.navy,fontSize:11,fontWeight:700,letterSpacing:1.5,padding:"4px 14px",borderRadius:100}}>{children}</span>;
}

function Section({children,bg,id}){
  return <section id={id} style={{padding:"72px 5%",background:bg}}>{children}</section>;
}

function LoginPage({dark,cardBg,textPrimary,textSec,role,setRole,id,setId,pass,setPass,error,onLogin,onBack}){
  const bg = dark?"#0D1220":C.bg;
  const ROLES=[{k:"student",l:"Aluno",i:"ti-user-graduate",d:"Área do estudante"},{k:"teacher",l:"Professor",i:"ti-school",d:"Painel docente"},{k:"admin",l:"Direcção",i:"ti-shield-check",d:"Administração"}];
  const DEMO={student:{id:"2024001",pass:"aluno123"},teacher:{id:"prof.silva",pass:"prof123"},admin:{id:"direcao",pass:"admin123"}};
  return (
    <div style={{minHeight:"100vh",background:`linear-gradient(145deg,${C.navyDark},${C.navy})`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24}}>
      <button onClick={onBack} style={{position:"fixed",top:20,left:20,background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:8,padding:"8px 16px",color:"#fff",cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",gap:6}}>
        <i className="ti ti-arrow-left" />Voltar
      </button>
      <div style={{marginBottom:32,textAlign:"center"}}>
        <div style={{width:56,height:56,borderRadius:14,background:`linear-gradient(135deg,${C.goldLight},${C.gold})`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",fontSize:22,fontWeight:800,color:C.navyDark}}>EO</div>
        <div style={{color:"#fff",fontWeight:800,fontSize:22}}>Instituto El-Óscar</div>
        <div style={{color:"rgba(255,255,255,0.6)",fontSize:14,marginTop:4}}>Portal Académico</div>
      </div>

      <div style={{background:"rgba(255,255,255,0.04)",backdropFilter:"blur(20px)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:20,padding:"32px 36px",width:"100%",maxWidth:480}}>
        {!role ? (
          <>
            <div style={{color:"rgba(255,255,255,0.8)",textAlign:"center",marginBottom:24,fontSize:15,fontWeight:600}}>Seleccione o tipo de acesso</div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {ROLES.map(r=>(
                <button key={r.k} onClick={()=>setRole(r.k)} style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:12,padding:"16px 20px",cursor:"pointer",display:"flex",alignItems:"center",gap:16,transition:"all 0.2s",textAlign:"left"}}
                  onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,0.1)";e.currentTarget.style.borderColor=C.goldLight;}}
                  onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.06)";e.currentTarget.style.borderColor="rgba(255,255,255,0.12)";}}>
                  <div style={{width:44,height:44,borderRadius:10,background:`${C.gold}25`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <i className={`ti ${r.i}`} style={{fontSize:20,color:C.goldLight}} />
                  </div>
                  <div>
                    <div style={{color:"#fff",fontWeight:700,fontSize:15}}>{r.l}</div>
                    <div style={{color:"rgba(255,255,255,0.5)",fontSize:12}}>{r.d}</div>
                  </div>
                  <i className="ti ti-chevron-right" style={{marginLeft:"auto",color:"rgba(255,255,255,0.4)",fontSize:16}} />
                </button>
              ))}
            </div>
          </>
        ):(
          <>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:24}}>
              <button onClick={()=>setRole(null)} style={{background:"rgba(255,255,255,0.06)",border:"none",borderRadius:8,width:30,height:30,cursor:"pointer",color:"rgba(255,255,255,0.7)",fontSize:14}}>
                <i className="ti ti-arrow-left" />
              </button>
              <span style={{color:"rgba(255,255,255,0.8)",fontWeight:600}}>
                Acesso: {ROLES.find(r=>r.k===role)?.l}
              </span>
            </div>
            <div style={{marginBottom:16}}>
              <label style={{color:"rgba(255,255,255,0.7)",fontSize:12,fontWeight:600,display:"block",marginBottom:6}}>
                {role==="student"?"NÚMERO DE ESTUDANTE":"UTILIZADOR"}
              </label>
              <input value={id} onChange={e=>setId(e.target.value)} style={{width:"100%",boxSizing:"border-box",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:10,padding:"11px 14px",color:"#fff",fontSize:14,outline:"none"}} placeholder={role==="student"?"Ex: 2024001":"Ex: prof.silva"} />
            </div>
            <div style={{marginBottom:8}}>
              <label style={{color:"rgba(255,255,255,0.7)",fontSize:12,fontWeight:600,display:"block",marginBottom:6}}>PALAVRA-PASSE</label>
              <input value={pass} onChange={e=>setPass(e.target.value)} type="password" onKeyDown={e=>e.key==="Enter"&&onLogin()} style={{width:"100%",boxSizing:"border-box",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:10,padding:"11px 14px",color:"#fff",fontSize:14,outline:"none"}} placeholder="••••••••" />
            </div>
            {error && <div style={{color:"#FCA5A5",fontSize:12,marginBottom:12,padding:"8px 12px",background:"rgba(239,68,68,0.1)",borderRadius:8,border:"1px solid rgba(239,68,68,0.2)"}}><i className="ti ti-alert-circle" style={{marginRight:6}} />{error}</div>}
            <button onClick={onLogin} style={{width:"100%",background:`linear-gradient(135deg,${C.gold},${C.goldLight})`,color:C.navyDark,border:"none",borderRadius:10,padding:"13px",fontWeight:700,fontSize:15,cursor:"pointer",marginTop:8}}>
              <i className="ti ti-login" style={{marginRight:8}} />Entrar
            </button>
            <div style={{marginTop:16,padding:"12px 14px",background:"rgba(255,255,255,0.04)",borderRadius:10,border:"1px solid rgba(255,255,255,0.08)"}}>
              <div style={{color:"rgba(255,255,255,0.5)",fontSize:11,fontWeight:600,marginBottom:6}}>CREDENCIAIS DEMO</div>
              <div style={{color:"rgba(255,255,255,0.7)",fontSize:12}}>
                Utilizador: <b style={{color:C.goldLight}}>{DEMO[role]?.id}</b> · Senha: <b style={{color:C.goldLight}}>{DEMO[role]?.pass}</b>
              </div>
              <button onClick={()=>{setId(DEMO[role].id);setPass(DEMO[role].pass);}} style={{marginTop:8,background:"rgba(201,146,10,0.15)",border:"1px solid rgba(201,146,10,0.25)",borderRadius:6,padding:"4px 12px",color:C.goldLight,fontSize:11,cursor:"pointer",fontWeight:600}}>
                Preencher automaticamente
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function DashLayout({user,dark,setDark,cardBg,textPrimary,textSec,tab,setTab,onLogout,navItems,children}){
  const [collapsed,setCollapsed]=useState(false);
  const avatarBg = user.role==="student"?C.navy:user.role==="teacher"?"#1D6A3A":"#6B21A8";
  return (
    <div style={{display:"flex",minHeight:"100vh",background:dark?"#0D1220":C.bg}}>
      {/* Sidebar */}
      <div style={{width:collapsed?68:230,background:dark?C.navyDark:C.navy,transition:"width 0.3s",flexShrink:0,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{padding:"20px 16px",borderBottom:"1px solid rgba(255,255,255,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          {!collapsed && <div style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:32,height:32,borderRadius:8,background:`linear-gradient(135deg,${C.goldLight},${C.gold})`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:13,color:C.navyDark,flexShrink:0}}>EO</div>
            <span style={{color:"#fff",fontSize:12,fontWeight:700,whiteSpace:"nowrap"}}>El-Óscar</span>
          </div>}
          <button onClick={()=>setCollapsed(c=>!c)} style={{background:"rgba(255,255,255,0.06)",border:"none",borderRadius:6,width:28,height:28,cursor:"pointer",color:"rgba(255,255,255,0.6)",fontSize:14,flexShrink:0,marginLeft:collapsed?4:0}}>
            <i className={collapsed?"ti ti-layout-sidebar-right":"ti ti-layout-sidebar"} />
          </button>
        </div>
        {/* User info */}
        <div style={{padding:"16px",borderBottom:"1px solid rgba(255,255,255,0.08)",display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:36,height:36,borderRadius:9,background:avatarBg,border:"2px solid rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:13,flexShrink:0}}>
            {user.avatar||user.name?.slice(0,2).toUpperCase()}
          </div>
          {!collapsed && <div style={{overflow:"hidden"}}>
            <div style={{color:"#fff",fontSize:13,fontWeight:700,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{user.name}</div>
            <div style={{color:"rgba(255,255,255,0.5)",fontSize:11}}>{user.role==="student"?"Estudante":user.role==="teacher"?"Professor":"Direcção"}</div>
          </div>}
        </div>
        {/* Nav */}
        <nav style={{flex:1,padding:"8px 8px",overflowY:"auto"}}>
          {navItems.map(n=>(
            <button key={n.k} onClick={()=>setTab(n.k)} style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"9px 10px",borderRadius:8,marginBottom:2,background:tab===n.k?"rgba(255,255,255,0.12)":"transparent",border:"none",cursor:"pointer",color:tab===n.k?"#fff":"rgba(255,255,255,0.55)",fontWeight:tab===n.k?600:400,fontSize:13,transition:"all 0.15s",textAlign:"left"}}>
              <i className={`ti ${n.i}`} style={{fontSize:17,flexShrink:0}} />
              {!collapsed && <span style={{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{n.l}</span>}
            </button>
          ))}
        </nav>
        <div style={{padding:"12px 8px",borderTop:"1px solid rgba(255,255,255,0.08)"}}>
          <button onClick={()=>setDark(d=>!d)} style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"9px 10px",borderRadius:8,background:"transparent",border:"none",cursor:"pointer",color:"rgba(255,255,255,0.55)",fontSize:13,marginBottom:4,textAlign:"left"}}>
            <i className={`ti ${dark?"ti-sun":"ti-moon"}`} style={{fontSize:17,flexShrink:0}} />
            {!collapsed && <span>{dark?"Modo Claro":"Modo Escuro"}</span>}
          </button>
          <button onClick={onLogout} style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"9px 10px",borderRadius:8,background:"transparent",border:"none",cursor:"pointer",color:"rgba(239,68,68,0.7)",fontSize:13,textAlign:"left"}}>
            <i className="ti ti-logout" style={{fontSize:17,flexShrink:0}} />
            {!collapsed && <span>Terminar Sessão</span>}
          </button>
        </div>
      </div>
      {/* Main */}
      <div style={{flex:1,overflow:"auto",display:"flex",flexDirection:"column"}}>
        {children}
      </div>
    </div>
  );
}

function StudentDash({user,dark,setDark,cardBg,textPrimary,textSec,tab,setTab,onLogout}){
  const navItems=[
    {k:"grades",l:"Notas & Boletim",i:"ti-clipboard-list"},
    {k:"schedule",l:"Horário",i:"ti-calendar"},
    {k:"history",l:"Histórico",i:"ti-history"},
    {k:"messages",l:"Mensagens",i:"ti-message"},
  ];
  const avg5 = parseFloat(finalAvg(user.grades));
  const perfData = user.grades.map(g=>({sub:g.sub.slice(0,5),med:avg(g)}));
  const trimData=[
    {t:"T1",med:+(user.grades.reduce((a,g)=>a+g.t1,0)/user.grades.length).toFixed(1)},
    {t:"T2",med:+(user.grades.reduce((a,g)=>a+g.t2,0)/user.grades.length).toFixed(1)},
    {t:"T3",med:+(user.grades.reduce((a,g)=>a+g.t3,0)/user.grades.length).toFixed(1)},
    {t:"Exam",med:+(user.grades.reduce((a,g)=>a+g.ex,0)/user.grades.length).toFixed(1)},
  ];
  const approved = avg5>=10;

  return (
    <DashLayout user={user} dark={dark} setDark={setDark} cardBg={cardBg} textPrimary={textPrimary} textSec={textSec} tab={tab} setTab={setTab} onLogout={onLogout} navItems={navItems}>
      {/* Header */}
      <div style={{background:dark?"#141E3A":C.white,borderBottom:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"16px 28px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h1 style={{margin:0,fontSize:18,fontWeight:700,color:textPrimary}}>
            {tab==="grades"&&"Notas & Boletim"}{tab==="schedule"&&"Horário Escolar"}{tab==="history"&&"Histórico Académico"}{tab==="messages"&&"Mensagens"}
          </h1>
          <p style={{margin:0,fontSize:12,color:textSec}}>Ano Letivo {user.year} · Turma {user.class}</p>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{textAlign:"right"}}>
            <div style={{fontWeight:700,color:textPrimary,fontSize:14}}>{user.name}</div>
            <div style={{fontSize:11,color:textSec}}>Nº {user.id}</div>
          </div>
          <div style={{width:40,height:40,borderRadius:10,background:C.navy,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:14}}>{user.avatar}</div>
        </div>
      </div>

      <div style={{padding:"24px 28px",flex:1}}>
        {tab==="grades" && (
          <div>
            {/* Summary cards */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:24}}>
              {[
                {l:"Média Geral",v:`${avg5}/20`,i:"ti-chart-bar",c:avg5>=14?C.success:avg5>=10?C.gold:C.danger},
                {l:"Disciplinas",v:`${user.grades.length}`,i:"ti-book",c:C.navy},
                {l:"Situação",v:approved?"Aprovado":"Risco",i:"ti-certificate",c:approved?C.success:C.danger},
                {l:"Ranking",v:"3º lugar",i:"ti-trophy",c:C.gold},
              ].map((c,i)=>(
                <div key={i} style={{background:dark?"#141E3A":C.white,borderRadius:12,padding:"16px 18px",border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <div>
                      <div style={{fontSize:11,color:textSec,fontWeight:600,marginBottom:4}}>{c.l}</div>
                      <div style={{fontSize:22,fontWeight:800,color:c.c}}>{c.v}</div>
                    </div>
                    <div style={{width:36,height:36,borderRadius:8,background:`${c.c}15`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <i className={`ti ${c.i}`} style={{fontSize:18,color:c.c}} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1.6fr 1fr",gap:20,marginBottom:24}}>
              {/* Grades table */}
              <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,overflow:"hidden"}}>
                <div style={{padding:"14px 18px",borderBottom:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontWeight:700,color:textPrimary,fontSize:14}}>Tabela de Notas</span>
                  <button style={{background:C.navy,color:"#fff",border:"none",borderRadius:7,padding:"5px 12px",fontSize:11,cursor:"pointer",fontWeight:600,display:"flex",alignItems:"center",gap:6}}>
                    <i className="ti ti-download" />PDF
                  </button>
                </div>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                  <thead>
                    <tr style={{background:dark?"rgba(255,255,255,0.03)":C.bg}}>
                      {["Disciplina","T1","T2","T3","Exame","Média","Status"].map(h=>(
                        <th key={h} style={{padding:"10px 14px",textAlign:h==="Disciplina"?"left":"center",color:textSec,fontWeight:600,fontSize:11,letterSpacing:0.5}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {user.grades.map((g,i)=>{
                      const m=avg(g);
                      return (
                        <tr key={i} style={{borderTop:`1px solid ${dark?"rgba(255,255,255,0.04)":C.border}`}}>
                          <td style={{padding:"10px 14px",fontWeight:600,color:textPrimary}}>{g.sub}</td>
                          {[g.t1,g.t2,g.t3,g.ex].map((v,j)=>(
                            <td key={j} style={{padding:"10px 14px",textAlign:"center",color:v>=14?C.success:v>=10?textPrimary:C.danger,fontWeight:500}}>{v}</td>
                          ))}
                          <td style={{padding:"10px 14px",textAlign:"center",fontWeight:700,color:m>=14?C.success:m>=10?C.gold:C.danger}}>{m.toFixed(1)}</td>
                          <td style={{padding:"10px 14px",textAlign:"center"}}>
                            <span style={{background:m>=10?`${C.success}15`:`${C.danger}15`,color:m>=10?C.success:C.danger,fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:100}}>
                              {m>=10?"APROV.":"REPROV."}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr style={{background:dark?"rgba(13,31,92,0.3)":C.surface,borderTop:`2px solid ${C.navy}`}}>
                      <td style={{padding:"11px 14px",fontWeight:700,color:textPrimary}}>MÉDIA GERAL</td>
                      <td colSpan={5} />
                      <td style={{padding:"11px 14px",textAlign:"center",fontWeight:800,fontSize:15,color:avg5>=14?C.success:avg5>=10?C.gold:C.danger}}>{avg5}</td>
                      <td style={{padding:"11px 14px",textAlign:"center"}}>
                        <span style={{background:approved?`${C.success}15`:`${C.danger}15`,color:approved?C.success:C.danger,fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:100}}>
                          {approved?"APROVADO":"REPROVADO"}
                        </span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Chart */}
              <div style={{display:"flex",flexDirection:"column",gap:16}}>
                <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"16px"}}>
                  <div style={{fontWeight:700,color:textPrimary,fontSize:13,marginBottom:12}}>Evolução Trimestral</div>
                  <ResponsiveContainer width="100%" height={140}>
                    <LineChart data={trimData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={dark?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)"} />
                      <XAxis dataKey="t" tick={{fontSize:11,fill:textSec}} axisLine={false} tickLine={false} />
                      <YAxis domain={[8,20]} tick={{fontSize:10,fill:textSec}} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{background:cardBg,border:`1px solid ${C.border}`,borderRadius:8,fontSize:12}} />
                      <Line type="monotone" dataKey="med" stroke={C.goldLight} strokeWidth={2.5} dot={{fill:C.gold,r:4}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"16px"}}>
                  <div style={{fontWeight:700,color:textPrimary,fontSize:13,marginBottom:12}}>Por Disciplina</div>
                  <ResponsiveContainer width="100%" height={140}>
                    <BarChart data={perfData} barSize={18}>
                      <XAxis dataKey="sub" tick={{fontSize:9,fill:textSec}} axisLine={false} tickLine={false} />
                      <YAxis domain={[0,20]} tick={{fontSize:9,fill:textSec}} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{background:cardBg,border:`1px solid ${C.border}`,borderRadius:8,fontSize:12}} />
                      <Bar dataKey="med" fill={C.navy} radius={[4,4,0,0]}>
                        {perfData.map((p,i)=><Cell key={i} fill={p.med>=14?C.success:p.med>=10?C.navy:C.danger} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab==="schedule" && (
          <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,overflow:"hidden"}}>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead>
                <tr style={{background:dark?C.navyDark:C.navy}}>
                  <th style={{padding:"14px 18px",color:"rgba(255,255,255,0.7)",fontSize:12,fontWeight:600,textAlign:"left"}}>Período</th>
                  {user.schedule.map(d=><th key={d.day} style={{padding:"14px",color:"#fff",fontSize:13,fontWeight:700,textAlign:"center"}}>{d.day}</th>)}
                </tr>
              </thead>
              <tbody>
                {["07h30","09h15","11h00","13h30","15h15"].map((t,i)=>(
                  <tr key={i} style={{borderTop:`1px solid ${dark?"rgba(255,255,255,0.04)":C.border}`}}>
                    <td style={{padding:"12px 18px",color:textSec,fontSize:12,fontWeight:600}}>{t}</td>
                    {user.schedule.map((d,j)=>(
                      <td key={j} style={{padding:"10px 12px",textAlign:"center"}}>
                        {d.slots[i]&&<span style={{background:`${C.navy}10`,color:C.navy,fontSize:11,fontWeight:600,padding:"5px 10px",borderRadius:6,display:"inline-block"}}>{d.slots[i]}</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab==="messages" && (
          <div style={{display:"flex",flexDirection:"column",gap:12,maxWidth:680}}>
            {user.messages.map((m,i)=>(
              <div key={i} style={{background:dark?"#141E3A":C.white,borderRadius:12,padding:"18px 20px",border:`1px solid ${m.read?(dark?"rgba(255,255,255,0.06)":C.border):`2px solid ${C.gold}`}`,display:"flex",gap:14}}>
                <div style={{width:40,height:40,borderRadius:10,background:`${C.navy}15`,display:"flex",alignItems:"center",justifyContent:"center",color:C.navy,fontSize:18,flexShrink:0}}>
                  <i className="ti ti-message" />
                </div>
                <div>
                  <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:6}}>
                    <span style={{fontWeight:700,color:textPrimary,fontSize:14}}>{m.from}</span>
                    {!m.read&&<span style={{background:`${C.gold}20`,color:C.gold,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:100}}>NOVO</span>}
                    <span style={{color:textSec,fontSize:12,marginLeft:"auto"}}>{m.date}</span>
                  </div>
                  <p style={{margin:0,color:textSec,fontSize:13,lineHeight:1.6}}>{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab==="history" && (
          <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"20px 24px",maxWidth:600}}>
            <div style={{fontWeight:700,color:textPrimary,fontSize:15,marginBottom:20}}>Histórico Académico</div>
            {[{y:"2022/2023",c:"10ª A",m:"15.2",s:"Aprovado"},{y:"2023/2024",c:"11ª A",m:"15.8",s:"Aprovado"},{y:"2024/2025",c:"12ª A",m:avg5.toString(),s:"Em Curso"}].map((h,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 0",borderBottom:i<2?`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`:"none"}}>
                <div>
                  <div style={{fontWeight:600,color:textPrimary,fontSize:14}}>{h.y} · {h.c}</div>
                  <div style={{color:textSec,fontSize:12,marginTop:2}}>Média: {h.m}/20</div>
                </div>
                <span style={{background:h.s==="Em Curso"?`${C.gold}15`:h.s==="Aprovado"?`${C.success}15`:`${C.danger}15`,color:h.s==="Em Curso"?C.gold:h.s==="Aprovado"?C.success:C.danger,fontSize:11,fontWeight:700,padding:"4px 12px",borderRadius:100}}>{h.s}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashLayout>
  );
}

function TeacherDash({user,dark,setDark,cardBg,textPrimary,textSec,tab,setTab,onLogout,gradeEdit,setGradeEdit}){
  const navItems=[
    {k:"classes",l:"Minhas Turmas",i:"ti-users"},
    {k:"grades",l:"Lançar Notas",i:"ti-clipboard-plus"},
    {k:"reports",l:"Relatórios",i:"ti-chart-bar"},
  ];
  const [selClass,setSelClass]=useState("12ª A");
  const [grades,setGrades]=useState(()=>STUDENTS.reduce((acc,s)=>{acc[s.id]={...s.grades.find(g=>g.sub.includes("Física"))||s.grades[1]};return acc;},{}));
  const [search,setSearch]=useState("");
  const filteredStudents=STUDENTS.filter(s=>s.class===selClass&&s.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <DashLayout user={user} dark={dark} setDark={setDark} cardBg={cardBg} textPrimary={textPrimary} textSec={textSec} tab={tab} setTab={setTab} onLogout={onLogout} navItems={navItems}>
      <div style={{background:dark?"#141E3A":C.white,borderBottom:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"16px 28px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h1 style={{margin:0,fontSize:18,fontWeight:700,color:textPrimary}}>
            {tab==="classes"&&"Minhas Turmas"}{tab==="grades"&&"Lançar Notas"}{tab==="reports"&&"Relatórios"}
          </h1>
          <p style={{margin:0,fontSize:12,color:textSec}}>{user.subject}</p>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{textAlign:"right"}}><div style={{fontWeight:700,color:textPrimary,fontSize:14}}>{user.name}</div><div style={{fontSize:11,color:textSec}}>Professor</div></div>
          <div style={{width:40,height:40,borderRadius:10,background:"#1D6A3A",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:14}}>{user.avatar}</div>
        </div>
      </div>

      <div style={{padding:"24px 28px"}}>
        {tab==="classes" && (
          <div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:24}}>
              {[{l:"Turmas",v:user.classes.length,i:"ti-layout-grid",c:C.navy},{l:"Total Alunos",v:STUDENTS.length*user.classes.length,i:"ti-users",c:C.success},{l:"Média Geral",v:"15.1",i:"ti-chart-bar",c:C.gold}].map((c,i)=>(
                <div key={i} style={{background:dark?"#141E3A":C.white,borderRadius:12,padding:"18px",border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,display:"flex",gap:14,alignItems:"center"}}>
                  <div style={{width:44,height:44,borderRadius:10,background:`${c.c}15`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <i className={`ti ${c.i}`} style={{fontSize:20,color:c.c}} />
                  </div>
                  <div><div style={{fontSize:24,fontWeight:800,color:c.c}}>{c.v}</div><div style={{fontSize:12,color:textSec}}>{c.l}</div></div>
                </div>
              ))}
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:16}}>
              {user.classes.map(cl=>(
                <div key={cl} style={{background:dark?"#141E3A":C.white,borderRadius:12,padding:"20px",border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,width:200}}>
                  <div style={{width:44,height:44,borderRadius:10,background:`${C.navy}15`,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:12}}>
                    <i className="ti ti-users" style={{fontSize:20,color:C.navy}} />
                  </div>
                  <div style={{fontWeight:700,color:textPrimary,fontSize:16}}>{cl}</div>
                  <div style={{color:textSec,fontSize:12,marginTop:4}}>Física & Química</div>
                  <div style={{marginTop:12,padding:"6px 0",borderTop:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,color:textSec,fontSize:12}}>
                    <span style={{color:textPrimary,fontWeight:700}}>{STUDENTS.filter(s=>s.class===cl).length}</span> alunos
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==="grades" && (
          <div>
            <div style={{display:"flex",gap:12,marginBottom:20,alignItems:"center"}}>
              <div style={{display:"flex",gap:8}}>
                {user.classes.map(cl=>(
                  <button key={cl} onClick={()=>setSelClass(cl)} style={{background:selClass===cl?C.navy:"transparent",color:selClass===cl?"#fff":textSec,border:`1px solid ${selClass===cl?C.navy:dark?"rgba(255,255,255,0.1)":C.border}`,borderRadius:8,padding:"7px 16px",cursor:"pointer",fontWeight:600,fontSize:13}}>
                    {cl}
                  </button>
                ))}
              </div>
              <div style={{flex:1,position:"relative"}}>
                <i className="ti ti-search" style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:textSec,fontSize:15}} />
                <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Pesquisar aluno..." style={{width:"100%",boxSizing:"border-box",background:dark?"#141E3A":C.white,border:`1px solid ${dark?"rgba(255,255,255,0.1)":C.border}`,borderRadius:8,padding:"9px 12px 9px 36px",color:textPrimary,fontSize:13,outline:"none"}} />
              </div>
            </div>
            <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,overflow:"hidden"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <thead>
                  <tr style={{background:dark?"rgba(255,255,255,0.03)":C.bg}}>
                    {["Nº","Nome","T1","T2","T3","Exame","Média","Acções"].map(h=>(
                      <th key={h} style={{padding:"11px 14px",textAlign:h==="Nome"||h==="Acções"?"left":"center",color:textSec,fontWeight:600,fontSize:11}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((s,i)=>{
                    const g = s.grades[1];
                    const m = avg(g);
                    const isEditing = gradeEdit===s.id;
                    return (
                      <tr key={s.id} style={{borderTop:`1px solid ${dark?"rgba(255,255,255,0.04)":C.border}`}}>
                        <td style={{padding:"11px 14px",color:textSec,fontWeight:600}}>{s.id}</td>
                        <td style={{padding:"11px 14px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:8}}>
                            <div style={{width:28,height:28,borderRadius:7,background:C.navy,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:10,fontWeight:700}}>{s.avatar}</div>
                            <span style={{fontWeight:600,color:textPrimary}}>{s.name}</span>
                          </div>
                        </td>
                        {[g.t1,g.t2,g.t3,g.ex].map((v,j)=>(
                          <td key={j} style={{padding:"11px 14px",textAlign:"center",color:v>=10?textPrimary:C.danger,fontWeight:500}}>
                            {isEditing ? <input defaultValue={v} style={{width:40,textAlign:"center",background:dark?"rgba(255,255,255,0.06)":C.bg,border:`1px solid ${C.gold}`,borderRadius:5,padding:"4px",color:textPrimary,fontSize:13}} /> : v}
                          </td>
                        ))}
                        <td style={{padding:"11px 14px",textAlign:"center",fontWeight:700,color:m>=10?C.success:C.danger}}>{m.toFixed(1)}</td>
                        <td style={{padding:"11px 14px"}}>
                          {isEditing ? (
                            <button onClick={()=>setGradeEdit(null)} style={{background:C.success,color:"#fff",border:"none",borderRadius:6,padding:"5px 10px",fontSize:11,cursor:"pointer",fontWeight:600}}>Guardar</button>
                          ):(
                            <button onClick={()=>setGradeEdit(s.id)} style={{background:`${C.navy}15`,color:C.navy,border:"none",borderRadius:6,padding:"5px 10px",fontSize:11,cursor:"pointer",fontWeight:600,display:"flex",alignItems:"center",gap:4}}>
                              <i className="ti ti-edit" style={{fontSize:12}} />Editar
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab==="reports" && (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
            <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"20px"}}>
              <div style={{fontWeight:700,color:textPrimary,fontSize:14,marginBottom:16}}>Aprovação por Turma</div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={STATS_OVERVIEW.byClass} barSize={40}>
                  <CartesianGrid strokeDasharray="3 3" stroke={dark?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)"} />
                  <XAxis dataKey="c" tick={{fontSize:12,fill:textSec}} axisLine={false} tickLine={false} />
                  <YAxis domain={[0,100]} tick={{fontSize:11,fill:textSec}} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip contentStyle={{background:cardBg,border:`1px solid ${C.border}`,borderRadius:8,fontSize:12}} formatter={v=>[`${v}%`,"Aprovação"]} />
                  <Bar dataKey="ap" fill={C.navy} radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"20px"}}>
              <div style={{fontWeight:700,color:textPrimary,fontSize:14,marginBottom:16}}>Distribuição de Resultados</div>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={PIE_DATA} dataKey="v" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({name,v})=>`${name}: ${v}%`} labelLine fontSize={11}>
                    {PIE_DATA.map((e,i)=><Cell key={i} fill={PIE_COLORS[i]} />)}
                  </Pie>
                  <Tooltip contentStyle={{background:cardBg,border:`1px solid ${C.border}`,borderRadius:8,fontSize:12}} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </DashLayout>
  );
}

function AdminDash({user,dark,setDark,cardBg,textPrimary,textSec,tab,setTab,onLogout}){
  const navItems=[
    {k:"overview",l:"Visão Geral",i:"ti-dashboard"},
    {k:"students",l:"Alunos",i:"ti-users"},
    {k:"teachers",l:"Professores",i:"ti-school"},
    {k:"courses",l:"Cursos",i:"ti-book"},
    {k:"news",l:"Notícias",i:"ti-news"},
    {k:"settings",l:"Configurações",i:"ti-settings"},
  ];
  const [showAdd,setShowAdd]=useState(false);

  return (
    <DashLayout user={user} dark={dark} setDark={setDark} cardBg={cardBg} textPrimary={textPrimary} textSec={textSec} tab={tab} setTab={setTab} onLogout={onLogout} navItems={navItems}>
      <div style={{background:dark?"#141E3A":C.white,borderBottom:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"16px 28px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h1 style={{margin:0,fontSize:18,fontWeight:700,color:textPrimary}}>
            {tab==="overview"&&"Painel Administrativo"}{tab==="students"&&"Gestão de Alunos"}{tab==="teachers"&&"Gestão de Professores"}{tab==="courses"&&"Cursos & Programas"}{tab==="news"&&"Gestão de Notícias"}{tab==="settings"&&"Configurações do Sistema"}
          </h1>
          <p style={{margin:0,fontSize:12,color:textSec}}>Acesso total · Direcção Geral</p>
        </div>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,background:dark?"rgba(255,255,255,0.05)":"rgba(239,68,68,0.06)",border:`1px solid ${dark?"rgba(255,255,255,0.1)":"rgba(239,68,68,0.15)"}`,borderRadius:8,padding:"6px 12px"}}>
            <div style={{width:6,height:6,borderRadius:"50%",background:C.success}} />
            <span style={{fontSize:11,fontWeight:600,color:C.success}}>Sistema Online</span>
          </div>
          <div style={{width:40,height:40,borderRadius:10,background:"#6B21A8",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:13}}>DG</div>
        </div>
      </div>

      <div style={{padding:"24px 28px"}}>
        {tab==="overview" && (
          <div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:24}}>
              {[
                {l:"Total de Alunos",v:STATS_OVERVIEW.students,ch:"+47",i:"ti-users",c:C.navy},
                {l:"Total de Professores",v:STATS_OVERVIEW.teachers,ch:"+3",i:"ti-school",c:"#1D6A3A"},
                {l:"Taxa de Aprovação",v:`${STATS_OVERVIEW.approved}%`,ch:"+2.1%",i:"ti-certificate",c:C.gold},
                {l:"Cursos Activos",v:STATS_OVERVIEW.courses,ch:"0",i:"ti-book",c:"#6B21A8"},
              ].map((c,i)=>(
                <div key={i} style={{background:dark?"#141E3A":C.white,borderRadius:12,padding:"18px",border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                    <div style={{width:40,height:40,borderRadius:10,background:`${c.c}15`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <i className={`ti ${c.i}`} style={{fontSize:18,color:c.c}} />
                    </div>
                    <span style={{background:`${C.success}15`,color:C.success,fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:100}}>{c.ch}</span>
                  </div>
                  <div style={{fontSize:28,fontWeight:800,color:c.c}}>{typeof c.v==="number"?c.v.toLocaleString():c.v}</div>
                  <div style={{fontSize:12,color:textSec,marginTop:2}}>{c.l}</div>
                </div>
              ))}
            </div>

            <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:20}}>
              <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"20px"}}>
                <div style={{fontWeight:700,color:textPrimary,fontSize:14,marginBottom:16}}>Frequência Mensal</div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={STATS_OVERVIEW.monthly} barSize={28}>
                    <CartesianGrid strokeDasharray="3 3" stroke={dark?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.05)"} />
                    <XAxis dataKey="m" tick={{fontSize:11,fill:textSec}} axisLine={false} tickLine={false} />
                    <YAxis tick={{fontSize:10,fill:textSec}} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{background:cardBg,border:`1px solid ${C.border}`,borderRadius:8,fontSize:12}} />
                    <Bar dataKey="a" fill={C.navy} radius={[6,6,0,0]} name="Presenças" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div style={{display:"flex",flexDirection:"column",gap:16}}>
                <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"20px",flex:1}}>
                  <div style={{fontWeight:700,color:textPrimary,fontSize:14,marginBottom:16}}>Resultados Gerais</div>
                  <PieChart width={200} height={140}>
                    <Pie data={PIE_DATA} dataKey="v" cx="50%" cy="50%" outerRadius={60} innerRadius={30}>
                      {PIE_DATA.map((e,i)=><Cell key={i} fill={PIE_COLORS[i]} />)}
                    </Pie>
                    <Tooltip contentStyle={{background:cardBg,border:`1px solid ${C.border}`,borderRadius:8,fontSize:11}} formatter={v=>[`${v}%`]} />
                  </PieChart>
                  <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:4}}>
                    {PIE_DATA.map((d,i)=>(
                      <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                        <div style={{display:"flex",alignItems:"center",gap:6}}>
                          <div style={{width:8,height:8,borderRadius:"50%",background:PIE_COLORS[i]}} />
                          <span style={{fontSize:11,color:textSec}}>{d.name}</span>
                        </div>
                        <span style={{fontWeight:700,fontSize:12,color:textPrimary}}>{d.v}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div style={{marginTop:20,background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"20px"}}>
              <div style={{fontWeight:700,color:textPrimary,fontSize:14,marginBottom:16}}>Actividade Recente</div>
              {[
                {a:"Novo aluno registado",u:"Ana Torres · 12ª C",t:"Há 2h",i:"ti-user-plus",c:C.success},
                {a:"Notas actualizadas",u:"Prof. Silva · Física 12ª A",t:"Há 4h",i:"ti-clipboard-check",c:C.gold},
                {a:"Notícia publicada",u:"Direcção · Workshop de IA",t:"Há 1 dia",i:"ti-news",c:C.navy},
                {a:"Backup realizado",u:"Sistema automático",t:"Há 1 dia",i:"ti-database",c:"#6B21A8"},
              ].map((a,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:i<3?`1px solid ${dark?"rgba(255,255,255,0.04)":C.border}`:"none"}}>
                  <div style={{width:34,height:34,borderRadius:8,background:`${a.c}15`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <i className={`ti ${a.i}`} style={{fontSize:16,color:a.c}} />
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600,color:textPrimary,fontSize:13}}>{a.a}</div>
                    <div style={{color:textSec,fontSize:11}}>{a.u}</div>
                  </div>
                  <span style={{color:textSec,fontSize:11,whiteSpace:"nowrap"}}>{a.t}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==="students" && (
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <div style={{display:"flex",gap:8}}>
                <div style={{position:"relative"}}>
                  <i className="ti ti-search" style={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",color:textSec,fontSize:14}} />
                  <input placeholder="Pesquisar aluno..." style={{background:dark?"#141E3A":C.white,border:`1px solid ${dark?"rgba(255,255,255,0.1)":C.border}`,borderRadius:8,padding:"9px 12px 9px 34px",color:textPrimary,fontSize:13,outline:"none",width:240}} />
                </div>
                <select style={{background:dark?"#141E3A":C.white,border:`1px solid ${dark?"rgba(255,255,255,0.1)":C.border}`,borderRadius:8,padding:"9px 12px",color:textSec,fontSize:13,outline:"none"}}>
                  <option>Todas as Turmas</option>
                  <option>12ª A</option><option>12ª B</option>
                </select>
              </div>
              <button onClick={()=>setShowAdd(a=>!a)} style={{background:C.navy,color:"#fff",border:"none",borderRadius:8,padding:"9px 18px",fontWeight:600,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
                <i className="ti ti-user-plus" />Adicionar Aluno
              </button>
            </div>

            {showAdd && (
              <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`2px dashed ${C.gold}`,padding:"20px",marginBottom:20}}>
                <div style={{fontWeight:700,color:textPrimary,marginBottom:16}}>Novo Aluno</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
                  {["Nome Completo","Número de Aluno","Turma","Ano Letivo","Email","Contacto"].map(f=>(
                    <div key={f}>
                      <label style={{fontSize:11,fontWeight:600,color:textSec,display:"block",marginBottom:4}}>{f.toUpperCase()}</label>
                      <input style={{width:"100%",boxSizing:"border-box",background:dark?"rgba(255,255,255,0.06)":C.bg,border:`1px solid ${dark?"rgba(255,255,255,0.1)":C.border}`,borderRadius:8,padding:"9px 12px",color:textPrimary,fontSize:13,outline:"none"}} />
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:8,marginTop:16}}>
                  <button style={{background:C.success,color:"#fff",border:"none",borderRadius:8,padding:"9px 20px",fontWeight:600,fontSize:13,cursor:"pointer"}}>Guardar</button>
                  <button onClick={()=>setShowAdd(false)} style={{background:"transparent",color:textSec,border:`1px solid ${dark?"rgba(255,255,255,0.1)":C.border}`,borderRadius:8,padding:"9px 16px",fontSize:13,cursor:"pointer"}}>Cancelar</button>
                </div>
              </div>
            )}

            <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,overflow:"hidden"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <thead>
                  <tr style={{background:dark?"rgba(255,255,255,0.03)":C.bg}}>
                    {["Nº","Nome","Turma","Ano","Média","Status","Acções"].map(h=>(
                      <th key={h} style={{padding:"12px 16px",textAlign:["Nome","Acções"].includes(h)?"left":"center",color:textSec,fontWeight:600,fontSize:11}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {STUDENTS.map((s,i)=>{
                    const fa=finalAvg(s.grades);
                    return (
                      <tr key={i} style={{borderTop:`1px solid ${dark?"rgba(255,255,255,0.04)":C.border}`}}>
                        <td style={{padding:"13px 16px",color:textSec,fontWeight:500}}>{s.id}</td>
                        <td style={{padding:"13px 16px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:10}}>
                            <div style={{width:32,height:32,borderRadius:8,background:C.navy,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:700}}>{s.avatar}</div>
                            <span style={{fontWeight:600,color:textPrimary}}>{s.name}</span>
                          </div>
                        </td>
                        <td style={{padding:"13px 16px",textAlign:"center"}}><span style={{background:`${C.navy}10`,color:C.navy,fontWeight:600,fontSize:11,padding:"3px 10px",borderRadius:100}}>{s.class}</span></td>
                        <td style={{padding:"13px 16px",textAlign:"center",color:textSec}}>{s.year}</td>
                        <td style={{padding:"13px 16px",textAlign:"center",fontWeight:700,color:parseFloat(fa)>=14?C.success:parseFloat(fa)>=10?C.gold:C.danger}}>{fa}</td>
                        <td style={{padding:"13px 16px",textAlign:"center"}}>
                          <span style={{background:parseFloat(fa)>=10?`${C.success}15`:`${C.danger}15`,color:parseFloat(fa)>=10?C.success:C.danger,fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:100}}>
                            {parseFloat(fa)>=10?"Aprovado":"Risco"}
                          </span>
                        </td>
                        <td style={{padding:"13px 16px"}}>
                          <div style={{display:"flex",gap:4}}>
                            <button style={{background:`${C.navy}10`,color:C.navy,border:"none",borderRadius:6,width:28,height:28,cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",justifyContent:"center"}}>
                              <i className="ti ti-eye" />
                            </button>
                            <button style={{background:`${C.gold}10`,color:C.gold,border:"none",borderRadius:6,width:28,height:28,cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",justifyContent:"center"}}>
                              <i className="ti ti-edit" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab==="teachers" && (
          <div>
            <div style={{display:"flex",justifyContent:"flex-end",marginBottom:20}}>
              <button style={{background:C.navy,color:"#fff",border:"none",borderRadius:8,padding:"9px 18px",fontWeight:600,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
                <i className="ti ti-user-plus" />Adicionar Professor
              </button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
              {TEACHERS.concat([
                {id:"prof.lima",name:"Dra. Maria Lima",avatar:"ML",subject:"Matemática",classes:["10ª A","11ª A"]},
                {id:"prof.costa",name:"Dr. Paulo Costa",avatar:"PC",subject:"Língua Portuguesa",classes:["12ª A","12ª B"]},
              ]).map((t,i)=>(
                <div key={i} style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"20px",display:"flex",gap:14,alignItems:"flex-start"}}>
                  <div style={{width:48,height:48,borderRadius:12,background:`#1D6A3A`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:15,flexShrink:0}}>{t.avatar}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,color:textPrimary,fontSize:14}}>{t.name}</div>
                    <div style={{color:textSec,fontSize:12,marginTop:2}}>{t.subject}</div>
                    <div style={{display:"flex",gap:4,marginTop:10,flexWrap:"wrap"}}>
                      {t.classes.map(c=><span key={c} style={{background:`${C.navy}10`,color:C.navy,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:100}}>{c}</span>)}
                    </div>
                  </div>
                  <div style={{display:"flex",gap:4}}>
                    <button style={{background:`${C.gold}10`,color:C.gold,border:"none",borderRadius:6,width:28,height:28,cursor:"pointer",fontSize:12,display:"flex",alignItems:"center",justifyContent:"center"}}><i className="ti ti-edit" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==="news" && (
          <div>
            <div style={{display:"flex",justifyContent:"flex-end",marginBottom:20}}>
              <button style={{background:C.navy,color:"#fff",border:"none",borderRadius:8,padding:"9px 18px",fontWeight:600,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
                <i className="ti ti-plus" />Nova Notícia
              </button>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {NEWS.map((n,i)=>(
                <div key={i} style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"18px 20px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:16}}>
                  <div style={{display:"flex",gap:12,alignItems:"center"}}>
                    <div style={{width:40,height:40,borderRadius:10,background:`${C.navy}10`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <i className="ti ti-news" style={{fontSize:18,color:C.navy}} />
                    </div>
                    <div>
                      <div style={{fontWeight:700,color:textPrimary,fontSize:14}}>{n.title}</div>
                      <div style={{color:textSec,fontSize:12,marginTop:2}}>{n.date} · <span style={{fontWeight:600}}>{n.cat}</span></div>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:6,flexShrink:0}}>
                    <button style={{background:`${C.gold}10`,color:C.gold,border:"none",borderRadius:6,width:30,height:30,cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",justifyContent:"center"}}><i className="ti ti-edit" /></button>
                    <button style={{background:"rgba(239,68,68,0.08)",color:C.danger,border:"none",borderRadius:6,width:30,height:30,cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",justifyContent:"center"}}><i className="ti ti-trash" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(tab==="settings"||tab==="courses") && (
          <div style={{display:"flex",flexDirection:"column",gap:16,maxWidth:640}}>
            <div style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"24px"}}>
              <div style={{fontWeight:700,color:textPrimary,fontSize:15,marginBottom:4}}>
                {tab==="settings"?"Configurações do Sistema":"Gestão de Cursos"}
              </div>
              <div style={{color:textSec,fontSize:13,marginTop:4}}>
                {tab==="settings"?"Gerir ano letivo, permissões, backups e parâmetros do sistema.":"Adicionar, editar ou desactivar cursos e programas académicos."}
              </div>
              <div style={{marginTop:20,display:"flex",gap:8}}>
                <button style={{background:C.navy,color:"#fff",border:"none",borderRadius:8,padding:"9px 18px",fontWeight:600,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
                  <i className={tab==="settings"?"ti ti-database":"ti ti-plus"} />
                  {tab==="settings"?"Fazer Backup":"Adicionar Curso"}
                </button>
              </div>
            </div>
            {tab==="settings" && [
              {l:"Ano Letivo Activo",v:"2024/2025",type:"text"},
              {l:"Escola",v:"Instituto Privado Politécnico El-Óscar",type:"text"},
              {l:"Notificações por Email",v:"Activadas",type:"toggle"},
              {l:"Modo de Manutenção",v:"Desactivado",type:"toggle"},
            ].map((s,i)=>(
              <div key={i} style={{background:dark?"#141E3A":C.white,borderRadius:12,border:`1px solid ${dark?"rgba(255,255,255,0.06)":C.border}`,padding:"16px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{fontWeight:600,color:textPrimary,fontSize:13}}>{s.l}</div>
                  <div style={{color:textSec,fontSize:12,marginTop:2}}>{s.v}</div>
                </div>
                <button style={{background:`${C.navy}10`,color:C.navy,border:"none",borderRadius:7,padding:"6px 14px",fontWeight:600,fontSize:12,cursor:"pointer"}}>Editar</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashLayout>
  );
}
