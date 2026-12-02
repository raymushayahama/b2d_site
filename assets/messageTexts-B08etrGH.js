import{l as c}from"./index-6WfeknT2.js";import{L as l}from"./localTime-CXiXlPdG.js";const d=e=>c(e,"ZAR"),i=`Please reply with one of:
CONFIRM if you have everything as listed
CHANGES with each item you don't have, or whose price or quantity is different (you can send fewer items, not more)
REJECT and the reason, if you can't take this order`,u="Standard 4-door car";function s(e){return e.map(r=>`- ${r.quantity} x ${r.name} at ${d(r.unitCents)} each`).join(`
`)}function m(e,r){return e===void 0?"":`${r}After your discounts you're paid ${d(e)} for the goods.`}function E(e,r,o,t="",n){return`Beam2Door: new order ${e.orderNumber}

Hello ${e.merchantName}, a customer would like to order from ${e.shopName}:

${s(r)}${t?`

${t}.`:""}${m(n,`

`)}

Delivery to ${o}.
Vehicle: ${u}.

${i}`}function S(e){return`Beam2Door: reminder about order ${e.orderNumber}

Hello ${e.merchantName}, we are still waiting for ${e.shopName} to answer order ${e.orderNumber}. The customer is waiting.

${i}`}function g(e,r,o){const t=r.reduce((n,a)=>n+a.quantity*a.unitCents,0);return`Beam2Door: please prepare order ${e.orderNumber}

Hello ${e.merchantName}, the customer approved the quote and their funds are held. Please prepare:

${s(r)}

Total for the goods: ${d(t)}${m(o,`
`)}

Reply READY when the order is packed and ready for collection. When you reply that it's ready, please confirm the packed order fits in a ${u}. If you can't fulfil it, reply CANNOT and tell us why. Once you reply READY, we take the payment and tell you when the goods may be handed to the driver.`}const y="the customer's payment for this order is confirmed. You may hand the goods to the driver when they arrive.",$="we couldn't confirm the customer's payment for this order yet. Please keep the goods in the shop and don't hand them to anyone until we tell you the payment is confirmed.";function O(e,r){return`Beam2Door: order ${e.orderNumber}

Hello ${e.merchantName}, ${r?y:$}`}function A(e,r,o){return`Beam2Door: driver on the way for order ${e.orderNumber}

Hello ${e.merchantName}, ${r} is on the way to ${e.shopName} to collect order ${e.orderNumber}, in a ${o}.`}function R(e,r){return`Beam2Door: order ${e.orderNumber} is cancelled

Hello ${e.merchantName}, order ${e.orderNumber} has been cancelled: ${r}

Please don't prepare or hand over this order.`}const p=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],f=["January","February","March","April","May","June","July","August","September","October","November","December"],N=new Intl.DateTimeFormat("en-GB",{timeZone:l,weekday:"short",day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),w=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function b(e){const r=N.formatToParts(new Date(e)),o=a=>r.find(h=>h.type===a)?.value??"",t=p[w.indexOf(o("weekday"))];return`${String(Number(o("hour"))%24).padStart(2,"0")}:${o("minute")} on ${t} ${Number(o("day"))} ${f[Number(o("month"))-1]}`}function k(e){const r=d(e.totalCents);return`Beam2Door: your quote for order ${e.orderNumber} is ready

Hello ${e.customerName||"there"}, ${e.shopName} has confirmed your order request. Your quote is ${r}, including delivery.

Nothing has been taken from your wallet yet. When you approve the quote, ${r} is held in your BeamWallet; the payment is taken once the shop has packed your order. Please approve it by ${b(e.expiresAt)}, or the quote expires. See it here:
${e.orderLink}`}export{A as d,O as g,b as l,E as n,R as o,g as p,k as q,S as r};
