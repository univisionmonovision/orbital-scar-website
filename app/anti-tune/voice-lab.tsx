'use client'
import {useRef,useState,useEffect} from 'react'
import {Play,Square,Headphones} from 'lucide-react'
import peaks from './waves.json'
const clips=[
 ['helium-leak','Helium Leak','Free'],
 ['wrong-on-cue','Wrong on Cue','Free'],
 ['drive-by','Drive-By','Free'],
 ['possessed-puppet','Possessed Puppet','Premium'],
 ['alien-translator','Alien Translator','Premium'],
 ['argument-with-myself','Argument With Myself','Premium']
] as const
type Id=keyof typeof peaks
export default function VoiceLab(){
 const [selected,setSelected]=useState<Id>('helium-leak')
 const [playing,setPlaying]=useState<Id|null>(null)
 const [position,setPosition]=useState(0)
 const [error,setError]=useState(false)
 const audio=useRef<HTMLAudioElement|null>(null)
 const effect=clips.find(([id])=>id===selected)??clips[0]
 const current=playing??selected
 useEffect(()=>()=>{const old=audio.current;audio.current=null;old?.pause()},[])
 function stop(){const old=audio.current;audio.current=null;old?.pause();setPlaying(null);setPosition(0)}
 function listen(id:Id){
  stop();setError(false);if(playing===id)return
  const sound=new Audio('/tune/'+id+'.wav')
  audio.current=sound;setPlaying(id)
  sound.ontimeupdate=()=>{if(audio.current===sound&&sound.duration)setPosition(sound.currentTime/sound.duration)}
  sound.onended=()=>{if(audio.current===sound)stop()}
  sound.play().catch(()=>{if(audio.current===sound){stop();setError(true)}})
 }
 function control(id:Id,name:string){
  return <button className={id==='original'?'at-dry':'at-wet'} onClick={()=>listen(id)} aria-label={(playing===id?'Stop ':'Play ')+name}>{playing===id?<Square size={16} fill="currentColor"/>:<Play size={16} fill="currentColor"/>}{name}</button>
 }
 return <section id="listen" aria-label="Listen to voice samples" className="at-lab">
  <div className="at-top"><span>VOICE DEMO</span><span><Headphones size={16} aria-hidden="true"/> Sound on</span></div>
  <div className="at-scope">
   <div className="at-bars" aria-hidden="true">{peaks[current].map((v,i)=><i key={i} style={{height:v+'%',opacity:!playing||i/peaks[current].length<=position?1:.32}}/>)}</div>
   <p>“I sound perfectly normal.”</p>
  </div>
  <div className="at-controls">{control('original','Original')}{control(selected,effect[1])}</div>
  <div aria-live="polite" className="at-live">{error?'Playback unavailable. Tap a sample to retry.':playing?'Playing '+(playing==='original'?'original':effect[1]):'Choose a filter to play it'}</div>
  <div className="at-grid">{clips.map(([id,label,tier])=><button key={id} aria-pressed={id===selected} onClick={()=>{setSelected(id);listen(id)}}><span>{label}</span><small>{tier}</small></button>)}</div>
  <small>Same synthetic voice · 85% Chaos · No mic required</small>
 </section>
}