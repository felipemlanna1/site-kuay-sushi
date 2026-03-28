import{useState,useEffect}from'react'
import{motion,AnimatePresence}from'framer-motion'
import{useInView}from'react-intersection-observer'
import{List,X,Star,WhatsappLogo,MapPin,Clock,ForkKnife,Wine,Fish,Quotes,CaretLeft,CaretRight,InstagramLogo,Translate}from'@phosphor-icons/react'

const pt={nav:['Experiência','Cardápio','Avaliações','Reserva'],hero:{over:'Gastronomia Japonesa Premium',h1:'A arte da',h1b:'culinária japonesa',sub:'Em Jurerê Internacional, a 100 metros do mar. Ingredientes selecionados do mundo todo em um ambiente sofisticado e tranquilo.'},cta:{r:'Reservar Mesa',m:'Ver Cardápio'},
exp:{tag:'A Experiência',h2:'Técnicas ancestrais, sabores contemporâneos',desc:'No centro do restaurante, um sushi bar onde chefs habilidosos reinventam sabores modernos usando técnicas ancestrais japonesas com ingredientes frescos selecionados.'},
menu:['Sashimi Premium','Nigiri Especial','Hot Rolls Exclusivos','Pratos Quentes','Sobremesas Japonesas','Carta de Sakês'],
revs:[{n:'Ricardo M.',t:'Melhor japonês de Florianópolis sem dúvida. Sashimi impecável, ambiente sofisticado. Vale cada centavo.',r:5},{n:'Ana C.',t:'Experiência gastronômica incrível. Os chefs são verdadeiros artistas. Voltamos sempre que visitamos Jurerê.',r:5},{n:'Pedro L.',t:'Ambiente perfeito para um jantar especial. Comida excepcional e atendimento impecável.',r:5}],
contact:{tag:'Reserva',h2:'Reserve sua experiência'}}
const en={nav:['Experience','Menu','Reviews','Book'],hero:{over:'Premium Japanese Cuisine',h1:'The art of',h1b:'Japanese cuisine',sub:'In Jurerê Internacional, 100m from the sea. World-selected ingredients in a sophisticated and tranquil setting.'},cta:{r:'Book a Table',m:'View Menu'},
exp:{tag:'The Experience',h2:'Ancient techniques, contemporary flavors',desc:'At the center of the restaurant, a sushi bar where skilled chefs reinvent modern flavors using ancient Japanese techniques with fresh selected ingredients.'},
menu:['Premium Sashimi','Special Nigiri','Exclusive Hot Rolls','Hot Dishes','Japanese Desserts','Sake Selection'],
revs:[{n:'Ricardo M.',t:'Best Japanese in Florianópolis hands down. Impeccable sashimi, sophisticated ambience.',r:5},{n:'Ana C.',t:'Incredible gastronomic experience. The chefs are true artists.',r:5},{n:'Pedro L.',t:'Perfect setting for a special dinner. Exceptional food.',r:5}],
contact:{tag:'Booking',h2:'Book your experience'}}

const biz={name:'Kuay Sushi',phone:'',address:'Av. dos Búzios, 3370 - Jurerê Internacional, Florianópolis - SC',hours:'Ter-Sáb: 19h às 23h30',rating:4.8,reviews:600,ig:'@kuaykitchen',web:'https://www.kuay.com.br/'}

