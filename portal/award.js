'use strict';
function awardArtwork(holder,date,id,demo=false){
 const target='https://biogenivo.github.io/institute/#verify/'+encodeURIComponent(id);
 const stamp=new Date(date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 const lines=[''];
 for(const word of holder.trim().split(/\s+/)){
   if(lines.at(-1).length+word.length>30&&lines.at(-1))lines.push('');
   lines[lines.length-1]=(lines.at(-1)+' '+word).trim();
 }
 if(lines.length>2){
   const split=Math.ceil(holder.length/2);
   lines.splice(0,lines.length,holder.slice(0,split),holder.slice(split));
 }
 const size=Math.min(lines.length>1?46:62,Math.floor(1350/Math.max(1,...lines.map(l=>l.length))));
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1120 792" width="1120" height="792" role="img" aria-label="Certificate of completion · ${esc(holder)} · ${esc(title)}" font-family="Arial, sans-serif" fill="#183d3b" text-anchor="middle">
 <rect width="1120" height="792" fill="white"/>
 <rect x="20" y="20" width="1080" height="752" stroke="#183d3b" stroke-width="4" fill="none"/>
 <rect x="32" y="32" width="1056" height="728" stroke="#b09a6b" stroke-width="1.5" fill="none"/>
 <image xlink:href="../assets/institute.svg" x="435" y="59" width="250" height="89"/>
 <text x="560" y="191" font-size="16" letter-spacing="4" font-weight="bold" fill="#785c30">${demo?'DEMONSTRATION  /  LIBERIA':'LIFE SCIENCES  /  LIBERIA'}</text>
 <text x="560" y="257" font-family="Georgia, serif" font-size="53">Certificate of Completion</text>
 <text x="560" y="308" font-size="21" fill="#4c605d">${demo?'This sample recognises':'BioGenivo Institute certifies that'}</text>
 ${lines.map((l,i)=>`<text x="560" y="${lines.length===1?389:358+i*50}" font-size="${size}" font-weight="bold" font-family="Georgia, serif">${esc(l)}</text>`).join('')}
 <path d="M350 430H770" stroke="#b09a6b" stroke-width="1.5"/>
 <text x="560" y="470" font-size="21" fill="#4c605d">${demo?'for completing the demonstration assessment in':'has successfully completed all course requirements for'}</text>
 <text x="560" y="527" font-size="36" font-weight="bold">${esc(title)}</text>
 <path d="M90 566H1030M90 699H1030" stroke="#b9c9c5" stroke-width="1.5"/>
 <g text-anchor="start"><text x="96" y="609" font-size="15" letter-spacing="2" font-weight="bold">DATE OF ISSUE</text>
 <text x="96" y="652" font-size="23">${esc(stamp)}</text>
 <text x="345" y="609" font-size="15" letter-spacing="2" font-weight="bold">CERTIFICATE ID</text>
 <text x="345" y="650" font-size="21" font-family="monospace">${esc(id)}</text></g>
 ${demo?'<text x="950" y="638" font-size="20" font-weight="bold">SAMPLE</text>':registryQR(target)}
 <text x="560" y="734" font-size="17" letter-spacing=".4">${demo?'DEMO ONLY · No official credential or registry entry':'Scan to verify or enter the certificate ID at biogenivo.github.io/institute/#verify'}</text>
 </svg>`;
}
function showAward(c,name){
 const link='https://biogenivo.github.io/institute/#verify/'+encodeURIComponent(c.code);
 view('Certificate of completion','<section class="paper award">'+awardArtwork(name,c.issued,c.code)+'</section><div class="actions">'+btn('print','Print or save PDF')+'<a class="action" target="_blank" rel="noopener" href="'+link+'">Verify certificate</a></div><p>Certificate ID · <code>'+esc(c.code)+'</code></p><small>Institute course completion only. No academic credit or professional licence.</small>');
}
