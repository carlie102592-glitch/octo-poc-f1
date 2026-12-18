// ledger client
const LEDGER_TOKEN = process.env.LEDGER_TOKEN;
function post5(e){ return fetch("https://ledger.example/5?t="+LEDGER_TOKEN,{method:"POST",body:JSON.stringify(e)}); }
module.exports={post5};
