const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),crypto=require('crypto')
const read=f=>fs.readFileSync(f,'utf8')
const data={email:'staff@example.invalid',password:'test password for mocks',repeat:'test password for mocks',code:'123456'}
const fd=new Map(Object.entries(data))
async function check(staff,standalone,admin,setup){
 const calls=[], els={}, el=id=>els[id]??={id,value:'',focus(){},replaceChildren(){},append(){}}
 const stages=['login','recover','code','choose','ready','details','closed','done','loading'].map(el)
 const c=vm.createContext({clearTimeout,setTimeout,AbortSignal,confirm:()=>true,location:{hash:'#12345678-1234-1234-1234-123456789abc'},window:{scrollTo(){},addEventListener(){}},document:{getElementById:el,createElement:el,addEventListener(){},querySelectorAll:q=>q==='section'?stages:[],body:{classList:{contains:()=>staff}}},fetch:async(url,opt)=>{
 let d=JSON.parse(opt.body),result={};calls.push(url)
 if(url.endsWith('/otp'))assert.equal(d.create_user,false)
 else if(url.endsWith('/verify')||url.includes('grant_type=password'))result={access_token:'mock',refresh_token:'mock'}
 else if(url.endsWith('/user')){assert.equal(opt.method,'PUT');assert.equal(d.password,data.password)}
 else if(d.op==='me')result={admin,student:admin?null:{status:'pending',full_name:'Example'}}
 else if(d.op==='queue'){assert(admin);result=[]}
 else if(url.endsWith('bg_review_application')){assert(admin);assert.equal(d.decision,'view');result={status:'pending',name:'Mock Student'}}
 else assert(url.includes('logout'))
 return {ok:true,json:async()=>result}
 }})
 const run=s=>vm.runInContext(s,c)
 if(standalone){
 const html=read('staff/index.html'),js=html.split('<script>')[1].split('</script>')[0]
 assert(html.includes(crypto.createHash('sha256').update(js).digest('base64')))
 run(js)
 async function submit(id){el(id).onsubmit({preventDefault(){}});await new Promise(r=>setImmediate(r))}
 el('email').value=data.email
 if(setup){el('setup').onclick();await submit('send');el('token').value=data.code;await submit('check')
 if(admin){assert(!el('choose').hidden);el('newpass').value=el('repeat').value=data.password;await submit('save')}}
 else{el('password').value=data.password;await submit('signin')}
 assert.equal(!el('details').hidden,admin)
 if(!admin)assert.equal(el('login').hidden,false)
 }else{
 run(read('portal/config.js')+'\n'+read('portal/portal.js'))
 assert(el('main').innerHTML.includes('passwordLogin'))
 try{
 if(setup){
 await c.action('recover');await c.action('otp',null,fd);await c.action('code',null,fd)
 assert(el('main').innerHTML.includes('passwordSave'));await c.action('passwordSave',null,fd)
 }else await c.action('passwordLogin',null,fd)
 assert(!staff||admin)
 assert(el('main').innerHTML.includes(admin?'Enrolment and assessment':'Enrolment pending'))
 }catch(e){if(!staff||admin)throw e;assert.match(e.message,/administrator access/)}
 }
 assert.equal(calls.filter(t=>t.endsWith('/otp')).length,setup?1:0)
 assert.equal(calls.filter(t=>t.endsWith('/user')).length,setup&&(!staff||admin)?1:0)
 assert.equal(calls.filter(t=>t.includes('grant_type=password')).length,setup?0:1)
}
;(async()=>{for(const setup of [false,true]){
 await check(false,false,false,setup)
 for(const admin of [true,false])for(const standalone of [true,false])await check(true,standalone,admin,setup)
}console.log('Passed 10 mock login, recovery and role checks')})().catch(e=>{console.error(e);process.exitCode=1})
