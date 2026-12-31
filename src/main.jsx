import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {LuArrowUpRight,LuDownload,LuMail,LuMenu,LuX,LuMoon,LuSun,LuBadgeCheck,LuTrophy,LuGraduationCap,LuPhone,LuArrowUp,LuChevronDown,LuBriefcaseBusiness} from 'react-icons/lu'
import Knot from './Knot'
import {skills,projects,profiles,certificates} from './data'
import './style.css'

const sections=['Home','About','Skills','Experience','Projects','Education','Certifications','Contact']
const email='sheta.maitri.09@gmail.com'
const headline='Backend Developer | AI | Cloud Computing | Open Source'
const resume='https://drive.google.com/file/d/1Fq_jynr0OQd4-JEJjQrSZJdVeDWn2HsH/view?usp=sharing'

function Links({active,close}){
 return sections.map(name=><a key={name} href={'#'+name.toLowerCase()} aria-current={active===name?'location':undefined} onClick={close}>{name}</a>)
}
function Navbar({dark,toggle}){
 const [open,setOpen]=useState(false)
 const [active,setActive]=useState('Home')
 useEffect(()=>{
  function update(){
   const current=sections.filter(name=>document.getElementById(name.toLowerCase()).getBoundingClientRect().top<=130)
   setActive(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2?'Contact':current.at(-1)||'Home')
  }
  update()
  window.addEventListener('scroll',update)
  return ()=>window.removeEventListener('scroll',update)
 },[])
 return <header onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);document.querySelector('.menu').focus()}}}>
 <div className="wrap bar"><a className="logo" href="#home" aria-label="Maitri Sheta home" onClick={()=>setOpen(false)}>MS<b>.</b></a>
 <nav id="nav" className={open?'open':''}><Links active={active} close={()=>setOpen(false)}/></nav>
 <button aria-label={dark?'Use light theme':'Use dark theme'} onClick={toggle}>{dark?<LuSun/>:<LuMoon/>}</button>
 <button className="menu" aria-controls="nav" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<LuX/>:<LuMenu/>}</button></div></header>
}
function Socials(){
 return <div className="social">{profiles.map(([name,Icon,url])=><a key={name} href={url} aria-label={name+' (opens in new tab)'} title={name} target="_blank" rel="noopener noreferrer"><Icon/></a>)}</div>
}
function Hero({dark}){
 return <section id="home"><div className="wrap hero"><div>
 <span className="status">Open to internship opportunities</span>
 <h1>Maitri Sheta<b>.</b></h1>
 <div className="headline">{headline.split(' | ').map(item=><span key={item}>{item}</span>)}</div>
 <p>I’m a Computer Science and Engineering student at CHARUSAT (CSPIT). I build practical software, from real-time backend systems to AI-powered applications, and explore how they run in the cloud.</p>
 <strong>Learn. Build. Experiment. Repeat.</strong>
 <div className="actions"><a className="btn primary" href={resume} target="_blank" rel="noopener noreferrer"><LuDownload/>Download Resume</a>
 <a className="btn" href="#contact">Contact Me <LuArrowUpRight/></a></div>
 <Socials/></div><Knot dark={dark}/></div></section>
}
function Section({id,title,children}){
 return <section id={id}><div className="wrap"><h2>{title}<b>.</b></h2>{children}</div></section>
}
function Tags({list}){
 return <div className="tags">{list.split(', ').map(tag=><span key={tag}>{tag}</span>)}</div>
}
function Projects(){
 return <Section id="projects" title="Selected Projects"><div className="grid">{projects.map(({icon:Icon,title,intro,stack,features,planned},i)=>
 <article key={title} className="project"><div className="visual" aria-hidden="true"><Icon/><small>0{i+1}</small></div>
 {planned&&<small>Planned project</small>}<h3>{title}</h3><p>{intro}</p><Tags list={stack}/>
 <details><summary>{planned?'Planned architecture':'Key features'}<LuChevronDown/></summary><ul>{features.map(f=><li key={f}>{f}</li>)}</ul></details></article>)}</div></Section>
}
function Education(){
 return <Section id="education" title="Education"><div className="grid">{[
 ['2025 – 2028 (Expected)','Bachelor of Technology – Computer Science and Engineering','CHARUSAT – CSPIT','8.12'],
 ['2022 – 2025 (Completed)','Diploma – Information Technology','Government Polytechnic, Surat','9.48']
 ].map(([dates,title,school,score])=><article key={school}><LuGraduationCap/><small>{dates}</small><h3>{title}</h3><p>{school}</p><strong>CGPA {score} / 10</strong></article>)}</div></Section>
}
function Credentials(){
 return <Section id="certifications" title="Certifications"><div className="grid credentials"><div>{certificates.map(c=><div className="cert" key={c}><LuBadgeCheck/>{c}</div>)}
 <a className="btn" target="_blank" rel="noopener noreferrer" href="https://drive.google.com/drive/folders/13J8govdAUnLPlSbANVWBLoN_lSObvw6S?usp=drive_link">View All Certificates <LuArrowUpRight/></a></div>
 <div><h3>Achievements</h3>{[['GirlScript Summer of Code 2026','Selected for the Open Source and AI/Agents tracks.'],['Google Cloud Gen AI Academy 2.0','Completed the Data Learning Track covering data pipelines and streaming analytics.']].map(([title,desc])=><article key={title}><LuTrophy/><h4>{title}</h4><p>{desc}</p></article>)}</div></div></Section>
}
function Contact(){
 return <><Section id="contact" title="Contact Me"><p>I’m open to internships and entry-level software engineering roles.</p>
 <div className="actions"><a className="btn primary" href={'mailto:'+email}><LuMail/>{email}</a><a className="btn" href="tel:+919106805621"><LuPhone/>+91 9106805621</a></div><Socials/></Section>
 <footer className="wrap"><a className="top" href="#home" aria-label="Back to top"><LuArrowUp/></a><h3>Maitri Sheta</h3><p>{headline}</p><a href={'mailto:'+email}>{email}</a><Socials/><div className="quick"><Links/></div>© {new Date().getFullYear()} Maitri Sheta. All rights reserved.</footer></>
}
function App(){
 const [dark,setDark]=useState(false)
 useEffect(()=>{
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add('enter');observer.unobserve(e.target)}
  }))
  document.querySelectorAll('section:not(#home) .wrap').forEach(el=>observer.observe(el))
  return ()=>observer.disconnect()
 },[])
 return <div className={dark?'dark':''}><Navbar dark={dark} toggle={()=>setDark(!dark)}/><main>
 <Hero dark={dark}/>
 <Section id="about" title="About Me"><div className="bio"><p>My path to computer science began with a Diploma in Information Technology. Now at CHARUSAT (CSPIT), I learn by building projects that solve practical problems.</p><p>My Flutter internship gave me hands-on experience connecting mobile features to backend logic. Today I’m exploring machine learning, intelligent automation and cloud computing through projects and certifications.</p></div></Section>
 <Section id="skills" title="Technical Skills"><div className="grid skills">{skills.map(([Icon,name,list])=><article key={name}><Icon/><h3>{name}</h3><Tags list={list}/></article>)}</div></Section>
 <Section id="experience" title="Experience"><article><LuBriefcaseBusiness/><small>June 2024 – August 2024</small><h3>Flutter Intern</h3><strong>Madvise Infotech, Surat, Gujarat</strong><ul><li>Developed mobile application features using Flutter and Dart.</li><li>Implemented backend logic to support those features.</li><li>Gained practical experience with application development and software engineering workflows.</li></ul></article></Section>
 <Projects/><Education/><Credentials/><Contact/></main></div>
}
createRoot(document.getElementById('root')).render(<App/>)

