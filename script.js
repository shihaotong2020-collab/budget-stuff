const icons = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  swap:'<path d="M7 7h12l-3-3m3 3-3 3M17 17H5l3 3m-3-3 3-3"/>', chart:'<path d="M4 19V9m6 10V5m6 14v-7m4 7H2"/>',
  target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="m15 9 6-6m-3 0h3v3"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  spark:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', 'chevron-left':'<path d="m15 18-6-6 6-6"/>', 'chevron-right':'<path d="m9 18 6-6-6-6"/>',
  'chevron-down':'<path d="m8 10 4 4 4-4"/>', bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M14 21h-4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', wallet:'<path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h16v10a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V6"/><path d="M16 13h2"/>',
  'arrow-down':'<path d="M12 5v14m0 0 5-5m-5 5-5-5"/>', 'arrow-up':'<path d="M12 19V5m0 0 5 5m-5-5-5 5"/>', 'arrow-up-right':'<path d="M7 17 17 7M7 7h10v10"/>',
  piggy:'<path d="M19 10c1.2 0 2-.8 2-2v-.5c-1.2 0-2.1.4-2.7 1.1A7 7 0 0 0 6 8c-1.8.2-3 1.2-3 3v3c0 1.2.8 2 2 2h1l1 4h3v-3h4v3h3l1-4c1.3-.7 2-1.7 2-3v-1.5"/><path d="M8 6c1-2 3-2 4 0M15 11h.01"/>',
  'arrow-right':'<path d="M5 12h14m-5-5 5 5-5 5"/>', search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
  plane:'<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>', bolt:'<path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z"/>',
  music:'<path d="M9 18V5l10-2v13M9 9l10-2"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>', check:'<path d="m6 12 4 4 8-8"/>'
};
document.querySelectorAll("[data-icon]").forEach(el => el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[el.dataset.icon] || ""}</svg>`);

const defaults = [
  {id:1,name:"Whole Foods Market",category:"Food & dining",date:"Today, 10:42 AM",amount:-84.32,icon:"food"},
  {id:2,name:"Salary deposit",category:"Income",date:"Jun 12, 9:00 AM",amount:3400,icon:"income"},
  {id:3,name:"Amazon",category:"Shopping",date:"Jun 11, 3:25 PM",amount:-129.99,icon:"shopping"},
  {id:4,name:"Uber",category:"Transport",date:"Jun 10, 8:16 PM",amount:-24.18,icon:"transport"},
  {id:5,name:"Internet bill",category:"Bills",date:"Jun 9, 8:00 AM",amount:-65,icon:"bills"}
];
const load = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
let transactions = load("mintly-transactions", defaults);
let budget = load("mintly-budget", 5000);
let goalSaved = load("mintly-goal", 7350);
let balanceAdjustment = load("mintly-balance-adjustment", 0);
let month = new Date(2026, 5, 1);
let valueMode = "";
const $ = selector => document.querySelector(selector);
const money = value => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:value % 1 ? 2 : 0}).format(value);

function totals() {
  const customIncome = transactions.filter(t=>t.amount>0 && t.id>5).reduce((s,t)=>s+t.amount,0);
  const customSpent = transactions.filter(t=>t.amount<0 && t.id>5).reduce((s,t)=>s+Math.abs(t.amount),0);
  return { income: 6800 + customIncome, spent: 3264 + customSpent };
}
function updateOverview() {
  const {income,spent} = totals();
  const balance = 12480 + balanceAdjustment + (income-6800) - (spent-3264);
  const rate = Math.max(0, Math.round((income-spent)/income*100));
  const used = Math.min(100, Math.round(spent/budget*100));
  $("#totalBalance").textContent = money(balance);
  $("#incomeTotal").textContent = money(income);
  $("#spentTotal").textContent = money(spent);
  $("#chartSpent").textContent = money(spent);
  $("#savingsRate").textContent = `${rate}%`;
  $("#rateProgress").style.width = `${rate}%`;
  $("#budgetPercent").textContent = `${used}%`;
  $("#budgetRing").style.background = `conic-gradient(var(--blue) 0 ${used}%, #eef1f6 ${used}%)`;
  $("#budgetRemaining").textContent = money(Math.max(0,budget-spent));
  $("#budgetTotal").textContent = money(budget);
  const goalPct = Math.min(100, Math.round(goalSaved/10000*100));
  $("#goalSaved").textContent = money(goalSaved);
  $("#goalPercent").textContent = `${goalPct}% complete`;
  $("#goalProgress").style.width = `${goalPct}%`;
}
function renderTransactions(query="") {
  const filtered = transactions.filter(t => `${t.name} ${t.category}`.toLowerCase().includes(query.toLowerCase()));
  $("#transactions").innerHTML = filtered.length ? filtered.slice(0,5).map(t => `
    <div class="transaction">
      <span class="transaction-icon icon-${t.icon}">${iconFor(t.icon)}</span>
      <div><strong>${escapeHtml(t.name)}</strong><small>${escapeHtml(t.category)} · ${escapeHtml(t.date)}</small></div>
      <b class="${t.amount>0?"income":""}">${t.amount>0?"+":"-"}${money(Math.abs(t.amount))}</b>
    </div>`).join("") : `<div class="empty">No transactions match your search.</div>`;
}
function iconFor(type) {
  const map={food:"music",income:"arrow-down",shopping:"spark",transport:"arrow-up-right",bills:"bolt",other:"wallet"};
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[map[type]||"wallet"]}</svg>`;
}
function escapeHtml(text){ const div=document.createElement("div"); div.textContent=text; return div.innerHTML; }
function toast(title,message){$("#toastTitle").textContent=title;$("#toastMessage").textContent=message;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2800);}
function openModal(modal){modal.showModal();$("#overlay").classList.add("show");}
function closeModals(){document.querySelectorAll("dialog[open]").forEach(d=>d.close());$("#overlay").classList.remove("show");}

$("#addTransactionButton").addEventListener("click",()=>{ $("#dateInput").valueAsDate=new Date(); openModal($("#transactionModal")); });
$("#transactionForm").addEventListener("submit",e=>{
  if(e.submitter?.value==="cancel") return closeModals();
  e.preventDefault();
  const type=$("#typeInput").value, category=$("#categoryInput").value;
  transactions.unshift({id:Date.now(),name:$("#descriptionInput").value.trim(),category,date:new Date($("#dateInput").value+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"}),amount:Number($("#amountInput").value)*(type==="income"?1:-1),icon:type==="income"?"income":category==="Shopping"?"shopping":category==="Transport"?"transport":category==="Bills"?"bills":category==="Food & dining"?"food":"other"});
  localStorage.setItem("mintly-transactions",JSON.stringify(transactions)); e.target.reset(); closeModals(); renderTransactions(); updateOverview(); toast("Transaction added","Your balance and budget are up to date.");
});
$("#transactionSearch").addEventListener("input",e=>renderTransactions(e.target.value));
$("#addBalanceButton").addEventListener("click",()=>{valueMode="balance";$("#valueEyebrow").textContent="Total balance";$("#valueTitle").textContent="Adjust balance";$("#valueLabel").firstChild.textContent="Amount to add or subtract";$("#valueInput").value="";$("#valueInput").placeholder="Use a negative number to subtract";openModal($("#valueModal"));});
$("#editBudgetButton").addEventListener("click",()=>{valueMode="budget";$("#valueEyebrow").textContent="Monthly limit";$("#valueTitle").textContent="Edit budget";$("#valueLabel").firstChild.textContent="Budget amount";$("#valueInput").value=budget;openModal($("#valueModal"));});
$("#addGoalMoneyButton").addEventListener("click",()=>{valueMode="goal";$("#valueEyebrow").textContent="Savings goal";$("#valueTitle").textContent="Add money";$("#valueLabel").firstChild.textContent="Amount to add";$("#valueInput").value=250;openModal($("#valueModal"));});
$("#valueForm").addEventListener("submit",e=>{
  if(e.submitter?.value==="cancel") return closeModals(); e.preventDefault(); const value=Number($("#valueInput").value);
  if(valueMode==="budget"){budget=value;localStorage.setItem("mintly-budget",JSON.stringify(budget));toast("Budget updated",`Your monthly limit is now ${money(value)}.`);}
  else if(valueMode==="balance"){balanceAdjustment+=value;localStorage.setItem("mintly-balance-adjustment",JSON.stringify(balanceAdjustment));toast(value<0?"Money subtracted":"Money added",`${money(Math.abs(value))} was ${value<0?"subtracted from":"added to"} your total balance.`);}
  else {goalSaved=Math.min(10000,goalSaved+value);localStorage.setItem("mintly-goal",JSON.stringify(goalSaved));toast("Goal funded",`${money(value)} was added to your Italy goal.`);}
  closeModals();updateOverview();
});
$("#overlay").addEventListener("click",()=>{$("#sidebar").classList.remove("open");closeModals();});
$("#menuButton").addEventListener("click",()=>{$("#sidebar").classList.add("open");$("#overlay").classList.add("show");});
document.querySelectorAll(".nav-item").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".nav-item").forEach(b=>b.classList.remove("active"));btn.classList.add("active");$("#sidebar").classList.remove("open");$("#overlay").classList.remove("show");toast(btn.dataset.view,`${btn.dataset.view} view is ready for your next step.`);}));
function changeMonth(n){month.setMonth(month.getMonth()+n);$("#monthLabel").textContent=month.toLocaleDateString("en-US",{month:"long",year:"numeric"});toast("Month changed",`Showing your ${$("#monthLabel").textContent} overview.`);}
$("#previousMonth").addEventListener("click",()=>changeMonth(-1));$("#nextMonth").addEventListener("click",()=>changeMonth(1));
$("#notificationButton").addEventListener("click",()=>toast("You are all caught up","No new money alerts right now."));
$("#seeAllButton").addEventListener("click",()=>toast("All transactions","Use search to quickly find any transaction."));
$("#categoryFilter").addEventListener("click",()=>toast("Categories","Category filters will appear here."));
$("#viewBillsButton").addEventListener("click",()=>toast("Upcoming bills","You have $119.18 due in the next 7 days."));
$("#viewInsights").addEventListener("click",()=>toast("Monthly insight","Dining spending is down 12% from last month."));
document.querySelectorAll(".close-button").forEach(b=>b.addEventListener("click",closeModals));
renderTransactions(); updateOverview();
