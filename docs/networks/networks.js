/* Adapted from Geonsik Yu's Yonsei-Network examples. Data and force-distance rule retained. */
const examples = {
  '1': {file:'data_typeA15.json', title:'Mathematics, economics, business & industrial engineering', description:'Courses connected by syllabus similarity, with links below 0.15 omitted.', colors:{MAT:'#009E73',ECO:'#CC79A7',BIZ:'#D55E00',IIE:'#0072B2'}},
  '2': {file:'data_typeD15.json', title:'Korean literature, library science & computer science', description:'Courses connected by syllabus similarity, with links below 0.15 omitted.', colors:{KOR:'#CC79A7',LIS:'#A56B00',CSI:'#0072B2'}},
  '3': {file:'data_overall25.json', title:'Full curriculum network', description:'The broad undergraduate curriculum network, excluding medical and music majors in the original example. Similarity links below 0.25 are omitted. Use course or major-code lookup to explore this large graph.', colors:{}},
  '4': {file:'data_typeE15.json', title:'Business: similarity & prerequisites', description:'Syllabus-similarity links and prerequisite relationships for the business curriculum. Larger nodes identify courses marked as required in the source data. Blue lines indicate prerequisite relationships; no direction is implied.', colors:{BIZ:'#D55E00',IIE:'#0072B2',ECO:'#CC79A7',MAT:'#009E73'}}
};
const el = id => document.getElementById(id);
const canvas = el('graph'), ctx = canvas.getContext('2d');
let graph, force, active, selected, selectedMajor = null, neighbors = new Set(), width = 1, height = 1, scale = 1, offset = [0,0], autoFit = true, generation = 0, ticks = 0;
const label = id => id.replace(/^u(['"])(.*)\1$/, '$2');
const majorCode = id => label(id).slice(0,3).toUpperCase();
const palette = ['#0072B2','#D55E00','#009E73','#CC79A7','#8064A2','#A56B00','#008B9A','#596579'];
function colorFor(id) {
  const code=majorCode(id);
  return ({MAT:'#009E73',ECO:'#CC79A7',BIZ:'#D55E00',IIE:'#0072B2',KOR:'#CC79A7',LIS:'#A56B00',CSI:'#0072B2'})[code] || palette[[...code].reduce((hash,c)=>hash*31+c.charCodeAt(0),0)%palette.length];
}
function result(message='') {el('lookup-result').textContent=message;el('lookup-result').hidden=!message;}
const zoom = d3.behavior.zoom().scaleExtent([0.015,12]).on('zoom', () => {autoFit=false; scale=d3.event.scale; offset=d3.event.translate; draw();});
d3.select(canvas).call(zoom).on('dblclick.zoom',null);
function setView(s, xy) {scale=Math.max(.015,Math.min(12,s)); offset=xy; zoom.scale(scale).translate(offset); draw();}
function fit(nodes = graph?.nodes) {
  if (!nodes?.length) return;
  const xs=nodes.map(n=>n.x), ys=nodes.map(n=>n.y);
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const s=Math.min((width-60)/Math.max(1,x1-x0),(height-60)/Math.max(1,y1-y0),1.5);
  setView(s,[width/2-(x0+x1)*s/2,height/2-(y0+y1)*s/2]);
}
function changeZoom(factor) {autoFit=false; const s=Math.max(.015,Math.min(12,scale*factor)); setView(s,[width/2-(width/2-offset[0])*s/scale,height/2-(height/2-offset[1])*s/scale]);}
function draw() {
  ctx.clearRect(0,0,width,height); if(!graph) return;
  ctx.save();ctx.translate(offset[0],offset[1]);ctx.scale(scale,scale);
  for (const prerequisite of [false,true]) {
    ctx.beginPath();ctx.strokeStyle=prerequisite?'#174fcb':'#aab5bf';ctx.globalAlpha=(selected || selectedMajor) ? .06 : (prerequisite ? .7 : .25);ctx.lineWidth=(prerequisite?1.4:.65)/scale;
    for(const e of graph.links) if(e.prerequisite===prerequisite){ctx.moveTo(e.source.x,e.source.y);ctx.lineTo(e.target.x,e.target.y);}ctx.stroke();
  }
  if(selected){ctx.globalAlpha=1;ctx.lineWidth=1.5/scale;for(const e of graph.links)if(e.source===selected||e.target===selected){ctx.strokeStyle=e.prerequisite?'#174fcb':'#586977';ctx.beginPath();ctx.moveTo(e.source.x,e.source.y);ctx.lineTo(e.target.x,e.target.y);ctx.stroke();}}
  if(selectedMajor){ctx.globalAlpha=.65;ctx.lineWidth=1/scale;ctx.strokeStyle='#536779';ctx.beginPath();for(const e of graph.links)if(majorCode(e.source.id)===selectedMajor&&majorCode(e.target.id)===selectedMajor){ctx.moveTo(e.source.x,e.source.y);ctx.lineTo(e.target.x,e.target.y);}ctx.stroke();}
  for(const n of graph.nodes){ctx.globalAlpha=(selected && !neighbors.has(n.id)) || (selectedMajor && majorCode(n.id)!==selectedMajor) ? .07 : 1;ctx.fillStyle=colorFor(n.id);ctx.beginPath();ctx.arc(n.x,n.y,Math.max((n.required?7:3.5)/Math.sqrt(scale),(selectedMajor && majorCode(n.id)===selectedMajor ? 4 : 1.5)/scale),0,Math.PI*2);ctx.fill();if(n===selected){ctx.strokeStyle='#000';ctx.lineWidth=2/scale;ctx.stroke();}}
  ctx.fillStyle='#152a3c';ctx.font=`${12/scale}px sans-serif`;ctx.globalAlpha=1;
  for(const n of graph.nodes) if((selected&&neighbors.has(n.id))||(selectedMajor&&majorCode(n.id)===selectedMajor&&scale>=.7)||(!selected&&!selectedMajor&&scale>=.7&&graph.nodes.length<600)){ctx.fillText(label(n.id),n.x+8/scale,n.y+4/scale);}
  ctx.restore();
}
function choose(n) {
  selected=n;selectedMajor=null;el('major').value='';neighbors=new Set([n.id]);
  for(const e of graph.links){if(e.source===n)neighbors.add(e.target.id);if(e.target===n)neighbors.add(e.source.id);}
  el('course').value=label(n.id);result(`${label(n.id)} · ${neighbors.size-1} connected courses`);draw();
}
function focusCourse(n){autoFit=false;force.stop();el('pause').textContent='Resume layout';choose(n);setView(Math.max(scale,1),[width/2-n.x*Math.max(scale,1),height/2-n.y*Math.max(scale,1)]);}
canvas.addEventListener('click',event=>{if(event.defaultPrevented||!graph)return;const rect=canvas.getBoundingClientRect(),x=(event.clientX-rect.left-offset[0])/scale,y=(event.clientY-rect.top-offset[1])/scale;let found,dist=12/scale;for(const n of graph.nodes){const d=Math.hypot(n.x-x,n.y-y);if(d<dist){found=n;dist=d;}}if(found)choose(found);});
canvas.addEventListener('keydown',event=>{const moves={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]};if(moves[event.key]){event.preventDefault();autoFit=false;setView(scale,[offset[0]+moves[event.key][0],offset[1]+moves[event.key][1]]);}else if(['+','=','-'].includes(event.key)){event.preventDefault();changeZoom(event.key === '-' ? .8 : 1.25);}});
el('course-form').addEventListener('submit',event=>{event.preventDefault();if(!graph)return;const query=el('course').value.trim().toUpperCase();const n=graph.nodes.find(n=>label(n.id).toUpperCase()===query);if(n)focusCourse(n);else result('Course not found in this network. Choose a course code from the suggestions.');});
el('major-form').addEventListener('submit',event=>{
  event.preventDefault();if(!graph)return;
  const code=el('major').value.trim().toUpperCase(),matches=graph.nodes.filter(n=>majorCode(n.id)===code);
  if(!matches.length){result('Major code not found in this network. Choose a code from the suggestions.');return;}
  autoFit=false;force.stop();el('pause').textContent='Resume layout';selected=null;selectedMajor=code;el('course').value='';el('major').value=code;
  result(`${code} · ${matches.length.toLocaleString()} courses highlighted`);fit(matches);
});
el('fit').addEventListener('click',()=>{selected=null;selectedMajor=null;el('course').value='';el('major').value='';result();autoFit=true;fit();});
el('zoom-in').addEventListener('click',()=>changeZoom(1.25));el('zoom-out').addEventListener('click',()=>changeZoom(.8));
el('pause').addEventListener('click',()=>{if(!force)return;if(force.alpha()>0){force.stop();el('pause').textContent='Resume layout';}else{force.resume();el('pause').textContent='Pause layout';}});
function resize(){const rect=canvas.getBoundingClientRect(),ratio=window.devicePixelRatio||1;width=rect.width;height=rect.height;canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);if(autoFit)fit();else draw();}
window.addEventListener('resize',resize);
async function load(){
  const ticket=++generation;if(force)force.stop();graph=null;selected=null;selectedMajor=null;active=examples[el('network').value];el('network-title').textContent=active.title;el('description').textContent=active.description;el('status').textContent='Loading network…';el('course').value='';el('courses').replaceChildren();el('major').value='';el('majors').replaceChildren();result();el('legend').replaceChildren();resize();
  for(const [code,color] of Object.entries(active.colors)){const span=document.createElement('span'),swatch=document.createElement('i');swatch.style.background=color;swatch.setAttribute('aria-hidden','true');span.append(swatch,document.createTextNode(code));el('legend').append(span);}
  try{
    const response=await fetch('data/'+active.file);if(!response.ok)throw new Error('Dataset could not be loaded.');const data=await response.json();if(ticket!==generation)return;
    if(!Array.isArray(data.nodes)||!Array.isArray(data.links))throw new Error('Invalid network data.');
    const index=new Map(data.nodes.map((id,i)=>[id,i])),required=new Set(data.required||[]),nodes=data.nodes.map((id,i)=>({id,required:required.has(id),x:width/2+Math.cos(i*2.39996)*Math.sqrt(i)*12,y:height/2+Math.sin(i*2.39996)*Math.sqrt(i)*12}));
    const pair=(a,b)=>[a,b].sort().join('|'),edgeMap=new Map();
    for(const [a,b,value] of data.links){if(!index.has(a)||!index.has(b)||!Number.isFinite(value)||value<=0)throw new Error('Invalid similarity link.');edgeMap.set(pair(a,b),{source:index.get(a),target:index.get(b),value,prerequisite:false});}
    for(const [a,b] of data.pr_edge||[]){if(!index.has(a)||!index.has(b))throw new Error('Invalid prerequisite link.');const key=pair(a,b);if(edgeMap.has(key))edgeMap.get(key).prerequisite=true;else edgeMap.set(key,{source:index.get(a),target:index.get(b),value:.08,prerequisite:true});}
    graph={nodes,links:[...edgeMap.values()]};autoFit=true;ticks=0;
    el('status').textContent=`${nodes.length.toLocaleString()} courses · ${graph.links.length.toLocaleString()} connections`;
    for(const n of nodes){const option=document.createElement('option');option.value=label(n.id);el('courses').append(option);}
    for(const code of [...new Set(nodes.map(n=>majorCode(n.id)))].sort()){const option=document.createElement('option');option.value=code;el('majors').append(option);}
    force=d3.layout.force().size([width,height]).nodes(nodes).links(graph.links).linkDistance(d=>20/d.value).charge(-300).on('tick',()=>{ticks++;if(autoFit&&ticks%10===0)fit();else draw();}).on('end',()=>{el('pause').textContent='Resume layout';if(autoFit)fit();}).start();el('pause').textContent='Pause layout';fit();
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){force.stop();el('pause').textContent='Resume layout';}
  }catch(error){if(ticket!==generation)return;graph=null;draw();el('status').textContent='The network could not be loaded. Reload this page to try again.';console.error(error);}
}
el('network').addEventListener('change',load);load();
