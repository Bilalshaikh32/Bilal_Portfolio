const tickets = [
  {id:"RL-104", subject:"Invoice export shows an empty file", category:"Billing", priority:"urgent", status:"open", summary:"The sample monthly export downloads but contains no rows, even though the fixture includes transactions."},
  {id:"RL-103", subject:"Dashboard totals display stale data", category:"Reporting", priority:"normal", status:"open", summary:"The sample weekly total updates only after the view is refreshed."},
  {id:"RL-102", subject:"Invoice email preview is missing the title", category:"Billing", priority:"normal", status:"resolved", summary:"The preview preserves the body and attachments. The missing title was corrected in this fixture."},
  {id:"RL-101", subject:"Help article has an incorrect heading", category:"Help center", priority:"low", status:"open", summary:"The heading differs from the item label in the fictional help navigation."},
];
const byId=id=>document.getElementById(id);
const search=byId("search"), status=byId("status"), priority=byId("priority");
const queue=byId("queue"), detail=byId("detail"), toggle=byId("toggle");
const word = value => value.charAt(0).toUpperCase()+value.slice(1);
let failure=false, selected=null, opener=null;

function node(tag, text, className){
  const el=document.createElement(tag);
  if(text) el.textContent=text;
  if(className) el.className=className;
  return el;
}
function clearFilters(){search.value="";status.value="all";priority.value="all";render();}
function ticketCard(ticket){
  const li=node("li");
  const button=node("button",null,"ticket-button");
  button.type="button";
  button.dataset.ticket=ticket.id;
  button.setAttribute("aria-haspopup","dialog");
  const name=node("span",null,"ticket-primary");
  name.append(node("span",ticket.id+" / "+ticket.category,"ticket-id"),node("span",ticket.subject,"ticket-label"));
  const tags=node("span",null,"ticket-tags");
  tags.append(node("span",word(ticket.priority),"tag "+ticket.priority),node("span",word(ticket.status),"tag "+ticket.status));
  button.append(name,tags);
  button.addEventListener("click",()=>{selected=ticket;opener=button;showDetail();detail.showModal();});
  li.append(button);
  return li;
}
function showDetail(){
  byId("detail-id").textContent=selected.id+" / "+selected.category;
  byId("detail-title").textContent=selected.subject;
  byId("detail-meta").textContent=word(selected.priority)+" priority / "+word(selected.status);
  byId("detail-body").textContent=selected.summary;
  toggle.textContent=selected.status==="open"?"Mark resolved":"Reopen ticket";
}
function statePanel(title, message, action, callback, alert=false){
  const section=node("div",null,"state");
  const text=node("p",message);
  if(alert) text.setAttribute("role","alert");
  const button=node("button",action);
  button.type="button";
  button.addEventListener("click",callback);
  section.append(node("h3",title),text,button);
  queue.replaceChildren(section);
  return button;
}
function render(){
  byId("open-count").textContent=tickets.filter(t=>t.status==="open").length;
  byId("done-count").textContent=tickets.filter(t=>t.status==="resolved").length;
  const term=search.value.trim().toLowerCase();
  const shown=tickets.filter(t=>(status.value==="all"||t.status===status.value)
    &&(priority.value==="all"||t.priority===priority.value)
    &&[t.id,t.subject,t.category].some(v=>v.toLowerCase().includes(term)));
  if(failure){
    byId("results").textContent="";
    return statePanel("Queue unavailable","Simulated error only. No ticket data was changed.","Retry loading",()=>{
      failure=false;render();byId("simulate").focus();
    },true);
  }
  byId("results").textContent=shown.length+" of "+tickets.length+" tickets";
  if(!shown.length) return statePanel("No matching tickets","Try other search terms or clear the filters.","Reset search",()=>{
    clearFilters();search.focus();
  });
  const list=node("ul",null,"tickets");list.setAttribute("aria-label","Tickets");
  list.append(...shown.map(ticketCard));queue.replaceChildren(list);
}
toggle.addEventListener("click",()=>{
  const id=selected.id;
  selected.status=selected.status==="open"?"resolved":"open";
  // Close before replacing the list; restore focus after the close event fires.
  detail.close();
  opener=null;
  render();
  opener=Array.from(queue.querySelectorAll("[data-ticket]")).find(button=>button.dataset.ticket===id)||search;
});
detail.addEventListener("close",()=>{opener?.focus();opener=null;selected=null;});
search.addEventListener("input",render);
status.addEventListener("change",render);
priority.addEventListener("change",render);
document.querySelector(".filters").addEventListener("submit",event=>event.preventDefault());
byId("reset").addEventListener("click",()=>{clearFilters();search.focus();});
byId("simulate").addEventListener("click",()=>{failure=true;render()?.focus();});
render();
