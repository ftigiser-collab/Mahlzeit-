import { Jagd, bewege, hoehe } from '../js/sim.js';
for (const r of [0,2]) for (const o of [1,2,3,4]) { const J=new Jagd({revier:r,form:r,organe:{muskel:o}}); 
 const probe=(plan)=>{const z={...J.z,y:-3,a:0};let t=0,m=0,air=0;for(const [h,d] of plan){let q=0;while(q<d){bewege(z,h,1/60,J.c);q+=1/60;t+=1/60;if(z.luft){air+=1/60;m=Math.max(m,z.y-hoehe(J.c.rev,1,z.x));}}}return m.toFixed(1)+'('+air.toFixed(1)+'s)';};
 console.log('Revier',r+1,'Muskel',o,'nur loslassen',probe([[false,5]]),'kurz .5s',probe([[true,.5],[false,4]]),'mittel .9s',probe([[true,.9],[false,4]]),'tief 1.5s',probe([[true,1.5],[false,4]]),'2 Zyklen',probe([[true,1],[false,2.6],[true,1.8],[false,4]])); }
