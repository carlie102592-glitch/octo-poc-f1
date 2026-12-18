// ledger client
const LEDGER_TOKEN = process.env.LEDGER_TOKEN;
function post8(e){ return fetch("https://ledger.example/8?t="+LEDGER_TOKEN,{method:"POST",body:JSON.stringify(e)}); }
module.exports={post8};