export default function App(){
const[lang,setLang]=useState('pt');const[sc,setSc]=useState(false);const[mo,setMo]=useState(false);const[cur,setCur]=useState(0)
const t=lang==='pt'?pt:en;const ids=['exp','menu','revs','reserva']
useEffect(()=>{const h=()=>setSc(window.scrollY>40);window.addEventListener('scroll',h);return()=>window.removeEventListener('scroll',h)},[])
return(<>
<motion.header initial={{y:-100}} animate={{y:0}} transition={{duration:0.8,ease:[0.22,1,0.36,1]}}
style={{position:'fixed',top:0,left:0,right:0,zIndex:1000,padding:'0 clamp(1rem,4vw,3rem)',height:80,display:'flex',alignItems:'center',justifyContent:'space-between',background:sc?'rgba(15,15,15,0.95)':'rgba(15,15,15,0.7)',backdropFilter:'blur(16px)',borderBottom:sc?'1px solid #2a2a2a':'1px solid transparent',transition:'all 0.4s'}}>
<a href="#hero" style={{fontFamily:'var(--heading)',fontSize:22,color:'#e8e8e8',letterSpacing:2}}>KUAY</a>
<nav style={{display:'flex',alignItems:'center',gap:'1.5rem'}}>
<div className="dn" style={{display:'flex',gap:'1.5rem'}}>{t.nav.map((l,i)=><a key={i} href={`#${ids[i]}`} style={{fontSize:12,letterSpacing:1.5,textTransform:'uppercase',color:'#999',fontWeight:500}}>{l}</a>)}</div>
<button onClick={()=>setLang(l=>l==='pt'?'en':'pt')} style={{display:'flex',alignItems:'center',gap:4,fontSize:11,fontWeight:700,color:'var(--accent)',border:'1px solid var(--accent)',padding:'6px 12px',borderRadius:100}}><Translate size={14}/>{lang==='pt'?'EN':'PT'}</button>
<a href={biz.web} target="_blank" rel="noopener noreferrer" style={{background:'var(--accent)',color:'#0f0f0f',padding:'10px 24px',borderRadius:100,fontSize:12,fontWeight:700,letterSpacing:1,textTransform:'uppercase'}}>{t.cta.r}</a>
<button className="hm" onClick={()=>setMo(!mo)} style={{display:'none',color:'#e8e8e8'}}>{mo?<X size={28}/>:<List size={28}/>}</button>
</nav></motion.header>

<AnimatePresence>{mo&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'fixed',inset:0,top:80,background:'rgba(15,15,15,0.98)',zIndex:999,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'2rem'}}>{t.nav.map((l,i)=><a key={i} href={`#${ids[i]}`} onClick={()=>setMo(false)} style={{fontFamily:'var(--heading)',fontSize:28,color:'#e8e8e8'}}>{l}</a>)}</motion.div>}</AnimatePresence>

<section id="hero" style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',position:'relative',overflow:'hidden',background:'linear-gradient(160deg,#0f0f0f 0%,#1a1510 50%,#2a2015 100%)',paddingTop:80}}>
<div style={{position:'absolute',top:'20%',right:'10%',width:400,height:400,borderRadius:'50%',background:'radial-gradient(circle,rgba(197,165,90,0.06),transparent 70%)'}}/>
<div style={{maxWidth:800,margin:'0 auto',padding:'2rem clamp(1.5rem,5vw,3rem)',textAlign:'center',position:'relative',zIndex:1}}>
<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}} style={{display:'inline-flex',alignItems:'center',gap:8,background:'rgba(255,255,255,0.05)',padding:'8px 20px',borderRadius:100,marginBottom:'2rem',border:'1px solid rgba(197,165,90,0.2)',backdropFilter:'blur(8px)'}}>
{[...Array(5)].map((_,i)=><Star key={i} size={14} weight="fill" style={{color:'var(--accent)'}}/>)}<span style={{fontSize:13,color:'#999'}}>{biz.rating} — {biz.reviews} {lang==='pt'?'avaliações':'reviews'}</span></motion.div>
<motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}} style={{fontSize:11,letterSpacing:5,textTransform:'uppercase',color:'var(--accent)',marginBottom:'1.5rem',fontWeight:600}}>{t.hero.over}</motion.p>
<motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.7,duration:1}} style={{fontFamily:'var(--heading)',fontSize:'clamp(2.5rem,6vw,4.5rem)',fontWeight:400,lineHeight:1.1,color:'#e8e8e8',marginBottom:'1.5rem'}}>{t.hero.h1}<br/><em style={{color:'var(--accent)'}}>{t.hero.h1b}</em></motion.h1>
<motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2}} style={{fontSize:'clamp(1rem,2vw,1.1rem)',color:'#999',maxWidth:520,margin:'0 auto 2.5rem',lineHeight:1.7}}>{t.hero.sub}</motion.p>
<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.5}} style={{display:'flex',gap:'1rem',justifyContent:'center',flexWrap:'wrap'}}>
<a href={biz.web} target="_blank" rel="noopener noreferrer" style={{background:'var(--accent)',color:'#0f0f0f',padding:'16px 36px',borderRadius:100,fontSize:14,fontWeight:700,textTransform:'uppercase'}}>{t.cta.r}</a>
<a href="#menu" style={{border:'1.5px solid #333',color:'#e8e8e8',padding:'16px 36px',borderRadius:100,fontSize:14,fontWeight:500,textTransform:'uppercase'}}>{t.cta.m}</a>
</motion.div></div></section>

