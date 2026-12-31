import type { Metadata } from 'next'
import {ArrowUpRight, Play} from 'lucide-react'
import VoiceLab from './voice-lab'
import './tune.css'

const play='https://play.google.com/store/apps/details?id=com.orbitalscar.antitune'
const title='Anti-Tune • 50 voice filters for Android'
const description='Hear the same voice through six new effects. Record, compare and share your takes with Anti-Tune. Includes 25 free filters and nine free backing tracks.'
export const metadata:Metadata={
  title,description,alternates:{canonical:'/anti-tune'},
  openGraph:{title,description,url:'/anti-tune',images:[{url:'/games/anti-tune-feature.png',width:1024,height:500}]},
  twitter:{card:'summary_large_image',title,description,images:['/games/anti-tune-feature.png']}
}
function Install(){return <a className="at-install" href={play}>Get it on Google Play <ArrowUpRight size={21} aria-hidden="true"/></a>}
export default function AntiTune(){
 return <div className="at22">
 <a href="#listen" className="at-skip">Skip to audio samples</a>
 <header><a href="/#anti-tune" className="at-brand"><img src="/orbital-scar-logo.png" alt="" width={44} height={44}/>Orbital Scar Studios</a><a href="#studio">Inside the app ↓</a></header>
 <main>
 <section className="at-hero">
  <div><p className="at-eyebrow">ANTI-TUNE　 /　 ANDROID</p>
   <h1>One voice.<br/><em>50 ways to<br/>ruin it.</em></h1>
   <p className="at-intro">Argue with yourself. Lose a fight with a helium balloon. Or let the puppet do the talking.</p>
   <Install/><small>25 free filters · No ads · No subscription</small>
  </div>
  <VoiceLab/>
 </section>
 <section id="studio" className="at-studio">
  <div><p className="at-eyebrow">IN THE STUDIO</p><h2>Record once.<br/>Find your sound.</h2>
  <p>Hold to record or tap to confirm. Change the Chaos level, switch back to your original and save or share your favourite take.</p>
  <p>Start with 25 free filters and all nine backing tracks. The optional one-time Premium Filter Pack unlocks 25 more effects.</p>
  <p>Voice processing happens on your device. You decide what to share.</p>
  <Install/></div>
  <div className="at-phones">{['studio','new'].map((id,i)=><img key={id} loading="lazy" src={'/tune/'+id+'.webp'} width="690" height="1438" alt={i?'New 6 filter picker showing which effects require Premium':'Anti-Tune studio with the waveform, Original comparison and Chaos slider'}/>)}</div>
 </section>
 <section className="at-films"><p className="at-eyebrow">ON YOUTUBE</p><h2>Hear the chaos.</h2>
 <div>{[['50 Ways to Ruin Your Voice','k9kKhta4SpU'],['Good Sound Goes Wild','vZP1wzVACZY'],['Good Sound, Gone Bad','ZKhLq36tY9g']].map(([name,id])=><a key={id} href={'https://www.youtube.com/shorts/'+id}><Play size={28} fill="currentColor" aria-hidden="true"/><span>{name}<small>Watch on YouTube</small></span><ArrowUpRight aria-hidden="true"/></a>)}</div>
 </section>
 </main>
 <footer><span>Orbital Scar Studios · New Zealand</span><a href="/privacy/anti-tune">Privacy</a><a href="mailto:hello@orbitalscar.com?subject=Anti-Tune%20support">Support</a><a href="/">All projects</a></footer>
 </div>
}