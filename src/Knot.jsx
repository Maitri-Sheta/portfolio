import React,{useEffect,useRef} from 'react'

// Sweep a circular cross-section along a trefoil, then paint back to front.
function center(t){
 const r=2+Math.cos(3*t)
 return [r*Math.cos(2*t+.38),r*Math.sin(2*t+.38),Math.sin(3*t)]
}
function ring(i){
 const t=i*Math.PI/114, p=center(t)
 const [x,y,z]=center(t+.001).map((n,j)=>n-p[j])
 const d=Math.hypot(x,y), m=Math.hypot(x,y,z)
 const u=[-y/d,x/d,0], v=[-x*z/d/m,-y*z/d/m,d/m]
 return Array.from({length:41},(_,j)=>{
  const a=j*Math.PI/20
  return p.map((n,k)=>n+.72*(u[k]*Math.cos(a)+v[k]*Math.sin(a)))
 })
}
export default function Knot({dark}){
 const ref=useRef(null)
 useEffect(()=>{
  const ctx=ref.current.getContext('2d')
  ctx.resetTransform()
  ctx.clearRect(0,0,1200,1200)
  ctx.translate(590,625)
  ctx.scale(149,149)
  const faces=[]
  let prev=ring(0)
  for(let i=1;i<=228;i++){
   const next=ring(i)
   for(let j=0;j<40;j++){
    const points=[prev[j],next[j],next[j+1],prev[j+1]]
    faces.push({points,depth:points.reduce((s,p)=>s+p[2],0)/4})
   }
   prev=next
  }
  ctx.lineJoin='round'
  ctx.lineWidth=.013
  ctx.strokeStyle=dark?'#ff8653':'#ed591c'
  for(const {points,depth} of faces.sort((a,b)=>a.depth-b.depth)){
   ctx.beginPath()
   points.forEach(([x,y])=>ctx.lineTo(x,y))
   ctx.closePath()
   ctx.fillStyle=dark?'#241f1b':'hsl(29 100% '+(91+depth*4)+'%)'
   ctx.fill()
   ctx.stroke()
  }
 },[dark])
 return <div className="art" aria-hidden="true"><canvas ref={ref} width="1200" height="1200"/><i/><i/><i/><i/></div>
}

