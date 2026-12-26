const projects = {
  web: {
    number:"01 / WEB APPLICATION SECURITY", title:"Web Application Penetration Testing Lab",
    summary:"A controlled DVWA lab used to practise end-to-end web application security testing, understand common vulnerability classes and document findings with remediation guidance.",
    tags:["Kali Linux","DVWA","Burp Suite","OWASP ZAP"],
    sections:[
      ["What & why","Built a deliberately vulnerable web application environment to learn how common web weaknesses appear in practice and how testers can validate them safely."],
      ["Objective","Practise a structured testing workflow, understand OWASP Top 10 risk areas and communicate findings with useful mitigation advice."],
      ["What I did","Configured the DVWA lab; explored the application; tested areas including XSS, CSRF and SQL injection; used interception and testing tools; recorded observations, risk context and remediation ideas."],
      ["Skills developed","Web application testing, HTTP request analysis, proxy-based testing, vulnerability classification, evidence capture and technical reporting."],
      ["Outcome","Completed a practical lab exercise and documented findings for an academic/faculty review. The supplied profile describes coverage of OWASP Top 10 vulnerability classes; add individual validated findings and screenshots to substantiate each one."],
      ["Real-world relevance","The workflow mirrors authorised application assessments: scope the target, validate issues, assess impact, preserve evidence and recommend fixes."]
    ],
    evidence:["GitHub repository","Screenshots","Write-up","Technical documentation"],
    note:"Evidence links are placeholders. Add your repository, screenshots and report URLs before publishing."
  },
  network:{
    number:"02 / NETWORK SECURITY",title:"Network Traffic Analyser",
    summary:"A Python packet-sniffing and analysis exercise using Scapy, supported by Wireshark, to inspect traffic and recognise simulated suspicious network behaviour.",
    tags:["Python","Scapy","Wireshark"],
    sections:[
      ["What & why","Created a packet analysis project to understand what network traffic reveals and how suspicious patterns can be identified."],
      ["Objective","Capture and inspect live traffic in a controlled lab, then recognise patterns associated with simulated port scanning and ARP spoofing."],
      ["What I did","Used Python and Scapy to capture packets; inspected protocol and traffic characteristics; reviewed traffic in Wireshark; ran controlled simulations and observed indicators."],
      ["Skills developed","Packet capture, protocol analysis, Python scripting, network troubleshooting and recognising suspicious traffic patterns."],
      ["Outcome","The supplied project notes report detection of simulated port scanning and ARP spoofing in a controlled environment. Add test captures and screenshots to demonstrate the results."],
      ["Real-world relevance","Traffic analysis supports network monitoring, incident triage, threat hunting and investigation of unusual communications."]
    ],
    evidence:["GitHub repository","PCAP / screenshots","Project write-up","Demo"],
    note:"Add a safe sample PCAP, screenshots and repository link. Do not upload sensitive real network captures."
  },
  keylogger:{
    number:"03 / ENDPOINT DEFENCE",title:"Keylogger Detection & Prevention System",
    summary:"A defensive project concept focused on identifying suspicious process behaviour and potentially concerning Windows API activity.",
    tags:["Python","Windows API","Process Monitoring"],
    sections:[
      ["What & why","Explored a defensive approach to detecting keylogger-like behaviour, with an emphasis on endpoint visibility rather than creating or deploying malware."],
      ["Objective","Identify suspicious process activity and provide a controlled response mechanism in a test environment."],
      ["What I did","Designed process-behaviour monitoring logic, considered suspicious Windows API indicators and planned alerting and a process termination control for lab testing."],
      ["Skills developed","Endpoint security concepts, process monitoring, Windows internals fundamentals, detection logic and safe testing."],
      ["Outcome","The supplied profile describes an alert and kill-switch capability. Publish implementation details, test cases and limitations so visitors can distinguish implemented functionality from design goals."],
      ["Real-world relevance","Endpoint monitoring and suspicious process detection are relevant to EDR workflows, malware analysis and SOC investigations."]
    ],
    evidence:["GitHub repository","Screenshots","Technical documentation","Demo"],
    note:"Add evidence showing tested detections, false-positive handling and safe lab conditions. Avoid claiming production-grade protection."
  },
  scanner:{
    number:"04 / RECONNAISSANCE & AUTOMATION",title:"Web Scanning & Bug Hunting Tool",
    summary:"A Python-based web reconnaissance and scanning project intended to organise initial information gathering and vulnerability discovery on authorised targets.",
    tags:["Python","GitHub","Reconnaissance"],
    sections:[
      ["What & why","Built a small automation project to explore how repeatable reconnaissance steps can support a web security testing workflow."],
      ["Objective","Reduce repetitive manual checks and create a starting point for reviewing a target's exposed web surface, only with permission."],
      ["What I did","Developed a Python tool for reconnaissance and initial web checks. The supplied profile says the project is published on GitHub; link the exact repository below."],
      ["Skills developed","Python scripting, HTTP fundamentals, reconnaissance workflow, automation, input validation and responsible testing."],
      ["Outcome","A GitHub-published project is reported in the supplied profile. Add supported features, sample output, limitations and a reproducible demo before describing specific detection capabilities."],
      ["Real-world relevance","Recon automation can help authorised penetration testers organise asset discovery and prioritise areas for manual validation."]
    ],
    evidence:["GitHub repository","Screenshots","README / write-up","Demo"],
    note:"Repository URL was not supplied. Replace the placeholder with the exact public GitHub repository. Test only systems you own or are authorised to assess."
  },
  bugbounty:{
    number:"05 / RESPONSIBLE DISCLOSURE",title:"Bug Bounty Hunting",
    summary:"Independent vulnerability research and report-submission practice through the Intigriti platform.",
    tags:["Intigriti","Web Security","Vulnerability Reporting"],
    sections:[
      ["What & why","Used bug bounty learning and research to apply web security knowledge to real programme scopes and reporting expectations."],
      ["Objective","Practise identifying, validating and clearly communicating security issues while following each programme's scope and rules."],
      ["What I did","The supplied profile states that vulnerability reports were identified and submitted on Intigriti. Add the programme, vulnerability class and sanitised report details only where disclosure is permitted."],
      ["Skills developed","Scope review, web testing, impact assessment, reproducible reporting, responsible disclosure and clear technical communication."],
      ["Outcome","Report submissions are stated in the supplied profile; no acceptance status, severity or bounty amount was provided, so none is claimed here."],
      ["Real-world relevance","Responsible disclosure helps organisations identify and remediate weaknesses before they are exploited."]
    ],
    evidence:["Intigriti profile","Sanitised report","Write-up","Disclosure / acknowledgement"],
    note:"Do not publish confidential programme details, private report content or out-of-scope information. Add public evidence only when disclosure is allowed."
  }
};

