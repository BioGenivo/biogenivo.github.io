const base = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
importScripts(base+'pyodide.js');
self.onmessage=async ({data})=>{
  let results=[];
  try{
    const python=await loadPyodide({indexURL:base});
    const write=line=>{if(results.length<500)results.push(line.slice(0,2000))};
    python.setStdout({batched:write});
    python.setStderr({batched:write});
    for(const source of data){
      results=[];
      const result=python.runPython(source);
      if(result!==undefined)write(String(result));
    }
    postMessage(results.join('\n'));
  }catch(error){postMessage(String(error.message || error).slice(-1500))}
};