<section id="exp" style={{padding:'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)',background:'#0f0f0f'}}>
<div style={{maxWidth:'var(--max-w)',margin:'0 auto',textAlign:'center'}}>
<p style={{fontSize:11,letterSpacing:5,textTransform:'uppercase',color:'var(--accent)',marginBottom:'1rem',fontWeight:600}}>{t.exp.tag}</p>
<h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2rem,4vw,3rem)',color:'#e8e8e8',marginBottom:'1rem'}}>{t.exp.h2}</h2>
<p style={{fontSize:'1rem',color:'#999',maxWidth:550,margin:'0 auto 3rem',lineHeight:1.7}}>{t.exp.desc}</p>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))',gap:'1rem'}}>
{[{i:ForkKnife,l:lang==='pt'?'Sushi Bar':'Sushi Bar'},{i:Wine,l:lang==='pt'?'Carta de Sakês':'Sake Menu'},{i:Fish,l:lang==='pt'?'Peixe Fresco':'Fresh Fish'}].map((f,i)=>(
<motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}} style={{background:'#1a1a1a',borderRadius:16,padding:'2rem 1rem',border:'1px solid #2a2a2a'}}>
<f.i size={32} weight="duotone" style={{color:'var(--accent)',margin:'0 auto 0.75rem'}}/><p style={{fontSize:'0.85rem',color:'#999'}}>{f.l}</p></motion.div>))}
</div></div></section>

<section id="menu" style={{padding:'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)',background:'#141414'}}>
<div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
<div style={{textAlign:'center',marginBottom:'clamp(2rem,4vw,3rem)'}}><p style={{fontSize:11,letterSpacing:5,textTransform:'uppercase',color:'var(--accent)',marginBottom:'1rem',fontWeight:600}}>{lang==='pt'?'Cardápio':'Menu'}</p>
<h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2rem,4vw,3rem)',color:'#e8e8e8'}}>Specialties</h2></div>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'1rem'}}>
{t.menu.map((m,i)=><motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.08}}
style={{background:'#1a1a1a',borderRadius:16,padding:'1.5rem',border:'1px solid #2a2a2a',textAlign:'center',transition:'border-color 0.3s'}}
onMouseOver={e=>e.currentTarget.style.borderColor='var(--accent)'} onMouseOut={e=>e.currentTarget.style.borderColor='#2a2a2a'}>
<p style={{fontFamily:'var(--heading)',fontSize:'1.1rem',color:'#e8e8e8'}}>{m}</p></motion.div>)}
</div></div></section>

<section id="revs" style={{padding:'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)',background:'#0f0f0f'}}>
<div style={{maxWidth:700,margin:'0 auto',textAlign:'center'}}>
<p style={{fontSize:11,letterSpacing:5,textTransform:'uppercase',color:'var(--accent)',marginBottom:'1rem',fontWeight:600}}>{lang==='pt'?'Avaliações':'Reviews'}</p>
<h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2rem,4vw,3rem)',color:'#e8e8e8',marginBottom:'2.5rem'}}>{biz.rating}/5 — {biz.reviews}+</h2>
<AnimatePresence mode="wait"><motion.div key={cur} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} style={{background:'#1a1a1a',borderRadius:24,padding:'clamp(2rem,4vw,3rem)',border:'1px solid #2a2a2a'}}>
<Quotes size={36} weight="fill" style={{color:'rgba(197,165,90,0.2)',marginBottom:'1rem'}}/><p style={{fontFamily:'var(--heading)',fontSize:'clamp(1.1rem,2.5vw,1.3rem)',fontStyle:'italic',lineHeight:1.7,color:'#e8e8e8',marginBottom:'1.5rem'}}>"{t.revs[cur].t}"</p>
<div style={{display:'flex',gap:2,justifyContent:'center',marginBottom:'0.75rem'}}>{[...Array(5)].map((_,i)=><Star key={i} size={14} weight="fill" style={{color:'var(--accent)'}}/>)}</div><p style={{fontWeight:700,color:'#e8e8e8'}}>{t.revs[cur].n}</p>
</motion.div></AnimatePresence>
<div style={{display:'flex',justifyContent:'center',gap:'1rem',marginTop:'1.5rem'}}>
<button onClick={()=>setCur(c=>(c-1+t.revs.length)%t.revs.length)} style={{width:44,height:44,borderRadius:'50%',border:'1px solid #2a2a2a',display:'flex',alignItems:'center',justifyContent:'center',color:'#999',background:'#1a1a1a'}}><CaretLeft size={18} weight="bold"/></button>
<div style={{display:'flex',alignItems:'center',gap:8}}>{t.revs.map((_,i)=><button key={i} onClick={()=>setCur(i)} style={{width:cur===i?24:8,height:8,borderRadius:100,background:cur===i?'var(--accent)':'#2a2a2a',transition:'all 0.3s'}}/>)}</div>
<button onClick={()=>setCur(c=>(c+1)%t.revs.length)} style={{width:44,height:44,borderRadius:'50%',border:'1px solid #2a2a2a',display:'flex',alignItems:'center',justifyContent:'center',color:'#999',background:'#1a1a1a'}}><CaretRight size={18} weight="bold"/></button>
</div></div></section>

