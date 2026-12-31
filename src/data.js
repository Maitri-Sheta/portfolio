import {LuCodeXml,LuServer,LuBrainCircuit,LuPanelsTopLeft,LuDatabase,LuCloud,LuShirt,LuMessagesSquare,LuChartSpline,LuFiles} from 'react-icons/lu'
import {FaGithub,FaLinkedin} from 'react-icons/fa6'
import {SiLeetcode} from 'react-icons/si'

export const profiles = [
 ['GitHub',FaGithub,'https://github.com/Maitri-Sheta'],
 ['LinkedIn',FaLinkedin,'https://www.linkedin.com/in/maitri-sheta-397168348/'],
 ['LeetCode',SiLeetcode,'https://leetcode.com/u/sheta_maitri/']
]
export const skills = [
 [LuCodeXml,'Programming Languages','Python, Java, SQL'],
 [LuServer,'Backend Development','Django, Django REST Framework, Flask, FastAPI'],
 [LuBrainCircuit,'AI, Generative AI & RAG','LangChain, CrewAI, FAISS, RAG, Generative AI, Machine Learning'],
 [LuPanelsTopLeft,'Frontend Development','React, HTML, CSS, Tailwind CSS, HTMX'],
 [LuDatabase,'Databases & Caching','PostgreSQL, MySQL, SQLite, Redis, Firebase'],
 [LuCloud,'Cloud and Development Tools','AWS, Google Cloud, Docker, Git, GitHub'],
]
export const projects = [
 {icon:LuShirt,title:'AngaFit – AR Shopping Cart for Clothes',stack:'Flutter, Dart, Unity, Firebase',
 intro:'Shoppers can browse clothes, try on outfits in augmented reality and check out in one mobile app.',
 features:['Flutter and Dart power the product selection, cart and checkout screens.','Unity renders the virtual try-on experience.','Firebase stores application data.']},
 {icon:LuMessagesSquare,title:'Toki – Real-Time Chat Application',stack:'Django, Django Channels, WebSockets, Redis, HTMX, PostgreSQL',
 intro:'A real-time chat app for one-to-one and group conversations. The project reported a 40% reduction in database load with Redis as the message broker.',
 features:['Django Channels handles asynchronous messaging over WebSockets.','HTMX updates messages without a full page reload.','PostgreSQL persists conversation data.']},
 {icon:LuChartSpline,title:'AI Insight Generation Agent',stack:'CrewAI, FAISS, Pandas, Sentence-Transformers, OpenAI API, Matplotlib, Seaborn',
 intro:'A team of AI agents turns datasets into Markdown reports with statistical findings, charts and GPT-4 interpretations.',
 features:['CrewAI coordinates automated profiling and statistical analysis in isolated workflows for each user.','Sentence-Transformers creates semantic representations for FAISS retrieval.','Matplotlib and Seaborn visualize the findings.']},
 {icon:LuFiles,title:'Multi-Tenant AI Knowledge Base SaaS',planned:true,stack:'FastAPI, PostgreSQL, pgvector, Redis, Celery, LangChain',
 intro:'A proposed platform for organizations to manage documents and ask questions using retrieval-augmented generation (RAG).',
 features:['Separate workspaces with organization-level data isolation and role-based access control (RBAC).','Background document ingestion, hybrid search and reranking.','Answers with source citations and conversation history.']}
]
export const certificates = ['AWS Certified AI Practitioner (AIF-C01)','AWS Certified Cloud Practitioner (CLF-C02)','GitHub Foundations','Cloud Computing Fundamentals','IBM SkillsBuild – Artificial Intelligence Fundamentals']
