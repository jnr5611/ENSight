const defaultCategories=['Microsoft 365','Hardware','Account access','Connectivity','Printing','Software','Security'];
const seeds=[
{id:1,title:'Outlook isn’t syncing? Start here',category:'Microsoft 365',topic:'Outlook',time:'4 min',views:1248,summary:'Get your inbox moving again with a few quick checks.',videoId:'3HytKZYEJk0',videoTitle:'How To Fix Outlook Sync Issues (2025) Simple Tutorial',videoSource:'Digital Navigator',videoDuration:'0:48',steps:['Check your internet connection and make sure Outlook is not in Work Offline mode.','Select Send / Receive All Folders, or close Outlook and reopen it.','Check your mailbox storage and Outbox; a large attachment can pause syncing.','Restart your device. If the issue continues, contact the IT Service Desk.']},
{id:2,title:'Connect to the ENS Wi-Fi network',category:'Connectivity',topic:'Wi-Fi',time:'3 min',views:986,summary:'Join the secure staff network on your laptop or phone.',videoId:'f8PqpCQ_6BM',videoTitle:'How To Connect To Wi-Fi On Windows 11',videoSource:'Insider Tech',videoDuration:'0:50',steps:['Open Wi-Fi settings and select ENS-Staff.','Sign in with your ENS account when prompted.','Wait for the connected status and test a familiar website.','If the sign-in prompt does not appear, forget the network and try again.']},
{id:3,title:'Reset your password securely',category:'Account access',topic:'Password',time:'5 min',views:852,summary:'Reset your ENS password and get back into your account.',videoId:'4PLSV4BLN9c',videoTitle:'How To Reset Microsoft Account Password - Full Guide',videoSource:'GuideRealm',videoDuration:'1:11',steps:['Open the organisation password reset page from the ENS intranet.','Verify your identity with your registered authentication method.','Choose a unique password that meets the on-screen requirements.','Never share your password or MFA code.']},
{id:4,title:'Set up Microsoft Teams audio and video',category:'Microsoft 365',topic:'Teams',time:'3 min',views:763,summary:'Choose the right camera, microphone and speaker before your call.',videoId:'j4sNe8yGatc',videoTitle:'Fix Microphone & Camera Not Working in Microsoft Teams',videoSource:'OurTechRoom',videoDuration:'1:12',steps:['Open Teams Settings → Devices.','Choose your preferred speaker, microphone and camera.','Make a test call before joining a meeting.','Reconnect a missing device and check that other apps are not using it.']},
{id:5,title:'Get your second screen working',category:'Hardware',topic:'Monitor',time:'4 min',views:621,summary:'Troubleshoot a monitor that is not detected or showing a picture.',videoId:'pg1dJdPgDE4',videoTitle:'How To Extend Display In Windows 11 & 10 - Full Guide',videoSource:'GuideRealm',videoDuration:'1:03',steps:['Check the monitor power cable and switch.','Reconnect the video cable at both ends and select the correct input.','Press Windows + P and choose Extend or Duplicate.','Open Display settings and select Detect.']},
{id:6,title:'Set up a printer on your computer',category:'Printing',topic:'Printer setup',time:'4 min',views:548,summary:'Add a shared office printer and print a test page.',videoId:'Bip9AFdVaOc',videoTitle:'Add a Printer in Windows 10/11 the Easy Way!',videoSource:'Tech Gitter Official',videoDuration:'0:34',steps:['Open Settings → Printers & scanners.','Choose Add device and select your office printer.','If it does not appear, contact your local IT team for its name.','Print a test page.']},
{id:7,title:'Install approved software from Company Portal',category:'Software',topic:'Installation',time:'3 min',views:431,summary:'Find and install organisation-approved applications.',videoId:'nwMIxRBOADE',videoTitle:'Download Microsoft Intune Company Portal on Windows PC',videoSource:'Tips Howto',videoDuration:'2:03',steps:['Open Company Portal from the Start menu.','Sign in with your ENS account if asked.','Search the catalogue for the application you need.','Select Install and leave your device connected until it finishes.']},
{id:8,title:'Spot and report a suspicious email',category:'Security',topic:'Phishing',time:'3 min',views:390,summary:'Recognise phishing signs and report a message safely.',videoId:'F1sdIetzgwU',videoTitle:'How to Report and Block Phishing in Outlook',videoSource:'SaaS Beast Pro',videoDuration:'1:09',steps:['Be cautious of unexpected urgency, unusual links, or requests for credentials.','Do not click links, open attachments, or reply if something feels suspicious.','Use Report Message or Report Phishing in Outlook, if available.','If you shared information, contact the IT Service Desk immediately.']},
{id:9,title:'Connect to the ENS VPN when working remotely',category:'Connectivity',topic:'VPN',time:'5 min',views:302,summary:'Securely access ENS resources away from campus.',videoId:'p9kyG6VpztU',videoTitle:'How to Use VPN on Windows 10',videoSource:'Tech Gitter',videoDuration:'0:44',steps:['Connect to an available internet network.','Open the approved VPN client.','Select the ENS profile and sign in.','Complete the MFA prompt and wait for confirmation.']},
{id:10,title:'Fix OneDrive files that are not syncing',category:'Microsoft 365',topic:'OneDrive',time:'4 min',views:287,summary:'Check sync status and resolve common OneDrive upload or download issues.',videoId:'l4roUWLuUoo',videoTitle:'OneDrive Files Not Syncing? How to Fix Sync Problems in Windows 10 & 11',videoSource:'WindowSwipe Tech',videoDuration:'1:21',steps:['Select the OneDrive cloud icon in the taskbar or menu bar and check for an error message.','Confirm that you are online and signed in to the correct work account.','Check that the file name and path are allowed, and that your cloud storage is not full.','Pause and resume syncing, then reopen OneDrive. If the warning remains, contact IT with the exact error text.']},
{id:11,title:'Fix a VPN connection that keeps dropping',category:'Connectivity',topic:'VPN disconnect',time:'4 min',views:264,summary:'Work through common network and client checks when a remote connection is unstable.',videoId:'JI1YGlCV_2k',videoTitle:'Fix Internet Gets Disconnected When VPN Connects Windows 11/10',videoSource:'Murugan S',videoDuration:'1:43',steps:['Check whether other websites or services also lose connection.','Move closer to your Wi-Fi access point or try a trusted wired connection.','Disconnect and reconnect using the approved ENS VPN profile.','Restart the approved VPN client. If the drops continue, note the time and any error message for IT.']},
{id:12,title:'Clear a stuck printer queue',category:'Printing',topic:'Print queue',time:'3 min',views:251,summary:'Remove a print job that is holding up the rest of the queue.',videoId:'_H68zP_KAq0',videoTitle:'Clear Printer Queue in Windows 11 / 10 / 8 / 7',videoSource:'High Techy',videoDuration:'0:52',steps:['Open Settings → Bluetooth & devices → Printers & scanners, then choose your printer.','Open the print queue and cancel the job that is stuck.','Check that the printer is powered on, connected, and not showing an error.','If the queue will not clear, restart your computer and printer. Contact IT before changing managed print services.']},
{id:13,title:'Restore sound when your computer is silent',category:'Hardware',topic:'Audio',time:'3 min',views:219,summary:'Check the selected output device, volume, and common connection issues.',videoId:'IJ4Z8m2L05U',videoTitle:'How To Fix No Sound In Windows 11 - Full Guide',videoSource:'GuideRealm',videoDuration:'2:19',steps:['Check the volume level and confirm that mute is off on both the computer and the headset.','Open Sound settings and choose the speakers or headset you intend to use.','Unplug and reconnect the audio device, or reconnect Bluetooth headphones.','Try a test sound in Settings. If only one app is affected, check that app’s audio settings.']},
{id:14,title:'Fix Microsoft Authenticator prompts that do not arrive',category:'Account access',topic:'MFA',time:'3 min',views:198,summary:'Check notification settings and safely regain access when an MFA prompt is missing.',videoId:'rpXc3rqBxig',videoTitle:'Microsoft Authenticator Push Notification Fix',videoSource:'4kEasyGuide',videoDuration:'0:47',steps:['Check your phone has internet access and that Do Not Disturb is not blocking notifications.','Open Microsoft Authenticator and confirm your work account is still listed.','Allow notifications for Authenticator in your phone settings, then retry the sign-in once.','If you did not initiate the sign-in, deny it and report it. Contact IT if you remain locked out; never share a verification code.']},
{id:15,title:'Troubleshoot an app that will not install from Company Portal',category:'Software',topic:'Company Portal',time:'4 min',views:176,summary:'Check account, network, and device status before retrying an approved app installation.',department:'Applications',videoId:'nwMIxRBOADE',videoTitle:'Download Microsoft Intune Company Portal on Windows PC',videoSource:'Tips Howto',videoDuration:'2:03',steps:['Open Company Portal and confirm that you are signed in with your ENS work account.','Check that the device is online and has enough free storage.','Open the app details and review any requirement or error shown there.','Retry the install once. If it still fails, capture the app name and error message for IT.']},
{id:101,title:'Understand the ENS network foundation',category:'Connectivity',topic:'Network fundamentals',time:'8 min',views:82,summary:'Learn how ENS sites, switches, firewalls and network services connect.',department:'Infrastructure',steps:['Identify the users, endpoints and services served by the network.', 'Review the network diagram and locate the relevant segment.', 'Check switch, wireless, firewall and link status using approved tools.', 'Record findings and escalate to the infrastructure owner when a change is needed.']},
{id:102,title:'Perform a server health check',category:'Hardware',topic:'Server management',time:'10 min',views:76,summary:'Inspect server availability, resource use, services and recent alerts.',department:'Infrastructure',steps:['Confirm the server is within the approved maintenance window.', 'Check CPU, memory, disk and network resource trends.', 'Verify critical services and recent event logs.', 'Record the result and create an escalation if thresholds are exceeded.']},
{id:103,title:'Follow the infrastructure incident escalation path',category:'Security',topic:'Escalation',time:'6 min',views:68,summary:'Determine who owns an infrastructure issue and provide a complete escalation record.',department:'Infrastructure',steps:['Capture impact, affected users, start time and evidence.', 'Check whether the issue matches a known runbook or recent incident.', 'Identify the primary owner and secondary escalation team.', 'Send a concise handover with actions already attempted.']},
{id:201,title:'Register an incoming ENS asset',category:'Hardware',topic:'Asset registration',time:'7 min',views:95,summary:'Record a new device accurately before it enters the asset pool.',department:'Assets',steps:['Match the serial number on the device with the delivery record.', 'Record model, serial number, purchase data and device category.', 'Apply the approved asset identifier and inventory record.', 'Move the asset to the correct allocation or quarantine state.']},
{id:202,title:'Allocate a laptop to an employee',category:'Hardware',topic:'Device allocation',time:'8 min',views:88,summary:'Prepare and assign a managed laptop using an approved handover checklist.',department:'Assets',steps:['Confirm the employee, manager and approved allocation record.', 'Verify the laptop, charger, accessories and device state.', 'Complete onboarding checks and record the allocation date.', 'Send the handover confirmation and keep the signed record.']},
{id:203,title:'Process a returned company device',category:'Hardware',topic:'Asset returns',time:'7 min',views:73,summary:'Inspect, secure and return a device to inventory or quarantine.',department:'Assets',steps:['Match the device to the employee return record.', 'Remove personal items and document visible damage.', 'Remove or preserve data according to the approved process.', 'Update ownership, location and lifecycle status.']},
{id:301,title:'Create a complete Service Desk ticket',category:'Microsoft 365',topic:'Ticket management',time:'6 min',views:132,summary:'Capture enough detail to route and resolve an employee support request.',department:'IT Service Delivery',steps:['Record the affected user, device, service and impact.', 'Document the exact error, time and steps already attempted.', 'Apply the correct category and affected team.', 'Set a clear next action and communicate the ticket update.']},
{id:302,title:'Support an employee on their first workday',category:'Account access',topic:'User support',time:'7 min',views:116,summary:'Use the approved first-day checklist for accounts, devices and essential access.',department:'IT Service Delivery',steps:['Verify the starter, role, manager and approved access.', 'Check account readiness and MFA registration.', 'Confirm device enrolment, core applications and printer access.', 'Escalate missing or incorrect access rather than bypassing approval.']},
{id:303,title:'Enrol a Mac in Jamf',category:'Software',topic:'Jamf',time:'9 min',views:104,summary:'Complete an approved Jamf enrolment and verify the assigned device profile.',department:'IT Service Delivery',steps:['Confirm the device is assigned to the correct employee.', 'Start enrolment from the approved setup flow.', 'Complete management prompts and security checks.', 'Verify applications and configuration profiles are installing.']},
{id:401,title:'Set up a local application development environment',category:'Software',topic:'Development environment',time:'12 min',views:64,summary:'Prepare an approved workspace with source control and required runtimes.',department:'Applications',steps:['Confirm access to the approved repository and environment.', 'Install only approved runtimes and package managers.', 'Clone the repository and follow the setup guide.', 'Run baseline checks and confirm local configuration before coding.']},
{id:402,title:'Apply ENS coding standards',category:'Software',topic:'Coding standards',time:'8 min',views:59,summary:'Follow shared conventions for readable, maintainable application changes.',department:'Applications',steps:['Use the department naming and formatting conventions.', 'Keep changes focused and include appropriate tests.', 'Document security, configuration and migration concerns.', 'Submit the change for peer review before deployment.']},
{id:403,title:'Deploy an application through the approved workflow',category:'Software',topic:'Deployment',time:'10 min',views:55,summary:'Move an approved application change through testing and release safely.',department:'Applications',steps:['Verify the change is linked to an approved release record.', 'Run the required test and quality checks.', 'Deploy to the designated environment using the pipeline.', 'Monitor the release and follow the rollback procedure if needed.']}
];
const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}};
const LOCAL_DEMO_MODE=import.meta.env.DEV&&import.meta.env.VITE_ENSIGHT_LOCAL_DEMO!=='false';
const LOCAL_DEMO_STATE_KEY='ens_local_demo_state';
const LOCAL_DEMO_ACCOUNTS=[
  {username:'admin',role:'admin'},
  {username:'user1',role:'employee',department:'Infrastructure'},
  {username:'user2',role:'employee',department:'Assets'},
  {username:'user3',role:'employee',department:'IT Service Delivery'},
  {username:'user4',role:'employee',department:'Applications'}
];
let categories=[...defaultCategories],articles=[...seeds],usage={},requests=[],feedback={},analyticsData=null,page='Home',filter='All',query='',current=null,stepsDone=new Set(),editing=null,role=null,username='',accountUsers=[],navigationHistory=[];
let departments=[
  {
    name:'Infrastructure',
    icon:'◈',
    focus:'Network infrastructure, servers, connectivity, system monitoring, troubleshooting and escalation procedures',
    overview:'Build and maintain the reliable technical foundations that keep ENS systems, networks and services available.',
    responsibilities:['Manage network access and connectivity','Monitor servers and core systems','Diagnose infrastructure incidents','Follow escalation and change procedures'],
    environment:['ENS network and Wi-Fi','Server and virtualisation platforms','Monitoring and logging tools','Remote administration and service consoles'],
    pages:['Getting Started','Network Fundamentals','Server Management','Troubleshooting','Escalation Procedures'],
    progress:42,
    resources:[
      {id:'infra-101',title:'Network topology orientation',type:'Guide',duration:'15 min',stage:'The environment'},
      {id:'infra-102',title:'Read infrastructure monitoring alerts',type:'Tutorial',duration:'20 min',stage:'Practical training'},
      {id:'infra-103',title:'Escalation communication exercise',type:'Scenario',duration:'10 min',stage:'Knowledge check'},
      {id:'infra-104',title:'Server health-check walkthrough',type:'Video',duration:'12 min',stage:'Core responsibilities'}
    ]
  },
  {
    name:'Assets',
    icon:'▣',
    focus:'Equipment allocation, asset registration, device returns, inventory, procurement and asset lifecycle management',
    overview:'Control the complete lifecycle of ENS devices, from procurement and allocation through inspection, recovery and disposal.',
    responsibilities:['Register new and existing equipment','Allocate devices to employees','Inspect and process returns','Maintain inventory and procurement records'],
    environment:['Asset inventory system','Device allocation records','Microsoft 365 and Jamf','Procurement and handover documentation'],
    pages:['Getting Started','Asset Registration','Device Allocation','Asset Returns','Inventory & Procurement'],
    progress:58,
    resources:[
      {id:'assets-101',title:'The asset lifecycle',type:'Guide',duration:'18 min',stage:'Welcome'},
      {id:'assets-102',title:'Asset allocation simulation',type:'Scenario',duration:'25 min',stage:'Practical training'},
      {id:'assets-103',title:'Laptop return inspection checklist',type:'Template',duration:'8 min',stage:'Standard operating procedures'},
      {id:'assets-104',title:'Inventory and procurement walkthrough',type:'Tutorial',duration:'15 min',stage:'Core responsibilities'}
    ]
  },
  {
    name:'IT Service Delivery',
    icon:'✳',
    focus:'Ticket management, user support, troubleshooting, Jamf enrolment, Microsoft 365 and internal support procedures',
    overview:'Provide clear, consistent technology support and ensure employees reach the right specialist with accurate incident information.',
    responsibilities:['Triage and manage support tickets','Diagnose common user issues','Use Microsoft 365 and Jamf procedures','Escalate incidents to the correct team'],
    environment:['Service desk and ticketing tools','Microsoft 365 administration','Jamf device management','Remote support and approved knowledge guides'],
    pages:['Getting Started','Ticket Management','User Support','Jamf Enrolment','Microsoft 365','Escalation Paths'],
    progress:68,
    resources:[
      {id:'it-101',title:'Ticket ownership and prioritisation',type:'Guide',duration:'12 min',stage:'Core responsibilities'},
      {id:'it-102',title:'First-day employee support checklist',type:'Template',duration:'10 min',stage:'Standard operating procedures'},
      {id:'it-103',title:'Troubleshoot a Microsoft 365 incident',type:'Tutorial',duration:'20 min',stage:'Practical training'},
      {id:'it-104',title:'Customer-safe escalation scenario',type:'Quiz',duration:'8 min',stage:'Knowledge check'}
    ]
  },
  {
    name:'Applications',
    icon:'⌘',
    focus:'Application architecture, development environments, coding standards, deployment workflows and application support',
    overview:'Build, maintain and support the applications that employees and internal teams rely on across the ENS ecosystem.',
    responsibilities:['Develop and maintain ENS applications','Follow shared coding standards','Use controlled deployment workflows','Diagnose application defects and support incidents'],
    environment:['Development and test environments','Source control and code review','Deployment and release pipelines','Application monitoring and support tools'],
    pages:['Getting Started','Development Environment','Coding Standards','Deployment Procedures','Application Support'],
    progress:35,
    resources:[
      {id:'apps-101',title:'ENS application architecture overview',type:'Guide',duration:'20 min',stage:'The environment'},
      {id:'apps-102',title:'Set up a development workspace',type:'Tutorial',duration:'30 min',stage:'Practical training'},
      {id:'apps-103',title:'Coding standards and pull requests',type:'Guide',duration:'15 min',stage:'Core responsibilities'},
      {id:'apps-104',title:'Safe deployment and rollback exercise',type:'Scenario',duration:'25 min',stage:'Knowledge check'}
    ]
  }
];
const savedDepartmentConfig=load('ens_department_config',null);
if(Array.isArray(savedDepartmentConfig)&&savedDepartmentConfig.length===4)departments=savedDepartmentConfig;
const onboardingStages=[
  {name:'Welcome',detail:'Department overview and team structure',icon:'01'},
  {name:'The environment',detail:'Systems, tools and technologies',icon:'02'},
  {name:'Core responsibilities',detail:'What the team handles every day',icon:'03'},
  {name:'Standard operating procedures',detail:'Step-by-step processes and workflows',icon:'04'},
  {name:'Practical training',detail:'Tutorials and simulated scenarios',icon:'05'},
  {name:'Knowledge check',detail:'Short quiz confirms understanding',icon:'06'},
  {name:'Completion',detail:'Training progress acknowledged',icon:'07'}
];
let activeDepartment=load('ens_department','IT Service Delivery');
if(!departments.some(department=>department.name===activeDepartment))activeDepartment='IT Service Delivery';
let personalGuides=load('ens_personal_guides',[
  {id:'personal-1',title:'Preparing a laptop for a new employee',status:'Draft',department:'Assets',updated:'Today',steps:4,folder:'Device handovers'},
  {id:'personal-2',title:'Troubleshooting a dropped VPN connection',status:'Draft',department:'IT Service Delivery',updated:'Yesterday',steps:6,folder:'Service Desk reference'}
]);
function routeState(){return {page,filter,query,currentId:current?String(current.id):null}}
function navigateTo(nextPage,{nextFilter='All',nextQuery=query}={}){
  if(page!==nextPage||current)navigationHistory.push(routeState());
  page=nextPage;filter=nextFilter;query=nextQuery;current=null;stepsDone=new Set();render();
}
function navigateBack(){
  const previous=navigationHistory.pop();
  if(previous){page=previous.page;filter=previous.filter;query=previous.query;current=previous.currentId?active().find(a=>String(a.id)===previous.currentId)||null:null}
  else{page='Home';filter='All';query='';current=null}
  stepsDone=new Set();render();
}
const motionLevels=['Off','Reduced','Full'],savedMotionLevel=load('ens_motion_level',2);
let motionLevel=Number.isInteger(savedMotionLevel)&&savedMotionLevel>=0&&savedMotionLevel<=2?savedMotionLevel:2;
function applyMotionPreference(){document.body.classList.toggle('motion-off',motionLevel===0);document.body.classList.toggle('motion-reduced',motionLevel===1)}
applyMotionPreference();
function applyCompactGuidesPreference(){const preferences=load('ens_preferences',{digest:true,compact:false});document.body.classList.toggle('compact-guides',Boolean(preferences.compact))}
document.addEventListener('input',e=>{const input=e.target;if(!input.matches('[data-motion-level]'))return;const level=input.valueAsNumber;if(!Number.isInteger(level)||level<0||level>2)throw new RangeError('Invalid animation level');motionLevel=level;localStorage.setItem('ens_motion_level',JSON.stringify(level));applyMotionPreference();input.setAttribute('aria-valuetext',motionLevels[level]);input.parentElement.querySelector('[data-motion-value]').value=motionLevels[level]});
const oldProduct=new RegExp(['N','E','X','U','S'].join(''),'gi');
const normalizeArticles=list=>list.map(article=>Object.fromEntries(Object.entries(article).map(([key,value])=>[key,typeof value==='string'?value.replace(oldProduct,'ENS'):Array.isArray(value)?value.map(item=>typeof item==='string'?item.replace(oldProduct,'ENS'):item):value])));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const active=()=>articles.filter(a=>!a.archived);
const departmentForArticle=article=>{
  if(article.department)return article.department;
  const id=Number(article.id),topic=String(article.topic||'').toLowerCase(),category=String(article.category||'');
  if([101,102,103].includes(id)||topic.includes('network')||topic.includes('server')||topic.includes('infrastructure')||topic.includes('vpn disconnect'))return 'Infrastructure';
  if([201,202,203,5,6,12,13].includes(id)||topic.includes('asset')||topic.includes('allocation')||topic.includes('printer')||topic.includes('monitor')||topic.includes('inventory'))return 'Assets';
  if([401,402,403,15,7,10].includes(id)||topic.includes('development')||topic.includes('coding')||topic.includes('deployment')||topic.includes('company portal')||topic.includes('onedrive'))return 'Applications';
  if([301,302,303].includes(id)||category==='Microsoft 365'||category==='Account access'||topic.includes('ticket')||topic.includes('jamf')||topic.includes('teams')||topic.includes('authenticator'))return 'IT Service Delivery';
  if(category==='Connectivity')return 'Infrastructure';
  if(category==='Printing'||category==='Hardware')return 'Assets';
  if(category==='Software'||category==='Security')return 'Applications';
  return 'IT Service Delivery';
};
const departmentArticles=()=>active().filter(article=>departmentForArticle(article)==activeDepartment);
const ico=c=>({'Microsoft 365':'✉','Hardware':'▣','Account access':'♙','Connectivity':'⌁','Printing':'▤','Software':'◈','Security':'⬡'}[c]||'▤');
const categoryOptions=selected=>categories.map(c=>`<option value="${esc(c)}" ${c===selected?'selected':''}>${esc(c)}</option>`).join('');
async function databaseRequest(path,{method='GET',body}={}){
  const options={method};
  if(body!==undefined){options.headers={'Content-Type':'application/json'};options.body=JSON.stringify(body)}
  const response=await fetch(path,options),text=await response.text();
  let result;
  try{result=text?JSON.parse(text):{}}catch{throw new Error('The ENSight API returned an invalid response')}
  if(!response.ok)throw new Error(result.error||`ENSight API request failed (${response.status})`);
  return result
}
function setAuthenticatedUser(user){
  role=user.role;username=user.username;
  if(LOCAL_DEMO_MODE&&user.role==='employee'&&departments.some(department=>department.name===user.department)){
    activeDepartment=user.department;
    localStorage.setItem('ens_department',JSON.stringify(activeDepartment))
  }
}
function applyDatabaseState(state){
  if(!Array.isArray(state.categories)||!Array.isArray(state.articles)||!Array.isArray(state.requests)||!state.usage||!state.feedback||!state.analytics)throw new Error('The PostgreSQL service returned incomplete app data');
  categories=state.categories;articles=normalizeArticles(state.articles);usage=state.usage;requests=state.requests;feedback=state.feedback;analyticsData=state.analytics;
  if(state.departmentConfig&&Array.isArray(state.departmentConfig)){departments=state.departmentConfig}
  syncWeeklyDigestGuides()
}
function localDemoAnalytics(){
  const guides=active(),totalOpens=Object.values(usage).reduce((total,opens)=>total+(Number(opens)||0),0);
  const feedbackEntries=Object.entries(feedback).map(([id,value])=>({id,...(typeof value==='string'?{rating:value}:value||{})}));
  const helpful=feedbackEntries.filter(entry=>entry.rating==='yes').length;
  const categoryUsage=categories.map(category=>({
    category,
    guideCount:guides.filter(article=>article.category===category).length,
    opens:guides.filter(article=>article.category===category).reduce((total,article)=>total+(Number(usage[article.id])||0),0)
  }));
  return {
    guideCount:guides.length,totalOpens,usedGuides:guides.filter(article=>Number(usage[article.id])>0).length,
    feedbackCount:feedbackEntries.length,helpful,partly:feedbackEntries.filter(entry=>entry.rating==='partly').length,
    notHelpful:feedbackEntries.filter(entry=>entry.rating==='no').length,
    helpfulRate:feedbackEntries.length?Math.round(helpful/feedbackEntries.length*100):null,
    openRequests:requests.filter(request=>!['Approved','Denied','Resolved'].includes(request.status)).length,
    resolvedRequests:requests.filter(request=>['Approved','Denied','Resolved'].includes(request.status)).length,
    topGuides:guides.map(article=>({id:article.id,title:article.title,opens:Number(usage[article.id])||0})).sort((a,b)=>b.opens-a.opens).slice(0,6),
    categoryUsage,
    recentFeedback:feedbackEntries.slice(-6).reverse().map(entry=>({
      id:entry.id,title:guides.find(article=>String(article.id)===String(entry.id))?.title||'Guide feedback',
      rating:entry.rating,reason:entry.reason||'',comment:entry.comment||'',submittedAt:entry.submittedAt||''
    }))
  }
}
function saveLocalDemoState(){
  const state={categories,articles,usage,requests,feedback,departmentConfig:departments};
  localStorage.setItem(LOCAL_DEMO_STATE_KEY,JSON.stringify(state));
  localStorage.setItem('ens_department_config',JSON.stringify(departments));
  analyticsData=localDemoAnalytics()
}
function initializeLocalDemo(){
  const saved=load(LOCAL_DEMO_STATE_KEY,null);
  if(saved&&Array.isArray(saved.categories)&&Array.isArray(saved.articles)&&Array.isArray(saved.requests)){
    categories=saved.categories;articles=normalizeArticles(saved.articles);usage=saved.usage||{};requests=saved.requests;feedback=saved.feedback||{};
    if(Array.isArray(saved.departmentConfig))departments=saved.departmentConfig
  }else{
    const legacy=legacyDatabaseState();
    categories=legacy.categories.length?legacy.categories:[...defaultCategories];
    articles=normalizeArticles(legacy.articles);
    usage=legacy.usage;
    requests=legacy.requests;
    feedback=legacy.feedback;
  }
  accountUsers=LOCAL_DEMO_ACCOUNTS.map(user=>({...user}));
  role=null;username='';
  localStorage.removeItem('ens_local_demo_username');
  localStorage.removeItem('ens_local_demo_users');
  page='Home';
  syncWeeklyDigestGuides();
  saveLocalDemoState();
  render()
}
async function saveDatabaseState(){
  if(LOCAL_DEMO_MODE){saveLocalDemoState();return}
  const body=role==='admin'?{categories,articles,requests,feedback,departmentConfig:departments}:{requests,feedback};
  const state=await databaseRequest('/api/state',{method:'PUT',body});
  applyDatabaseState(state)
}
async function recordGuideOpen(id){
  if(LOCAL_DEMO_MODE){
    usage={...usage,[id]:(Number(usage[id])||0)+1};
    saveLocalDemoState();
    return
  }
  const state=await databaseRequest('/api/guide-open',{method:'POST',body:{id}});
  usage=state.usage;analyticsData=state.analytics
}
function reportDatabaseError(error){
  console.error(`[ENSight ${LOCAL_DEMO_MODE?'local demo':'PostgreSQL'}]`,error);
  toast(`${LOCAL_DEMO_MODE?'Local demo':'PostgreSQL'} could not save the change: ${error.message}`)
}
async function persistDatabaseChanges(rollback){
  try{await saveDatabaseState();return true}
  catch(error){rollback();reportDatabaseError(error);return false}
}
function legacyDatabaseState(){
  const legacyArticles=load('enshub_articles',[]);
  const migratedArticles=Array.isArray(legacyArticles)?[...legacyArticles]:[];
  for(const seed of seeds){
    const existing=migratedArticles.find(article=>String(article.id)===String(seed.id));
    if(!existing)migratedArticles.push(seed);
    else for(const key of ['videoId','videoTitle','videoSource','videoDuration'])if(!existing[key]&&seed[key])existing[key]=seed[key]
  }
  return {categories:load('ens_categories',[]),articles:migratedArticles,usage:load('enshub_usage',{}),requests:load('ens_requests',[]),feedback:load('ens_feedback',{})}
}
function showDatabaseError(error){
  document.body.classList.add('login-mode');document.body.classList.remove('app-mode');
  document.querySelector('.sidebar').style.display='none';document.querySelector('.topbar').style.display='none';document.querySelector('footer').style.display='none';
  document.querySelector('#app').innerHTML=`<section class="database-error"><div class="eyebrow">POSTGRESQL DATABASE</div><h1>Database unavailable</h1><p>${esc(error.message)}</p><div class="database-error-actions"><button class="btn" data-action="retry-database">Retry connection</button>${role?'<button class="btn outline" data-action="logout">Sign out</button>':''}</div></section>`
}
async function initializeDatabase(){
  if(LOCAL_DEMO_MODE){initializeLocalDemo();return true}
  try{
    const authentication=await databaseRequest('/api/auth/session');
    if(!authentication.user){role=null;username='';render();return false}
    setAuthenticatedUser(authentication.user);
    let state=await databaseRequest('/api/state');
    if(!state.initialized&&role==='admin')state=await databaseRequest('/api/seed',{method:'POST',body:{categories:defaultCategories,articles:seeds}});
    if(!state.initialized)throw new Error('The guide library has not been initialized. Ask an administrator to sign in first.');
    if(role==='admin'&&!state.migrationComplete){
      state=await databaseRequest('/api/migrate',{method:'POST',body:legacyDatabaseState()});
      for(const key of ['ens_categories','enshub_articles','enshub_usage','ens_requests','ens_feedback'])localStorage.removeItem(key)
    }
    if(role==='admin'){
      state=await databaseRequest('/api/guide-review-samples',{method:'POST'});
      accountUsers=(await databaseRequest('/api/users')).users;
    }
    applyDatabaseState(state);
    page=role==='admin'?'Admin':'Home';
    render();return true
  }catch(error){
    const legacy=legacyDatabaseState();
    categories=legacy.categories.length?legacy.categories:[...defaultCategories];
    articles=normalizeArticles(legacy.articles);
    usage=legacy.usage;
    requests=legacy.requests;
    feedback=legacy.feedback;
    role='employee';
    username='Junior Malinga';
    page='Home';
    syncWeeklyDigestGuides();
    render();
    console.warn('[ENSight preview] Running with local demo data because PostgreSQL is unavailable.',error);
    return true
  }
}
function parseYouTubeId(value){const input=String(value||'').trim();if(!input)return '';if(/^[A-Za-z0-9_-]{11}$/.test(input))return input;const match=input.match(/^(?:https?:\/\/)?(?:(?:www|m)\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch\?[^#]*?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?:[?&#/].*)?$/i);return match?.[1]||null}
function parseKeywords(value){const values=String(value||'').split(',').map(v=>v.trim()).filter(Boolean),seen=new Set();return values.filter(value=>{const key=value.toLocaleLowerCase();if(seen.has(key))return false;seen.add(key);return true})}
const actualUses=a=>Math.max(0,Number(usage[a.id])||0);
const keywordList=a=>Array.isArray(a.keywords)?a.keywords:typeof a.keywords==='string'?a.keywords.split(','):[];
const searchableText=a=>[a.title,a.summary,a.category,a.topic,...(a.steps||[]),...keywordList(a)].join(' ').toLowerCase();
const weeklyDigestKey='ens_weekly_digest_state',weeklyDigestInterval=7*24*60*60*1000;
function readWeeklyDigestState(){
  const saved=load(weeklyDigestKey,{});
  return {lastViewedAt:typeof saved.lastViewedAt==='string'?saved.lastViewedAt:null,nextDigestAt:typeof saved.nextDigestAt==='string'?saved.nextDigestAt:null,guides:saved.guides&&typeof saved.guides==='object'&&!Array.isArray(saved.guides)?saved.guides:{}}
}
function weeklyDigestFingerprint(article){
  const content=JSON.stringify([article.title,article.category,article.topic,article.summary,article.steps||[],keywordList(article),article.videoId||'',article.videoTitle||'',article.videoSource||'',article.videoDuration||'']);
  let first=2166136261,second=0x9e3779b9;
  for(let index=0;index<content.length;index++){
    const character=content.charCodeAt(index);
    first=Math.imul(first^character,16777619);second=Math.imul(second^character,2246822519)
  }
  return `${first>>>0}:${second>>>0}:${content.length}`
}
function syncWeeklyDigestGuides(){
  const state=readWeeklyDigestState(),now=new Date().toISOString(),ids=new Set(articles.map(article=>String(article.id)));
  for(const article of articles){
    const id=String(article.id),fingerprint=weeklyDigestFingerprint(article);
    if(state.guides[id]?.fingerprint!==fingerprint)state.guides[id]={fingerprint,changedAt:now}
  }
  for(const id of Object.keys(state.guides))if(!ids.has(id))delete state.guides[id];
  localStorage.setItem(weeklyDigestKey,JSON.stringify(state))
}
function weeklyDigestDue(){
  if(!load('ens_preferences',{digest:true,compact:false}).digest)return false;
  const nextDigest=Date.parse(readWeeklyDigestState().nextDigestAt||'');
  return !Number.isFinite(nextDigest)||Date.now()>=nextDigest
}
function weeklyDigestContent(){
  const state=readWeeklyDigestState(),lastViewed=Date.parse(state.lastViewedAt||''),hasPreviousDigest=Number.isFinite(lastViewed);
  const updated=hasPreviousDigest?active().filter(article=>Date.parse(state.guides[String(article.id)]?.changedAt||'')>lastViewed).sort((a,b)=>Date.parse(state.guides[String(b.id)]?.changedAt||'')-Date.parse(state.guides[String(a.id)]?.changedAt||'')):[];
  const guides=updated.length?updated:pop();
  return {kind:updated.length?'updates':'popular',count:guides.length,guides:guides.slice(0,5),hasPreviousDigest}
}
function acknowledgeWeeklyDigest(){
  const state=readWeeklyDigestState(),now=Date.now();state.lastViewedAt=new Date(now).toISOString();state.nextDigestAt=new Date(now+weeklyDigestInterval).toISOString();localStorage.setItem(weeklyDigestKey,JSON.stringify(state))
}
function weeklyDigestBanner(){
  const digest=weeklyDigestContent(),message=digest.kind==='updates'?`${digest.count} new or updated guide${digest.count===1?'':'s'} to explore.`:'No new guide updates this week. Catch up on popular guides.';
  return `<section class="weekly-digest-banner"><div><span class="eyebrow">YOUR WEEKLY GUIDE DIGEST</span><h2>Your roundup is ready</h2><p>${message}</p></div><button class="btn" data-action="weekly-digest">View digest →</button></section>`
}
function weeklyDigestNotification(){
  if(weeklyDigestDue()){
    const digest=weeklyDigestContent(),label=digest.kind==='updates'?'New and updated guides':'Popular guides for this week';
    const summary=digest.kind==='updates'?`${digest.count} guide${digest.count===1?'':'s'} changed since your last roundup.`:digest.hasPreviousDigest?'No guides changed since your last roundup. Here are the most-used guides.':'Start with these popular guides from the knowledge base.';
    const rows=digest.guides.map(article=>`<button class="digest-guide" data-digest-open="${esc(article.id)}"><span><b>${esc(article.title)}</b><small>${esc(article.category)} · ${esc(article.time)} read</small></span><span>Open →</span></button>`).join('');
    acknowledgeWeeklyDigest();
    return `<div class="notification-card weekly-digest-card"><span class="eyebrow">WEEKLY KNOWLEDGE DIGEST · DEMO</span><b>${label}</b><p>${summary}</p>${rows?`<div class="digest-guide-list">${rows}</div>`:'<p>No published guides are available right now.</p>'}<small class="digest-note">In-app only. Your next roundup is available in 7 days when you return to ENSight.</small></div>`
  }
  const state=readWeeklyDigestState(),nextAt=new Date(Date.parse(state.nextDigestAt||'')||Date.parse(state.lastViewedAt||'')+weeklyDigestInterval).toLocaleDateString();
  return `<div class="notification-card weekly-digest-card"><span class="eyebrow">WEEKLY KNOWLEDGE DIGEST</span><b>Your next roundup is scheduled</b><p>Available from ${esc(nextAt)} the next time you open ENSight.</p><small class="digest-note">This local demo shows the digest in-app; it does not send email or push notifications.</small></div>`
}
const applicationLookups=[
  {name:'Microsoft Word',aliases:['word','ms word','docx','word document','documents'],category:'Microsoft 365'},
  {name:'Microsoft Excel',aliases:['excel','spreadsheet','spreadsheets','xlsx','workbook'],category:'Microsoft 365'},
  {name:'Microsoft PowerPoint',aliases:['powerpoint','power point','ppt','pptx','slides','presentation'],category:'Microsoft 365'},
  {name:'Microsoft Outlook',aliases:['outlook','email','e-mail','mailbox','calendar','meeting invite'],category:'Microsoft 365'},
  {name:'Microsoft Teams',aliases:['teams','ms teams','meeting','meetings','video call','camera','microphone'],category:'Microsoft 365'},
  {name:'Microsoft OneDrive',aliases:['onedrive','one drive','cloud files','file sync','sync files'],category:'Microsoft 365'},
  {name:'Microsoft SharePoint',aliases:['sharepoint','share point','team site','document library'],category:'Microsoft 365'},
  {name:'Microsoft OneNote',aliases:['onenote','one note','notebook','notes'],category:'Microsoft 365'},
  {name:'Microsoft Forms',aliases:['forms','form','survey','quiz'],category:'Microsoft 365'},
  {name:'Microsoft Planner',aliases:['planner','plan','task board','tasks'],category:'Microsoft 365'},
  {name:'Microsoft To Do',aliases:['to do','todo','task list','tasks'],category:'Microsoft 365'},
  {name:'Microsoft Loop',aliases:['loop','collaboration workspace'],category:'Microsoft 365'},
  {name:'Microsoft Whiteboard',aliases:['whiteboard','digital whiteboard'],category:'Microsoft 365'},
  {name:'Microsoft Visio',aliases:['visio','flowchart','diagram'],category:'Microsoft 365'},
  {name:'Microsoft Project',aliases:['project','project plan','project management'],category:'Microsoft 365'},
  {name:'Microsoft Access',aliases:['access','database'],category:'Microsoft 365'},
  {name:'Microsoft Bookings',aliases:['bookings','appointment scheduling'],category:'Microsoft 365'},
  {name:'Microsoft Stream',aliases:['stream','video portal'],category:'Microsoft 365'},
  {name:'Viva Engage',aliases:['viva engage','yammer','social network'],category:'Microsoft 365'},
  {name:'Company Portal',aliases:['company portal','app install','install app','software install'],category:'Software'},
  {name:'Microsoft Intune',aliases:['intune','device management','managed device'],category:'Software'},
  {name:'Microsoft Edge',aliases:['edge','browser','web browser'],category:'Software'},
  {name:'Google Chrome',aliases:['chrome','google chrome'],category:'Software'},
  {name:'Adobe Acrobat',aliases:['acrobat','adobe reader','pdf','pdf reader'],category:'Software'},
  {name:'Zoom',aliases:['zoom','zoom meeting','zoom audio'],category:'Software'},
  {name:'Windows 11',aliases:['windows 11','windows 10','windows','pc','computer'],category:'Hardware'},
  {name:'Laptop and desktop',aliases:['laptop','desktop','computer setup','device'],category:'Hardware'},
  {name:'Monitor and display',aliases:['monitor','second screen','display','external screen'],category:'Hardware'},
  {name:'Docking station',aliases:['dock','docking station','usb-c dock'],category:'Hardware'},
  {name:'Keyboard and mouse',aliases:['keyboard','mouse','wireless mouse'],category:'Hardware'},
  {name:'Headset and audio',aliases:['headset','headphones','audio','sound','speaker','microphone'],category:'Hardware'},
  {name:'Camera and webcam',aliases:['webcam','camera','video device'],category:'Hardware'},
  {name:'Bluetooth devices',aliases:['bluetooth','wireless device','pair device'],category:'Hardware'},
  {name:'Printer setup',aliases:['printer','printing','print','print queue','stuck print job'],category:'Printing'},
  {name:'Wi-Fi and network',aliases:['wi-fi','wifi','wireless','network','internet','ethernet'],category:'Connectivity'},
  {name:'ENS VPN',aliases:['vpn','virtual private network','remote access','connection dropping'],category:'Connectivity'},
  {name:'Password and sign-in',aliases:['password','passcode','sign in','signin','login','locked out','account access'],category:'Account access'},
  {name:'Microsoft Authenticator',aliases:['authenticator','mfa','2fa','verification code','push notification'],category:'Account access'},
  {name:'Phishing and suspicious email',aliases:['phishing','suspicious email','spam','report email','malicious link'],category:'Security'},
  {name:'Security and account safety',aliases:['security','secure account','suspicious sign in','data protection'],category:'Security'}
];
function lookupScore(item,terms){
  const names=[item.name,...item.aliases].map(value=>value.toLowerCase());
  if(names.some(value=>terms.join(' ').trim()===value))return 0;
  if(names.some(value=>value.startsWith(terms.join(' ').trim())))return 1;
  if(names.some(value=>terms.some(term=>term.length>1&&value.startsWith(term))))return 2;
  if(names.some(value=>value.split(/[^a-z0-9]+/).some(word=>terms.some(term=>term.length>1&&word.startsWith(term)))))return 3;
  return Infinity
}
function lookupResults(value){
  const terms=String(value||'').toLowerCase().trim().split(/\s+/).filter(Boolean);
  if(!terms.length||terms.join(' ').length<2)return [];
  return applicationLookups.map(item=>({item,score:lookupScore(item,terms)})).filter(result=>Number.isFinite(result.score)).sort((a,b)=>a.score-b.score||a.item.name.localeCompare(b.item.name)).map(result=>result.item)
}
function matchingGuides(value){
  if(!String(value||'').trim())return departmentArticles();
  const normalized=String(value).toLowerCase().trim();
  const exactLookup=applicationLookups.find(item=>[item.name,...item.aliases].some(name=>name.toLowerCase()===normalized));
  if(exactLookup)return departmentArticles().filter(article=>article.category===exactLookup.category);
  const terms=String(value||'').toLowerCase().trim().split(/\s+/).filter(term=>term.length>1);
  const relatedCategories=new Set(lookupResults(value).map(item=>item.category));
  return departmentArticles().map(article=>{const words=searchableText(article).split(/[^a-z0-9]+/).filter(Boolean);return {article,score:terms.reduce((score,term)=>score+(words.some(word=>word.startsWith(term))?1:0),0)}}).filter(result=>result.score||relatedCategories.has(result.article.category)).sort((a,b)=>b.score-a.score||actualUses(b.article)-actualUses(a.article)).map(result=>result.article)
}
function refreshSearchSuggestions(){
  const focusedId=document.activeElement?.id;
  const targets={global:'global-search-suggestions',hero:'hero-search-suggestions',library:'library-search-suggestions'};
  for(const [key,id] of Object.entries(targets)){
    const container=document.getElementById(id);
    if(!container)continue;
    const input=document.getElementById(`${key}-search`);
    if(!input||input.id!==focusedId){container.innerHTML='';continue}
    const value=input.value.trim();
    if(value.length<2){container.innerHTML='';continue}
    const lookups=lookupResults(value).slice(0,5);
    const guides=matchingGuides(value).slice(0,3);
    if(!lookups.length&&!guides.length){container.innerHTML='';continue}
    container.innerHTML=`${lookups.length?`<div class="suggestion-label">QUICK LOOKUPS</div>${lookups.map(item=>`<button type="button" class="search-suggestion" role="option" data-lookup="${esc(item.name)}"><span class="suggestion-icon">${ico(item.category)}</span><span><b>${esc(item.name)}</b><small>${esc(item.category)} · Search related guides</small></span><span class="suggestion-arrow">↗</span></button>`).join('')}`:''}${guides.length?`<div class="suggestion-label">RELATED GUIDES</div>${guides.map(article=>`<button type="button" class="search-suggestion" role="option" data-open="${esc(article.id)}"><span class="suggestion-icon">${ico(article.category)}</span><span><b>${esc(article.title)}</b><small>${esc(article.category)} · ${esc(article.time)} read</small></span><span class="suggestion-arrow">→</span></button>`).join('')}`:''}`
  }
}
const pop=()=>[...active()].sort((a,b)=>actualUses(b)-actualUses(a)||(b.views||0)-(a.views||0)).slice(0,3);
const departmentRecommendationConfig={
  Infrastructure:{ids:[11,2,5,13,9,12],categories:['Connectivity','Hardware','Security'],stageWeights:{2:['Wi-Fi','VPN','network','connectivity'],3:['server','troubleshoot','audio','monitor'],4:['escalation','VPN','printer']}},
  Assets:{ids:[5,6,13,7,3,12],categories:['Hardware','Printing','Software','Account access'],stageWeights:{2:['Wi-Fi','account','password'],3:['monitor','printer','device','hardware'],4:['asset','allocation','return','inventory','procurement']}},
  'IT Service Delivery':{ids:[1,4,9,14,2,15],categories:['Microsoft 365','Connectivity','Account access','Hardware'],stageWeights:{2:['password','account','Wi-Fi'],3:['Outlook','Teams','VPN','Authenticator'],4:['troubleshoot','ticket','escalation','support']}},
  Applications:{ids:[15,7,10,1,4,8],categories:['Software','Microsoft 365','Security'],stageWeights:{2:['account','password','sign-in'],3:['Company Portal','application','OneDrive','Teams'],4:['deployment','source','monitor','troubleshoot','support']}}
};
function journeyStageName(progress){return onboardingStages[Math.max(0,Math.min(onboardingStages.length-1,Math.floor(progress/100*(onboardingStages.length-1))))]?.name||'Getting Started'}
function departmentRecommendations(limit=3){
  const department=departmentData(),config=departmentRecommendationConfig[department.name]||departmentRecommendationConfig['IT Service Delivery'];
  const priority=new Map(config.ids.map((id,index)=>[String(id),config.ids.length-index]));
  const stageIndex=Math.floor(department.progress/100*(onboardingStages.length-1));
  const stageTerms=[
    ...(config.stageWeights[Math.max(1,stageIndex-1)]||[]),
    ...(config.stageWeights[stageIndex]||[]),
    ...(config.stageWeights[Math.min(onboardingStages.length-1,stageIndex+1)]||[])
  ];
  const ranked=departmentArticles().map(article=>{
    const idPriority=priority.get(String(article.id))||0;
    const categoryAffinity=config.categories.includes(article.category)?12:0;
    const text=searchableText(article).toLowerCase();
    const stageAffinity=stageTerms.reduce((score,term)=>score+(text.includes(term.toLowerCase())?4:0),0);
    const uses=actualUses(article);
    const usageScore=uses>0?Math.log10(uses+1)*3:0;
    const seedPopularity=(Number(article.views)||0)>0?Math.log10(Number(article.views)+1)*0.45:0;
    const score=idPriority*5+categoryAffinity+stageAffinity+usageScore+seedPopularity;
    let reason='Recommended for your department';
    if(uses>0&&score===score)reason='Popular with your team';
    if(stageAffinity>0)reason=`Matches ${journeyStageName(department.progress)}`;
    if(idPriority>=config.ids.length-2)reason='Next step in your learning journey';
    return {article,score,reason};
  }).sort((a,b)=>b.score-a.score||actualUses(b.article)-actualUses(a.article)||String(a.article.title).localeCompare(String(b.article.title)));
  return ranked.slice(0,limit);
}
function card(a,reason=''){
  return `<button class="card" data-open="${a.id}"><div class="card-top"><span class="symbol">${ico(a.category)}</span>${esc(a.category)} <span style="margin-left:auto">${reason||`${actualUses(a).toLocaleString()} uses`}</span></div><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><div class="card-foot"><span>${esc(a.time)} read</span><span>Open guide →</span></div></button>`;
}
function departmentData(){return departments.find(department=>department.name===activeDepartment)||departments[2]}
function home(){
  const department=departmentData(),recent=[...active()].slice(-3).reverse();
  const currentStage=onboardingStages[Math.floor(department.progress/100*(onboardingStages.length-1))]||onboardingStages[0];
  const recommendations=departmentRecommendations();
  const departmentControl=LOCAL_DEMO_MODE&&role!=='admin'?`<span class="department-switch assigned-department">${esc(department.name)} <small>Assigned department</small></span>`:`<button class="department-switch" data-action="department-switcher">${esc(department.name)} <span>⌄</span></button>`;
  return `<section class="dashboard-welcome"><div><div class="eyebrow">${esc(department.name.toUpperCase())} · PERSONAL WORKSPACE</div><h1>Good day, ${esc(username.split(' ')[0]||'Junior')}<span>.</span></h1><p>Continue your learning, find an approved guide, or build knowledge of your own.</p></div>${departmentControl}</section><section class="hero"><div class="hero-slides" aria-hidden="true"><div class="hero-slide"></div><div class="hero-slide"></div><div class="hero-slide"></div></div><div class="hero-copy"><div class="eyebrow">YOUR ${esc(department.name.toUpperCase())} SPACE</div><h2>Learn. Understand.<br><em>Grow.</em></h2><p>${esc(department.focus)}</p><div class="hero-search"><span>⌕</span><input id="hero-search" value="${esc(query)}" placeholder="Search department knowledge…"><button data-action="search">Search →</button></div><div class="try-links">CONTINUE <button data-page="LearningPath">Your onboarding</button><button data-page="Workspace">My workspace</button><button data-page="Articles">Knowledge hub</button></div></div><div class="hero-aside"><div class="hero-callout"><span class="callout-icon">${department.icon}</span><div class="eyebrow">LEARNING JOURNEY</div><h3>${department.progress}% complete</h3><div class="department-progress"><span style="width:${department.progress}%"></span></div><p>Continue with ${esc(currentStage.name)} and keep building practical confidence.</p><button class="text-action" data-page="LearningPath">Continue learning →</button></div></div></section><div class="section-head"><div><div class="eyebrow">MY DEPARTMENT</div><h2>Recommended for ${esc(department.name)}</h2></div><button class="text-action" data-page="Department">Open department →</button></div><div class="cards">${recommendations.map(item=>card(item.article,item.reason)).join('')}</div><div class="content-columns"><section><div class="section-head"><div><div class="eyebrow">DEPARTMENT PAGES</div><h2>Knowledge structure</h2></div></div><div class="department-page-grid">${department.pages.slice(0,4).map((name,index)=>`<button class="department-page-card" data-page="Department"><span>0${index+1}</span><b>${esc(name)}</b><small>${index===0?'Overview & team context':'Approved procedures and reference'}</small></button>`).join('')}</div></section><aside class="side-stack"><section class="panel announcement"><div class="eyebrow">MY LEARNING WORKSPACE</div><h3>Build your own knowledge.</h3><p>Save approved guides, keep drafts private, and create tutorials as you learn.</p><button class="text-action" data-page="Workspace">Open workspace →</button></section><section class="panel quick-request"><div class="eyebrow">DAILY REFERENCE</div><h3>Need an approved answer?</h3><p>Search the Knowledge Hub and find the escalation path for this team.</p><button class="btn" data-page="Articles">Search guides →</button></section></aside></div>`;
}
function departmentPage(){
  const department=departmentData();
  return `<div class="page-title"><div class="eyebrow">DEPARTMENT SPACE</div><h1>${esc(department.name)}</h1><p>${esc(department.focus)}</p></div><section class="department-space"><div class="department-space-main"><div class="eyebrow">ONBOARDING FOUNDATION</div><h2>Getting Started</h2><p>${esc(department.overview)}</p><button class="btn" data-page="LearningPath">Start the learning path →</button></div><div class="department-progress-card"><span>Department journey</span><b>${department.progress}%</b><div class="department-progress"><span style="width:${department.progress}%"></span></div><small>${onboardingStages[4].name} recommended next</small></div></section><div class="department-info-grid"><section class="department-info-panel"><div class="eyebrow">CORE RESPONSIBILITIES</div><h2>What this team handles</h2><ul>${department.responsibilities.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></section><section class="department-info-panel"><div class="eyebrow">THE ENVIRONMENT</div><h2>Tools and systems</h2><ul>${department.environment.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></section></div><div class="section-head"><div><div class="eyebrow">LEARNING RESOURCES</div><h2>Department academy</h2></div><button class="text-action" data-page="LearningPath">Open learning path →</button></div><div class="learning-resource-grid">${(department.resources||[]).map(resource=>`<article class="learning-resource-card"><div class="resource-type">${esc(resource.type)}</div><h3>${esc(resource.title)}</h3><p>${esc(resource.stage)} · ${esc(resource.duration)}</p><button class="text-action" data-action="open-resource" data-resource-id="${esc(resource.id)}">Open resource →</button></article>`).join('')}</div><div class="section-head"><div><div class="eyebrow">PROPOSED HIERARCHY</div><h2>Pages in this space</h2></div><button class="text-action" data-page="Articles">All knowledge →</button></div><div class="department-page-grid department-large">${department.pages.map((name,index)=>`<button class="department-page-card" data-page="${index===0?'LearningPath':'Articles'}"><span>0${index+1}</span><b>${esc(name)}</b><small>${index===0?'Welcome and department overview':'Approved guides, SOPs and training resources'}</small></button>`).join('')}</div>`;
}
function learningPathPage(){
  const department=departmentData();
  const currentStage=Math.floor(department.progress/100*(onboardingStages.length-1));
  return `<div class="page-title"><div class="eyebrow">${esc(department.name.toUpperCase())} · LEARNING PATH</div><h1>From beginner to <em>competent.</em></h1><p>Complete the same structured journey used across ENS departments.</p></div><section class="learning-summary"><div><span>PATH PROGRESS</span><b>${department.progress}%</b></div><div class="department-progress"><span style="width:${department.progress}%"></span></div><button class="btn" data-action="continue-learning">Continue ${esc(onboardingStages[currentStage]?.name||'learning')} →</button></section><div class="learning-stages">${onboardingStages.map((stage,index)=>`<article class="learning-stage ${index<currentStage?'completed':''} ${index===currentStage?'current':''}"><span class="stage-number">${stage.icon}</span><div><span class="stage-state">${index<currentStage?'Complete':index===currentStage?'In progress':'Not started'}</span><h3>${esc(stage.name)}</h3><p>${esc(stage.detail)}</p></div><button class="text-action" data-action="open-stage" data-stage="${index}">${index<currentStage?'Review':index===currentStage?'Continue':'View'} →</button></article>`).join('')}</div><div class="section-head learning-resources-heading"><div><div class="eyebrow">DEPARTMENT LEARNING RESOURCES</div><h2>Guides, tutorials and practice</h2></div><button class="text-action" data-action="admin-departments">Manage resources →</button></div><div class="learning-resource-grid">${(department.resources||[]).map(resource=>`<article class="learning-resource-card"><div class="resource-type">${esc(resource.type)}</div><h3>${esc(resource.title)}</h3><p>${esc(resource.stage)} · ${esc(resource.duration)}</p><button class="text-action" data-action="open-resource" data-resource-id="${esc(resource.id)}">Open resource →</button></article>`).join('')}</div>`;
}
function workspacePage(){
  const savedGuides=departmentArticles().slice(0,3);
  const visiblePersonalGuides=LOCAL_DEMO_MODE&&role==='employee'?personalGuides.filter(guide=>guide.department===activeDepartment):personalGuides;
  return `<div class="page-title"><div class="eyebrow">PERSONAL KNOWLEDGE</div><h1>My Learning <em>Workspace.</em></h1><p>Private by default. Create, customise, organise and grow your own learning library.</p></div><div class="workspace-actions"><button class="btn" data-action="personal-guide">＋ Create a personal guide</button><button class="btn outline" data-page="Articles">＋ Save an existing guide</button></div><div class="workspace-tabs"><button class="selected">Overview</button><button data-action="personal-filter" data-filter="Draft">My drafts <span>${visiblePersonalGuides.filter(g=>g.status==='Draft').length}</span></button><button data-action="personal-filter" data-filter="Saved">Saved guides <span>${savedGuides.length}</span></button><button data-action="personal-filter" data-filter="Collections">Collections <span>${new Set(visiblePersonalGuides.map(guide=>guide.folder)).size}</span></button></div><div class="workspace-grid"><section class="workspace-section"><div class="section-head"><div><div class="eyebrow">PRIVATE WORK</div><h2>My drafts</h2></div><button class="text-action" data-action="personal-filter" data-filter="Draft">View all →</button></div><div class="personal-list">${visiblePersonalGuides.map(guide=>`<article class="personal-guide"><div class="personal-guide-icon">▤</div><div><span>${esc(guide.department)} · ${esc(guide.folder)}</span><h3>${esc(guide.title)}</h3><small>${guide.steps} steps · Updated ${esc(guide.updated)} · ${esc(guide.status)}</small></div><button class="text-action" data-action="personal-guide" data-personal-id="${esc(guide.id)}">Edit →</button></article>`).join('')||'<p class="empty">No personal drafts for this department yet.</p>'}</div></section><aside class="workspace-side"><section class="panel"><div class="eyebrow">SAVED GUIDES</div><h3>My reference library</h3>${savedGuides.map(guide=>`<button class="saved-guide" data-open="${esc(guide.id)}"><b>${esc(guide.title)}</b><span>${esc(guide.category)} →</span></button>`).join('')}</section><section class="panel"><div class="eyebrow">COLLECTIONS</div><h3>Personal folders</h3><button class="collection-row"><b>Device handovers</b><span>${visiblePersonalGuides.filter(g=>g.folder==='Device handovers').length} guides</span></button><button class="collection-row"><b>Service Desk reference</b><span>${visiblePersonalGuides.filter(g=>g.folder==='Service Desk reference').length} guides</span></button></section></aside></div>`;
}
function articleList(){
  const department=departmentData();
  const departmentList=departmentArticles();
  const departmentCategories=[...new Set(departmentList.map(article=>article.category))];
  let list=departmentList.filter(article=>{
    const matchesCategory=filter==='All'||article.category===filter;
    const haystack=searchableText(article).toLowerCase();
    return matchesCategory&&haystack.includes(query.toLowerCase().trim());
  });
  return `<div class="page-title"><div class="eyebrow">${esc(department.name.toUpperCase())} · KNOWLEDGE HUB</div><h1>${esc(department.name)} <em>knowledge.</em></h1><p>Approved guides and procedures available in this department space.</p></div><div class="toolbar"><label class="search-box">⌕ <input id="library-search" value="${esc(query)}" placeholder="Search ${esc(department.name)} guides, systems or keywords"><div class="search-suggestions" id="library-search-suggestions" role="listbox"></div></label><span>${list.length} of ${departmentList.length} guides</span></div><div class="filters"><button class="filter ${filter==='All'?'selected':''}" data-category="All">All ${esc(department.name)} guides</button>${departmentCategories.map(category=>`<button class="filter ${filter===category?'selected':''}" data-category="${esc(category)}">${esc(category)} <span>${departmentList.filter(article=>article.category===category).length}</span></button>`).join('')}</div><div class="cards">${list.length?list.map(article=>card(article,`${esc(department.name)} · ${actualUses(article).toLocaleString()} uses`)).join(''):'<div class="empty">No guides match this department and search. Try another keyword or clear the category.</div>'}</div>`;
}
function categoriesPage(){
  const department=departmentData();
  const departmentList=departmentArticles();
  const departmentCategories=[...new Set(departmentList.map(article=>article.category))];
  return `<div class="page-title"><div class="eyebrow">${esc(department.name.toUpperCase())} · KNOWLEDGE HUB</div><h1>Browse <em>categories.</em></h1></div><p class="page-intro">Choose a topic used within the ${esc(department.name)} department.</p><div class="category-directory">${departmentCategories.map(category=>`<button class="category-tile" data-category="${esc(category)}"><span class="category-symbol">${ico(category)}</span><div><h2>${esc(category)}</h2><p>${departmentList.filter(article=>article.category===category).length} department guides · Browse approved fixes and procedures.</p></div><span class="arrow">→</span></button>`).join('')}</div>`;
}
function requestFormPage(){return `<div class="page-title"><div class="eyebrow">HELP GROW THE KNOWLEDGE BASE</div><h1>Suggest a troubleshooting guide</h1><p>Share a problem, helpful steps, and an optional video. The IT team reviews the complete suggestion before publishing.</p></div><section class="form-card suggestion-form-card"><div class="form-intro"><span class="eyebrow">YOUR EXPERIENCE HELPS</span><h2>Turn a fix into a guide.</h2><p>Suggest a clear title, choose a category, and write the troubleshooting steps you think should be added to the knowledge base.</p><div class="response-note"><b>What happens next?</b><span>Your complete guide suggestion, including any video, appears in the admin queue for review. It will not be published automatically.</span></div></div><form class="form request-form" id="request-form"><label>Your name<input name="name" required value="${esc(username)}"></label><label>Work email<input name="email" type="email" required placeholder="you@organisation.org"></label><div class="row"><label>Guide category<select name="category" required>${categoryOptions(categories[0])}</select></label><label>Guide title<input name="title" required placeholder="e.g. Fix a Teams camera that is not detected"></label></div><label>When would this guide help?<textarea name="description" required rows="3" placeholder="Briefly describe the issue or situation this guide should cover."></textarea></label><label>Suggested troubleshooting steps<textarea name="steps" required rows="6" placeholder="Write one step per line. Include what to check, what to try, and when to contact IT."></textarea></label><section class="request-video-fields"><div class="eyebrow">OPTIONAL VIDEO</div><label>YouTube link or video ID<input name="videoUrl" maxlength="500" placeholder="Paste a YouTube link or 11-character video ID"><small class="form-hint">The admin will review the guide and video together before publishing.</small></label><div class="row"><label>Video title<input name="videoTitle" maxlength="240" placeholder="Optional"></label><label>Channel / source<input name="videoSource" maxlength="160" value="YouTube"></label></div><label>Video duration<input name="videoDuration" maxlength="40" placeholder="1:24"></label></section><small class="form-hint">Suggestions are saved ${LOCAL_DEMO_MODE?'in this browser for local demo review':'to PostgreSQL for admin review'} and are not sent to a ticketing system. Do not include passwords, MFA codes, or confidential information.</small><button class="btn">Submit guide suggestion →</button></form></section>`}
function analyticsPage(){
  const report=analyticsData;
  const totalUses=report.totalOpens;
  const maxUses=Math.max(...report.topGuides.map(guide=>guide.opens),1);
  const guideRows=report.topGuides.map(guide=>`<div class="barrow"><span title="${esc(guide.title)}">${esc(guide.title)}</span><span class="bar" role="img" aria-label="${guide.opens} opens"><i style="width:${guide.opens/maxUses*100}%"></i></span><b>${guide.opens}</b></div>`).join('');
  const categoryRows=report.categoryUsage.map(category=>{
    const share=totalUses?Math.round(category.opens/totalUses*100):0;
    return `<div class="barrow"><span>${esc(category.category)}</span><span class="bar" role="img" aria-label="${share}% of guide opens"><i style="width:${share}%"></i></span><b>${category.opens}</b></div>`;
  }).join('');
  const ratingLabel={yes:'Helpful',partly:'Partly helpful',no:'Not helpful'};
  const recentFeedback=report.recentFeedback.map(entry=>{
    const submitted=entry.submittedAt?new Date(entry.submittedAt):null;
    const submittedLabel=submitted&&!Number.isNaN(submitted.getTime())?submitted.toLocaleString():'';
    return `<article class="feedback-report-item"><div class="feedback-report-header"><div class="feedback-report-primary"><b>${esc(entry.title||'Guide feedback')}</b><span class="feedback-report-rating">${esc(ratingLabel[entry.rating]||'Feedback')}</span></div>${submittedLabel?`<time datetime="${esc(entry.submittedAt)}">${esc(submittedLabel)}</time>`:''}</div>${entry.reason?`<div class="feedback-report-reason"><span class="eyebrow">FEEDBACK CATEGORY</span><b>${esc(entry.reason)}</b></div>`:''}${entry.comment?`<p class="feedback-report-comment">${esc(entry.comment)}</p>`:''}</article>`;
  }).join('');
  return `<div class="analytics-heading"><div class="page-title"><div class="eyebrow">ENS REPORTING</div><h1>Analytics</h1><p>Guide usage, employee feedback, and request activity.</p></div><div class="analytics-controls"><span class="analytics-scope"><i></i> ALL TIME · ${LOCAL_DEMO_MODE?'LOCAL DEMO':'POSTGRESQL'}</span><button class="btn analytics-export" data-action="export-analytics">↓ Export report</button></div></div><div class="analytics-metrics"><article class="metric-card"><span class="eyebrow">PUBLISHED GUIDES</span><b>${report.guideCount}</b><small>Across ${report.categoryUsage.length} categories</small></article><article class="metric-card"><span class="eyebrow">GUIDE OPENS</span><b>${totalUses.toLocaleString()}</b><small>${report.usedGuides} of ${report.guideCount} guides opened</small></article><article class="metric-card"><span class="eyebrow">HELPFULNESS</span><b>${report.helpfulRate===null?'—':`${report.helpfulRate}%`}</b><small>${report.feedbackCount?`${report.helpful} helpful · ${report.partly} partly · ${report.notHelpful} not helpful`:'No feedback submitted yet'}</small></article><article class="metric-card"><span class="eyebrow">OPEN REQUESTS</span><b>${report.openRequests}</b><small>${report.resolvedRequests} resolved</small></article></div><div class="analytics-grid"><section class="panel chart-panel"><div class="analytics-panel-heading"><div><div class="eyebrow">CONTENT PERFORMANCE</div><h2>Most used guides</h2></div><span class="chart-caption">${report.topGuides.length?`TOP ${report.topGuides.length}`:'NO OPENS YET'}</span></div>${guideRows||'<p class="analytics-empty">Guide opens will appear here as employees browse.</p>'}</section><section class="panel chart-panel"><div class="analytics-panel-heading"><div><div class="eyebrow">GUIDE USAGE</div><h2>Opens by category</h2></div><span class="chart-caption">${totalUses.toLocaleString()} total</span></div>${categoryRows}</section></div><section class="panel feedback-report"><div class="analytics-panel-heading"><div><div class="eyebrow">EMPLOYEE FEEDBACK</div><h2>Recent guide feedback</h2></div><span class="chart-caption">${report.feedbackCount} response${report.feedbackCount===1?'':'s'}</span></div>${recentFeedback||'<p class="analytics-empty">Feedback submitted on guide pages will appear here.</p>'}</section><p class="demo-disclaimer">This report ${LOCAL_DEMO_MODE?'reads local demo data stored in this browser':'reads from PostgreSQL'} and currently shows all-time totals without date-range history.</p>`;
}
function downloadAnalyticsReport(){
  const feedbackByGuide=new Map(Object.entries(feedback).map(([id,value])=>[id,typeof value==='string'?{rating:value}:value||{}]));
  const rows=[['Guide','Category','Opens','Feedback rating','Feedback reason','Feedback details','Feedback submitted']];
  for(const article of active()){
    const entry=feedbackByGuide.get(String(article.id))||{};
    rows.push([article.title,article.category,actualUses(article),entry.rating||'',entry.reason||'',entry.comment||'',entry.submittedAt||'']);
  }
  const csvCell=value=>{
    const text=String(value??'');
    const safe=/^[\t\r\n ]*[=+\-@]/.test(text)?`'${text}`:text;
    return `"${safe.replace(/"/g,'""')}"`;
  };
  const csv='\uFEFF'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;link.download=`ensight-analytics-${new Date().toISOString().slice(0,10)}.csv`;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  toast('Analytics report downloaded');
}
function accountManagementPanel(){
  if(role!=='admin')return '';
  if(LOCAL_DEMO_MODE)return `<section class="panel account-management"><div class="panel-heading"><div><div class="eyebrow">LOCAL DEMO IDENTITIES</div><h2>Available logins</h2></div></div><p class="page-intro">Use <b>admin</b> for administration or one of the department users below. These local demo accounts do not use passwords.</p><div class="account-admin-list">${LOCAL_DEMO_ACCOUNTS.map(user=>`<div class="account-admin-row"><b>${esc(user.username)}</b><span>${user.role==='admin'?'Administrator':esc(user.department)}</span><small>Demo account</small></div>`).join('')}</div></section>`;
  return `<section class="panel account-management"><div class="panel-heading"><div><div class="eyebrow">ADMINISTRATOR ONLY</div><h2>Account management</h2></div></div><p class="page-intro">Create sign-in accounts for employees and administrators. Passwords must be at least 12 characters.</p><form class="account-create-form" id="account-form"><label>Username<input name="username" required minlength="3" maxlength="64" autocomplete="off" placeholder="e.g. alex.smith"></label><label>Temporary password<input name="password" type="password" required minlength="12" maxlength="256" autocomplete="new-password"></label><label>Role<select name="role"><option value="employee">Employee</option><option value="admin">Administrator</option></select></label><button class="btn">＋ Create account</button></form><div class="account-admin-list">${accountUsers.map(user=>`<div class="account-admin-row"><b>${esc(user.username)}</b><span>${user.role==='admin'?'Administrator':'Employee'}</span><small>${new Date(user.createdAt).toLocaleDateString()}</small></div>`).join('')}</div></section>`
}
function settingsPage(){
  const prefs=load('ens_preferences',{digest:true,compact:false});
  return `<div class="page-title"><div class="eyebrow">YOUR PREFERENCES</div><h1>Settings</h1></div><p class="page-intro">Manage your ENSight preferences and account.</p><section class="panel settings-panel"><div class="settings-row"><div><b>Weekly knowledge digest</b><p>Show an in-app roundup of new or updated guides every 7 days when you return. No email is sent.</p></div><label class="switch"><input type="checkbox" data-pref="digest" ${prefs.digest?'checked':''}><span></span></label></div><div class="settings-row"><div><b>Compact guide cards</b><p>Show more guide cards at once with a tighter layout.</p></div><label class="switch"><input type="checkbox" data-pref="compact" ${prefs.compact?'checked':''}><span></span></label></div><div class="settings-row motion-settings-row"><div><b>Interface animations</b><p>Choose full motion, reduced motion, or turn animations off.</p></div><label class="motion-slider"><input type="range" min="0" max="2" step="1" value="${motionLevel}" data-motion-level aria-label="Interface animation level" aria-valuetext="${motionLevels[motionLevel]}"><output data-motion-value aria-live="polite">${motionLevels[motionLevel]}</output><span class="motion-stops" aria-hidden="true"><span>Off</span><span>Reduced</span><span>Full</span></span></label></div><div class="settings-row"><div><b>Signed in as ${esc(username)}</b><p>${role==='admin'?'Administrator':'Employee'} account · ${LOCAL_DEMO_MODE?'local demo identity; no password is checked':'session expires after 8 hours'}.</p></div><button class="text-action" data-action="logout">Sign out →</button></div></section>${accountManagementPanel()}<p class="demo-disclaimer">${LOCAL_DEMO_MODE?'Demo identity only; no account authentication is active.':'Your account is authenticated by the ENSight PostgreSQL service.'} Preferences are stored in this browser.</p>`
}
function publishedGuidesForSuggestion(request){
  if(request.publishedGuideId){
    const linked=articles.find(article=>String(article.id)===String(request.publishedGuideId));
    return linked?[linked]:[]
  }
  if(request.status!=='Approved')return [];
  return articles.filter(article=>article.title===request.title&&article.category===request.category&&article.summary===request.description&&JSON.stringify(article.steps||[])===JSON.stringify(request.steps||[])&&String(article.videoId||'')===String(request.videoId||'')&&String(article.videoTitle||'')===String(request.videoTitle||'')&&String(article.videoSource||'')===String(request.videoSource||'')&&String(article.videoDuration||'')===String(request.videoDuration||''))
}
function guideFromSuggestion(request,id){
  const title=String(request.title||'').trim(),category=String(request.category||'').trim(),summary=String(request.description||'').trim(),steps=Array.isArray(request.steps)?request.steps.map(step=>String(step).trim()).filter(Boolean):[];
  if(!title||!category||!summary||!steps.length)return null;
  return {id,title,department:activeDepartment,category,topic:title,summary,steps,keywords:[],videoId:request.videoId||'',videoTitle:request.videoTitle||'',videoSource:request.videoSource||'',videoDuration:request.videoDuration||'',time:'3 min',views:0,updated:'Just now'}
}
function nextGuideId(){return Math.max(Date.now(),...articles.map(article=>(Number(article.id)||0)+1))}
function queuePage(){
  if(role!=='admin')return home();
  const suggestions=requests.filter(request=>request.type==='knowledge-suggestion');
  const pending=suggestions.filter(request=>!request.archived&&!['Approved','Denied'].includes(request.status));
  const reviewed=suggestions.filter(request=>!request.archived&&['Approved','Denied'].includes(request.status));
  const archived=suggestions.filter(request=>request.archived);
  const card=request=>{
    const pendingReview=!['Approved','Denied'].includes(request.status);
    const matchedGuides=publishedGuidesForSuggestion(request),canRevive=!pendingReview&&(request.status==='Denied'||request.archived||matchedGuides.some(article=>article.archived));
    const archiveLabel=request.status==='Approved'?(matchedGuides.length===1?'Archive &amp; unpublish':'Archive submission'):'Archive';
    const actions=pendingReview?`<button class="btn" data-review="approve" data-id="${esc(request.id)}">Approve &amp; publish</button><button class="btn queue-deny" data-review="deny" data-id="${esc(request.id)}">Deny</button>`:`${canRevive?`<button class="btn" data-review="revive" data-id="${esc(request.id)}">Revive &amp; publish</button>`:''}${!request.archived?`<button class="btn queue-deny" data-review="archive" data-id="${esc(request.id)}">${archiveLabel}</button>`:''}<button class="btn queue-delete" data-review="delete" data-id="${esc(request.id)}">Delete</button>`;
    return `<article class="queue-card${request.unread?' queue-card-unread':''}"><div class="queue-top"><span class="request-id">${esc(request.id)}</span><span class="status-chip">${pendingReview?'Pending review':`${request.archived?'Archived · ':''}${esc(request.status)}`}</span>${request.unread?'<span class="queue-unread">UNREAD</span>':''}</div><h3>${esc(request.title)}</h3><p class="queue-submit-meta">${esc(request.category)} · Submitted by ${esc(request.submittedBy||'Employee')}${request.email?` · ${esc(request.email)}`:''}</p>${request.description?`<p class="queue-description">${esc(request.description)}</p>`:''}${request.steps?.length?`<div class="queue-suggested-steps"><b>Suggested troubleshooting steps</b><ol>${request.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol></div>`:''}${request.videoId?`<div class="queue-video-suggestion"><b>Suggested video</b><p>${esc(request.videoTitle||'YouTube video')} · ${esc(request.videoSource||'YouTube')}${request.videoDuration?` · ${esc(request.videoDuration)}`:''}</p><a href="https://www.youtube.com/watch?v=${encodeURIComponent(request.videoId)}" target="_blank" rel="noopener noreferrer">Review video ↗</a></div>`:''}<div class="queue-review-actions">${actions}</div></article>`;
  };
  return `<div class="page-title"><div class="eyebrow">KNOWLEDGE BASE REVIEW</div><h1>Guide review</h1></div><p class="page-intro">Approve or deny guide suggestions. You can later archive, delete, or revive reviewed guides.</p><section class="request-queue"><h2 class="queue-section-title">Awaiting review <span>${pending.length}</span></h2>${pending.map(card).join('')||'<div class="empty">No guide suggestions are awaiting review.</div>'}${reviewed.length?`<h2 class="queue-section-title">Reviewed guides</h2>${reviewed.map(card).join('')}`:''}${archived.length?`<h2 class="queue-section-title">Archived submissions</h2>${archived.map(card).join('')}`:''}</section><p class="demo-disclaimer">Archived approved guides are unpublished from the library. Deleting an approved review also deletes its published guide.</p>`;
}
const videoPreconnectOrigins=['https://www.youtube-nocookie.com','https://i.ytimg.com'],warmedVideoOrigins=new Set();
function hasStableVideoConnection({restored=false}={}){
  if(!navigator.onLine)return false;
  const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
  if(connection){
    const effectiveType=connection.effectiveType||'';
    if(connection.saveData||/^(slow-2g|2g)$/.test(effectiveType))return false;
    if(Number(connection.rtt)>500)return false;
    if(effectiveType==='4g')return true;
    if(effectiveType==='3g')return Number(connection.downlink)>=2;
    return Number(connection.downlink)>=3
  }
  if(restored)return true;
  return Array.from(document.querySelectorAll('.guide-video-preview img')).some(image=>image.complete&&image.naturalWidth>0)
}
function warmVideoConnection(options){
  if(!hasStableVideoConnection(options))return false;
  for(const origin of videoPreconnectOrigins){
    if(warmedVideoOrigins.has(origin))continue;
    const link=document.createElement('link');link.rel='preconnect';link.href=origin;link.crossOrigin='anonymous';document.head.append(link);warmedVideoOrigins.add(origin)
  }
  return true
}
function scheduleVideoPreconnect(videoId){
  const warm=()=>{const button=Array.from(document.querySelectorAll('[data-play-video]')).find(candidate=>candidate.dataset.playVideo===videoId);if(button)warmVideoConnection()};
  if(window.requestIdleCallback)window.requestIdleCallback(warm,{timeout:1800});else window.setTimeout(warm,900)
}
function setVideoNetworkStatus(guide,message,waiting=false){
  let status=guide.querySelector('.video-network-status');
  if(!status){status=document.createElement('p');status.className='video-network-status';status.setAttribute('role','status');guide.querySelector('.guide-video-frame').after(status)}
  status.textContent=message;
  if(waiting)status.dataset.waitingForNetwork='true';else delete status.dataset.waitingForNetwork
}
function loadVideoPlayer(button,{autoplay=true}={}){
  const id=button.dataset.playVideo;if(!/^[A-Za-z0-9_-]{11}$/.test(id||''))throw new Error('Invalid video ID in preview');
  const iframe=document.createElement('iframe');
  iframe.src=`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=${autoplay?1:0}`;
  iframe.dataset.videoId=id;iframe.title=button.dataset.videoTitle||'Troubleshooting video';iframe.loading='eager';iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';iframe.allowFullscreen=true;
  button.replaceWith(iframe)
}
function recoverPendingVideoPlayers(options){
  const pending=document.querySelectorAll('.video-network-status[data-waiting-for-network]');
  if(!pending.length)return;
  if(!warmVideoConnection(options)){
    pending.forEach(status=>{status.textContent='Connection is back, but still too weak to preload the player. ENSight will retry when it stabilizes.'});
    return
  }
  pending.forEach(status=>{
    const guide=status.closest('.guide-video'),button=guide.querySelector('[data-play-video]'),iframe=guide.querySelector('iframe[data-video-id]');
    if(button)loadVideoPlayer(button,{autoplay:false});
    else if(iframe){iframe.src=`https://www.youtube-nocookie.com/embed/${iframe.dataset.videoId}?rel=0&autoplay=0`;delete iframe.dataset.waitingForNetwork}
    status.textContent='Connection is back. The player is ready; select Play to start streaming.';
    delete status.dataset.waitingForNetwork
  })
}
function guideVideo(a){if(!/^[A-Za-z0-9_-]{11}$/.test(a.videoId||''))return '';const id=a.videoId,title=esc(a.videoTitle||'Troubleshooting video'),source=esc(a.videoSource||'YouTube'),duration=esc(a.videoDuration||'');return `<section class="guide-video" aria-label="Video walkthrough"><div class="guide-video-frame"><button class="guide-video-preview" type="button" data-play-video="${id}" data-video-title="${title} by ${source}" aria-label="Play video: ${title}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" decoding="async" fetchpriority="low"><span class="guide-video-duration">${duration||'VIDEO'}</span><span class="guide-video-play" aria-hidden="true">▶</span><span class="guide-video-title" aria-hidden="true">${title}</span></button></div><div class="guide-video-caption"><span>${title}${duration?` · ${duration}`:''}</span><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a></div><p class="guide-video-source">External video · ${source}. The player connection warms only on a stable network; video streams when you press Play.</p></section>`}
document.addEventListener('pointerover',e=>{const button=e.target.closest?.('[data-play-video]');if(button)warmVideoConnection()});
document.addEventListener('focusin',e=>{if(e.target.matches?.('[data-play-video]'))warmVideoConnection()});
window.addEventListener('offline',()=>{
  document.querySelectorAll('.guide-video iframe[data-video-id]').forEach(iframe=>{
    iframe.dataset.waitingForNetwork='true';
    setVideoNetworkStatus(iframe.closest('.guide-video'),'Connection lost. The player will reload once your network stabilizes.',true)
  })
});
window.addEventListener('online',()=>recoverPendingVideoPlayers({restored:true}));
const videoNetwork=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
videoNetwork?.addEventListener?.('change',()=>recoverPendingVideoPlayers());
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-play-video]');if(!button)return;
  const id=button.dataset.playVideo;if(!/^[A-Za-z0-9_-]{11}$/.test(id||''))throw new Error('Invalid video ID in preview');
  if(!navigator.onLine){setVideoNetworkStatus(button.closest('.guide-video'),'You are offline. The video will be ready when your connection returns.',true);return}
  warmVideoConnection();
  loadVideoPlayer(button)
});
function feedbackForm(a){
  const saved=feedback[String(a.id)],entry=typeof saved==='string'?{rating:saved}:saved||{};
  const ratings=[['yes','Solved my issue'],['partly','Helped a little'],['no','Did not solve it']];
  const reasons=['Steps are unclear','Information is out of date','Missing detail or troubleshooting step','Video did not help','Other'];
  return `<form class="article-feedback" id="guide-feedback-form" data-id="${a.id}"><div class="feedback-heading"><b>Help us improve this guide</b><p>Share what worked and what still needs attention.</p></div><fieldset><legend>How useful was this guide?</legend><div class="feedback-ratings">${ratings.map(([value,label])=>`<label class="feedback-rating"><input type="radio" name="rating" value="${value}" ${entry.rating===value?'checked':''} required><span>${label}</span></label>`).join('')}</div></fieldset><label class="feedback-reason">What should we improve?<select name="reason"><option value="">Choose an option (optional)</option>${reasons.map(reason=>`<option ${entry.reason===reason?'selected':''}>${reason}</option>`).join('')}</select></label><label class="feedback-comment">More detail<textarea name="comment" maxlength="600" rows="3" placeholder="Tell us what was missing or what happened when you followed the steps…">${esc(entry.comment||'')}</textarea></label><small class="feedback-note">Do not include passwords, MFA codes, or other sensitive information.</small><button class="btn">${saved?'Update feedback':'Send feedback'}</button></form>`;
}
function detail(a){return `<div class="detail-layout detail-only"><article class="detail"><div class="eyebrow">${ico(a.category)} &nbsp; ${esc(a.category)} · ${esc(a.time)} read</div><h1>${esc(a.title)}</h1><p class="summary">${esc(a.summary)}</p>${guideVideo(a)}<div class="eyebrow" style="margin:24px 0 6px">LET’S GET THIS FIXED · ${stepsDone.size}/${a.steps.length} DONE</div><h2>Try these steps</h2>${a.steps.map((s,i)=>`<button class="step ${stepsDone.has(i)?'done':''}" data-step="${i}"><span class="n">${stepsDone.has(i)?'✓':String(i+1).padStart(2,'0')}</span><span class="words"><b>STEP ${i+1}</b><br>${esc(s)}</span></button>`).join('')}${feedbackForm(a)}</article></div>`}
function assistant(){return `<div class="page-title"><div class="eyebrow">ENS TROUBLESHOOTING ASSISTANT</div><h1>Get help with <em>CaptENS.</em></h1><p>Describe the problem and get practical steps from the ENSight guide library.</p></div><section class="assistant"><div class="captens-banner"><span class="captens-mark">C</span><div><b>ENSight guide assistant</b><p>I match your description to published guides and bring the most relevant steps into the conversation. Answers come from the local guide library.</p></div><span class="captens-status">GUIDE-BASED</span></div><div class="chatbox" id="chat" aria-live="polite"><div class="bot-msg"><b>Hi ${esc(username||'there')}, what can I help troubleshoot?</b><p>Tell me which app or device is affected, what you expected, and what happened instead. If there’s an error message, include its wording—but never share passwords or MFA codes.</p></div><div class="suggestions" id="assistant-suggestions">${['Outlook is not syncing','Teams camera or microphone issue','Connect to Wi-Fi or VPN','Reset my password'].map(s=>`<button type="button" data-ask="${esc(s)}">${esc(s)}</button>`).join('')}</div><form class="compose" id="ask-form"><input id="ask-input" maxlength="500" autocomplete="off" placeholder="Describe your issue, app, or error message…" aria-label="Describe your IT issue"><button class="btn">Find troubleshooting steps →</button></form></div><p class="assistant-disclaimer">No external AI service is connected. The assistant uses published ENSight guides and may ask you to clarify when a match is uncertain.</p></section>`}
function requestPage(){
  const samples=[...requests.filter(request=>request.type!=='knowledge-suggestion'),
    {id:'ENS-2048',title:'Access to shared project folder',category:'Account access',status:'In progress',sample:true},
    {id:'ENS-1982',title:'Teams camera not detected',category:'Microsoft 365',status:'Resolved',sample:true}
  ];
  const rows=samples.map(request=>`<article class="request-row"><div class="request-details"><b>${esc(request.title)}</b><small><span>${esc(request.id)}</span><span aria-hidden="true">·</span><span>${esc(request.category)}</span>${request.sample?'<span class="request-sample">Example</span>':''}</small>${request.videoId?`<p class="request-video-detail">Video included: <b>${esc(request.videoTitle||'YouTube video')}</b> · ${esc(request.videoSource||'YouTube')}</p>`:''}</div><span class="request-status" data-status="${esc(request.status)}">${esc(request.status)}</span></article>`).join('');
  return `<div class="requests-heading"><div class="page-title"><div class="eyebrow">YOUR SUPPORT</div><h1>My <em>requests.</em></h1><p>Keep an eye on the help you’ve asked for.</p></div><button class="btn requests-new" data-action="request">＋ Suggest a guide</button></div><section class="request-list" aria-label="Your support requests">${rows}</section><p class="demo-disclaimer request-disclaimer">Your guide suggestions are saved ${LOCAL_DEMO_MODE?'in this browser for local demo review':'in PostgreSQL'}. Example tickets are shown for demonstration; guide suggestions are reviewed separately.</p>`;
}
function admin(){
  const rows=articles.map(a=>`<div class="manage-row"><div class="manage-title"><b>${esc(a.title)}${a.archived?' <em>Archived</em>':''}</b><small>${esc(departmentForArticle(a))} · ${esc(a.category)} · ${esc(a.updated||'Knowledge guide')} · ${a.videoId?'Video ready':'No video'} · ${keywordList(a).length} search keywords</small></div><button data-edit="${a.id}">Edit</button><button data-archive="${a.id}">${a.archived?'Restore':'Archive'}</button></div>`).join('');
  const categoryRows=categories.map(category=>`<div class="admin-category-item"><b>${esc(category)}</b><span>${active().filter(a=>a.category===category).length} guides</span></div>`).join('');
  const departmentRows=departments.map(department=>`<div class="admin-category-item"><div><b>${esc(department.name)}</b><small>${active().filter(article=>article.department===department.name).length} departmental guides · ${department.progress}% journey</small></div><button class="text-action" data-admin-department="${esc(department.name)}">Manage →</button></div>`).join('');
  return `<div class="page-title"><div class="eyebrow">ENS IT · CONTENT MANAGEMENT</div><h1>Administration</h1></div><p class="page-intro">Keep technical procedures, learning journeys, department spaces and resources accurate, current, and easy to find.</p><div class="admin-shortcuts"><button class="admin-shortcut" data-action="new-article"><span class="shortcut-symbol">＋</span><b>Create a guide</b><small>Add steps, department access, search keywords, and an optional video.</small><span class="arrow">→</span></button><button class="admin-shortcut" data-action="admin-departments"><span class="shortcut-symbol">◫</span><b>Manage departments</b><small>Edit department focus, pages, progress, responsibilities and learning resources.</small><span class="arrow">→</span></button><button class="admin-shortcut" data-action="new-category"><span class="shortcut-symbol">▤</span><b>Add a category</b><small>Create a category on its own, without publishing a guide.</small><span class="arrow">→</span></button><button class="admin-shortcut" data-page="Queue"><span class="shortcut-symbol">✓</span><b>Guide review</b><small>Approve or deny guide suggestions from employees.</small><span class="arrow">→</span></button><button class="admin-shortcut" data-page="Analytics"><span class="shortcut-symbol">↗</span><b>View analytics</b><small>Review guide usage and detailed feedback.</small><span class="arrow">→</span></button></div><section class="admin-panel admin-category-panel"><div class="panel-heading"><div><div class="eyebrow">DEPARTMENT SPACES</div><h2>Learning and knowledge content</h2></div></div><div class="admin-category-list">${departmentRows}</div></section><section class="admin-panel admin-category-panel"><div class="panel-heading"><div><div class="eyebrow">KNOWLEDGE ORGANISATION</div><h2>Manage categories</h2></div><button class="btn" data-action="new-category">＋ Add category</button></div><div class="admin-category-list">${categoryRows}</div><p class="demo-disclaimer">Categories and departmental guides are saved ${LOCAL_DEMO_MODE?'in this browser':'in PostgreSQL'}.</p></section><section class="admin-panel"><div class="panel-heading"><div><div class="eyebrow">GUIDE LIBRARY</div><h2>Manage guides</h2></div><button class="btn" data-action="new-article">＋ New guide</button></div><div class="admin-library">${rows}</div><p class="demo-disclaimer">Administrators can edit or archive every guide and assign it to a department.</p></section>`;
}
function loginView(){
  const demoAccounts=LOCAL_DEMO_MODE?'<div class="login-demo-accounts"><b>Demo sign-ins</b><span>admin — Administrator</span><span>user1 — Infrastructure</span><span>user2 — Assets</span><span>user3 — IT Service Delivery</span><span>user4 — Applications</span></div>':'';
  return `<section class="login-screen"><div class="login-brand"><div class="login-slides" aria-hidden="true">${Array.from({length:5},()=>'<div class="login-slide"></div>').join('')}</div><div class="login-top"><img src="/images/ens-logo.svg" alt="ENS"><span>SIGN IN</span></div><div class="login-center"><div class="ens-word"><span class="ens-highlight">ENS</span>ight</div><div class="login-product-name">Learning Academy &amp; Knowledge Hub</div><div class="yellow-rule"></div><div class="tagline">LEARN. UNDERSTAND. GROW.</div><p>Department learning paths, practical guides, approved procedures and a personal workspace — all in one place.</p></div><div class="login-foot"><span>ENSIGHT · ENS LEARNING PLATFORM</span><span>© 2026 ENS</span></div></div><div class="login-yellow"><section class="login-card"><div class="welcome-label">— &nbsp; ${LOCAL_DEMO_MODE?'LOCAL DEMO ACCESS':'SECURE ACCOUNT ACCESS'}</div><h1>Sign in to ENSight</h1><p>${LOCAL_DEMO_MODE?'Enter admin or a department user ID. Passwords are not checked in this local demo.':'Enter your ENSight username and password to continue.'}</p><form class="login-form" id="login-form"><label>Username<input name="username" required minlength="3" maxlength="64" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${LOCAL_DEMO_MODE?'admin or user1-user4':'Your username'}"></label>${LOCAL_DEMO_MODE?'':'<label>Password<div class="password-field"><input name="password" type="password" required minlength="12" maxlength="256" autocomplete="current-password" placeholder="Your password"><button type="button" data-toggle-password aria-label="Show password">Show</button></div></label>'}${demoAccounts}<div class="login-error" role="alert" hidden></div><button class="microsoft-btn" type="submit">${LOCAL_DEMO_MODE?'Open demo':'Sign in securely'} <span aria-hidden="true">→</span></button><div class="login-security"><span>${LOCAL_DEMO_MODE?'Local browser demo; no authentication':'Protected account session'}</span><span>${LOCAL_DEMO_MODE?'Use admin for administration':'Contact your ENS administrator for access'}</span></div></form></section></div></section>`
}
function updateQueueUnreadCount(){
  const badge=document.querySelector('#queue-unread-count');
  if(!badge)return;
  const count=requests.filter(request=>request.type==='knowledge-suggestion'&&request.unread===true&&!['Approved','Denied'].includes(request.status)).length;
  badge.querySelector('.nav-count-value').textContent=String(count);
  badge.hidden=count===0;
  badge.setAttribute('aria-label',`${count} unread guide ${count===1?'suggestion':'suggestions'}`);
  badge.closest('.nav')?.setAttribute('aria-label',count?`Guide review, ${count} unread guide ${count===1?'suggestion':'suggestions'}`:'Guide review');
}
let renderedViewKey='';
function render(){
  if(!role){
    renderedViewKey='login';
    document.body.classList.add('login-mode');
    document.body.classList.remove('app-mode');
    document.querySelector('.sidebar').style.display='none';
    document.querySelector('.topbar').style.display='none';
    document.querySelector('footer').style.display='none';
    const app=document.querySelector('#app');
    app.classList.remove('login-arrival');
    app.innerHTML=loginView();
    return
  }
  document.body.classList.remove('login-mode');
  document.body.classList.add('app-mode');
  document.body.dataset.department=activeDepartment.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  applyCompactGuidesPreference();
  document.querySelector('.sidebar').style.display='';
  document.querySelector('.topbar').style.display='';
  document.querySelector('footer').style.display='';
  document.querySelectorAll('[data-page=Admin],[data-page=Queue],[data-page=Analytics]').forEach(n=>n.style.display=role==='admin'?'':'none');
  if(role!=='admin'&&['Admin','Queue','Analytics'].includes(page))page='Home';
  updateQueueUnreadCount();
  const viewKey=`${role}:${document.body.dataset.department}:${current?`article:${current.id}`:page}`;
  const showLoginArrival=!renderedViewKey||renderedViewKey==='login';
  const showViewTransition=Boolean(renderedViewKey)&&renderedViewKey!=='login'&&renderedViewKey!==viewKey;
  renderedViewKey=viewKey;
  const identity=document.querySelector('.sidebar-user div');
  if(identity)identity.innerHTML=`<b>${esc(username)}</b><small>${role==='admin'?'Administrator':'Employee'}</small>`;
  const footerAuth=document.querySelector('footer span');
  if(footerAuth)footerAuth.textContent=LOCAL_DEMO_MODE?'Local demo · no account authentication':'Secure username and password sign-in';
  const departmentLabel=document.querySelector('#department-label');
  if(departmentLabel)departmentLabel.textContent=activeDepartment.toUpperCase();
  document.querySelector('#crumb-page').textContent=current?'Knowledge Page':({Home:'Overview',Department:'Department Space',LearningPath:'Learning Paths',Workspace:'My Learning Workspace',Articles:'Knowledge Hub',Categories:'Categories',Assistant:'Reference Assistant',NewRequest:'Suggest a Guide',Requests:'My Requests',Admin:'Administration',Queue:'Guide Review',Analytics:'Analytics',Settings:'Settings'}[page]||'Overview');
  document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===page));
  let views={Home:home,Department:departmentPage,LearningPath:learningPathPage,Workspace:workspacePage,Articles:articleList,Categories:categoriesPage,Assistant:assistant,NewRequest:requestFormPage,Requests:requestPage,Admin:admin,Queue:queuePage,Analytics:analyticsPage,Settings:settingsPage};
  const app=document.querySelector('#app');
  app.innerHTML=current?detail(current):(views[page]||home)();
  if(LOCAL_DEMO_MODE)app.insertAdjacentHTML('afterbegin','<aside class="local-demo-banner" role="status"><b>LOCAL DEMO</b><span>Changes are saved only in this browser. No database or real account authentication is used.</span></aside>');
  if(page==='Home'&&weeklyDigestDue())app.insertAdjacentHTML('afterbegin',weeklyDigestBanner());
  if(current?.videoId)scheduleVideoPreconnect(String(current.videoId));
  const heroSearch=document.querySelector('.hero-search');
  if(heroSearch)heroSearch.insertAdjacentHTML('beforeend','<div class="search-suggestions" id="hero-search-suggestions" role="listbox"></div>');
  if(page!=='Home'){
    const backBar=document.createElement('div');
    backBar.className='view-backbar';
    backBar.innerHTML=`<button type="button" class="view-back-button" data-action="back" aria-label="Go back"><span aria-hidden="true">←</span><b>Back</b></button><span class="view-back-current">${esc(current?'Knowledge Page':({Department:'Department Space',LearningPath:'Learning Paths',Workspace:'My Learning Workspace',Articles:'Knowledge Hub',Categories:'Categories',Assistant:'Reference Assistant',NewRequest:'Suggest a Guide',Requests:'My Requests',Admin:'Administration',Queue:'Guide Review',Analytics:'Analytics',Settings:'Settings'}[page]||'Page'))}</span><button type="button" class="view-overview-button" data-page="Home">Back to overview <span aria-hidden="true">→</span></button>`;
    app.prepend(backBar);
  }
  if(showLoginArrival){
    app.classList.add('login-arrival');
  }else if(showViewTransition){
    const main=document.querySelector('.main'),pageTop=main.getBoundingClientRect().top+window.scrollY;
    if(window.matchMedia('(max-width:680px)').matches)window.scrollTo(0,0);
    else if(motionLevel===2)window.scrollTo({top:pageTop,behavior:'smooth'});else window.scrollTo(0,pageTop);
    app.classList.remove('login-arrival');
    void app.offsetWidth;
    Array.from(app.children).forEach((section,index)=>{
      section.classList.add('view-enter');
      section.style.setProperty('--view-delay',`${Math.min(index*90,450)}ms`);
    });
  }
  document.querySelector('#profile-menu')?.remove()
}
function toast(msg){let el=document.createElement('div');el.className='toast';el.textContent=msg;document.body.append(el);setTimeout(()=>{el.classList.add('toast-exit');setTimeout(()=>el.remove(),320)},2080)}
function openModal(type,a){
  editing=type==='article'?(a||null):null;
  let body;
  if(type==='department')body=`<div class="modal-head"><h2>Choose your department</h2><button class="close" data-close>×</button></div><p class="page-intro">ENSight personalises recommended learning and department pages for the space you select.</p><div class="department-switcher">${departments.map(department=>`<button class="department-choice ${department.name===activeDepartment?'selected':''}" data-select-department="${esc(department.name)}"><span>${department.icon}</span><div><b>${esc(department.name)}</b><small>${esc(department.focus)}</small></div>${department.name===activeDepartment?'✓':''}</button>`).join('')}</div>`;
  else if(type==='department-admin'){
    const department=departments.find(item=>item.name===String(a||activeDepartment))||departments[0];
    body=`<div class="modal-head"><h2>Manage department</h2><button class="close" data-close>×</button></div><form class="form" id="department-admin-form"><label>Department<select name="department">${departments.map(item=>`<option ${item.name===department.name?'selected':''}>${esc(item.name)}</option>`).join('')}</select></label><div class="row"><label>Icon / symbol<input name="icon" maxlength="4" value="${esc(department.icon)}"></label><label>Journey progress (%)<input name="progress" type="number" min="0" max="100" value="${department.progress}"></label></div><label>Department focus<input name="focus" required value="${esc(department.focus)}"></label><label>Department overview<textarea name="overview" required rows="3">${esc(department.overview)}</textarea></label><label>Core responsibilities — one per line<textarea name="responsibilities" required rows="5">${esc((department.responsibilities||[]).join('\n'))}</textarea></label><label>Tools and environment — one per line<textarea name="environment" required rows="5">${esc((department.environment||[]).join('\n'))}</textarea></label><label>Knowledge pages — one per line<textarea name="pages" required rows="5">${esc((department.pages||[]).join('\n'))}</textarea></label><label>Learning resources — title | type | duration | stage<textarea name="resources" required rows="6" placeholder="Asset lifecycle | Guide | 18 min | Welcome">${esc((department.resources||[]).map(resource=>`${resource.title} | ${resource.type} | ${resource.duration} | ${resource.stage}`).join('\n'))}</textarea></label><button class="btn">Save department content</button></form>`;
  }
  else if(type==='personal-guide'){
    const personal=a||null;
    const availableDepartments=LOCAL_DEMO_MODE&&role==='employee'?departments.filter(department=>department.name===activeDepartment):departments;
    body=`<div class="modal-head"><h2>${personal?'Edit':'Create'} personal guide</h2><button class="close" data-close>×</button></div><p class="page-intro">This guide stays private to you until you submit it for departmental review.</p><form class="form" id="personal-guide-form"><label>Guide title<input name="title" required value="${esc(personal?.title||'')}" placeholder="e.g. Prepare a laptop for a new employee"></label><div class="row"><label>Department<select name="department">${availableDepartments.map(department=>`<option ${department.name===activeDepartment?'selected':''}>${esc(department.name)}</option>`).join('')}</select></label><label>Folder<input name="folder" value="${esc(personal?.folder||'')}" placeholder="e.g. Device handovers"></label></div><label>Steps — one per line<textarea name="steps" required rows="7" placeholder="Check the asset inventory&#10;Confirm the device allocation&#10;Inspect and prepare the laptop&#10;Complete the handover">${esc(personal?Array.from({length:personal.steps||0},(_,index)=>`Step ${index+1}`).join('\n'):'')}</textarea></label><div class="personal-privacy"><span>Private draft</span><small>Visible only to you until submitted for review.</small></div><button class="btn">${personal?'Save draft':'Create draft'}</button></form>`;
  }
  else if(type==='notifications')body=`<div class="modal-head"><h2>Notifications</h2><button class="close" data-close>×</button></div><div class="notification-card"><span class="eyebrow">ENS IT · DEMO</span><b>Security reminder</b><p>Never share a password or one-time MFA code with anyone.</p></div>${load('ens_preferences',{digest:true,compact:false}).digest?weeklyDigestNotification():'<div class="notification-card"><span class="eyebrow">WEEKLY KNOWLEDGE DIGEST</span><b>Digest paused</b><p>Turn on the weekly knowledge digest in Settings to see guide updates here.</p></div>'}`;
  else if(type==='signin')body=`<div class="modal-head"><h2>Sign in required</h2><button class="close" data-close>×</button></div><p>Enter your username and password on the sign-in screen.</p>`;
  else if(type==='request')body=`<div class="modal-head"><h2>Let’s get you sorted.</h2><button class="close" data-close>×</button></div><p class="eyebrow">This demo won’t send or save your message.</p><form class="form" id="support-request-form"><label>Your name<input required value="Junior Malinga"></label><div class="row"><label>Category<select name="category">${categoryOptions(categories[0])}<option>Something else</option></select></label><label>Urgency<select><option>Normal</option><option>High — blocking my work</option><option>Urgent — security risk</option></select></label></div><label>What’s happening?<textarea required rows="4" placeholder="Describe the issue…"></textarea></label><small class="eyebrow">Do not include passwords, MFA codes, or sensitive information.</small><button class="btn">Submit request</button></form>`;
  else if(type==='category')body=`<div class="modal-head"><h2>Add a category</h2><button class="close" data-close>×</button></div><p class="page-intro">New categories will be available in guide filters and the guide editor.</p><form class="form" id="category-form"><label>Category name<input name="category" required maxlength="40" placeholder="e.g. Collaboration tools"></label><button class="btn">Add category</button></form>`;
  else {
    const videoUrl=a?.videoId?`https://youtu.be/${a.videoId}`:'';
    body=`<div class="modal-head"><h2>${a?'Edit':'Create'} a guide</h2><button class="close" data-close>×</button></div><form class="form" id="article-form"><label>Guide title<input name="title" required value="${esc(a?.title||'')}"></label><div class="row"><label>Department<select name="department">${departments.map(department=>`<option ${department.name=== (a?.department||activeDepartment)?'selected':''}>${esc(department.name)}</option>`).join('')}</select></label><label>Category<select name="category" required>${categoryOptions(a?.category||categories[0])}</select></label></div><div class="row"><label>System / topic<input name="topic" value="${esc(a?.topic||'')}"></label><label>Read time<input name="time" value="${esc(a?.time||'3 min')}" placeholder="3 min"></label></div><label>Summary<input name="summary" required value="${esc(a?.summary||'')}"></label><label>Steps — one per line<textarea name="steps" required rows="6">${esc(a?.steps.join('\n')||'')}</textarea></label><label>Search keywords<input name="keywords" value="${esc(keywordList(a||{}).join(', '))}" placeholder="e.g. login, sign-in, account locked"><small class="form-hint">Separate related terms with commas. These improve guide and assistant searches.</small></label><div class="editor-video-fields"><div class="eyebrow">ADD A VIDEO PREVIEW (OPTIONAL)</div><label>Video link (YouTube URL or video ID)<input name="videoUrl" value="${esc(videoUrl)}" placeholder="Paste a YouTube link or video ID"><small class="form-hint">The saved link creates an inline video preview on this guide. Leave blank for no video.</small></label><div class="row"><label>Video title<input name="videoTitle" value="${esc(a?.videoTitle||'')}"></label><label>Channel / source<input name="videoSource" value="${esc(a?.videoSource||'YouTube')}"></label></div><label>Video duration<input name="videoDuration" value="${esc(a?.videoDuration||'')}" placeholder="1:24"></label></div><button class="btn">${a?'Save changes':'Publish guide'}</button></form>`;
  }
  document.querySelector('#modal-root').innerHTML=`<div class="modal-back"><div class="modal">${body}</div></div>`;
}
function openReviewDeleteConfirmation(request,publishedGuide){
  const removesGuide=Boolean(publishedGuide);
  document.querySelector('#modal-root').innerHTML=`<div class="modal-back"><section class="modal review-confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="review-delete-title" aria-describedby="review-delete-description"><div class="review-confirm-top"><span class="review-confirm-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 4v5m4-5v5"/></svg></span><button class="close" type="button" aria-label="Close dialog" data-close>×</button></div><div class="review-confirm-copy"><span class="eyebrow">GUIDE REVIEW</span><h2 id="review-delete-title">${removesGuide?'Delete this guide?':'Delete this review?'}</h2><p id="review-delete-description"><b>${esc(request.title)}</b> ${removesGuide?'and its published guide will be permanently deleted.':'will be permanently removed from review history.'} This cannot be undone.</p></div><div class="review-confirm-actions"><button class="btn queue-deny" type="button" data-close data-review-delete-cancel>Cancel</button><button class="btn queue-delete" type="button" data-review-delete-confirm="${esc(request.id)}" data-published-guide-id="${esc(publishedGuide?.id||'')}">${removesGuide?'Delete review and guide':'Delete review'}</button></div></section></div>`;
  document.querySelector('[data-review-delete-cancel]')?.focus()
}
document.addEventListener('click',async e=>{
  const t=e.target.closest('button,[data-page]');
  if(!t)return;
  if(t.dataset.action==='admin-departments'){if(role!=='admin'){toast('Administrator access is required');return}openModal('department-admin',activeDepartment);return}
  if(t.dataset.adminDepartment){if(role!=='admin'){toast('Administrator access is required');return}openModal('department-admin',t.dataset.adminDepartment);return}
  if(t.dataset.action==='open-resource'){
    const department=departmentData();
    const resource=(department.resources||[]).find(item=>item.id===t.dataset.resourceId);
    toast(resource?`Opened ${resource.title} in this demo`:'Learning resource opened');
    return
  }
  if(t.dataset.action==='department-switcher'){
    if(LOCAL_DEMO_MODE&&role!=='admin'){toast('Your department is assigned to this account');return}
    openModal('department');return
  }
  if(t.dataset.selectDepartment){
    if(LOCAL_DEMO_MODE&&role!=='admin'){toast('Your department is assigned to this account');return}
    activeDepartment=t.dataset.selectDepartment;
    localStorage.setItem('ens_department',JSON.stringify(activeDepartment));
    document.querySelector('#modal-root').innerHTML='';
    render();
    toast(`Switched to ${activeDepartment}`);
    return
  }
  if(t.dataset.action==='personal-guide'){
    const personal=t.dataset.personalId?personalGuides.find(guide=>guide.id===t.dataset.personalId):null;
    openModal('personal-guide',personal);
    return
  }
  if(t.dataset.action==='personal-filter'){
    toast(t.dataset.filter==='Saved'?'Saved guide library selected':t.dataset.filter==='Collections'?'Personal collections selected':'Showing your private drafts');
    return
  }
  if(t.dataset.action==='open-stage'){
    const stage=Number(t.dataset.stage);
    toast(onboardingStages[stage]?.name?`${onboardingStages[stage].name} opened for ${activeDepartment}`:'Learning stage opened');
    return
  }
  if(t.dataset.action==='continue-learning'){
    toast(`Continuing practical training for ${activeDepartment}`);
    return
  }
  if(t.dataset.action==='back'){navigateBack();return}
  if(t.dataset.action==='retry-database'){initializeDatabase();return}
  if(t.hasAttribute('data-toggle-password')){
    const input=t.closest('.password-field')?.querySelector('input');
    if(input){input.type=input.type==='password'?'text':'password';t.textContent=input.type==='password'?'Show':'Hide';t.setAttribute('aria-label',input.type==='password'?'Show password':'Hide password')}
    return
  }
  if(t.dataset.action==='export-analytics'){
    if(role!=='admin'){toast('Administrator demo access only');return}
    downloadAnalyticsReport();return
  }
  if(t.dataset.action==='signin'){document.querySelector('#login-form input[name=username]')?.focus();return}
  if(t.dataset.lookup){navigateTo('Articles',{nextQuery:t.dataset.lookup});return}
  if(t.hasAttribute('data-video-preview')){toast('Video preview placeholder — no video is connected yet');return}
  if(t.dataset.action==='logout'){
    if(LOCAL_DEMO_MODE)localStorage.removeItem('ens_local_demo_username');
    else{
      try{await databaseRequest('/api/auth/logout',{method:'POST'})}
      catch(error){toast(`Could not sign out securely: ${error.message}`);return}
    }
    role=null;username='';if(!LOCAL_DEMO_MODE)accountUsers=[];navigationHistory=[];current=null;page='Home';render();return
  }
  if(t.dataset.review){
    if(role!=='admin'){toast('Administrator demo access only');return}
    const request=requests.find(item=>String(item.id)===t.dataset.id&&item.type==='knowledge-suggestion');
    if(!request){toast('Guide suggestion not found');return}
    const isReviewed=['Approved','Denied'].includes(request.status),action=t.dataset.review;
    if(action==='delete'){
      if(!isReviewed){toast('Only reviewed guide suggestions can be deleted');return}
      const matchingGuides=publishedGuidesForSuggestion(request);
      if(request.status==='Approved'&&matchingGuides.length!==1){toast('Cannot safely identify the published guide. Archive this review instead.');return}
      openReviewDeleteConfirmation(request,matchingGuides[0]);return
    }
    if(action==='archive'){
      if(!isReviewed){toast('Only reviewed guide suggestions can be archived');return}
      const matchingGuides=publishedGuidesForSuggestion(request);
      const previousArticles=articles,previousRequests=requests,publishedGuide=matchingGuides.length===1?matchingGuides[0]:null;
      if(request.status==='Approved'&&publishedGuide)articles=articles.map(article=>String(article.id)===String(publishedGuide.id)?{...article,archived:true,updated:'Just now'}:article);
      requests=requests.map(item=>String(item.id)===String(request.id)?{...item,archived:true,unread:false,updated:'Just now'}:item);
      if(!await persistDatabaseChanges(()=>{articles=previousArticles;requests=previousRequests})){render();return}
      render();toast(request.status==='Approved'&&publishedGuide?'Guide unpublished and archived':'Review entry archived');return
    }
    if(action==='revive'){
      if(!isReviewed){toast('Only reviewed guide suggestions can be revived');return}
      const matchingGuides=publishedGuidesForSuggestion(request);
      if(request.status==='Approved'&&matchingGuides.length>1){toast('Cannot safely identify the published guide to revive');return}
      const previousArticles=articles,previousRequests=requests,previousCategories=categories;
      let publishedGuideId='';
      if(request.status==='Approved'&&matchingGuides.length===1){
        const publishedGuide=matchingGuides[0];
        articles=articles.map(article=>String(article.id)===String(publishedGuide.id)?{...article,archived:false,updated:'Just now'}:article);
        publishedGuideId=String(publishedGuide.id);
      }else{
        const article=guideFromSuggestion(request,nextGuideId());
        if(!article){toast('This suggestion needs a title, category, summary, and at least one step before it can be published');return}
        articles=[article,...articles];publishedGuideId=String(article.id);
        if(!categories.includes(article.category))categories=[...categories,article.category];
      }
      requests=requests.map(item=>String(item.id)===String(request.id)?{...item,status:'Approved',archived:false,unread:false,publishedGuideId,updated:'Just now'}:item);
      if(!await persistDatabaseChanges(()=>{articles=previousArticles;requests=previousRequests;categories=previousCategories})){render();return}
      render();toast('Guide revived and published');return
    }
    if(isReviewed){toast('This guide suggestion has already been reviewed');return}
    const decision=action==='approve'?'Approved':action==='deny'?'Denied':null;
    if(!decision){toast('Choose whether to approve or deny this guide');return}
    const previousArticles=articles,previousRequests=requests,previousCategories=categories;
    let publishedGuideId='';
    if(decision==='Approved'){
      const article=guideFromSuggestion(request,nextGuideId());
      if(!article){toast('This suggestion needs a title, category, summary, and at least one step before it can be published');return}
      articles=[article,...articles];publishedGuideId=String(article.id);
      if(!categories.includes(article.category))categories=[...categories,article.category];
    }
    requests=requests.map(item=>String(item.id)===String(request.id)?{...item,status:decision,unread:false,publishedGuideId,archived:false,updated:'Just now'}:item);
    if(!await persistDatabaseChanges(()=>{articles=previousArticles;requests=previousRequests;categories=previousCategories})){render();return}
    render();toast(decision==='Approved'?'Guide approved and published':'Guide suggestion denied');return
  }
  if(t.dataset.reviewDeleteConfirm){
    if(role!=='admin'){toast('Administrator demo access only');return}
    const request=requests.find(item=>String(item.id)===t.dataset.reviewDeleteConfirm&&item.type==='knowledge-suggestion');
    if(!request||!['Approved','Denied'].includes(request.status)){toast('This reviewed guide was not found');return}
    const publishedGuideId=t.dataset.publishedGuideId||'';
    const matchingGuides=publishedGuidesForSuggestion(request);
    if(request.status==='Approved'&&(matchingGuides.length!==1||String(matchingGuides[0].id)!==publishedGuideId)){toast('The published guide link changed; reload the review queue');return}
    if(LOCAL_DEMO_MODE){
      requests=requests.filter(item=>String(item.id)!==String(request.id));
      if(publishedGuideId)articles=articles.filter(article=>String(article.id)!==publishedGuideId);
      saveLocalDemoState();document.querySelector('#modal-root').innerHTML='';render();toast(publishedGuideId?'Review and published guide deleted':'Reviewed suggestion deleted');return
    }
      try{
        const state=await databaseRequest('/api/review-delete',{method:'POST',body:{id:String(request.id),publishedGuideId}});
        document.querySelector('#modal-root').innerHTML='';applyDatabaseState(state);render();toast(publishedGuideId?'Review and published guide deleted':'Reviewed suggestion deleted');
      }catch(error){reportDatabaseError(error)}
      return
  }
  if(t.dataset.page){
    if(['Admin','Queue','Analytics'].includes(t.dataset.page)&&role!=='admin'){toast('Administrator demo access only');return}
    if(t.dataset.page==='Queue'&&requests.some(request=>request.type==='knowledge-suggestion'&&request.unread===true)){
      const previous=requests;
      t.disabled=true;
      requests=requests.map(request=>request.type==='knowledge-suggestion'&&request.unread?{...request,unread:false}:request);
      if(!await persistDatabaseChanges(()=>{requests=previous})){t.disabled=false;return}
      t.disabled=false;
    }
    navigateTo(t.dataset.page);return
  }
  if(t.dataset.category){navigateTo('Articles',{nextFilter:t.dataset.category});return}
  if(t.dataset.digestOpen){document.querySelector('#modal-root').innerHTML='';t.dataset.open=t.dataset.digestOpen}
  if(t.dataset.open){
    navigationHistory.push(routeState());current=active().find(a=>String(a.id)===t.dataset.open);
    if(current){try{await recordGuideOpen(current.id)}catch(error){reportDatabaseError(error)}stepsDone=new Set()}
    render();return
  }
  if(t.dataset.step!==undefined){let n=Number(t.dataset.step);stepsDone.has(n)?stepsDone.delete(n):stepsDone.add(n);render();return}
  if(t.dataset.query){navigateTo('Articles',{nextQuery:t.dataset.query});return}
  if(t.dataset.ask){ask(t.dataset.ask);return}
  if(t.dataset.action==='request'){navigateTo('NewRequest');return}
  if(t.dataset.action==='new-category'){if(role!=='admin'){toast('Administrator demo access only');return}openModal('category');return}
  if(t.dataset.action==='new-article'){if(role!=='admin'){toast('Administrator demo access only');return}openModal('article');return}
  if(t.dataset.action==='search'){navigateTo('Articles',{nextQuery:document.querySelector('#hero-search')?.value||''});return}
  if(t.dataset.action==='weekly-digest'||t.dataset.action==='notifications'){openModal('notifications');render();return}
  if(t.dataset.action==='profile'){
    let menu=document.querySelector('#profile-menu');if(menu){menu.remove();return}
    let el=document.createElement('div');el.id='profile-menu';el.className='profile-menu';el.innerHTML=`<b>${role==='admin'?'Administrator':'Employee'}</b><span>${esc(username)}</span><button data-page="Settings">Account settings</button><button data-action="logout">Sign out</button>`;t.parentElement.append(el);return
  }
  if(t.dataset.feedback){
    const id=String(t.dataset.id),previous=feedback[id];feedback[id]=t.dataset.feedback;
    if(!await persistDatabaseChanges(()=>{if(previous===undefined)delete feedback[id];else feedback[id]=previous}))return;
    t.closest('.article-feedback').innerHTML='<b>Thank you for your feedback.</b><span>Your response helps improve the demo knowledge base.</span>';return
  }
  if(t.dataset.edit){if(role!=='admin'){toast('Administrator demo access only');return}openModal('article',articles.find(a=>String(a.id)===t.dataset.edit));return}
  if(t.dataset.archive){
    if(role!=='admin'){toast('Administrator demo access only');return}
    let a=articles.find(x=>String(x.id)===t.dataset.archive);if(!a){toast('Guide not found');return}
    a.archived=!a.archived;
    if(!await persistDatabaseChanges(()=>{a.archived=!a.archived})){render();return}
    render();toast(a.archived?'Guide archived':'Guide restored');return
  }
  if(t.hasAttribute('data-close'))document.querySelector('#modal-root').innerHTML='';
});
document.addEventListener('input',e=>{
  const searchId=e.target.id;
  if(!['global-search','hero-search','library-search'].includes(searchId))return;
  const value=e.target.value;
  if(searchId==='global-search'){refreshSearchSuggestions();return}
  query=value;render();
  const field=document.querySelector(`#${searchId}`);
  if(field){field.focus();field.setSelectionRange(query.length,query.length)}
  refreshSearchSuggestions()
});
document.addEventListener('focusin',e=>{if(['global-search','hero-search','library-search'].includes(e.target.id))refreshSearchSuggestions()});
document.addEventListener('change',async e=>{
  if(e.target.dataset.pref){
    const preference=e.target.dataset.pref,prefs=load('ens_preferences',{digest:true,compact:false});
    prefs[preference]=e.target.checked;localStorage.setItem('ens_preferences',JSON.stringify(prefs));
    if(preference==='compact')applyCompactGuidesPreference();
    if(preference==='digest'){
      const state=readWeeklyDigestState(),now=Date.now();
      state.lastViewedAt=new Date(now).toISOString();state.nextDigestAt=e.target.checked?new Date(now).toISOString():null;
      localStorage.setItem(weeklyDigestKey,JSON.stringify(state))
    }
    toast('Preference saved for this demo')
  }
});
document.addEventListener('submit',async e=>{
  if(e.target.id==='department-admin-form'){
    e.preventDefault();
    if(role!=='admin'){toast('Administrator access is required');return}
    const form=new FormData(e.target);
    const name=String(form.get('department')||'');
    const splitLines=value=>String(value||'').split('\n').map(item=>item.trim()).filter(Boolean);
    const resources=splitLines(form.get('resources')).map((line,index)=>{
      const [title='',type='Guide',duration='10 min',stage='Welcome']=line.split('|').map(item=>item.trim());
      const department=departments.find(item=>item.name===name);
      return {id:`${department?.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')||'department'}-${index+1}`,title:type?title||`Learning resource ${index+1}`:`Learning resource ${index+1}`,type:type||'Guide',duration:duration||'10 min',stage:stage||'Welcome'};
    });
    const previousDepartments=departments;
    departments=departments.map(department=>department.name===name?{
      ...department,
      icon:String(form.get('icon')||department.icon).trim(),
      progress:Math.max(0,Math.min(100,Number(form.get('progress')||department.progress))),
      focus:String(form.get('focus')||department.focus).trim(),
      overview:String(form.get('overview')||department.overview).trim(),
      responsibilities:splitLines(form.get('responsibilities')),
      environment:splitLines(form.get('environment')),
      pages:splitLines(form.get('pages')),
      resources,
    }:department);
    localStorage.setItem('ens_department_config',JSON.stringify(departments));
    if(!await persistDatabaseChanges(()=>{departments=previousDepartments})){render();return}
    document.querySelector('#modal-root').innerHTML='';
    render();
    toast(`${name} department content updated`);
    return
  }
  if(e.target.id==='personal-guide-form'){
    e.preventDefault();
    const form=new FormData(e.target);
    const title=String(form.get('title')||'').trim();
    if(!title){toast('Enter a guide title');return}
    const steps=String(form.get('steps')||'').split('\n').map(step=>step.trim()).filter(Boolean).length;
    const existing=document.querySelector('[data-personal-id]');
    const guide={id:`personal-${Date.now()}`,title,status:'Draft',department:String(form.get('department')||activeDepartment),updated:'Just now',steps,folder:String(form.get('folder')||'Unsorted')};
    personalGuides=[guide,...personalGuides];
    localStorage.setItem('ens_personal_guides',JSON.stringify(personalGuides));
    document.querySelector('#modal-root').innerHTML='';
    render();
    toast('Personal guide draft created');
    return
  }
  if(e.target.id==='login-form'){
    e.preventDefault();
    const form=e.target,submit=form.querySelector('button[type=submit]'),errorBox=form.querySelector('.login-error'),data=new FormData(form);
    submit.disabled=true;submit.textContent=LOCAL_DEMO_MODE?'Opening demo…':'Verifying account…';errorBox.hidden=true;
    try{
      if(LOCAL_DEMO_MODE){
        const requestedUsername=String(data.get('username')||'').trim();
        const demoUser=LOCAL_DEMO_ACCOUNTS.find(user=>user.username===requestedUsername.toLocaleLowerCase());
        if(!demoUser)throw new Error('Choose admin, user1, user2, user3, or user4.');
        setAuthenticatedUser(demoUser);
        page=role==='admin'?'Admin':'Home';render();toast(`Opened local demo as ${username}`);form.reset();return
      }
      const authentication=await databaseRequest('/api/auth/login',{method:'POST',body:{username:String(data.get('username')||''),password:String(data.get('password')||'')}});
      setAuthenticatedUser(authentication.user);
      page=role==='admin'?'Admin':'Home';
      if(await initializeDatabase()){toast(`Signed in as ${username}`);form.reset()}
    }catch(error){errorBox.hidden=false;errorBox.textContent=error.message}
    finally{if(submit.isConnected){submit.disabled=false;submit.innerHTML=`${LOCAL_DEMO_MODE?'Open demo':'Sign in securely'} <span aria-hidden="true">→</span>`}}
    return
  }
  if(e.target.id==='account-form'){
    e.preventDefault();
    if(role!=='admin'){toast('Administrator access is required');return}
    const form=e.target,submit=form.querySelector('button[type=submit]'),data=new FormData(form);
    submit.disabled=true;
    try{
      if(LOCAL_DEMO_MODE){
        const requestedUsername=String(data.get('username')||'').trim(),requestedRole=String(data.get('role')||'');
        if(accountUsers.some(user=>user.username.toLocaleLowerCase()===requestedUsername.toLocaleLowerCase()))throw new Error('An account with that username already exists');
        if(!requestedUsername||!['admin','employee'].includes(requestedRole))throw new Error('Enter a username and choose a valid role');
        accountUsers=[...accountUsers,{username:requestedUsername,role:requestedRole}];
        localStorage.setItem('ens_local_demo_users',JSON.stringify(accountUsers));
        form.reset();render();toast('Local demo account created (passwords are not stored or verified)')
        return
      }
      await databaseRequest('/api/users',{method:'POST',body:{username:String(data.get('username')||''),password:String(data.get('password')||''),role:String(data.get('role')||'')}});
      accountUsers=(await databaseRequest('/api/users')).users;form.reset();render();toast('Account created successfully')
    }catch(error){toast(`Could not create account: ${error.message}`)}
    finally{if(submit.isConnected)submit.disabled=false}
    return
  }
  if(e.target.id==='ask-form'){e.preventDefault();let text=document.querySelector('#ask-input').value.trim();if(text)ask(text)}
  if(e.target.id==='support-request-form'){e.preventDefault();toast('This demo does not submit or save support requests')}
  if(e.target.id==='request-form'){
    e.preventDefault();
    const f=new FormData(e.target),id=`ENS-GUIDE-${Date.now().toString().slice(-5)}`,title=String(f.get('title')||'').trim(),steps=String(f.get('steps')||'').split('\n').map(x=>x.trim()).filter(Boolean),videoId=parseYouTubeId(f.get('videoUrl'));
    if(videoId===null){toast('Enter a valid YouTube URL or 11-character video ID');return}
    const previous=requests;
    requests=[{id,type:'knowledge-suggestion',title:title||'Knowledge guide suggestion',category:f.get('category'),description:String(f.get('description')||'').trim(),steps,videoId,videoTitle:videoId?String(f.get('videoTitle')||'').trim()||title:'',videoSource:videoId?String(f.get('videoSource')||'').trim()||'YouTube':'',videoDuration:videoId?String(f.get('videoDuration')||'').trim():'',submittedBy:f.get('name')||'Demo employee',email:f.get('email')||'',status:'Pending review',unread:true,updated:'Just now'},...requests];
    if(!await persistDatabaseChanges(()=>{requests=previous}))return;
    document.querySelector('#modal-root').innerHTML='';navigateTo('Home');toast(`Guide suggestion ${id} submitted for review`);
  }
  if(e.target.id==='guide-feedback-form'){
    e.preventDefault();
    const f=new FormData(e.target),rating=String(f.get('rating')||'');
    if(!['yes','partly','no'].includes(rating)){toast('Choose a feedback rating before submitting');return}
    const id=String(e.target.dataset.id),previous=feedback[id];
    feedback[id]={rating,reason:String(f.get('reason')||''),comment:String(f.get('comment')||'').trim(),submittedAt:new Date().toISOString()};
    if(!await persistDatabaseChanges(()=>{if(previous===undefined)delete feedback[id];else feedback[id]=previous}))return;
    render();        toast(LOCAL_DEMO_MODE?'Feedback saved in this browser':'Feedback saved to PostgreSQL');
  }
  if(e.target.id==='category-form'){
    e.preventDefault();
    if(role!=='admin'){toast('Administrator demo access only');return}
    const category=String(new FormData(e.target).get('category')||'').trim();
    if(!category){toast('Enter a category name');return}
    if(categories.some(existing=>existing.toLocaleLowerCase()===category.toLocaleLowerCase())){toast('That category already exists');return}
    categories.push(category);
    if(!await persistDatabaseChanges(()=>{categories.pop()}))return;
    document.querySelector('#modal-root').innerHTML='';page='Admin';render();toast(`Category “${category}” added`);
  }
  if(e.target.id==='article-form'){
    e.preventDefault();
    if(role!=='admin'){toast('Administrator demo access only');return}
    const f=new FormData(e.target),title=String(f.get('title')||'').trim(),department=String(f.get('department')||activeDepartment),category=String(f.get('category')||''),steps=String(f.get('steps')||'').split('\n').map(s=>s.trim()).filter(Boolean),videoId=parseYouTubeId(f.get('videoUrl'));
    if(!title||!String(f.get('summary')||'').trim()||!steps.length){toast('Add a title, summary, and at least one troubleshooting step');return}
    if(!categories.includes(category)){toast('Choose a valid guide category');return}
    if(videoId===null){toast('Enter a valid YouTube URL or 11-character video ID');return}
    const isEditing=Boolean(editing),previous=articles,data={title,department,category,topic:String(f.get('topic')||'').trim(),summary:String(f.get('summary')||'').trim(),steps,keywords:parseKeywords(f.get('keywords')),videoId,videoTitle:videoId?String(f.get('videoTitle')||'').trim()||title:'',videoSource:videoId?String(f.get('videoSource')||'').trim()||'YouTube':'',videoDuration:videoId?String(f.get('videoDuration')||'').trim():'',time:String(f.get('time')||editing?.time||'3 min').trim(),updated:'Just now',views:editing?.views||0};
    if(isEditing)articles=articles.map(a=>String(a.id)===String(editing.id)?{...a,...data}:a);else articles=[{...data,id:Date.now()},...articles];
    if(!await persistDatabaseChanges(()=>{articles=previous}))return;
    editing=null;document.querySelector('#modal-root').innerHTML='';page='Admin';render();toast(isEditing?'Guide updated':'Guide created');
  }
});
const assistantStopWords=new Set(['a','an','and','are','as','at','be','but','by','can','could','did','do','does','for','from','get','have','help','how','i','in','is','it','me','my','of','on','or','please','should','some','tell','that','the','their','there','this','to','was','we','what','when','where','which','with','would','you','your','not','no','t','s','isn','doesn','wasn','don']);
const assistantWordForms={sync:'sync',syncing:'sync',synced:'sync',synchronise:'sync',synchronised:'sync',synchronising:'sync',synchronize:'sync',synchronized:'sync',synchronizing:'sync',wifi:'wifi',wireless:'wifi',signin:'account',login:'account',logon:'account',printing:'print',printer:'print',printed:'print',installing:'install',installed:'install',installation:'install',disconnecting:'disconnect',disconnected:'disconnect',disconnects:'disconnect'};
function assistantNormalize(value){return String(value||'').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\bwi[\s-]?fi\b/g,'wifi').replace(/\be[\s-]?mail\b/g,'email').replace(/\bsign[\s-]?in\b/g,'signin').replace(/[^a-z0-9]+/g,' ').trim()}
function assistantTokens(value){return assistantNormalize(value).split(/\s+/).filter(term=>term.length>2&&!assistantStopWords.has(term)).map(term=>assistantWordForms[term]||term)}
function assistantQueryTerms(value){
  const normalized=assistantNormalize(value),terms=new Set(assistantTokens(value));
  for(const item of applicationLookups){
    const mentioned=[item.name,...item.aliases].some(alias=>` ${normalized} `.includes(` ${assistantNormalize(alias)} `));
    if(mentioned)for(const term of assistantTokens(`${item.name} ${item.category}`))terms.add(term)
  }
  return [...terms]
}
function assistantTokenMatch(term,fieldTerms){return fieldTerms.some(fieldTerm=>fieldTerm===term||fieldTerm.length>3&&fieldTerm.startsWith(term)||term.length>3&&term.startsWith(fieldTerm))}
function assistantGuideMatches(queryText){
  const query=assistantNormalize(queryText),terms=assistantQueryTerms(queryText);
  if(!terms.length)return [];
  const relatedCategories=new Set(lookupResults(queryText).map(item=>item.category));
  return active().map(article=>{
    const title=assistantTokens(article.title),topic=assistantTokens(article.topic),keywords=assistantTokens(keywordList(article).join(' ')),summary=assistantTokens(article.summary),steps=assistantTokens((article.steps||[]).join(' ')),category=assistantTokens(article.category);
    let score=0,matchCount=0;
    for(const term of terms){
      const points=[[title,5],[topic,4.5],[keywords,4.5],[summary,2.5],[steps,1.5],[category,1]];
      const weight=Math.max(0,...points.filter(([field])=>assistantTokenMatch(term,field)).map(([,value])=>value));
      if(weight){score+=weight;matchCount++}
    }
    const titlePhrase=assistantNormalize(article.title),topicPhrase=assistantNormalize(article.topic);
    const exactTitle=titlePhrase.length>3&&query.includes(titlePhrase);
    const exactTopic=topic.length>0&&topic.every(term=>terms.includes(term));
    if(exactTitle)score+=5;
    if(exactTopic)score+=3;
    if(relatedCategories.has(article.category))score+=0.5;
    return {article,score,matchCount,exactTitle,exactTopic}
  }).filter(result=>result.score>=1.5).sort((a,b)=>b.score-a.score||b.matchCount-a.matchCount||actualUses(b.article)-actualUses(a.article)).slice(0,4)
}
function assistantGuideChoice(article){
  return `<button type="button" class="assistant-guide-match" data-open="${esc(article.id)}"><span class="assistant-guide-meta">${esc(article.category)} · ${esc(article.time)} read</span><b>${esc(article.title)}</b><p>${esc(article.summary)}</p><span class="assistant-guide-link">Open guide →</span></button>`
}
function assistantReply(queryText){
  const matches=assistantGuideMatches(queryText),top=matches[0];
  if(!top||top.score<2)return `<div class="bot-msg assistant-reply"><span class="assistant-reply-label">LET’S NARROW IT DOWN</span><p>I couldn’t find a close match in the published guides yet. Tell me the app or device, what you were trying to do, and the exact message or behavior you see. Leave out passwords, MFA codes, and other sensitive details.</p><div class="assistant-suggestions">${['Outlook is not syncing','Teams camera or microphone issue','Connect to Wi-Fi or VPN','Reset my password'].map(s=>`<button type="button" data-ask="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>`;
  const next=matches[1],uncertain=top.score<5&&top.matchCount<2||Boolean(next&&top.score-next.score<1.5&&top.score<8);
  if(uncertain)return `<div class="bot-msg assistant-reply"><span class="assistant-reply-label">POSSIBLE MATCHES</span><p>I found a few guides that may be related, but I need one more detail before recommending steps. Which of these best describes the issue?</p><div class="assistant-guide-list">${matches.slice(0,3).map(result=>assistantGuideChoice(result.article)).join('')}</div><p class="assistant-follow-up">You can also tell me the app or device and any error message you see.</p></div>`;
  const article=top.article,steps=article.steps||[];
  return `<div class="bot-msg assistant-reply"><div class="assistant-answer-heading"><div><span class="assistant-reply-label">BEST MATCH · ${esc(article.category)}</span><h3>${esc(article.title)}</h3></div><span class="assistant-guide-meta">${esc(article.time)} read</span></div><p class="assistant-answer-summary">${esc(article.summary)}</p><div class="assistant-answer-steps"><b>Try these steps</b><ol>${steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol></div><p class="assistant-follow-up">Try the first step and tell me what happens. If the issue continues, open the full guide for more context or contact the IT Service Desk.</p><button type="button" class="btn assistant-open-guide" data-open="${esc(article.id)}">Open full guide →</button><small class="assistant-source-note">These steps are taken from the published ENSight guide.</small></div>`
}
function ask(text){
  const queryText=String(text||'').trim(),chat=document.querySelector('#chat');
  if(!chat||!queryText)return;
  document.querySelector('#assistant-suggestions')?.remove();
  chat.insertAdjacentHTML('beforeend',`<div class="msg-user">${esc(queryText)}</div>${assistantReply(queryText)}`);
  const input=document.querySelector('#ask-input');if(input)input.value='';
  chat.lastElementChild?.scrollIntoView({block:'nearest',behavior:motionLevel===2?'smooth':'auto'})
}
document.querySelectorAll('[data-page]').forEach(()=>{});
document.addEventListener('keydown',e=>{
  if(e.target.id==='global-search'&&e.key==='Enter'){
    e.preventDefault();
    document.querySelector('#global-search-suggestions').innerHTML='';
    navigateTo('Articles',{nextQuery:e.target.value.trim()});
    return
  }
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.querySelector('#global-search').focus()}
});
initializeDatabase();