<section id="reserva" style={{padding:'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)',background:'#141414'}}>
<div style={{maxWidth:'var(--max-w)',margin:'0 auto',textAlign:'center'}}>
<p style={{fontSize:11,letterSpacing:5,textTransform:'uppercase',color:'var(--accent)',marginBottom:'1rem',fontWeight:600}}>{t.contact.tag}</p>
<h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2rem,4vw,3rem)',color:'#e8e8e8',marginBottom:'2rem'}}>{t.contact.h2}</h2>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',gap:'1.5rem'}}>
<a href={biz.web} target="_blank" rel="noopener noreferrer" style={{background:'var(--accent)',borderRadius:20,padding:'2rem',color:'#0f0f0f',display:'flex',flexDirection:'column',gap:'1rem',transition:'transform 0.3s'}} onMouseOver={e=>e.currentTarget.style.transform='translateY(-4px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
<ForkKnife size={36} weight="fill"/><h3 style={{fontSize:'1.2rem',fontWeight:700}}>{lang==='pt'?'Reservar Online':'Book Online'}</h3><p style={{fontSize:'0.9rem',opacity:0.8}}>kuay.com.br</p></a>
<a href="https://www.instagram.com/kuaykitchen/" target="_blank" rel="noopener noreferrer" style={{background:'#1a1a1a',borderRadius:20,padding:'2rem',border:'1px solid #2a2a2a',display:'flex',flexDirection:'column',gap:'1rem',color:'#e8e8e8'}}>
<InstagramLogo size={36} weight="duotone" style={{color:'var(--accent)'}}/><h3 style={{fontSize:'1.1rem',fontWeight:600}}>Instagram</h3><p style={{fontSize:'0.9rem',color:'#999'}}>{biz.ig}</p></a>
<div style={{background:'#1a1a1a',borderRadius:20,padding:'2rem',border:'1px solid #2a2a2a',display:'flex',flexDirection:'column',gap:'1rem',color:'#e8e8e8'}}>
<MapPin size={36} weight="duotone" style={{color:'var(--accent)'}}/><h3 style={{fontSize:'1.1rem',fontWeight:600}}>{lang==='pt'?'Localização':'Location'}</h3><p style={{fontSize:'0.85rem',color:'#999',lineHeight:1.6}}>{biz.address}</p></div>
<div style={{background:'#1a1a1a',borderRadius:20,padding:'2rem',border:'1px solid #2a2a2a',display:'flex',flexDirection:'column',gap:'1rem',color:'#e8e8e8'}}>
<Clock size={36} weight="duotone" style={{color:'var(--accent)'}}/><h3 style={{fontSize:'1.1rem',fontWeight:600}}>{lang==='pt'?'Horário':'Hours'}</h3><p style={{fontSize:'0.9rem',color:'#999'}}>{biz.hours}</p></div>
</div></div></section>

<footer style={{background:'#0a0a0a',color:'#e8e8e8',padding:'clamp(3rem,6vw,4rem) clamp(1.5rem,5vw,3rem) 2rem'}}>
<div style={{maxWidth:'var(--max-w)',margin:'0 auto',display:'flex',flexWrap:'wrap',justifyContent:'space-between',alignItems:'center',gap:'1rem'}}>
<p style={{fontFamily:'var(--heading)',fontSize:18,letterSpacing:3}}>KUAY</p>
<p style={{fontSize:'0.75rem',opacity:0.4}}>© {new Date().getFullYear()} Kuay. Jurerê Internacional, Florianópolis.</p>
</div></footer>
<style>{`@media(max-width:900px){.dn{display:none!important}.hm{display:block!important}}`}</style>
</>)}
