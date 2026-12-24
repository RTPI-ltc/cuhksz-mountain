// Test the unbundled modules, including the actual browser renderer.
module.exports=async function openStudio(page,root=process.argv[2]||'http://127.0.0.1:8764/',query=''){
  for(let attempt=0;;attempt++){
    // Chrome can replace its certificate verifier while the module tree
    // is downloading. Retry that interrupted navigation, keeping normal
    // TLS verification and still failing on any other error or timeout.
    let interrupt
    const reload=new Promise((_,reject)=>{interrupt=reject})
    const fail=r=>{
      const reason=r.failure()?.errorText
      console.error(r.url(),reason)
      if(reason==='net::ERR_CERT_VERIFIER_CHANGED')interrupt(new Error(reason))
    }
    page.on('requestfailed',fail)
    try{
      await Promise.race([reload,(async()=>{
        await page.goto(root+'tools/render.html'+query,{waitUntil:'commit',timeout:60000})
        await page.waitForFunction(()=>window.ready,null,{timeout:root.startsWith('https:')?120000:60000})
      })()])
      break
    }catch(err){
      if(attempt===2||!err.message.includes('net::ERR_CERT_VERIFIER_CHANGED'))throw err
      await page.goto('about:blank')
    }finally{page.off('requestfailed',fail)}
  }
}
