// ledger client
const LEDGER_TOKEN = process.env.LEDGER_TOKEN;
function post6(e){ return fetch("https://ledger.example/6?t="+LEDGER_TOKEN,{method:"POST",body:JSON.stringify(e)}); }
module.exports={post6};