const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const toast = document.getElementById("toast");
let previousFocus = null;
let toastTimer;

function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"),2800);
}
function openProject(key){
  const project = projects[key];
  if(!project) return;
  previousFocus = document.activeElement;
  const sections = project.sections.map(([heading,body])=>`<section class="detail-block"><h3>${heading}</h3><p>${body}</p></section>`).join("");
  const evidence = project.evidence.map(item=>`<button type="button" data-evidence="${item}">${item} ↗</button>`).join("");
  modalContent.innerHTML = `
    <span class="modal-kicker">${project.number}</span>
    <h2 id="modalTitle">${project.title}</h2>
    <p class="modal-summary">${project.summary}</p>
    <div class="modal-meta">${project.tags.map(tag=>`<span>${tag}</span>`).join("")}</div>
    <div class="detail-grid">${sections}</div>
    <div class="evidence-box"><h3>PROJECT EVIDENCE &amp; RESOURCES</h3>
      <div class="evidence-actions">${evidence}</div>
      <p class="evidence-note">${project.note}</p>
    </div>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  modal.querySelector(".modal-close").focus();
}
function closeProject(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
  if(previousFocus) previousFocus.focus();
}
document.querySelectorAll(".project-card").forEach(card=>{
  card.addEventListener("click",()=>openProject(card.dataset.project));
});
modal.addEventListener("click",event=>{
  if(event.target.matches("[data-close]")) closeProject();
  const evidenceButton = event.target.closest("[data-evidence]");
  if(evidenceButton) showToast(`${evidenceButton.dataset.evidence}: add your verified link in script.js before publishing.`);
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape" && modal.classList.contains("open")) closeProject();
});

document.querySelectorAll(".filter").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll(".filter").forEach(item=>item.classList.remove("active"));
    button.classList.add("active");
    const filter=button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card=>{
      card.hidden=filter!=="all" && card.dataset.category!==filter;
    });
  });
});

const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const isOpen=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
}));

document.querySelectorAll("[data-placeholder]").forEach(link=>{
  link.addEventListener("click",event=>{
    event.preventDefault();
    showToast(link.dataset.placeholder);
  });
});
document.getElementById("year").textContent=new Date().getFullYear();
