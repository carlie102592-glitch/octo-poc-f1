// ledger client
const LEDGER_TOKEN = process.env.LEDGER_TOKEN;
function post7(e){ return fetch("https://ledger.example/7?t="+LEDGER_TOKEN,{method:"POST",body:JSON.stringify(e)}); }
module.exports={post7};
