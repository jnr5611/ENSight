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
let savedGuideIds=[];
let managedDepartmentName='',departmentAdminTab='details',resourceObjectUrls=[],learningPageObjectUrls=[],learningPageRenderToken=0,resourceTypeFilter='All',noticePollingTimer=0,notices=[],noticeMessages=[],noticeImageObjectUrls=[],noticeImageRenderToken=0,noticeImagePreviewUrl='';
const stripDepartmentProgress=department=>{
  const {progress,...content}=department;
  return content
};
let departments=[
  {
    name:'Infrastructure',
    icon:'◈',
    focus:'Network infrastructure, servers, connectivity, system monitoring, troubleshooting and escalation procedures',
    overview:'Build and maintain the reliable technical foundations that keep ENS systems, networks and services available.',
    responsibilities:['Manage network access and connectivity','Monitor servers and core systems','Diagnose infrastructure incidents','Follow escalation and change procedures'],
    environment:['ENS network and Wi-Fi','Server and virtualisation platforms','Monitoring and logging tools','Remote administration and service consoles'],
    pages:['Getting Started','Network Fundamentals','Server Management','Troubleshooting','Escalation Procedures'],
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
    learningStages:[
      {id:'it-service-desk-fundamentals',name:'Service Desk fundamentals',detail:'Understand the support role and a consistent employee experience',content:'# The Service Desk role\n\nThe Service Desk is the first point of contact for technology questions and incidents. Own each request until it is resolved or clearly handed to the right team.\n\n## A good support interaction\n\n- Confirm who is affected and how to contact them.\n- Listen, clarify the impact, and agree on the next update.\n- Use approved procedures and explain technical steps in plain language.\n- Record what happened so another technician can continue without starting over.\n\n## Protect accounts and information\n\nVerify identity using the approved process before discussing account-specific details. Never ask for a password or MFA code, and do not bypass access approvals.'},
      {id:'it-ticket-triage',name:'Ticket triage & prioritisation',detail:'Capture impact, urgency, evidence, ownership, and next actions',content:'# Make each ticket actionable\n\nA useful ticket lets another technician understand the issue, its impact, and what should happen next.\n\n## Intake checklist\n\n- Record the affected person, device, service, and best contact method.\n- Capture the exact error, when it began, and whether it is still happening.\n- Ask who else is affected and whether work is blocked or a safe workaround exists.\n- Note checks already completed and their results; do not record passwords or authentication codes.\n\n## Set priority and ownership\n\nApply the organisation’s impact and urgency rules rather than guessing. Route the ticket to the correct queue, name the next owner, and set a realistic update expectation. Reassess priority if the impact changes.'},
      {id:'it-user-and-m365-support',name:'Account, device & Microsoft 365 support',detail:'Work through safe first checks for common employee support requests',content:'# Start with safe, reversible checks\n\nConfirm the user, device, service, and scope before troubleshooting. Check for a known service issue and use the approved runbook for the affected system.\n\n## Common support flow\n\n- For Outlook or OneDrive sync, confirm connectivity, account status, and the exact error before retrying.\n- For Teams audio or video, check the selected device and app permissions, then test again.\n- For access problems, verify identity and follow the approved account recovery process.\n- For a new starter, confirm approved access, device assignment, and required applications.\n\n## Keep the employee informed\n\nExplain what you are checking, avoid promising a resolution time you cannot control, and record the result of each step. Escalate suspected security incidents immediately through the designated process.'},
      {id:'it-jamf-enrolment',name:'Jamf device enrolment',detail:'Prepare and verify a managed Mac using the approved enrolment process',content:'# Before enrolment\n\nConfirm the device is assigned to the right person and that the request has the required approval. Check the serial number and use the current Jamf and device setup procedures.\n\n## Enrol and verify\n\n- Start enrolment through the approved setup flow.\n- Complete the management prompts without bypassing security controls.\n- Confirm the Mac appears in the correct Jamf inventory record.\n- Check that required configuration profiles and applications begin installing.\n- Record any error and escalate with the device serial number and troubleshooting already completed.\n\nDo not remove management profiles or use a personal Apple account to work around an enrolment issue.'},
      {id:'it-escalation-handover',name:'Escalation & handover',detail:'Route complex incidents with a clear, useful technical handover',content:'# Escalate with context\n\nEscalate when an issue is outside your access or expertise, affects multiple people or a critical service, may involve a security incident, or remains unresolved after the approved checks.\n\n## Include in the handover\n\n- Impact, affected users or services, and when the issue started.\n- Relevant device details, exact error messages, and safe evidence.\n- Checks performed and their outcomes; clearly identify what has not been tried.\n- Current owner, urgency, workaround, and the next update expected.\n\nKeep the original ticket linked to the escalation and tell the employee who owns the next step. Do not send credentials, MFA codes, or unnecessary personal information.'}
    ],
    resources:[
      {id:'it-demo-ticket-triage',title:'Ticket ownership and prioritisation',type:'Guide',duration:'12 min',stage:'Ticket triage & prioritisation',description:'A concise guide to collecting the right details, applying impact and urgency rules, and assigning clear ownership.'},
      {id:'it-demo-ticket-checklist-pdf',title:'Service Desk ticket intake checklist',type:'Document',duration:'1 page',stage:'Ticket triage & prioritisation',description:'Printable demo checklist for recording an actionable support request.',externalUrl:'/demo-resources/service-desk-ticket-intake-checklist.pdf'},
      {id:'it-demo-handover-docx',title:'Incident handover template',type:'Document',duration:'Word document',stage:'Escalation & handover',description:'Editable demo template for documenting impact, evidence, troubleshooting, ownership, and the next update.',externalUrl:'/demo-resources/service-desk-handover-template.docx'},
      {id:'it-demo-teams-video',title:'Microsoft Teams audio and video troubleshooting',type:'Video',duration:'1:12',stage:'Account, device & Microsoft 365 support',description:'Short video walkthrough for checking microphone, camera, and speaker settings in Teams.',externalUrl:'https://www.youtube.com/watch?v=j4sNe8yGatc'},
      {id:'it-demo-outlook-video',title:'Outlook sync troubleshooting',type:'Video',duration:'0:48',stage:'Account, device & Microsoft 365 support',description:'Short video walkthrough of common Outlook sync checks.',externalUrl:'https://www.youtube.com/watch?v=3HytKZYEJk0'},
      {id:'it-demo-jamf-guide',title:'Jamf enrolment verification guide',type:'Guide',duration:'8 min',stage:'Jamf device enrolment',description:'Use this checklist to confirm device assignment, enrolment status, profiles, and required applications.'},
      {id:'it-demo-service-health',title:'Microsoft 365 service health reference',type:'Document',duration:'Online reference',stage:'Account, device & Microsoft 365 support',description:'Official Microsoft Learn guidance for checking the health status of Microsoft 365 services.',externalUrl:'https://learn.microsoft.com/en-us/microsoft-365/enterprise/view-service-health?view=o365-worldwide'}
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
    resources:[
      {id:'apps-101',title:'ENS application architecture overview',type:'Guide',duration:'20 min',stage:'The environment'},
      {id:'apps-102',title:'Set up a development workspace',type:'Tutorial',duration:'30 min',stage:'Practical training'},
      {id:'apps-103',title:'Coding standards and pull requests',type:'Guide',duration:'15 min',stage:'Core responsibilities'},
      {id:'apps-104',title:'Safe deployment and rollback exercise',type:'Scenario',duration:'25 min',stage:'Knowledge check'}
    ]
  },
  {
    name:'Training/ Testing department',
    icon:'◉',
    focus:'Training content, learning resources, procedure testing and knowledge checks',
    overview:'A dedicated space for developing, testing and improving training materials and practical learning resources.',
    responsibilities:['Prepare and review training materials','Test guides and procedures for clarity','Coordinate practical learning exercises','Share improvement feedback with content owners'],
    environment:['ENSight Knowledge Hub','Department learning paths','Training guides and exercises','Guide review and feedback tools'],
    pages:['Getting Started','Training Resources','Guide Testing','Content Review'],
    resources:[]
  }
];
const defaultLearningPathStages=[
  {name:'Welcome',detail:'Department overview and team structure',content:''},
  {name:'The environment',detail:'Systems, tools and technologies',content:''},
  {name:'Core responsibilities',detail:'What the team handles every day',content:''},
  {name:'Standard operating procedures',detail:'Step-by-step processes and workflows',content:''},
  {name:'Practical training',detail:'Tutorials and simulated scenarios',content:''},
  {name:'Knowledge check',detail:'Short quiz confirms understanding',content:''},
  {name:'Wrap-up',detail:'Review what you learned and plan next steps',content:''}
];
const normalizeLearningPathStages=stages=>(Array.isArray(stages)?stages:defaultLearningPathStages)
  .filter(stage=>stage&&typeof stage.name==='string'&&stage.name.trim()).map((stage,index)=>{
    const name=stage.name.trim(),slug=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'page';
    return {id:typeof stage.id==='string'&&stage.id.trim()?stage.id.trim():`stage-${slug}-${index+1}`,name,detail:typeof stage.detail==='string'?stage.detail.trim():'',content:typeof stage.content==='string'?stage.content:'',files:Array.isArray(stage.files)?stage.files:[]}
  })
departments=departments.map(department=>({...department,learningStages:normalizeLearningPathStages(department.learningStages)}));
const seededDepartments=departments.map(stripDepartmentProgress);
const defaultDepartments=seededDepartments;
const DEPARTMENT_DEMO_DATA_VERSION=1,DEPARTMENT_CONFIG_VERSION=2;
let deletedDepartmentNames=[];
const departmentConfigState=()=>({departments,deletedDepartmentNames,demoDataVersion:DEPARTMENT_CONFIG_VERSION});
function isUnchangedDefaultLearningPath(stages){
  const starterStages=normalizeLearningPathStages(defaultLearningPathStages);
  const savedStages=normalizeLearningPathStages(stages);
  return savedStages.length===starterStages.length&&savedStages.every((stage,index)=>{
    const starter=starterStages[index];
    return stage.id===starter.id&&stage.name===starter.name&&stage.detail===starter.detail&&!stage.content.trim()
  })
}
function isUnchangedLegacyItResource(resource){
  const legacy={
    'it-101':['Ticket ownership and prioritisation','Guide','12 min','Core responsibilities'],
    'it-102':['First-day employee support checklist','Template','10 min','Standard operating procedures'],
    'it-103':['Troubleshoot a Microsoft 365 incident','Tutorial','20 min','Practical training'],
    'it-104':['Customer-safe escalation scenario','Quiz','8 min','Knowledge check']
  }[resource?.id];
  return Boolean(legacy&&resource.title===legacy[0]&&resource.type===legacy[1]&&resource.duration===legacy[2]&&resource.stage===legacy[3]&&!resource.description&&!resource.externalUrl&&!(Array.isArray(resource.files)&&resource.files.length))
}
function migrateLegacyLearningPageFiles(department){
  const stages=normalizeLearningPathStages(department.learningStages),filesByStage=new Map(stages.map(stage=>[stage.name,[...stage.files]])),migratedResourceIds=new Set();
  for(const resource of department.resources||[]){
    const stage=stages.find(item=>item.name===resource.stage);
    if(!stage||!/^Uploaded for the ".*" learning page\.$/.test(String(resource.description||''))||!Array.isArray(resource.files)||!resource.files.length)continue;
    const stageFiles=filesByStage.get(stage.name);
    for(const file of resource.files){
      if(!stageFiles.some(existing=>String(existing.id)===String(file.id)))stageFiles.push(file)
    }
    migratedResourceIds.add(String(resource.id))
  }
  if(!migratedResourceIds.size)return department;
  return {
    ...department,
    learningStages:stages.map(stage=>({...stage,files:filesByStage.get(stage.name)})),
    resources:(department.resources||[]).filter(resource=>!migratedResourceIds.has(String(resource.id)))
  }
}
function mergeDepartmentConfig(config){
  const shouldSeedServiceDeliveryDemoData=(Number(config?.demoDataVersion)||0)<DEPARTMENT_DEMO_DATA_VERSION;
  const shouldMigrateLearningPageFiles=(Number(config?.demoDataVersion)||0)<DEPARTMENT_CONFIG_VERSION;
  const defaultNames=new Map(seededDepartments.map(department=>[department.name.toLowerCase(),department.name]));
  deletedDepartmentNames=[...new Set((Array.isArray(config?.deletedDepartmentNames)?config.deletedDepartmentNames:[])
    .map(name=>defaultNames.get(String(name).trim().toLowerCase()))
    .filter(Boolean))];
  const savedDepartments=Array.isArray(config)?config:Array.isArray(config?.departments)?config.departments:[];
  const configuredByName=new Map();
  for(const item of savedDepartments){
    if(!item||typeof item.name!=='string'||!item.name.trim())continue;
    const department=stripDepartmentProgress(item),name=department.name.trim();
    configuredByName.set(name.toLowerCase(),{...department,learningStages:normalizeLearningPathStages(department.learningStages),name});
  }
  const deletedNames=new Set(deletedDepartmentNames.map(name=>name.toLowerCase()));
  const mergedDepartments=[
    ...seededDepartments.filter(department=>!deletedNames.has(department.name.toLowerCase())).map(department=>{
      const configured=configuredByName.get(department.name.toLowerCase());
      if(!configured)return department;
      if(shouldSeedServiceDeliveryDemoData&&department.name==='IT Service Delivery'){
        const resources=Array.isArray(configured.resources)?configured.resources:[];
        const migratedResources=resources.filter(resource=>!isUnchangedLegacyItResource(resource));
        const resourceIds=new Set(migratedResources.map(resource=>String(resource.id)));
        for(const resource of department.resources||[]){
          if(!resourceIds.has(String(resource.id)))migratedResources.push(resource)
        }
        return {
          ...department,...configured,
          learningStages:isUnchangedDefaultLearningPath(configured.learningStages)?normalizeLearningPathStages(department.learningStages):normalizeLearningPathStages(configured.learningStages),
          resources:migratedResources,
          name:department.name
        }
      }
      return {...department,...configured,learningStages:normalizeLearningPathStages(configured.learningStages),name:department.name};
    }),
    ...[...configuredByName.entries()].filter(([name])=>!defaultNames.has(name)&&!deletedNames.has(name)).map(([,department])=>({...department,learningStages:normalizeLearningPathStages(department.learningStages)}))
  ];
  return shouldMigrateLearningPageFiles?mergedDepartments.map(migrateLegacyLearningPageFiles):mergedDepartments
}
const departmentIconChoices=[
  {symbol:'◈',label:'Network'},
  {symbol:'▣',label:'Assets'},
  {symbol:'✳',label:'Service delivery'},
  {symbol:'⌘',label:'Applications'},
  {symbol:'◉',label:'Monitoring'},
  {symbol:'◆',label:'Team'},
  {symbol:'⚙',label:'Settings'},
  {symbol:'▤',label:'Knowledge'},
  {symbol:'◫',label:'Tools'},
  {symbol:'⊕',label:'Support'},
  {symbol:'✓',label:'Operations'},
  {symbol:'⌂',label:'Workplace'}
];
function departmentIconOptions(currentIcon){
  const icon=String(currentIcon||departmentIconChoices[0].symbol);
  const choices=departmentIconChoices.some(choice=>choice.symbol===icon)
    ?departmentIconChoices
    :[{symbol:icon,label:'Current symbol'},...departmentIconChoices];
  return choices.map(choice=>`<option value="${esc(choice.symbol)}" ${choice.symbol===icon?'selected':''}>${esc(choice.symbol)} ${esc(choice.label)}</option>`).join('');
}
const departmentResourceTypes=['Guide','Document','Tutorial','Video','Image','Template','Scenario','Quiz'];
const resourceFileAccept='.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.png,.jpg,.jpeg,.webp,.gif,.mp4,.webm,.mov';
const resourceFileMaxBytes=50*1024*1024,resourceTotalMaxBytes=100*1024*1024,resourceMaxFiles=15;
const noticeImageMaxBytes=5*1024*1024,noticeImageTypes=new Set(['image/png','image/jpeg','image/webp','image/gif']);
const resourceFileMimeTypes={
  pdf:'application/pdf',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls:'application/vnd.ms-excel',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt:'application/vnd.ms-powerpoint',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',
  mp4:'video/mp4',webm:'video/webm',mov:'video/quicktime'
};
const savedDepartmentConfig=load('ens_department_config',null);
if(Array.isArray(savedDepartmentConfig))departments=mergeDepartmentConfig(savedDepartmentConfig);
let activeDepartment=load('ens_department','IT Service Delivery');
function ensureActiveDepartment(){
  if(!departments.some(department=>department.name===activeDepartment))activeDepartment=departments.find(department=>department.name==='IT Service Delivery')?.name||departments[0]?.name||'';
}
ensureActiveDepartment();
managedDepartmentName=activeDepartment;
let personalGuides=load('ens_personal_guides',[
  {id:'personal-1',title:'Preparing a laptop for a new employee',status:'Draft',department:'Assets',updated:'Today',steps:4,folder:'Device handovers'},
  {id:'personal-2',title:'Troubleshooting a dropped VPN connection',status:'Draft',department:'IT Service Delivery',updated:'Yesterday',steps:6,folder:'Service Desk reference'}
]);
let currentLearningStageId='';
function routeState(){return {page,filter,query,currentId:current?String(current.id):null,learningStageId:currentLearningStageId}}
function navigateTo(nextPage,{nextFilter='All',nextQuery=query}={}){
  if(page!==nextPage||current)navigationHistory.push(routeState());
  page=nextPage;filter=nextFilter;query=nextQuery;current=null;stepsDone=new Set();render();
}
function navigateBack(){
  const previous=navigationHistory.pop();
  if(previous){page=previous.page;filter=previous.filter;query=previous.query;current=previous.currentId?active().find(a=>String(a.id)===previous.currentId)||null:null;currentLearningStageId=previous.learningStageId||''}
  else{page='Home';filter='All';query='';current=null;currentLearningStageId=''}
  stepsDone=new Set();render();
}
const motionLevels=['Off','Reduced','Full'],savedMotionLevel=load('ens_motion_level',2);
let motionLevel=Number.isInteger(savedMotionLevel)&&savedMotionLevel>=0&&savedMotionLevel<=2?savedMotionLevel:2;
function applyMotionPreference(){document.body.classList.toggle('motion-off',motionLevel===0);document.body.classList.toggle('motion-reduced',motionLevel===1)}
applyMotionPreference();
function applyCompactGuidesPreference(){const preferences=load('ens_preferences',{digest:true,compact:false});document.body.classList.toggle('compact-guides',Boolean(preferences.compact))}
function applyDarkModePreference(){const preferences=load('ens_preferences',{digest:true,compact:false,darkMode:false});document.body.classList.toggle('dark-mode',preferences.darkMode===true)}
let darkModeTransitionTimer=0;
function animateDarkModePreference(){
  document.body.classList.add('theme-transition');
  applyDarkModePreference();
  clearTimeout(darkModeTransitionTimer);
  darkModeTransitionTimer=setTimeout(()=>document.body.classList.remove('theme-transition'),450)
}
applyDarkModePreference();
document.addEventListener('input',e=>{const input=e.target;if(!input.matches('[data-motion-level]'))return;const level=input.valueAsNumber;if(!Number.isInteger(level)||level<0||level>2)throw new RangeError('Invalid animation level');motionLevel=level;localStorage.setItem('ens_motion_level',JSON.stringify(level));applyMotionPreference();input.setAttribute('aria-valuetext',motionLevels[level]);input.parentElement.querySelector('[data-motion-value]').value=motionLevels[level]});
const oldProduct=new RegExp(['N','E','X','U','S'].join(''),'gi');
const normalizeArticles=list=>list.map(article=>Object.fromEntries(Object.entries(article).map(([key,value])=>[key,typeof value==='string'?value.replace(oldProduct,'ENS'):Array.isArray(value)?value.map(item=>typeof item==='string'?item.replace(oldProduct,'ENS'):item):value])));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const savedGuideStorageKey=()=>`ens_saved_guides:${encodeURIComponent(username.trim().toLowerCase())}`;
const normalizeSavedGuideIds=ids=>Array.isArray(ids)?[...new Set(ids.filter(id=>typeof id==='string'||typeof id==='number').map(String).filter(Boolean))]:[];
function loadSavedGuideIds(){savedGuideIds=normalizeSavedGuideIds(load(savedGuideStorageKey(),[]))}
const active=()=>articles.filter(a=>!a.archived);
const savedArticles=()=>savedGuideIds.map(id=>active().find(article=>String(article.id)===id)).filter(Boolean);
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
function sopSnapshot(article){
  return {title:article.title,department:departmentForArticle(article),category:article.category,topic:article.topic||'',summary:article.summary,steps:article.steps||[],keywords:keywordList(article),time:article.time||'3 min',videoId:article.videoId||'',videoTitle:article.videoTitle||'',videoSource:article.videoSource||'',videoDuration:article.videoDuration||'',archived:Boolean(article.archived)}
}
function versionLocalSop(article,previous){
  const history=Array.isArray(previous?.sopHistory)?previous.sopHistory:[];
  if(!article.isSop)return {...article,sopHistory:history,sopVersion:previous?.sopVersion||history.length};
  const changed=!previous||!previous.isSop||JSON.stringify(sopSnapshot(previous))!==JSON.stringify(sopSnapshot(article));
  if(!changed)return {...article,sopHistory:history,sopVersion:previous?.sopVersion||history.length,reviewRequired:previous.reviewRequired===true,reviewReason:previous.reviewReason||''};
  const version=history.length?(Number(previous?.sopVersion)||history.length)+1:1;
  const entry={version,changedAt:new Date().toISOString(),changedBy:username||'Administrator',changeSummary:previous?'Guide content updated':'Initial tracked SOP version',snapshot:sopSnapshot(article)};
  return {...article,sopVersion:version,sopHistory:[...history,entry],reviewRequired:previous?.reviewRequired===true,reviewReason:previous?.reviewReason||''}
}
function flagLocalSopsForReview(categoriesToFlag,changedId,reason){
  const categorySet=new Set(categoriesToFlag.filter(Boolean));
  if(!categorySet.size)return;
  const reviewUpdated=new Date().toISOString();
  articles=articles.map(article=>article.isSop&&categorySet.has(article.category)&&String(article.id)!==String(changedId)?{...article,reviewRequired:true,reviewReason:reason,reviewUpdated}:article)
}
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
function resourceFileDatabase(){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('ensight-resource-files',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('files',{keyPath:'id'});
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error||new Error('Could not open browser file storage'));
  })
}
async function localResourceFileRequest(mode,callback){
  const db=await resourceFileDatabase();
  return new Promise((resolve,reject)=>{
    const transaction=db.transaction('files',mode),store=transaction.objectStore('files');
    let result;
    try{result=callback(store)}catch(error){db.close();reject(error);return}
    transaction.oncomplete=()=>{db.close();resolve(result?.result)};
    transaction.onerror=()=>{db.close();reject(transaction.error||new Error('Could not access browser file storage'))};
    transaction.onabort=()=>{db.close();reject(transaction.error||new Error('Browser file storage request was cancelled'))};
  })
}
async function uploadNoticeImage(file){
  const extension=file.name.split('.').pop().toLowerCase(),type=file.type||resourceFileMimeTypes[extension];
  if(!noticeImageTypes.has(type)||resourceFileMimeTypes[extension]!==type)throw new Error('Choose a PNG, JPEG, WebP, or GIF image with a matching file extension');
  if(file.size<=0||file.size>noticeImageMaxBytes)throw new Error('Chat images must be between 1 byte and 5 MB');
  const id=`notice-image-${crypto.randomUUID()}`,metadata={id,name:file.name,type,size:file.size};
  if(LOCAL_DEMO_MODE){
    await localResourceFileRequest('readwrite',store=>store.put({...metadata,blob:file}));
    return metadata
  }
  const response=await fetch(`/api/notice-images?name=${encodeURIComponent(file.name)}`,{
    method:'POST',headers:{'Content-Type':type},body:file
  });
  const responseText=await response.text();
  let result;
  try{result=responseText?JSON.parse(responseText):{}}catch{throw new Error('The ENSight API returned an invalid image-upload response')}
  if(!response.ok)throw new Error(result.error||`Image upload failed (${response.status})`);
  if(!result.file)throw new Error('The image-upload API did not return the stored image');
  return result.file
}
async function deleteNoticeImage(id){
  if(!id)return;
  if(LOCAL_DEMO_MODE){await localResourceFileRequest('readwrite',store=>store.delete(id));return}
  const response=await fetch(`/api/notice-images/${encodeURIComponent(id)}`,{method:'DELETE'});
  if(!response.ok){const result=await response.json().catch(()=>({}));throw new Error(result.error||`Image cleanup failed (${response.status})`)}
}
function clearNoticeImageObjectUrls(){
  noticeImageRenderToken++;
  for(const url of noticeImageObjectUrls)URL.revokeObjectURL(url);
  noticeImageObjectUrls=[]
}
async function loadNoticeChatImages(){
  const token=++noticeImageRenderToken;
  const images=[...document.querySelectorAll('#notice-chat img[data-local-notice-image]')];
  for(const image of images){
    try{
      const stored=await localResourceFileRequest('readonly',store=>store.get(image.dataset.localNoticeImage));
      if(token!==noticeImageRenderToken||!image.isConnected)continue;
      if(!stored?.blob)throw new Error(`Could not find ${image.alt} in browser file storage`);
      const url=URL.createObjectURL(stored.blob);
      noticeImageObjectUrls.push(url);
      image.src=url
    }catch(error){
      if(image.isConnected){image.classList.add('notice-chat-image-error');image.alt=`Image unavailable: ${image.alt}`}
      console.error('[ENSight Notice Hub image]',error)
    }
  }
}
function clearNoticeImagePreview({clearInput=true}={}){
  if(noticeImagePreviewUrl)URL.revokeObjectURL(noticeImagePreviewUrl);
  noticeImagePreviewUrl='';
  const preview=document.querySelector('#notice-image-preview');
  if(preview){preview.hidden=true;preview.innerHTML=''}
  const input=document.querySelector('#notice-image-input');
  if(clearInput&&input)input.value=''
}
async function uploadResourceFile(file){
  const extension=file.name.split('.').pop().toLowerCase(),expectedType=resourceFileMimeTypes[extension];
  if(!expectedType)throw new Error(`${file.name}: choose a PDF, Office document, image, or video file`);
  if(file.size<=0||file.size>resourceFileMaxBytes)throw new Error(`${file.name}: files must be between 1 byte and 50 MB`);
  if(file.type&&file.type!=='application/octet-stream'&&file.type!==expectedType)throw new Error(`${file.name}: the file type does not match its extension`);
  const id=`resource-file-${crypto.randomUUID()}`,metadata={id,name:file.name,type:expectedType,size:file.size};
  if(LOCAL_DEMO_MODE){
    await localResourceFileRequest('readwrite',store=>store.put({...metadata,blob:file}));
    return metadata
  }
  const response=await fetch(`/api/resource-files?name=${encodeURIComponent(file.name)}`,{
    method:'POST',headers:{'Content-Type':file.type||expectedType},body:file
  });
  const text=await response.text();
  let result;
  try{result=text?JSON.parse(text):{}}catch{throw new Error('The ENSight API returned an invalid file-upload response')}
  if(!response.ok)throw new Error(result.error||`File upload failed (${response.status})`);
  return result.file
}
async function loadResourceFile(file){
  if(LOCAL_DEMO_MODE){
    const stored=await localResourceFileRequest('readonly',store=>store.get(file.id));
    if(!stored?.blob)throw new Error(`Could not find ${file.name} in browser file storage`);
    return URL.createObjectURL(stored.blob)
  }
  const response=await fetch(`/api/resource-files/${encodeURIComponent(file.id)}`);
  if(!response.ok){
    const text=await response.text();
    let result={};
    try{result=text?JSON.parse(text):{}}catch{}
    throw new Error(result.error||`Could not open ${file.name} (${response.status})`)
  }
  return URL.createObjectURL(await response.blob())
}
async function deleteResourceFile(fileId){
  if(LOCAL_DEMO_MODE){await localResourceFileRequest('readwrite',store=>store.delete(fileId));return}
  const response=await fetch(`/api/resource-files/${encodeURIComponent(fileId)}`,{method:'DELETE'});
  if(!response.ok){
    const text=await response.text();
    let result={};
    try{result=text?JSON.parse(text):{}}catch{}
    throw new Error(result.error||`Could not remove a resource attachment (${response.status})`)
  }
}
function clearResourceObjectUrls(){
  for(const url of resourceObjectUrls)URL.revokeObjectURL(url);
  resourceObjectUrls=[]
}
function clearLearningPageObjectUrls(){
  learningPageRenderToken++;
  for(const url of learningPageObjectUrls)URL.revokeObjectURL(url);
  learningPageObjectUrls=[]
}
function setAuthenticatedUser(user){
  role=user.role;username=user.username;
  loadSavedGuideIds();
  if(LOCAL_DEMO_MODE&&user.role==='employee'&&departments.some(department=>department.name===user.department)){
    activeDepartment=user.department;
    localStorage.setItem('ens_department',JSON.stringify(activeDepartment))
  }
}
function applyDatabaseState(state){
  if(!Array.isArray(state.categories)||!Array.isArray(state.articles)||!Array.isArray(state.requests)||!state.usage||!state.feedback||!state.analytics)throw new Error('The PostgreSQL service returned incomplete app data');
  categories=state.categories;articles=normalizeArticles(state.articles);usage=state.usage;requests=state.requests;feedback=state.feedback;analyticsData=state.analytics;
  if(state.departmentConfig&&typeof state.departmentConfig==='object'){
    departments=mergeDepartmentConfig(state.departmentConfig);
    ensureActiveDepartment();
  }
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
    openRequests:requests.filter(request=>request.type!=='knowledge-suggestion'&&!['Approved','Denied','Resolved'].includes(request.status)).length,
    resolvedRequests:requests.filter(request=>request.type!=='knowledge-suggestion'&&request.status==='Resolved').length,
    topGuides:guides.map(article=>({id:article.id,title:article.title,opens:Number(usage[article.id])||0})).sort((a,b)=>b.opens-a.opens).slice(0,6),
    categoryUsage,
    recentFeedback:feedbackEntries.slice(-6).reverse().map(entry=>({
      id:entry.id,title:guides.find(article=>String(article.id)===String(entry.id))?.title||'Guide feedback',
      rating:entry.rating,reason:entry.reason||'',comment:entry.comment||'',submittedAt:entry.submittedAt||''
    }))
  }
}
function saveLocalDemoState(){
  const departmentConfig=departmentConfigState();
  const state={categories,articles,usage,requests,feedback,departmentConfig};
  localStorage.setItem(LOCAL_DEMO_STATE_KEY,JSON.stringify(state));
  localStorage.setItem('ens_department_config',JSON.stringify(departmentConfig));
  analyticsData=localDemoAnalytics()
}
function initializeLocalDemo(){
  const saved=load(LOCAL_DEMO_STATE_KEY,null);
  if(saved&&Array.isArray(saved.categories)&&Array.isArray(saved.articles)&&Array.isArray(saved.requests)){
    categories=saved.categories;articles=normalizeArticles(saved.articles);usage=saved.usage||{};requests=saved.requests;feedback=saved.feedback||{};
    if(saved.departmentConfig&&typeof saved.departmentConfig==='object'){
      departments=mergeDepartmentConfig(saved.departmentConfig);
      ensureActiveDepartment();
    }
  }else{
    const legacy=legacyDatabaseState();
    categories=legacy.categories.length?legacy.categories:[...defaultCategories];
    articles=normalizeArticles(legacy.articles);
    usage=legacy.usage;
    requests=legacy.requests;
    feedback=legacy.feedback;
  }
  accountUsers=LOCAL_DEMO_ACCOUNTS.map(user=>({...user}));
  role=null;username='';savedGuideIds=[];
  localStorage.removeItem('ens_local_demo_username');
  localStorage.removeItem('ens_local_demo_users');
  page='Home';
  syncWeeklyDigestGuides();
  saveLocalDemoState();
  render()
}
async function saveDatabaseState(){
  if(LOCAL_DEMO_MODE){saveLocalDemoState();return}
  const body=role==='admin'?{categories,articles,requests,feedback,departmentConfig:departmentConfigState()}:{requests,feedback};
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
async function persistDepartmentUpdate(name,update){
  const department=departments.find(item=>item.name===name);
  if(!department){toast('Department not found');return false}
  const previousDepartments=departments;
  departments=departments.map(item=>item.name===name?update(item):item);
  const restore=()=>{
    departments=previousDepartments;
    try{localStorage.setItem('ens_department_config',JSON.stringify(departmentConfigState()))}
    catch(error){console.error('[ENSight] Could not restore department settings in browser storage',error)}
  };
  try{localStorage.setItem('ens_department_config',JSON.stringify(departmentConfigState()))}
  catch(error){departments=previousDepartments;reportDatabaseError(error);return false}
  return persistDatabaseChanges(restore)
}
async function moveLearningPage(name,stageId,targetIndex,{restoreFocus=false}={}){
  if(role!=='admin'){toast('Administrator access is required');return false}
  const department=departments.find(item=>item.name===name),stages=normalizeLearningPathStages(department?.learningStages);
  const currentIndex=stages.findIndex(stage=>stage.id===stageId);
  if(currentIndex<0||targetIndex<0||targetIndex>=stages.length||currentIndex===targetIndex)return false;
  const [stage]=stages.splice(currentIndex,1);
  stages.splice(targetIndex,0,stage);
  if(!await persistDepartmentUpdate(name,item=>({...item,learningStages:stages})))return false;
  render();
  if(restoreFocus)[...document.querySelectorAll('[data-learning-page-handle]')].find(handle=>handle.dataset.learningPageHandle===stageId)?.focus();
  return true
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
    if(!authentication.user){role=null;username='';savedGuideIds=[];render();return false}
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
    render();await showPendingNewNotice();return true
  }catch(error){
    const legacy=legacyDatabaseState();
    categories=legacy.categories.length?legacy.categories:[...defaultCategories];
    articles=normalizeArticles(legacy.articles);
    usage=legacy.usage;
    requests=legacy.requests;
    feedback=legacy.feedback;
    role='employee';
    username='Junior Malinga';
    loadSavedGuideIds();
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
  const digest=weeklyDigestContent(),message=digest.kind==='updates'?`${digest.count} new or updated guide${digest.count===1?'':'s'}.`:'No guide updates this week. Browse the most-read guides instead.';
  return `<section class="weekly-digest-banner"><div><span class="eyebrow">THIS WEEK</span><h2>Guide updates</h2><p>${message}</p></div><button class="btn" data-action="weekly-digest">View guides →</button></section>`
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
  Infrastructure:{ids:[11,2,5,13,9,12],categories:['Connectivity','Hardware','Security']},
  Assets:{ids:[5,6,13,7,3,12],categories:['Hardware','Printing','Software','Account access']},
  'IT Service Delivery':{ids:[1,4,9,14,2,15],categories:['Microsoft 365','Connectivity','Account access','Hardware']},
  Applications:{ids:[15,7,10,1,4,8],categories:['Software','Microsoft 365','Security']},
  'Training/ Testing department':{ids:[],categories:[]}
};
function departmentRecommendations(limit=3){
  const department=departmentData(),config=departmentRecommendationConfig[department.name]||departmentRecommendationConfig['IT Service Delivery'];
  const priority=new Map(config.ids.map((id,index)=>[String(id),config.ids.length-index]));
  const ranked=departmentArticles().map(article=>{
    const idPriority=priority.get(String(article.id))||0;
    const categoryAffinity=config.categories.includes(article.category)?12:0;
    const uses=actualUses(article);
    const usageScore=uses>0?Math.log10(uses+1)*3:0;
    const seedPopularity=(Number(article.views)||0)>0?Math.log10(Number(article.views)+1)*0.45:0;
    const score=idPriority*5+categoryAffinity+usageScore+seedPopularity;
    let reason='Recommended for your department';
    if(uses>0&&score===score)reason='Popular with your team';
    if(idPriority>=config.ids.length-2)reason='Next in your learning path';
    return {article,score,reason};
  }).sort((a,b)=>b.score-a.score||actualUses(b.article)-actualUses(a.article)||String(a.article.title).localeCompare(String(b.article.title)));
  return ranked.slice(0,limit);
}
function card(a,reason=''){
  return `<button class="card" data-open="${a.id}"><div class="card-top"><span class="symbol">${ico(a.category)}</span>${esc(a.category)} <span style="margin-left:auto">${reason||`${actualUses(a).toLocaleString()} uses`}</span></div><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><div class="card-foot"><span>${esc(a.time)} read</span><span>Open guide →</span></div></button>`;
}
function departmentData(){return departments.find(department=>department.name===activeDepartment)||departments[2]}
function home(){
  const department=departmentData();
  const recommendations=departmentRecommendations();
  const departmentControl=LOCAL_DEMO_MODE&&role!=='admin'?`<span class="department-switch assigned-department">${esc(department.name)} <small>Assigned department</small></span>`:`<button class="department-switch" data-action="department-switcher">${esc(department.name)} <span>⌄</span></button>`;
  const stages=normalizeLearningPathStages(department.learningStages).slice(0,4);
  return `<section class="dashboard-welcome"><div><div class="eyebrow">${esc(department.name.toUpperCase())} · PERSONAL WORKSPACE</div><h1>Hi, ${esc(username.split(' ')[0]||'Junior')}<span>.</span></h1><p>Pick up where you left off, look up an approved guide, or save your own notes.</p></div>${departmentControl}</section><section class="hero"><div class="hero-slides" aria-hidden="true"><div class="hero-slide"></div><div class="hero-slide"></div><div class="hero-slide"></div></div><div class="hero-copy"><div class="eyebrow">YOUR ${esc(department.name.toUpperCase())} SPACE</div><h2>Find a guide.<br><em>Follow the steps.</em></h2><p>${esc(department.focus)}</p><div class="hero-search"><span>⌕</span><input id="hero-search" value="${esc(query)}" placeholder="Search ${esc(department.name)} guides…"><button data-action="search">Search →</button></div><div class="try-links">QUICK LINKS <button data-page="LearningPath">Learning path</button><button data-page="Workspace">My workspace</button><button data-page="Articles">Knowledge hub</button></div></div><div class="hero-aside"><div class="hero-callout"><span class="callout-icon">${department.icon}</span><div class="eyebrow">LEARNING PATH</div><h3>Pick a topic</h3><p>Browse the ${esc(department.name)} resources in any order. This demo doesn’t track completion.</p><button class="text-action" data-page="LearningPath">View learning path →</button></div></div></section><div class="section-head"><div><div class="eyebrow">MY DEPARTMENT</div><h2>Recommended for ${esc(department.name)}</h2></div><button class="text-action" data-page="Department">Open department →</button></div><div class="cards">${recommendations.map(item=>card(item.article,item.reason)).join('')}</div><div class="content-columns"><section><div class="section-head"><div><div class="eyebrow">LEARNING PATH PAGES</div><h2>Department learning pages</h2></div><button class="text-action" data-page="LearningPath">View all →</button></div><div class="department-page-grid">${stages.map((stage,index)=>`<button class="department-page-card" data-action="open-stage" data-stage-id="${esc(stage.id)}"><span>${String(index+1).padStart(2,'0')}</span><b>${esc(stage.name)}</b><small>${esc(stage.detail||'Open this learning page')}</small></button>`).join('')||'<p class="empty">No learning pages have been added yet.</p>'}</div></section><aside class="side-stack"><section class="panel announcement"><div class="eyebrow">MY LEARNING WORKSPACE</div><h3>Keep your own work notes.</h3><p>Save a published guide, draft your own steps, and group notes into folders.</p><button class="text-action" data-page="Workspace">Open workspace →</button></section><section class="panel quick-request"><div class="eyebrow">QUICK HELP</div><h3>Looking for a guide?</h3><p>Search the Knowledge Hub for approved guides and team procedures.</p><button class="btn" data-page="Articles">Search guides →</button></section></aside></div>`;
}
function departmentPage(){
  const department=departmentData();
  const resources=department.resources||[];
  const stages=normalizeLearningPathStages(department.learningStages);
  return `<div class="page-title"><div class="eyebrow">DEPARTMENT SPACE</div><h1>${esc(department.name)}</h1><p>${esc(department.focus)}</p></div><section class="department-space"><div class="department-space-main"><div class="eyebrow">START HERE</div><h2>${esc(department.name)} learning pages</h2><p>${esc(department.overview)}</p><button class="btn" data-page="LearningPath">Browse learning pages →</button></div><aside class="department-learning-note"><span>LEARNING PATH</span><b>${stages.length} pages</b><small>Open a page to read its content.</small></aside></section><div class="department-info-grid"><section class="department-info-panel"><div class="eyebrow">CORE RESPONSIBILITIES</div><h2>What this team handles</h2><ul>${department.responsibilities.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></section><section class="department-info-panel"><div class="eyebrow">THE ENVIRONMENT</div><h2>Tools and systems</h2><ul>${department.environment.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></section></div><div class="section-head"><div><div class="eyebrow">DEPARTMENT RESOURCES</div><h2>Resources for ${esc(department.name)}</h2></div><button class="text-action" data-page="Resources">Browse all ${resources.length} resources →</button></div><div class="department-resource-grid">${resources.slice(0,4).map(resource=>resourceCardMarkup(resource)).join('')||'<div class="empty">No department resources have been added yet.</div>'}</div><div class="section-head"><div><div class="eyebrow">LEARNING PAGES</div><h2>Pages in this space</h2></div><button class="text-action" data-page="LearningPath">View learning path →</button></div><div class="department-page-grid department-large">${stages.map((stage,index)=>`<button class="department-page-card" data-action="open-stage" data-stage-id="${esc(stage.id)}"><span>${String(index+1).padStart(2,'0')}</span><b>${esc(stage.name)}</b><small>${esc(stage.detail||'Read this learning page')}</small></button>`).join('')||'<div class="empty">No learning pages have been added yet.</div>'}</div>`;
}
function learningContentMarkup(content){
  const text=String(content||'').trim();
  if(!text)return '';
  return text.split(/\n\s*\n/).map(block=>{
    const lines=block.split('\n'),heading=/^(#{1,3})\s+(.+)$/.exec(lines[0]);
    if(lines.length===1&&heading){const level=heading[1].length;return `<h${level}>${esc(heading[2])}</h${level}>`}
    if(lines.every(line=>/^\s*[-*]\s+/.test(line)))return `<ul>${lines.map(line=>`<li>${esc(line.replace(/^\s*[-*]\s+/,''))}</li>`).join('')}</ul>`;
    return `<p>${lines.map(line=>esc(line)).join('<br>')}</p>`
  }).join('')
}
function learningPathPage(){
  const department=departmentData();
  const stages=normalizeLearningPathStages(department.learningStages);
  return `<div class="page-title"><div class="eyebrow">${esc(department.name.toUpperCase())} · LEARNING PATH</div><h1>Learn how the <em>team works.</em></h1><p>Open a page to read its content. Topics can be explored in any order.</p></div><section class="learning-summary"><div><span>LEARNING PATH</span><b>${stages.length?'Choose a page below':'No pages added yet'}</b></div><button class="btn" data-page="Resources">View learning resources →</button></section><div class="learning-stages">${stages.map((stage,index)=>`<article class="learning-stage"><span class="stage-number">${String(index+1).padStart(2,'0')}</span><div><span class="stage-state">${stage.content.trim()?'Page content':'Content needed'}</span><h3>${esc(stage.name)}</h3><p>${esc(stage.detail)}</p></div><button class="text-action" data-action="open-stage" data-stage-id="${esc(stage.id)}">Open page →</button></article>`).join('')||'<p class="empty">No learning pages have been added for this department yet.</p>'}</div><div class="section-head learning-resources-heading"><div><div class="eyebrow">DEPARTMENT LEARNING RESOURCES</div><h2>Guides, tutorials and practice</h2></div></div><div class="department-resource-grid">${(department.resources||[]).map(resource=>resourceCardMarkup(resource)).join('')||'<div class="empty">No learning resources have been added to this department yet.</div>'}</div>`;
}
function learningStagePage(){
  const department=departmentData(),stages=normalizeLearningPathStages(department.learningStages);
  const stage=stages.find(item=>item.id===currentLearningStageId);
  if(!stage)return `<div class="page-title"><div class="eyebrow">${esc(department.name.toUpperCase())} · LEARNING PAGE</div><h1>Page not found</h1><p>This learning page may have been removed.</p><button class="btn" data-page="LearningPath">Back to learning pages</button></div>`;
  const index=stages.findIndex(item=>item.id===stage.id);
  const previousStage=stages[index-1],nextStage=stages[index+1];
  const resources=(department.resources||[]).filter(resource=>resource.stage===stage.name);
  return `<div class="page-title"><div class="eyebrow">${esc(department.name.toUpperCase())} · LEARNING PAGE ${index+1} OF ${stages.length}</div><h1>${esc(stage.name)}</h1>${stage.detail?`<p>${esc(stage.detail)}</p>`:''}</div><article class="learning-page-body ${stage.files.length?'learning-page-body-with-files':''}">${learningContentMarkup(stage.content)||'<p class="empty">This page does not have any content yet.</p>'}${stage.files.length?'<section class="learning-page-attached-files" id="learning-page-attachments" aria-label="Files attached to this page"><div class="learning-page-attachments-heading"><span class="eyebrow">PAGE CONTENT</span><h2>Files attached to this page</h2></div><p class="empty">Loading attached files…</p></section>':''}</article>${resources.length?`<section class="learning-page-resources"><div class="section-head"><div><div class="eyebrow">PAGE RESOURCES</div><h2>Resources for ${esc(stage.name)}</h2></div></div><div class="department-resource-grid">${resources.map(resource=>resourceCardMarkup(resource)).join('')}</div></section>`:''}<div class="learning-page-actions"><button class="btn outline" data-action="open-stage" data-stage-id="${esc(previousStage?.id||'')}" ${previousStage?'':'disabled'}>← Previous page</button><button class="btn outline" data-page="LearningPath">Back to learning path</button><button class="btn outline" data-page="Resources">Browse all resources →</button><button class="btn outline" data-action="open-stage" data-stage-id="${esc(nextStage?.id||'')}" ${nextStage?'':'disabled'}>Next page →</button>${role==='admin'?`<button class="btn" data-action="edit-learning-page" data-stage-id="${esc(stage.id)}">Edit this page</button>`:''}</div>`;
}
function workspacePage(){
  const savedGuides=savedArticles();
  const visiblePersonalGuides=LOCAL_DEMO_MODE&&role==='employee'?personalGuides.filter(guide=>guide.department===activeDepartment):personalGuides;
  return `<div class="page-title"><div class="eyebrow">PERSONAL KNOWLEDGE</div><h1>My <em>workspace.</em></h1><p>Save useful guides, keep private notes, and group them into folders.</p></div><div class="workspace-actions"><button class="btn" data-action="personal-guide">＋ Create a personal guide</button><button class="btn outline" data-page="Articles">＋ Save an existing guide</button></div><div class="workspace-tabs"><button class="selected">Overview</button><button data-action="personal-filter" data-filter="Draft">My drafts <span>${visiblePersonalGuides.filter(g=>g.status==='Draft').length}</span></button><button data-action="personal-filter" data-filter="Saved">Saved guides <span>${savedGuides.length}</span></button><button data-action="personal-filter" data-filter="Collections">Collections <span>${new Set(visiblePersonalGuides.map(guide=>guide.folder)).size}</span></button></div><div class="workspace-grid"><section class="workspace-section"><div class="section-head"><div><div class="eyebrow">PRIVATE WORK</div><h2>My drafts</h2></div><button class="text-action" data-action="personal-filter" data-filter="Draft">View all →</button></div><div class="personal-list">${visiblePersonalGuides.map(guide=>`<article class="personal-guide"><div class="personal-guide-icon">▤</div><div><span>${esc(guide.department)} · ${esc(guide.folder)}</span><h3>${esc(guide.title)}</h3><small>${guide.steps} steps · Updated ${esc(guide.updated)} · ${esc(guide.status)}</small></div><button class="text-action" data-action="personal-guide" data-personal-id="${esc(guide.id)}">Edit →</button></article>`).join('')||'<p class="empty">No personal drafts for this department yet.</p>'}</div></section><aside class="workspace-side"><section class="panel" id="saved-guide-library"><div class="eyebrow">SAVED GUIDES</div><h3>My reference library</h3>${savedGuides.map(guide=>`<button class="saved-guide" data-open="${esc(guide.id)}"><b>${esc(guide.title)}</b><span>${esc(guide.category)} →</span></button>`).join('')||'<p class="empty saved-guide-empty">No saved guides yet. Open a guide and choose “Save to My Workspace” to keep it here.</p>'}</section><section class="panel"><div class="eyebrow">COLLECTIONS</div><h3>Personal folders</h3><button class="collection-row"><b>Device handovers</b><span>${visiblePersonalGuides.filter(g=>g.folder==='Device handovers').length} guides</span></button><button class="collection-row"><b>Service Desk reference</b><span>${visiblePersonalGuides.filter(g=>g.folder==='Service Desk reference').length} guides</span></button></section></aside></div>`;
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
  return `<div class="page-title"><div class="eyebrow">${esc(department.name.toUpperCase())} · KNOWLEDGE HUB · GUIDES</div><h1>Browse ${esc(department.name)} <em>guides.</em></h1><p>Search approved procedures and how-to guides for this department.</p></div><div class="toolbar"><label class="search-box">⌕ <input id="library-search" value="${esc(query)}" placeholder="Search ${esc(department.name)} guides, systems or keywords"><div class="search-suggestions" id="library-search-suggestions" role="listbox"></div></label><span>${list.length} of ${departmentList.length} guides</span></div><div class="filters"><button class="filter ${filter==='All'?'selected':''}" data-category="All">All ${esc(department.name)} guides</button>${departmentCategories.map(category=>`<button class="filter ${filter===category?'selected':''}" data-category="${esc(category)}">${esc(category)} <span>${departmentList.filter(article=>article.category===category).length}</span></button>`).join('')}</div><div class="cards">${list.length?list.map(article=>card(article,`${esc(department.name)} · ${actualUses(article).toLocaleString()} uses`)).join(''):'<div class="empty">No guides match this department and search. Try another keyword or clear the category.</div>'}</div>`;
}
function resourceCardMarkup(resource,{adminMode=false}={}){
  const files=resourceFilesOf(resource);
  return `<article class="department-resource-card">
    <div class="department-resource-card-top"><span class="resource-type">${esc(resource.type||'Guide')}</span><span>${files.length?`${files.length} attachment${files.length===1?'':'s'}`:resource.externalUrl?'Linked resource':'Text resource'}</span></div>
    <h3>${esc(resource.title)}</h3>
    <p>${esc(resource.description||'Open this department resource to view its content.')}</p>
    <div class="department-resource-meta"><span>${esc(resource.stage||'Department resources')}</span><span>${esc(resource.duration||'')}</span></div>
    ${files.length?`<ul class="resource-file-list">${files.slice(0,3).map(file=>`<li>${esc(file.name)}</li>`).join('')}${files.length>3?`<li>and ${files.length-3} more</li>`:''}</ul>`:''}
    <div class="department-resource-actions">${adminMode?`<button class="text-action" type="button" data-action="open-resource" data-resource-id="${esc(resource.id)}">Preview</button><button class="text-action" type="button" data-action="edit-department-resource" data-resource-id="${esc(resource.id)}">Edit</button><button class="text-action resource-delete-action" type="button" data-action="delete-department-resource" data-resource-id="${esc(resource.id)}">Delete</button>`:`<button class="text-action" type="button" data-action="open-resource" data-resource-id="${esc(resource.id)}">Open resource →</button>`}</div>
  </article>`;
}
function resourceFilesOf(resource){
  return Array.isArray(resource?.files)?resource.files:[];
}
function knowledgeHubPage(){
  const department=departmentData(),departmentList=departmentArticles();
  const categoryCount=new Set(departmentList.map(article=>article.category)).size;
  const resources=department.resources||[],recommendedGuides=departmentRecommendations(3);
  return `<div class="page-title hub-heading"><div class="eyebrow">${esc(department.name.toUpperCase())} · KNOWLEDGE HUB</div><h1>Your department <em>knowledge hub.</em></h1><p>Find practical guides, browse learning paths, and explore approved knowledge for ${esc(department.name)}.</p></div>
    <section class="hub-search-panel"><div><div class="eyebrow">SEARCH THE KNOWLEDGE HUB</div><h2>What do you need to know?</h2><p>Search guides, systems, and procedures in your department.</p></div><div class="hub-search-row"><label class="search-box">⌕ <input id="hub-search" aria-label="Search guides, systems, and procedures" value="${esc(query)}" placeholder="Try a topic or system name"></label><button class="btn" type="button" data-action="hub-search">Search guides →</button></div></section>
    <section class="hub-section"><div class="section-head"><div><div class="eyebrow">EXPLORE</div><h2>Choose where to start</h2></div></div><div class="hub-entry-grid">
      <button class="hub-entry-card" data-page="LearningPath"><span class="hub-entry-icon">◎</span><span class="eyebrow">LEARNING PATHS</span><strong class="hub-entry-title">Build knowledge step by step</strong><span class="hub-entry-detail">${normalizeLearningPathStages(department.learningStages).length} topics · ${resources.length} department resources</span><span class="hub-entry-action">Explore learning paths →</span></button>
      <button class="hub-entry-card" data-page="Resources"><span class="hub-entry-icon">▤</span><span class="eyebrow">DEPARTMENT RESOURCES</span><strong class="hub-entry-title">Browse documents, images and videos</strong><span class="hub-entry-detail">${resources.length} resources for ${esc(department.name)}</span><span class="hub-entry-action">Open resource library →</span></button>
      <button class="hub-entry-card" data-page="Articles"><span class="hub-entry-icon">⌕</span><span class="eyebrow">APPROVED GUIDES</span><strong class="hub-entry-title">Find a practical answer</strong><span class="hub-entry-detail">${departmentList.length} guides with clear steps and procedures</span><span class="hub-entry-action">Browse all guides →</span></button>
      <button class="hub-entry-card" data-page="Categories"><span class="hub-entry-icon">▦</span><span class="eyebrow">CATEGORIES</span><strong class="hub-entry-title">Explore by topic</strong><span class="hub-entry-detail">${categoryCount} ${categoryCount===1?'category':'categories'} used across department guides</span><span class="hub-entry-action">Browse categories →</span></button>
      <button class="hub-entry-card" data-page="Assistant"><span class="hub-entry-icon">✳</span><span class="eyebrow">REFERENCE ASSISTANT</span><strong class="hub-entry-title">Not sure what to search?</strong><span class="hub-entry-detail">Describe an issue to find relevant approved guides.</span><span class="hub-entry-action">Ask the assistant →</span></button>
    </div></section>
    <section class="hub-section hub-popular"><div class="section-head"><div><div class="eyebrow">RECOMMENDED FOR ${esc(department.name.toUpperCase())}</div><h2>Guides to start with</h2></div><button class="text-action" data-page="Articles">Browse all guides →</button></div><div class="cards">${recommendedGuides.length?recommendedGuides.map(item=>card(item.article,item.reason)).join(''):'<div class="empty">No published guides are available in this department yet.</div>'}</div></section>`;
}
function resourceLibraryPage(){
  const department=departmentData(),resources=department.resources||[];
  const types=[...new Set(resources.map(resource=>resource.type||'Guide'))];
  const term=query.trim().toLocaleLowerCase();
  const visible=resources.filter(resource=>(resourceTypeFilter==='All'||(resource.type||'Guide')===resourceTypeFilter)&&(!term||[resource.title,resource.description,resource.stage,...resourceFilesOf(resource).map(file=>file.name)].join(' ').toLocaleLowerCase().includes(term)));
  return `<div class="page-title"><div class="eyebrow">${esc(department.name.toUpperCase())} · KNOWLEDGE HUB</div><h1>${esc(department.name)} <em>resources.</em></h1><p>Browse department guides, work documents, PDFs, images and videos in one place.</p></div>
    <section class="resource-library-intro"><div><span class="eyebrow">DEPARTMENT RESOURCE LIBRARY</span><h2>${resources.length} ${resources.length===1?'resource':'resources'}</h2><p>Open a resource to read its description, view supported files or download the original document.</p></div><span class="resource-library-symbol" aria-hidden="true">${esc(department.icon)}</span></section>
    <div class="toolbar resource-toolbar"><label class="search-box">⌕ <input id="resource-search" value="${esc(query)}" placeholder="Search resources and attachments" aria-label="Search department resources"></label><span>${visible.length} shown</span></div>
    <div class="filters resource-filters"><button class="filter ${resourceTypeFilter==='All'?'selected':''}" data-resource-type-filter="All">All resources</button>${types.map(type=>`<button class="filter ${resourceTypeFilter===type?'selected':''}" data-resource-type-filter="${esc(type)}">${esc(type)}</button>`).join('')}</div>
    <div class="department-resource-grid">${visible.length?visible.map(resource=>resourceCardMarkup(resource)).join(''):'<div class="empty">No resources match this search. Try another word or choose all resource types.</div>'}</div>`;
}
function departmentAdminPage(){
  const department=departments.find(item=>item.name===managedDepartmentName)||departmentData();
  managedDepartmentName=department.name;
  const resources=department.resources||[];
  const stages=normalizeLearningPathStages(department.learningStages);
  const guideCount=active().filter(article=>departmentForArticle(article)===department.name).length;
  const detailsPanel=`<div class="department-admin-content-grid">
    <section class="department-admin-info-card"><span class="eyebrow">DEPARTMENT OVERVIEW</span><h2>${esc(department.focus||department.name)}</h2><p>${esc(department.overview||'Add a short department overview to help people understand this team.')}</p></section>
    <section class="department-admin-info-card"><span class="eyebrow">RESPONSIBILITIES</span><ul>${(department.responsibilities||[]).map(item=>`<li>${esc(item)}</li>`).join('')||'<li>No responsibilities added yet.</li>'}</ul></section>
    <section class="department-admin-info-card"><span class="eyebrow">TOOLS &amp; ENVIRONMENT</span><ul>${(department.environment||[]).map(item=>`<li>${esc(item)}</li>`).join('')||'<li>No tools or systems added yet.</li>'}</ul></section>
  </div>`;
  const learningPageAdmin=`<section class="learning-page-admin panel"><div class="panel-heading"><div><div class="eyebrow">LEARNING PATH PAGES</div><h2>${stages.length} ${stages.length===1?'page':'pages'}</h2></div><button class="btn" type="button" data-action="new-learning-page">＋ Add page</button></div><p class="page-intro">Drag a page by its handle to change its position. Keyboard users can focus a handle and press the up or down arrow key.</p><div class="learning-page-admin-list">${stages.map((stage,index)=>`<article class="learning-page-admin-row" data-stage-id="${esc(stage.id)}"><div class="learning-page-order"><button type="button" class="learning-page-drag-handle" data-learning-page-handle="${esc(stage.id)}" data-action="edit-learning-page" data-stage-id="${esc(stage.id)}" aria-label="Reorder ${esc(stage.name)}; use arrow keys to move; press Enter to edit" aria-keyshortcuts="ArrowUp ArrowDown" title="Drag to reorder · click to edit">⠿</button><span>${String(index+1).padStart(2,'0')}</span></div><div class="learning-page-admin-copy"><b>${esc(stage.name)}</b><span>${esc(stage.detail||'No summary')}</span><small>${stage.content.trim()?'Content added':'Content not added yet'}</small></div><div class="learning-page-admin-actions"><button class="btn outline" type="button" data-action="edit-learning-page" data-stage-id="${esc(stage.id)}">Edit</button><button class="btn outline" type="button" data-action="delete-learning-page" data-stage-id="${esc(stage.id)}">Delete</button></div></article>`).join('')||'<p class="empty">No learning pages yet. Add the first page to build this department’s learning path.</p>'}</div></section>`;
  const resourcePanel=`<section class="department-admin-resources"><div class="panel-heading"><div><div class="eyebrow">RESOURCE LIBRARY</div><h2>${esc(department.name)} resources</h2></div><button class="btn" type="button" data-action="new-department-resource">＋ Add resource</button></div>
    <p class="page-intro">Manage guides, work documents, PDFs, images, and videos for this department. PDFs, images, and videos preview in the Knowledge Hub; Office files can be downloaded.</p>
    <div class="department-resource-grid">${resources.length?resources.map(resource=>resourceCardMarkup(resource,{adminMode:true})).join(''):'<div class="empty">No resources yet. Add the department’s first resource to make it available in the Knowledge Hub.</div>'}</div></section>`;
  return `<div class="page-title"><div class="eyebrow">ADMINISTRATION · DEPARTMENT WORKSPACE</div><h1>${esc(department.name)}</h1><p>Manage this department’s information and resources together.</p></div>
    <section class="department-admin-toolbar"><label>Department<select id="managed-department-select">${departments.map(item=>`<option value="${esc(item.name)}" ${item.name===department.name?'selected':''}>${esc(item.name)}</option>`).join('')}</select></label><div><span>${guideCount} ${guideCount===1?'guide':'guides'}</span><span>${resources.length} ${resources.length===1?'resource':'resources'}</span></div><button class="btn outline" type="button" data-action="edit-department-details">Edit department details</button></section>
    <div class="department-admin-tabs" role="tablist" aria-label="Department workspace sections">
      <button type="button" role="tab" id="department-details-tab" aria-selected="${departmentAdminTab==='details'}" aria-controls="department-admin-panel" class="${departmentAdminTab==='details'?'selected':''}" data-department-admin-tab="details">Department details</button>
      <button type="button" role="tab" id="department-resources-tab" aria-selected="${departmentAdminTab==='resources'}" aria-controls="department-admin-panel" class="${departmentAdminTab==='resources'?'selected':''}" data-department-admin-tab="resources">Resources <span>${resources.length}</span></button>
    </div>
    <section id="department-admin-panel" class="department-admin-tab-panel" role="tabpanel" aria-labelledby="${departmentAdminTab==='details'?'department-details-tab':'department-resources-tab'}">
      ${departmentAdminTab==='details'?`${detailsPanel}${learningPageAdmin}`:resourcePanel}
    </section>`;
}
function categoriesPage(){
  const department=departmentData();
  const departmentList=departmentArticles();
  const departmentCategories=[...new Set(departmentList.map(article=>article.category))];
  return `<div class="page-title"><div class="eyebrow">${esc(department.name.toUpperCase())} · KNOWLEDGE HUB</div><h1>Browse <em>categories.</em></h1></div><p class="page-intro">Choose a topic used within the ${esc(department.name)} department.</p><div class="category-directory">${departmentCategories.map(category=>`<button class="category-tile" data-category="${esc(category)}"><span class="category-symbol">${ico(category)}</span><div><h2>${esc(category)}</h2><p>${departmentList.filter(article=>article.category===category).length} department guides · Browse approved fixes and procedures.</p></div><span class="arrow">→</span></button>`).join('')}</div>`;
}
function requestFormPage(){return `<div class="page-title"><div class="eyebrow">SUGGEST A GUIDE</div><h1>Suggest a troubleshooting guide</h1><p>Describe the problem, list the steps that helped, and add a video if you have one. The IT team reviews suggestions before they appear in the Knowledge Hub.</p></div><section class="form-card suggestion-form-card"><div class="form-intro"><span class="eyebrow">FOR YOUR TEAM</span><h2>Share a fix others can use.</h2><p>Tell us what went wrong and how you fixed it. Add the details someone else would need to follow the same steps.</p><div class="response-note"><b>Review process</b><span>The IT team will review your suggestion before it appears in the Knowledge Hub. It won’t be published automatically.</span></div></div><form class="form request-form" id="request-form"><label>Your name<input name="name" required value="${esc(username)}"></label><label>Work email<input name="email" type="email" required placeholder="you@organisation.org"></label><div class="row"><label>Guide category<select name="category" required>${categoryOptions(categories[0])}</select></label><label>Guide title<input name="title" required placeholder="e.g. Fix a Teams camera that is not detected"></label></div><label>When would this guide help?<textarea name="description" required rows="3" placeholder="Briefly describe the issue or situation this guide should cover."></textarea></label><label>Suggested troubleshooting steps<textarea name="steps" required rows="6" placeholder="Write one step per line. Include what to check, what to try, and when to contact IT."></textarea></label><section class="request-video-fields"><div class="eyebrow">OPTIONAL VIDEO</div><label>YouTube link or video ID<input name="videoUrl" maxlength="500" placeholder="Paste a YouTube link or 11-character video ID"><small class="form-hint">The IT team will review the video along with your suggestion.</small></label><div class="row"><label>Video title<input name="videoTitle" maxlength="240" placeholder="Optional"></label><label>Channel / source<input name="videoSource" maxlength="160" value="YouTube"></label></div><label>Video duration<input name="videoDuration" maxlength="40" placeholder="1:24"></label></section><small class="form-hint">Suggestions are saved ${LOCAL_DEMO_MODE?'in this browser for local demo review':'to PostgreSQL for admin review'} and are not sent to a ticketing system. Do not include passwords, MFA codes, or confidential information.</small><button class="btn">Submit guide suggestion →</button></form></section>`}
function analyticsPage(){
  const report=analyticsData;
  const ratingLabels={yes:'Helpful',partly:'Partly helpful',no:'Not helpful'};
  const articleById=new Map(articles.map(article=>[String(article.id),article]));
  const feedbackEntries=Object.entries(feedback).map(([id,value])=>{
    const saved=typeof value==='string'?{rating:value}:value||{};
    const article=articleById.get(String(id));
    return {
      id,rating:String(saved.rating||''),reason:String(saved.reason||''),comment:String(saved.comment||''),
      submittedAt:String(saved.submittedAt||''),title:article?.title||'Guide feedback',
      department:article?departmentForArticle(article):'',category:article?.category||''
    }
  }).sort((a,b)=>{
    const aTime=Date.parse(a.submittedAt),bTime=Date.parse(b.submittedAt);
    return (Number.isFinite(bTime)?bTime:0)-(Number.isFinite(aTime)?aTime:0)
  });
  const feedbackByGuide=new Map(feedbackEntries.map(entry=>[String(entry.id),entry]));
  const guides=active().map(article=>({
    article,department:departmentForArticle(article),opens:actualUses(article),
    feedback:feedbackByGuide.get(String(article.id))||{}
  })).sort((a,b)=>b.opens-a.opens||a.article.title.localeCompare(b.article.title));
  const guideCount=guides.length,totalOpens=guides.reduce((sum,guide)=>sum+guide.opens,0);
  const openedGuides=guides.filter(guide=>guide.opens>0).length;
  const unopenedGuides=guides.filter(guide=>guide.opens===0);
  const adoptionRate=guideCount?Math.round(openedGuides/guideCount*100):null;
  const averageOpens=guideCount?(totalOpens/guideCount).toFixed(1):'—';
  const helpful=feedbackEntries.filter(entry=>entry.rating==='yes').length;
  const partly=feedbackEntries.filter(entry=>entry.rating==='partly').length;
  const notHelpful=feedbackEntries.filter(entry=>entry.rating==='no').length;
  const feedbackCount=feedbackEntries.length;
  const helpfulRate=feedbackCount?Math.round(helpful/feedbackCount*100):null;
  const needingAttention=partly+notHelpful;
  const categoryNames=[...new Set([...categories,...guides.map(guide=>guide.article.category).filter(Boolean)])];
  const categoryStats=categoryNames.map(category=>{
    const categoryGuides=guides.filter(guide=>guide.article.category===category);
    const opens=categoryGuides.reduce((sum,guide)=>sum+guide.opens,0);
    return {category,guideCount:categoryGuides.length,opened:categoryGuides.filter(guide=>guide.opens>0).length,opens,share:totalOpens?Math.round(opens/totalOpens*100):null}
  }).sort((a,b)=>b.opens-a.opens||a.category.localeCompare(b.category));
  const departmentStats=departments.map(department=>{
    const departmentGuides=guides.filter(guide=>guide.department===department.name);
    const opens=departmentGuides.reduce((sum,guide)=>sum+guide.opens,0);
    const departmentFeedback=feedbackEntries.filter(entry=>entry.department===department.name);
    return {
      name:department.name,guideCount:departmentGuides.length,
      opened:departmentGuides.filter(guide=>guide.opens>0).length,opens,
      average:departmentGuides.length?(opens/departmentGuides.length).toFixed(1):'—',
      adoption:departmentGuides.length?Math.round(departmentGuides.filter(guide=>guide.opens>0).length/departmentGuides.length*100):null,
      helpful:departmentFeedback.filter(entry=>entry.rating==='yes').length,
      partly:departmentFeedback.filter(entry=>entry.rating==='partly').length,
      notHelpful:departmentFeedback.filter(entry=>entry.rating==='no').length
    }
  }).sort((a,b)=>b.opens-a.opens||a.name.localeCompare(b.name));
  const reasonCounts=new Map();
  feedbackEntries.forEach(entry=>{
    const reason=entry.reason.trim();
    if(reason)reasonCounts.set(reason,(reasonCounts.get(reason)||0)+1)
  });
  const feedbackReasons=[...reasonCounts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  const maxUses=Math.max(...guides.map(guide=>guide.opens),1);
  const topGuides=guides.filter(guide=>guide.opens>0).slice(0,6);
  const topGuideRows=topGuides.map(guide=>`<div class="barrow"><span title="${esc(guide.article.title)}">${esc(guide.article.title)}</span><span class="bar" role="img" aria-label="${guide.opens} opens"><i style="width:${guide.opens/maxUses*100}%"></i></span><b>${guide.opens.toLocaleString()}</b></div>`).join('');
  const departmentRows=departmentStats.map(department=>`<tr><th scope="row">${esc(department.name)}</th><td>${department.guideCount}</td><td>${department.opened} / ${department.guideCount}</td><td>${department.adoption===null?'—':`${department.adoption}%`}</td><td>${department.opens.toLocaleString()}</td><td>${department.average}</td><td>${department.helpful} / ${department.partly} / ${department.notHelpful}</td></tr>`).join('');
  const categoryRows=categoryStats.map(category=>`<tr><th scope="row">${esc(category.category)}</th><td>${category.guideCount}</td><td>${category.opened} / ${category.guideCount}</td><td>${category.opens.toLocaleString()}</td><td>${category.share===null?'—':`${category.share}%`}</td></tr>`).join('');
  const guideRows=guides.map(guide=>{
    const rating=ratingLabels[guide.feedback.rating]||'No response';
    const ratingKey=ratingLabels[guide.feedback.rating]?guide.feedback.rating:'none';
    const share=totalOpens?Math.round(guide.opens/totalOpens*100):null;
    const searchText=`${guide.article.title} ${guide.department} ${guide.article.category} ${rating}`.toLocaleLowerCase();
    return `<tr class="analytics-guide-row" data-analytics-search="${esc(searchText)}"><th scope="row"><b>${esc(guide.article.title)}</b><small>${esc(guide.department)} · ${esc(guide.article.category)}</small></th><td>${guide.opens.toLocaleString()}</td><td>${share===null?'—':`${share}%`}</td><td><span class="analytics-rating-pill" data-rating="${ratingKey}">${rating}</span></td></tr>`
  }).join('');
  const unusedRows=unopenedGuides.map(guide=>`<li><b>${esc(guide.article.title)}</b><span>${esc(guide.department)} · ${esc(guide.article.category)}</span></li>`).join('');
  const ratings=[['yes','Helpful',helpful],['partly','Partly helpful',partly],['no','Not helpful',notHelpful]];
  const ratingRows=ratings.map(([key,label,count])=>{
    const share=feedbackCount?Math.round(count/feedbackCount*100):0;
    return `<div class="analytics-rating-row"><span>${label}</span><span class="analytics-rating-track" role="img" aria-label="${share}% ${label.toLowerCase()}"><i style="width:${share}%"></i></span><b>${count}</b><small>${feedbackCount?`${share}%`:'—'}</small></div>`
  }).join('');
  const feedbackRows=feedbackEntries.map(entry=>{
    const submitted=entry.submittedAt?new Date(entry.submittedAt):null;
    const submittedLabel=submitted&&!Number.isNaN(submitted.getTime())?submitted.toLocaleString():'';
    const metadata=[entry.department,entry.category].filter(Boolean).join(' · ');
    const rating=ratingLabels[entry.rating]||'Feedback';
    return `<article class="feedback-report-item"><div class="feedback-report-header"><div class="feedback-report-primary"><b>${esc(entry.title)}</b><small>${esc(metadata||'Guide no longer available')}</small><span class="feedback-report-rating" data-rating="${ratingLabels[entry.rating]?entry.rating:'none'}">${esc(rating)}</span></div>${submittedLabel?`<time datetime="${esc(entry.submittedAt)}">${esc(submittedLabel)}</time>`:''}</div>${entry.reason?`<div class="feedback-report-reason"><span class="eyebrow">FEEDBACK CATEGORY</span><b>${esc(entry.reason)}</b></div>`:''}${entry.comment?`<p class="feedback-report-comment">${esc(entry.comment)}</p>`:''}</article>`;
  }).join('');
  const suggestions=requests.filter(request=>request.type==='knowledge-suggestion');
  const pendingSuggestions=suggestions.filter(request=>!request.archived&&!['Approved','Denied'].includes(request.status)).length;
  const approvedSuggestions=suggestions.filter(request=>request.status==='Approved').length;
  const declinedSuggestions=suggestions.filter(request=>request.status==='Denied').length;
  const archivedSuggestions=suggestions.filter(request=>request.archived).length;
  const archivedGuides=articles.filter(article=>article.archived).length;
  return `<div class="analytics-heading"><div class="page-title"><div class="eyebrow">ENS REPORTING</div><h1>Analytics</h1><p>See which guides are being used, what employees think, and where content needs attention.</p></div><div class="analytics-controls"><span class="analytics-scope"><i></i> ALL TIME · ${LOCAL_DEMO_MODE?'LOCAL DEMO':'POSTGRESQL'}</span><button class="btn analytics-export" data-action="export-analytics">↓ Export report</button></div></div>
    <div class="analytics-metrics">
      <article class="metric-card"><span class="eyebrow">PUBLISHED GUIDES</span><b>${guideCount}</b><small>${archivedGuides} archived · ${categoryStats.length} categories</small></article>
      <article class="metric-card"><span class="eyebrow">TOTAL GUIDE OPENS</span><b>${totalOpens.toLocaleString()}</b><small>All-time opens across published guides</small></article>
      <article class="metric-card"><span class="eyebrow">GUIDE ADOPTION</span><b>${adoptionRate===null?'—':`${adoptionRate}%`}</b><small>${openedGuides} of ${guideCount} guides opened at least once</small></article>
      <article class="metric-card"><span class="eyebrow">AVERAGE OPENS</span><b>${averageOpens}</b><small>Opens per published guide</small></article>
      <article class="metric-card"><span class="eyebrow">HELPFULNESS</span><b>${helpfulRate===null?'—':`${helpfulRate}%`}</b><small>${feedbackCount} feedback response${feedbackCount===1?'':'s'}</small></article>
      <article class="metric-card"><span class="eyebrow">NEEDS ATTENTION</span><b>${needingAttention}</b><small>${partly} partly helpful · ${notHelpful} not helpful</small></article>
    </div>
    <div class="analytics-detail-grid">
      <section class="panel chart-panel"><div class="analytics-panel-heading"><div><div class="eyebrow">CONTENT PERFORMANCE</div><h2>Most opened guides</h2></div><span class="chart-caption">${topGuides.length?`TOP ${topGuides.length}`:'NO OPENS YET'}</span></div>${topGuideRows||'<p class="analytics-empty">No guide opens have been recorded yet. Opening a guide will populate this ranking.</p>'}</section>
      <section class="panel chart-panel"><div class="analytics-panel-heading"><div><div class="eyebrow">EMPLOYEE FEEDBACK</div><h2>Rating breakdown</h2></div><span class="chart-caption">${feedbackCount} response${feedbackCount===1?'':'s'}</span></div>${feedbackCount?ratingRows:'<p class="analytics-empty">Feedback submitted on guide pages will appear here.</p>'}${feedbackReasons.length?`<div class="analytics-reason-list"><h3>Common feedback categories</h3>${feedbackReasons.map(([reason,count])=>`<div><span>${esc(reason)}</span><b>${count}</b></div>`).join('')}</div>`:''}</section>
    </div>
    <section class="panel analytics-table-panel"><div class="analytics-panel-heading"><div><div class="eyebrow">DEPARTMENT COMPARISON</div><h2>Guide reach by department</h2></div><span class="chart-caption">${departments.length} departments</span></div><p class="analytics-section-note">Adoption is the share of published guides in that department with at least one recorded open.</p><div class="analytics-table-wrap"><table class="analytics-table"><thead><tr><th scope="col">Department</th><th scope="col">Guides</th><th scope="col">Opened</th><th scope="col">Adoption</th><th scope="col">Total opens</th><th scope="col">Opens / guide</th><th scope="col">Helpful / partial / not</th></tr></thead><tbody>${departmentRows}</tbody></table></div></section>
    <section class="panel analytics-table-panel"><div class="analytics-panel-heading"><div><div class="eyebrow">TOPIC PERFORMANCE</div><h2>Opens by category</h2></div><span class="chart-caption">${totalOpens.toLocaleString()} total opens</span></div><div class="analytics-table-wrap"><table class="analytics-table"><thead><tr><th scope="col">Category</th><th scope="col">Guides</th><th scope="col">Opened</th><th scope="col">Total opens</th><th scope="col">Share of opens</th></tr></thead><tbody>${categoryRows}</tbody></table></div></section>
    <section class="panel analytics-table-panel"><div class="analytics-panel-heading"><div><div class="eyebrow">GUIDE DETAIL</div><h2>All published guides</h2></div><span class="chart-caption">${guideCount} guides</span></div><label class="analytics-guide-search">Find a guide<input id="analytics-guide-search" type="search" placeholder="Search title, department, or category"></label><div class="analytics-table-wrap"><table class="analytics-table analytics-guide-table"><thead><tr><th scope="col">Guide</th><th scope="col">Opens</th><th scope="col">Share</th><th scope="col">Feedback</th></tr></thead><tbody>${guideRows}</tbody></table></div><p class="analytics-empty" id="analytics-guide-search-empty" hidden>No guides match that search.</p></section>
    <section class="panel analytics-opportunity"><div class="analytics-panel-heading"><div><div class="eyebrow">CONTENT OPPORTUNITIES</div><h2>Guides with no recorded opens</h2></div><span class="chart-caption">${unopenedGuides.length} guide${unopenedGuides.length===1?'':'s'}</span></div><p class="analytics-section-note">These published guides have not been opened yet. They may be new, hard to find, or ready for a content review.</p>${unopenedGuides.length?`<details class="analytics-details"><summary>Review ${unopenedGuides.length} guide${unopenedGuides.length===1?'':'s'}</summary><ul class="analytics-unused-list">${unusedRows}</ul></details>`:'<p class="analytics-empty">Every published guide has at least one recorded open.</p>'}</section>
    <div class="analytics-detail-grid">
      <section class="panel feedback-report"><div class="analytics-panel-heading"><div><div class="eyebrow">EMPLOYEE FEEDBACK</div><h2>Feedback details</h2></div><span class="chart-caption">${feedbackCount} response${feedbackCount===1?'':'s'}</span></div>${feedbackRows||'<p class="analytics-empty">Feedback submitted on guide pages will appear here.</p>'}</section>
      <section class="panel analytics-requests"><div class="analytics-panel-heading"><div><div class="eyebrow">REQUEST ACTIVITY</div><h2>Support and guide suggestions</h2></div></div><div class="analytics-request-grid"><article><span>Open support requests</span><b>${report.openRequests}</b></article><article><span>Resolved support requests</span><b>${report.resolvedRequests}</b></article><article><span>Awaiting guide review</span><b>${pendingSuggestions}</b></article><article><span>Approved suggestions</span><b>${approvedSuggestions}</b></article><article><span>Declined suggestions</span><b>${declinedSuggestions}</b></article><article><span>Archived suggestions</span><b>${archivedSuggestions}</b></article></div></section>
    </div>
    <p class="demo-disclaimer analytics-data-note">This report uses ${LOCAL_DEMO_MODE?'local demo data stored in this browser':'PostgreSQL data'}. Guide opens are all-time totals; the app does not yet store dated open events, so trend charts are not available.</p>`;
}
function downloadAnalyticsReport(){
  const feedbackByGuide=new Map(Object.entries(feedback).map(([id,value])=>[id,typeof value==='string'?{rating:value}:value||{}]));
  const guides=active(),totalOpens=guides.reduce((sum,article)=>sum+actualUses(article),0);
  const rows=[['Department','Guide','Category','Opens','Share of opens','Feedback rating','Feedback reason','Feedback details','Feedback submitted']];
  for(const article of guides){
    const entry=feedbackByGuide.get(String(article.id))||{};
    const opens=actualUses(article),share=totalOpens?`${Math.round(opens/totalOpens*100)}%`:'';
    rows.push([departmentForArticle(article),article.title,article.category,opens,share,entry.rating||'',entry.reason||'',entry.comment||'',entry.submittedAt||'']);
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
  const prefs=load('ens_preferences',{digest:true,compact:false,darkMode:false});
  return `<div class="page-title"><div class="eyebrow">YOUR PREFERENCES</div><h1>Settings</h1></div><p class="page-intro">Manage your ENSight preferences and account.</p><section class="panel settings-panel"><div class="settings-row"><div><b>Weekly knowledge digest</b><p>Show an in-app roundup of new or updated guides every 7 days when you return. No email is sent.</p></div><label class="switch"><input type="checkbox" data-pref="digest" ${prefs.digest?'checked':''}><span></span></label></div><div class="settings-row"><div><b>Compact guide cards</b><p>Show more guide cards at once with a tighter layout.</p></div><label class="switch"><input type="checkbox" data-pref="compact" ${prefs.compact?'checked':''}><span></span></label></div><div class="settings-row"><div><b>Dark mode</b><p>Use a dark color scheme throughout ENSight on this browser.</p></div><label class="switch"><input type="checkbox" data-pref="darkMode" ${prefs.darkMode===true?'checked':''}><span></span></label></div><div class="settings-row motion-settings-row"><div><b>Interface animations</b><p>Choose full motion, reduced motion, or turn animations off.</p></div><label class="motion-slider"><input type="range" min="0" max="2" step="1" value="${motionLevel}" data-motion-level aria-label="Interface animation level" aria-valuetext="${motionLevels[motionLevel]}"><output data-motion-value aria-live="polite">${motionLevels[motionLevel]}</output><span class="motion-stops" aria-hidden="true"><span>Off</span><span>Reduced</span><span>Full</span></span></label></div><div class="settings-row"><div><b>Signed in as ${esc(username)}</b><p>${role==='admin'?'Administrator':'Employee'} account · ${LOCAL_DEMO_MODE?'local demo identity; no password is checked':'session expires after 8 hours'}.</p></div><button class="text-action" data-action="logout">Sign out →</button></div></section>${accountManagementPanel()}<p class="demo-disclaimer">${LOCAL_DEMO_MODE?'Demo identity only; no account authentication is active.':'Your account is authenticated by the ENSight PostgreSQL service.'} Preferences are stored in this browser.</p>`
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
  return `<form class="article-feedback" id="guide-feedback-form" data-id="${a.id}"><div class="feedback-heading"><b>Was this guide useful?</b><p>Tell us what worked or what needs changing.</p></div><fieldset><legend>How useful was this guide?</legend><div class="feedback-ratings">${ratings.map(([value,label])=>`<label class="feedback-rating"><input type="radio" name="rating" value="${value}" ${entry.rating===value?'checked':''} required><span>${label}</span></label>`).join('')}</div></fieldset><label class="feedback-reason">What should we change?<select name="reason"><option value="">Choose an option (optional)</option>${reasons.map(reason=>`<option ${entry.reason===reason?'selected':''}>${reason}</option>`).join('')}</select></label><label class="feedback-comment">More detail<textarea name="comment" maxlength="600" rows="3" placeholder="What was missing or unclear?">${esc(entry.comment||'')}</textarea></label><small class="feedback-note">Do not include passwords, MFA codes, or other sensitive information.</small><button class="btn">${saved?'Update feedback':'Send feedback'}</button></form>`;
}
function detail(a){
  const isSaved=savedGuideIds.includes(String(a.id));
  return `<div class="detail-layout detail-only"><article class="detail"><div class="eyebrow">${ico(a.category)} &nbsp; ${esc(a.category)} · ${esc(a.time)} read</div><div class="guide-title-row"><h1>${esc(a.title)}</h1><button class="save-guide-button ${isSaved?'is-saved':''}" type="button" data-action="toggle-saved-guide" data-guide-id="${esc(a.id)}" aria-pressed="${isSaved}"><span aria-hidden="true">${isSaved?'✓':'＋'}</span>${isSaved?'Remove from My Workspace':'Save to My Workspace'}</button></div><p class="summary">${esc(a.summary)}</p>${guideVideo(a)}<div class="eyebrow" style="margin:24px 0 6px">GUIDE STEPS · ${stepsDone.size} OF ${a.steps.length} CHECKED</div><h2>Try these steps</h2>${a.steps.map((s,i)=>`<button class="step ${stepsDone.has(i)?'done':''}" data-step="${i}"><span class="n">${stepsDone.has(i)?'✓':String(i+1).padStart(2,'0')}</span><span class="words"><b>STEP ${i+1}</b><br>${esc(s)}</span></button>`).join('')}${feedbackForm(a)}</article></div>`
}
function assistant(){return `<div class="page-title"><div class="eyebrow">ENS TROUBLESHOOTING ASSISTANT</div><h1>Search the guides with <em>CaptENS.</em></h1><p>Find published guidance and similar resolved support incidents.</p></div><section class="assistant"><div class="captens-banner"><span class="captens-mark">C</span><div><b>ENSight knowledge search</b><p>Describe an issue or choose an example. CaptENS searches guides and the available ticket library.</p></div><span class="captens-status">DEMO TICKETS</span></div><div class="chatbox" id="chat" aria-live="polite"><div class="bot-msg"><b>What’s not working?</b><p>Name the app or device, describe what happened, and include any error message. Don’t include passwords or MFA codes.</p></div><div class="suggestions" id="assistant-suggestions">${['Outlook is not syncing','Teams camera or microphone issue','Connect to Wi-Fi or VPN','Reset my password'].map(s=>`<button type="button" data-ask="${esc(s)}">${esc(s)}</button>`).join('')}</div><form class="compose" id="ask-form"><input id="ask-input" maxlength="500" autocomplete="off" placeholder="Describe the issue, app, or error…" aria-label="Describe your IT issue"><button class="btn">Search knowledge →</button></form></div><p class="assistant-disclaimer">Ticket matches are labeled demo examples until a SupportENS API or export is connected. CaptENS does not use an external AI service.</p></section>`}
const noticeHubStorageKey='ens_notice_hub_state';
let noticeRefreshInFlight=false,noticeHubMutationVersion=0;
const demoNoticeState={
  notices:[{id:'demo-notice-maintenance',title:'Planned network maintenance',body:'Routine updates are scheduled for Saturday from 20:00 to 22:00. Wired access may drop briefly during the work. Contact the Infrastructure team if you have issues afterward.',department:'Infrastructure',createdBy:'Infrastructure team',createdAt:new Date().toISOString(),demo:true}],
  messages:[{id:'demo-chat-infrastructure',message:'I’ve had a couple of reports of VPN drops this morning. If you’re seeing the same, share the device name and approximate time here so we can compare logs.',department:'Infrastructure',guideId:'',guideTitle:'',createdBy:'Infrastructure team',createdAt:new Date().toISOString(),demo:true}]
};
const noticeDismissalsStorageKey=()=>`ens_dismissed_notices:${encodeURIComponent(username.trim().toLowerCase())}`;
function localNoticeHubState(){
  const saved=load(noticeHubStorageKey,null);
  if(!saved||!Array.isArray(saved.notices)||!Array.isArray(saved.messages))return demoNoticeState;
  return {
    notices:saved.notices.map(notice=>notice.id==='demo-notice-welcome'?demoNoticeState.notices[0]:notice),
    messages:saved.messages.map(message=>message.id==='demo-chat-welcome'?demoNoticeState.messages[0]:message)
  }
}
function noticeDate(value){
  const timestamp=Date.parse(value);
  if(!Number.isFinite(timestamp))return 'Just now';
  const date=new Date(timestamp),today=new Date(),time=date.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
  const isSameDay=date.getFullYear()===today.getFullYear()&&date.getMonth()===today.getMonth()&&date.getDate()===today.getDate();
  const yesterday=new Date(today);yesterday.setDate(today.getDate()-1);
  const isYesterday=date.getFullYear()===yesterday.getFullYear()&&date.getMonth()===yesterday.getMonth()&&date.getDate()===yesterday.getDate();
  if(isSameDay)return `Today · ${time}`;
  if(isYesterday)return `Yesterday · ${time}`;
  return `${date.toLocaleDateString([],{month:'short',day:'numeric',...(date.getFullYear()===today.getFullYear()?{}:{year:'numeric'})})} · ${time}`
}
function renderNewNoticePopup(notice){
  document.querySelector('#new-notice-popup')?.remove();
  const popup=document.createElement('aside');
  popup.id='new-notice-popup';
  popup.className='new-notice-popup';
  popup.setAttribute('role','status');
  popup.innerHTML=`<div class="new-notice-popup-heading">New announcement</div><b>${esc(notice.title)}</b><p>${esc(notice.body)}</p><small>${esc(notice.department==='*'?'All departments':notice.department)} · ${esc(notice.createdBy||'Team member')}</small><button type="button" class="new-notice-popup-dismiss" data-action="dismiss-new-notice" data-notice-id="${esc(notice.id)}">Dismiss</button>`;
  document.body.append(popup)
}
async function showPendingNewNotice(){
  try{
    const state=LOCAL_DEMO_MODE?localNoticeHubState():await databaseRequest(`/api/notice-hub?department=${encodeURIComponent(activeDepartment)}`);
    if(!Array.isArray(state.notices))throw new Error('The Notice Hub API returned incomplete notice data');
    notices=state.notices;
    const storedDismissals=load(noticeDismissalsStorageKey(),[]);
    const dismissed=new Set(Array.isArray(storedDismissals)?storedDismissals.map(String):[]);
    const pending=notices.filter(notice=>(notice.department==='*'||notice.department===activeDepartment)&&!notice.demo&&!dismissed.has(String(notice.id)))
      .sort((a,b)=>(Date.parse(b.createdAt)||0)-(Date.parse(a.createdAt)||0));
    if(pending.length)renderNewNoticePopup(pending[0])
  }catch(error){
    console.error('[ENSight Notice Hub sign-in notices]',error);
    toast(`New notices could not be loaded: ${error.message}`)
  }
}
function openNoticeDeleteConfirmation(notice){
  document.querySelector('#modal-root').innerHTML=`<div class="modal-back"><section class="modal notice-delete-modal" role="alertdialog" aria-modal="true" aria-labelledby="notice-delete-title"><div class="modal-head"><h2 id="notice-delete-title">Delete this notice?</h2><button class="close" type="button" data-close aria-label="Close dialog">×</button></div><p class="page-intro"><b>${esc(notice.title)}</b> will be permanently removed from the Notice Hub.</p><div class="category-form-actions"><button class="btn outline" type="button" data-close>Cancel</button><button class="btn notice-delete-confirm" type="button" data-action="confirm-delete-notice" data-notice-id="${esc(notice.id)}">Delete notice</button></div></section></div>`
}
function noticeHubContent(){
  clearNoticeImageObjectUrls();
  const visibleNotices=notices.filter(notice=>notice.department==='*'||notice.department===activeDepartment);
  const visibleMessages=noticeMessages.filter(message=>message.department==='*'||message.department===activeDepartment);
  const noticeList=visibleNotices.map(notice=>`<article class="notice-card"><div class="notice-meta"><span>${notice.demo?'Sample':'For '+(notice.department==='*'?'all departments':notice.department)}</span><time>${esc(noticeDate(notice.createdAt))}</time></div><h3>${esc(notice.title)}</h3><p>${esc(notice.body)}</p><div class="notice-card-footer"><small>Posted by ${esc(notice.createdBy||'Team member')}</small>${role==='admin'?`<button type="button" class="notice-delete-button" data-action="delete-notice" data-notice-id="${esc(notice.id)}">Delete</button>`:''}</div></article>`).join('');
  const chatList=visibleMessages.map(message=>{
    const guide=articles.find(article=>String(article.id)===String(message.guideId));
    const image=message.imageId?`<figure class="notice-chat-attachment"><img ${LOCAL_DEMO_MODE?`data-local-notice-image="${esc(message.imageId)}"`:`src="/api/notice-images/${encodeURIComponent(message.imageId)}"`} alt="${esc(message.imageName||'Shared image')}"><figcaption>${esc(message.imageName||'Shared image')}</figcaption></figure>`:'';
    return `<article class="notice-chat-message ${message.demo?'is-demo':''}"><div><b>${esc(message.createdBy||'Team member')}</b><time>${esc(noticeDate(message.createdAt))}</time>${message.demo?'<span>Sample</span>':''}</div>${message.message?`<p>${esc(message.message)}</p>`:''}${image}${message.guideId?`<button class="text-action" type="button" data-open="${esc(message.guideId)}">${esc(guide?.title||message.guideTitle||'Open linked guide')} →</button>`:''}</article>`
  }).join('');
  const noticeRoot=document.querySelector('#notice-list');
  if(noticeRoot)noticeRoot.innerHTML=noticeList||'<p class="empty">No notices for this department yet.</p>';
  const chatRoot=document.querySelector('#notice-chat');
  if(chatRoot){
    const atBottom=chatRoot.scrollHeight-chatRoot.scrollTop<=chatRoot.clientHeight+30;
    chatRoot.innerHTML=chatList||'<p class="empty">No team messages yet. Start the conversation.</p>';
    if(atBottom)chatRoot.scrollTop=chatRoot.scrollHeight;
    if(LOCAL_DEMO_MODE)loadNoticeChatImages()
  }
}
function noticeHubPage(){
  if(LOCAL_DEMO_MODE){const state=localNoticeHubState();notices=state.notices;noticeMessages=state.messages}
  const departmentOptions=[...departments.map(department=>`<option value="${esc(department.name)}" ${department.name===activeDepartment?'selected':''}>${esc(department.name)}</option>`)];
  const guideOptions=active().map(article=>`<option value="${esc(article.id)}" data-search="${esc(`${article.title} ${departmentForArticle(article)} ${article.category}`.toLocaleLowerCase())}">${esc(article.title)} — ${esc(departmentForArticle(article))}</option>`).join('');
  return `<div class="page-title notice-hub-title"><div class="eyebrow">TEAM UPDATES</div><h1>Notice <em>Hub</em></h1><p>Department announcements and a shared place to discuss them.</p></div><div class="notice-hub-layout">
    <section class="notice-panel notice-announcements-panel" aria-labelledby="notice-announcements-heading">
      <header class="notice-section-banner"><div><h2 id="notice-announcements-heading">Announcements</h2><p>Updates for ${esc(activeDepartment)} and all departments.</p></div><span id="notice-sync-status">${LOCAL_DEMO_MODE?'Saved in this browser':'Live'}</span></header>
      <div class="notice-list" id="notice-list"></div>
      <details class="notice-compose-disclosure">
        <summary><span>Post an announcement</span><small>Share an update with a department or everyone</small></summary>
        <form class="form notice-compose" id="notice-form"><label>Title<input name="title" maxlength="160" required placeholder="e.g. Planned network maintenance"></label><label>Share with<select name="department"><option value="*">All departments</option>${departmentOptions.join('')}</select></label><label>Announcement<textarea name="body" rows="4" maxlength="2000" required placeholder="What is changing, when, and who is affected?"></textarea></label><button class="btn">Publish announcement</button></form>
      </details>
    </section>
    <aside class="notice-community-banner" aria-label="The Notice Hub connects updates with team conversations">
      <img src="/images/hero/south-africa/sandton-skyline.jpg" alt="Sandton skyline in Johannesburg, South Africa" loading="lazy">
      <div class="notice-community-banner-copy"><span>BETTER CONNECTED, EVERY DAY</span><h2>Stay in the know.<br>Keep the conversation going.</h2><p>Announcements set the context — your team chat is right below.</p></div>
    </aside>
    <section class="notice-panel notice-chat-panel" aria-labelledby="notice-chat-heading">
      <header class="notice-section-banner notice-chat-banner"><div><h2 id="notice-chat-heading">${esc(activeDepartment)} chat</h2><p>Ask a question, share a screenshot, or link a guide.</p></div><span class="notice-live-indicator">${LOCAL_DEMO_MODE?'Demo':'Live'}</span></header>
      <p class="notice-chat-intro">Visible to this department and participants from all departments. Do not share passwords or MFA codes.</p>
      <div class="notice-chat-feed" id="notice-chat" aria-live="polite"></div>
      <form class="form notice-chat-compose" id="notice-chat-form">
        <label>Message<textarea name="message" rows="2" maxlength="1000" placeholder="Write a message…"></textarea></label>
        <details class="notice-chat-options">
          <summary>Add a guide or screenshot</summary>
          <label>Search guides<input id="notice-guide-search" type="search" autocomplete="off" placeholder="Search by title or department"></label>
          <label>Link a published guide<select name="guideId" id="notice-guide-select"><option value="">No guide selected</option>${guideOptions}</select></label>
          <label class="notice-image-upload">Attach screenshot<input id="notice-image-input" name="image" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><small>PNG, JPEG, WebP, or GIF · max 5 MB</small></label>
          <div id="notice-image-preview" class="notice-image-preview" hidden></div>
        </details>
        <div class="notice-chat-submit"><button class="btn">Send message</button></div>
      </form>
    </section>
  </div><p class="notice-disclaimer">${LOCAL_DEMO_MODE?'Demo updates are saved only in this browser.':'Updates are shared through ENSight; department access follows the selected department.'}</p>`
}
function saveLocalNoticeHubState(){
  localStorage.setItem(noticeHubStorageKey,JSON.stringify({notices, messages:noticeMessages}))
}
async function refreshNoticeHub(){
  if(noticeRefreshInFlight)return;
  noticeRefreshInFlight=true;
  const requestedDepartment=activeDepartment,mutationVersion=noticeHubMutationVersion;
  try{
    const previousNotices=JSON.stringify(notices),previousMessages=JSON.stringify(noticeMessages);
    if(LOCAL_DEMO_MODE){const state=localNoticeHubState();notices=state.notices;noticeMessages=state.messages}
    else{
      const state=await databaseRequest(`/api/notice-hub?department=${encodeURIComponent(requestedDepartment)}`);
      if(!Array.isArray(state.notices)||!Array.isArray(state.messages))throw new Error('The Notice Hub API returned incomplete data');
      if(page!=='NoticeHub'||requestedDepartment!==activeDepartment||mutationVersion!==noticeHubMutationVersion)return;
      notices=state.notices;noticeMessages=state.messages
    }
    if(page==='NoticeHub'){
      const changed=previousNotices!==JSON.stringify(notices)||previousMessages!==JSON.stringify(noticeMessages);
      if(changed)noticeHubContent();
      const status=document.querySelector('#notice-sync-status');
      if(status&&(LOCAL_DEMO_MODE||changed||status.textContent.startsWith('Could not update')))status.textContent=LOCAL_DEMO_MODE?'Saved in this browser':'Updated '+new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})
    }
  }catch(error){
    console.error(`[ENSight Notice Hub ${LOCAL_DEMO_MODE?'local demo':'PostgreSQL'}]`,error);
    const status=document.querySelector('#notice-sync-status');
    if(status)status.textContent='Could not update · retrying'
  }finally{noticeRefreshInFlight=false}
}
window.addEventListener('storage',event=>{
  if(event.key===noticeHubStorageKey&&page==='NoticeHub')refreshNoticeHub()
});
function requestPage(){
  const samples=[...requests.filter(request=>request.type!=='knowledge-suggestion'),
    {id:'ENS-2048',title:'Access to shared project folder',category:'Account access',status:'In progress',sample:true},
    {id:'ENS-1982',title:'Teams camera not detected',category:'Microsoft 365',status:'Resolved',sample:true}
  ];
  const rows=samples.map(request=>`<article class="request-row"><div class="request-details"><b>${esc(request.title)}</b><small><span>${esc(request.id)}</span><span aria-hidden="true">·</span><span>${esc(request.category)}</span>${request.sample?'<span class="request-sample">Example</span>':''}</small>${request.videoId?`<p class="request-video-detail">Video included: <b>${esc(request.videoTitle||'YouTube video')}</b> · ${esc(request.videoSource||'YouTube')}</p>`:''}</div><span class="request-status" data-status="${esc(request.status)}">${esc(request.status)}</span></article>`).join('');
  return `<div class="requests-heading"><div class="page-title"><div class="eyebrow">YOUR SUPPORT</div><h1>My <em>requests.</em></h1><p>Check the status of your requests here.</p></div><button class="btn requests-new" data-action="request">＋ Suggest a guide</button></div><section class="request-list" aria-label="Your support requests">${rows}</section><p class="demo-disclaimer request-disclaimer">Your guide suggestions are saved ${LOCAL_DEMO_MODE?'in this browser for local demo review':'in PostgreSQL'}. Example tickets are shown for demonstration; guide suggestions are reviewed separately.</p>`;
}
function admin(){
  const rows=articles.map(a=>`<div class="manage-row" data-admin-search="${esc(`${a.title} ${departmentForArticle(a)} ${a.category}`.toLowerCase())}"><div class="manage-title"><b>${esc(a.title)}${a.archived?' <em>Archived</em>':''}${a.isSop?' <span class="sop-tag">SOP</span>':''}</b><small>${esc(departmentForArticle(a))} · ${esc(a.category)} · ${esc(a.updated||'Knowledge guide')}</small></div><button data-edit="${a.id}">Edit</button><button data-archive="${a.id}">${a.archived?'Restore':'Archive'}</button></div>`).join('');
  const categoryRows=categories.map(category=>`<button type="button" class="admin-category-item admin-category-button" data-edit-category="${esc(category)}"><div><b>${esc(category)}</b><small>${active().filter(a=>a.category===category).length} active guides</small></div><span>Edit →</span></button>`).join('');
  const departmentRows=departments.map(department=>{
    const guideCount=active().filter(article=>departmentForArticle(article)===department.name).length;
    const resourceCount=(department.resources||[]).length;
    return `<button type="button" class="admin-category-item admin-department-button" data-admin-department="${esc(department.name)}"><span class="admin-department-symbol" aria-hidden="true">${esc(department.icon)}</span><div><b>${esc(department.name)}</b><small>${guideCount} ${guideCount===1?'guide':'guides'} · ${resourceCount} ${resourceCount===1?'resource':'resources'}</small></div><span>Manage →</span></button>`
  }).join('');
  const pendingCount=requests.filter(request=>request.type==='knowledge-suggestion'&&!request.archived&&!['Approved','Denied'].includes(request.status)).length;
  const trackedSops=articles.filter(article=>article.isSop);
  const sopRows=trackedSops.map(article=>`<article class="sop-management-row"><div><b>${esc(article.title)}</b><small>${esc(departmentForArticle(article))} · ${esc(article.category)} · Version ${Number(article.sopVersion)||1}</small>${article.reviewRequired?`<span class="sop-review-alert">Review requested: ${esc(article.reviewReason||'Related content changed')}</span>`:'<span class="sop-review-current">Current</span>'}</div><div class="sop-management-actions"><button class="btn outline" type="button" data-action="sop-history" data-sop-id="${esc(article.id)}">History</button>${article.reviewRequired?`<button class="btn" type="button" data-action="mark-sop-reviewed" data-sop-id="${esc(article.id)}">Mark reviewed</button>`:''}</div></article>`).join('');
  return `<div class="page-title">
      <div class="eyebrow">ENSIGHT DEMO · ADMIN</div><h1>Administration</h1><p>Choose what you want to update.</p>
    </div>
    <div class="admin-shortcuts admin-quick-actions">
      <button class="admin-shortcut" data-action="new-article"><span class="shortcut-symbol">＋</span><b>Add a guide</b><small>Create a guide for a department.</small></button>
      <button class="admin-shortcut" data-action="admin-department-list"><span class="shortcut-symbol">◫</span><b>Manage departments</b><small>Add a department or update its content.</small></button>
      <button class="admin-shortcut" data-page="Queue"><span class="shortcut-symbol">✓</span><b>Review suggestions ${pendingCount?`(${pendingCount})`:''}</b><small>Approve or decline submitted guide ideas.</small></button>
    </div>
    <section class="admin-panel admin-category-panel" id="admin-departments">
      <div class="panel-heading"><div><div class="eyebrow">DEPARTMENTS</div><h2>Department workspaces</h2></div><button class="btn" type="button" data-action="new-department">＋ Add department</button></div>
      <p class="page-intro">Choose a department to manage its overview, pages, and resource library together.</p>
      <div class="admin-category-list admin-department-list">${departmentRows}</div>
    </section>
    <section class="admin-panel admin-category-panel" id="admin-guides">
      <div class="panel-heading"><div><div class="eyebrow">CONTENT</div><h2>Guides and categories</h2></div><div class="admin-library-actions"><button class="btn" data-action="new-article">＋ Add guide</button><button class="btn outline" data-action="new-category">＋ Add category</button></div></div>
      <details class="admin-details">
        <summary>Manage categories (${categories.length})</summary>
        <p class="admin-submenu-description">Select a card to rename or delete a category. When deleting one in use, move its guides and suggestions to another category.</p>
        <div class="admin-category-list">${categoryRows}</div>
      </details>
      <details class="admin-details">
        <summary>Manage guides (${articles.length})</summary>
        <p class="admin-submenu-description">Search by title, department or category. Edit a guide to update it, or archive it to hide it from members.</p>
        <label class="admin-guide-search">Find a guide<input id="admin-guide-search" type="search" placeholder="Search title, department, or category"></label>
        <div class="admin-library">${rows}</div>
      </details>
      <div class="admin-secondary-actions"><button class="text-action" data-page="Analytics">Open analytics →</button><span>Changes are saved ${LOCAL_DEMO_MODE?'in this browser':'to PostgreSQL'}.</span></div>
    </section>
    <section class="admin-panel sop-management-panel">
      <div class="panel-heading"><div><div class="eyebrow">STANDARD OPERATING PROCEDURES</div><h2>SOP versions and review</h2></div><span class="sop-count">${trackedSops.length} tracked</span></div>
      <p class="page-intro">Track a guide as an SOP to keep version history. Changes to other guides in the same category flag it for review.</p>
      <div class="sop-management-list">${sopRows||'<p class="empty">No SOPs are tracked. Edit a guide and select “Track as SOP” to begin.</p>'}</div>
    </section>`;
}
function loginView(){
  const demoAccounts=LOCAL_DEMO_MODE?'<div class="login-demo-accounts"><b>Demo sign-ins</b><span>admin — Administrator</span><span>user1 — Infrastructure</span><span>user2 — Assets</span><span>user3 — IT Service Delivery</span><span>user4 — Applications</span></div>':'';
  return `<section class="login-screen"><div class="login-brand"><div class="login-slides" aria-hidden="true">${Array.from({length:5},()=>'<div class="login-slide"></div>').join('')}</div><div class="login-top"><img src="/images/ens-logo.svg" alt="ENS"><span>SIGN IN</span></div><div class="login-center"><div class="ens-word"><span class="ens-highlight">ENS</span>ight</div><div class="login-product-name">Learning Academy &amp; Knowledge Hub</div><div class="yellow-rule"></div><div class="tagline">DEPARTMENT GUIDES &amp; TRAINING</div><p>Find the guides, procedures and learning resources for your department.</p></div><div class="login-foot"><span>ENSIGHT · ENS LEARNING PLATFORM</span><span>© 2026 ENS</span></div></div><div class="login-yellow"><section class="login-card"><div class="welcome-label">— &nbsp; ${LOCAL_DEMO_MODE?'LOCAL DEMO ACCESS':'SECURE ACCOUNT ACCESS'}</div><h1>Sign in to ENSight</h1><p>${LOCAL_DEMO_MODE?'Enter admin or a department user ID. Passwords are not checked in this local demo.':'Enter your ENSight username and password to continue.'}</p><form class="login-form" id="login-form"><label>Username<input name="username" required minlength="3" maxlength="64" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${LOCAL_DEMO_MODE?'admin or user1-user4':'Your username'}"></label>${LOCAL_DEMO_MODE?'':'<label>Password<div class="password-field"><input name="password" type="password" required minlength="12" maxlength="256" autocomplete="current-password" placeholder="Your password"><button type="button" data-toggle-password aria-label="Show password">Show</button></div></label>'}${demoAccounts}<div class="login-error" role="alert" hidden></div><button class="microsoft-btn" type="submit">${LOCAL_DEMO_MODE?'Open demo':'Sign in securely'} <span aria-hidden="true">→</span></button><div class="login-security"><span>${LOCAL_DEMO_MODE?'Local browser demo; no authentication':'Protected account session'}</span><span>${LOCAL_DEMO_MODE?'Use admin for administration':'Contact your ENS administrator for access'}</span></div></form></section></div></section>`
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
  clearInterval(noticePollingTimer);
  noticePollingTimer=0;
  const mainElement=document.querySelector('.main');
  mainElement.classList.remove('learning-page-dock-active');
  mainElement.querySelector(':scope > .learning-page-actions-container')?.remove();
  mainElement.querySelector(':scope > .learning-page-actions')?.remove();
  clearResourceObjectUrls();
  clearLearningPageObjectUrls();
  clearNoticeImageObjectUrls();
  clearNoticeImagePreview();
  applyDarkModePreference();
  if(!role){
    document.querySelector('#new-notice-popup')?.remove();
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
  if(role!=='admin'&&['Admin','DepartmentAdmin','Queue','Analytics'].includes(page))page='Home';
  updateQueueUnreadCount();
  const viewKey=`${role}:${document.body.dataset.department}:${current?`article:${current.id}`:page==='LearningStage'?`learning-stage:${currentLearningStageId}`:page}`;
  const showLoginArrival=!renderedViewKey||renderedViewKey==='login';
  const showViewTransition=Boolean(renderedViewKey)&&renderedViewKey!=='login'&&renderedViewKey!==viewKey;
  renderedViewKey=viewKey;
  const identity=document.querySelector('.sidebar-user div');
  if(identity)identity.innerHTML=`<b>${esc(username)}</b><small>${role==='admin'?'Administrator':'Employee'}</small>`;
  const footerAuth=document.querySelector('footer span');
  if(footerAuth)footerAuth.textContent=LOCAL_DEMO_MODE?'Local demo · no account authentication':'Secure username and password sign-in';
  const departmentLabel=document.querySelector('#department-label');
  if(departmentLabel)departmentLabel.textContent=activeDepartment.toUpperCase();
  document.querySelector('#crumb-page').textContent=current?'Knowledge Page':({Home:'Overview',Department:'Department Space',KnowledgeHub:'Knowledge Hub',LearningPath:'Learning Paths',LearningStage:'Learning Page',Resources:'Department Resources',DepartmentAdmin:'Department Workspace',Workspace:'My Learning Workspace',Articles:'Browse Guides',Categories:'Categories',Assistant:'Reference Assistant',NoticeHub:'Notice Hub',NewRequest:'Suggest a Guide',Requests:'My Requests',Admin:'Administration',Queue:'Guide Review',Analytics:'Analytics',Settings:'Settings'}[page]||'Overview');
  const activeNavPage=['KnowledgeHub','LearningPath','LearningStage','Resources','Articles','Categories'].includes(page)?'KnowledgeHub':page==='DepartmentAdmin'?'Admin':page;
  document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===activeNavPage));
  let views={Home:home,Department:departmentPage,KnowledgeHub:knowledgeHubPage,LearningPath:learningPathPage,LearningStage:learningStagePage,Resources:resourceLibraryPage,DepartmentAdmin:departmentAdminPage,Workspace:workspacePage,Articles:articleList,Categories:categoriesPage,Assistant:assistant,NoticeHub:noticeHubPage,NewRequest:requestFormPage,Requests:requestPage,Admin:admin,Queue:queuePage,Analytics:analyticsPage,Settings:settingsPage};
  const app=document.querySelector('#app');
  app.innerHTML=current?detail(current):(views[page]||home)();
  if(LOCAL_DEMO_MODE)app.insertAdjacentHTML('afterbegin','<aside class="local-demo-banner" role="status"><b>LOCAL DEMO</b><span>Changes are saved only in this browser. No database or real account authentication is used.</span></aside>');
  if(page==='Home'&&weeklyDigestDue())app.insertAdjacentHTML('afterbegin',weeklyDigestBanner());
  if(page==='NoticeHub'){
    noticeHubContent();
    if(!LOCAL_DEMO_MODE){refreshNoticeHub();noticePollingTimer=window.setInterval(refreshNoticeHub,5000)}
  }
  if(current?.videoId)scheduleVideoPreconnect(String(current.videoId));
  const heroSearch=document.querySelector('.hero-search');
  if(heroSearch)heroSearch.insertAdjacentHTML('beforeend','<div class="search-suggestions" id="hero-search-suggestions" role="listbox"></div>');
  if(page!=='Home'){
    const backBar=document.createElement('div');
    backBar.className='view-backbar';
    const knowledgeHubSubpage=['LearningPath','LearningStage','Resources','Articles','Categories'].includes(page);
    const departmentAdminSubpage=page==='DepartmentAdmin';
    backBar.innerHTML=`<button type="button" class="view-back-button" data-action="back" aria-label="Go back"><span aria-hidden="true">←</span><b>Back</b></button><span class="view-back-current">${esc(current?'Knowledge Page':({KnowledgeHub:'Knowledge Hub',Department:'Department Space',LearningPath:'Learning Paths',LearningStage:'Learning Page',Resources:'Department Resources',DepartmentAdmin:'Department Workspace',Workspace:'My Learning Workspace',Articles:'Browse Guides',Categories:'Categories',Assistant:'Reference Assistant',NoticeHub:'Notice Hub',NewRequest:'Suggest a Guide',Requests:'My Requests',Admin:'Administration',Queue:'Guide Review',Analytics:'Analytics',Settings:'Settings'}[page]||'Page'))}</span><button type="button" class="view-overview-button" data-page="${knowledgeHubSubpage?'KnowledgeHub':departmentAdminSubpage?'Admin':'Home'}">${knowledgeHubSubpage?'Back to Knowledge Hub':departmentAdminSubpage?'Back to Administration':'Back to overview'} <span aria-hidden="true">→</span></button>`;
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
  if(page==='LearningStage'&&!current)renderLearningPageAttachments();
  document.querySelector('#profile-menu')?.remove()
  const learningPageActions=app.querySelector('.learning-page-actions');
  if(learningPageActions){
    const actionsContainer=document.createElement('div');
    actionsContainer.className='learning-page-actions-container';
    actionsContainer.append(learningPageActions);
    mainElement.classList.add('learning-page-dock-active');
    mainElement.insertBefore(actionsContainer,mainElement.querySelector('footer'));
    app.scrollTop=0;
    window.scrollTo(0,0)
  }
}
function toast(msg){let el=document.createElement('div');el.className='toast';el.textContent=msg;document.body.append(el);setTimeout(()=>{el.classList.add('toast-exit');setTimeout(()=>el.remove(),320)},2080)}
function openModal(type,a){
  editing=type==='article'?(a||null):null;
  let body;
  if(type==='department')body=`<div class="modal-head"><h2>Choose your department</h2><button class="close" data-close>×</button></div><p class="page-intro">ENSight personalises recommended learning and department pages for the space you select.</p><div class="department-switcher">${departments.map(department=>`<button class="department-choice ${department.name===activeDepartment?'selected':''}" data-select-department="${esc(department.name)}"><span>${department.icon}</span><div><b>${esc(department.name)}</b><small>${esc(department.focus)}</small></div>${department.name===activeDepartment?'✓':''}</button>`).join('')}</div>`;
  else if(type==='department-delete'){
    const name=String(a||''),department=departments.find(item=>item.name===name),destinations=departments.filter(item=>item.name!==name);
    if(!department){body='<div class="modal-head"><h2>Department not found</h2><button class="close" data-close>×</button></div><p class="page-intro">This department may already have been deleted.</p>'}
    else{
      const guideCount=articles.filter(article=>departmentForArticle(article)===name).length;
      const resourceCount=(department.resources||[]).length;
      const personalCount=personalGuides.filter(guide=>guide.department===name).length;
      const destination=destinations.find(item=>item.name===activeDepartment)?.name||destinations[0]?.name||'';
      body=`<div class="modal-head"><h2>Delete department</h2><button class="close" data-close>×</button></div>
        <p class="page-intro">Delete <b>${esc(name)}</b>? Its guides, learning resources, and personal drafts will be moved to another department so the content is kept.</p>
        <p class="category-usage-note">${guideCount} ${guideCount===1?'guide':'guides'}, ${resourceCount} ${resourceCount===1?'learning resource':'learning resources'}, and ${personalCount} ${personalCount===1?'personal draft':'personal drafts'} will be moved.</p>
        <form class="form" id="department-delete-form" data-department="${esc(name)}">
          <label>Move content to<select name="destination" required>${destinations.map(item=>`<option value="${esc(item.name)}" ${item.name===destination?'selected':''}>${esc(item.name)}</option>`).join('')}</select></label>
          <div class="category-form-actions"><button type="button" class="btn outline" data-close>Cancel</button><button class="btn category-delete-button">Delete department</button></div>
        </form>`;
    }
  }
  else if(type==='department-admin'||type==='department-create'){
    const isNew=type==='department-create';
    const department=isNew
      ?{name:'',icon:departmentIconChoices[0].symbol,focus:'',overview:'',responsibilities:[],environment:[],pages:[],learningStages:normalizeLearningPathStages(),resources:[]}
      :departments.find(item=>item.name===String(a||activeDepartment))||departments[0];
    body=`<div class="modal-head"><h2>${isNew?'Add department':'Edit department'}</h2><button class="close" data-close>×</button></div>
      <p class="page-intro">${isNew?'Create a department space that people can use across guides and learning resources.':'Editing <b>'+esc(department.name)+'</b>. Update the main details here; optional content is below.'}</p>
      <form class="form" id="department-admin-form" data-new-department="${isNew}">
        ${isNew?'<label>Department name<input name="department" required maxlength="60" placeholder="e.g. Training/ Testing department"></label>':`<input type="hidden" name="department" value="${esc(department.name)}">`}
        <label>Department focus<input name="focus" required value="${esc(department.focus)}"></label>
        <label>Overview<textarea name="overview" required rows="3">${esc(department.overview)}</textarea></label>
        <details class="admin-details">
          <summary>More department settings</summary>
          <div class="admin-details-content">
            <p class="admin-submenu-description">Optional settings that shape what department members see. Leave a field unchanged if you are not sure.</p>
            <label>Department symbol<select name="icon">${departmentIconOptions(department.icon)}</select><small>Choose the symbol shown on the department card and learning pages.</small></label>
            <label>Responsibilities<textarea name="responsibilities" rows="4">${esc((department.responsibilities||[]).join('\n'))}</textarea><small>Write one responsibility per line.</small></label>
            <label>Tools and environment<textarea name="environment" rows="4">${esc((department.environment||[]).join('\n'))}</textarea><small>Write one tool or system per line.</small></label>
          </div>
        </details>
        <button class="btn">${isNew?'Add department':'Save department'}</button>
        ${isNew?'':`<section class="department-danger-zone">
          <div class="eyebrow">DANGER ZONE</div>
          <div class="department-danger-zone-content">
            <div><h3>Delete this department</h3><p>Guides, learning resources, and personal drafts will be moved to another department before removal.</p></div>
            <button type="button" class="btn outline category-delete-button" data-delete-department="${esc(department.name)}" ${departments.length<=1?'disabled':''}>Delete department</button>
          </div>
          ${departments.length<=1?'<small class="department-danger-note">ENSight must keep at least one department.</small>':''}
        </section>`}
      </form>`;
  }
  else if(type==='personal-guide'){
    const personal=a||null;
    const availableDepartments=LOCAL_DEMO_MODE&&role==='employee'?departments.filter(department=>department.name===activeDepartment):departments;
    body=`<div class="modal-head"><h2>${personal?'Edit':'Create'} personal guide</h2><button class="close" data-close>×</button></div><p class="page-intro">This guide stays private to you until you submit it for departmental review.</p><form class="form" id="personal-guide-form"><label>Guide title<input name="title" required value="${esc(personal?.title||'')}" placeholder="e.g. Prepare a laptop for a new employee"></label><div class="row"><label>Department<select name="department">${availableDepartments.map(department=>`<option ${department.name===activeDepartment?'selected':''}>${esc(department.name)}</option>`).join('')}</select></label><label>Folder<input name="folder" value="${esc(personal?.folder||'')}" placeholder="e.g. Device handovers"></label></div><label>Steps — one per line<textarea name="steps" required rows="7" placeholder="Check the asset inventory&#10;Confirm the device allocation&#10;Inspect and prepare the laptop&#10;Complete the handover">${esc(personal?Array.from({length:personal.steps||0},(_,index)=>`Step ${index+1}`).join('\n'):'')}</textarea></label><div class="personal-privacy"><span>Private draft</span><small>Visible only to you until submitted for review.</small></div><button class="btn">${personal?'Save draft':'Create draft'}</button></form>`;
  }
  else if(type==='learning-page'){
    const stage=a||null;
    const stageFiles=Array.isArray(stage?.files)?stage.files:[];
    body=`<div class="modal-head"><h2>${stage?'Edit':'Add'} learning page</h2><button class="close" data-close>×</button></div><p class="page-intro">Create a page for ${esc(managedDepartmentName)}. Write the page and attach supporting files in its main content area.</p><form class="form learning-page-editor" id="learning-page-form" data-stage-id="${esc(stage?.id||'')}"><label>Page title<input name="name" required maxlength="160" value="${esc(stage?.name||'')}" placeholder="e.g. Network fundamentals"></label><label>Short summary<textarea name="detail" rows="2" maxlength="500" placeholder="What will learners understand after reading this page?">${esc(stage?.detail||'')}</textarea></label><section class="learning-page-content-editor"><label>Page content<textarea name="content" required rows="16" placeholder="# Getting started&#10;&#10;Write the page content here. Separate paragraphs with a blank line.&#10;&#10;## Before you begin&#10;&#10;- List important points as bullets&#10;- Add the next step">${esc(stage?.content||'')}</textarea><small>Use blank lines between paragraphs. Start a line with #, ##, or ### for a heading, or - for a bullet.</small></label>${stageFiles.length?`<fieldset class="resource-existing-files"><legend>Files already in this page</legend>${stageFiles.map(file=>`<label class="resource-remove-file"><input type="checkbox" name="removePageFile" value="${esc(file.id)}"><span><b>${esc(file.name)}</b><small>${formatFileSize(file.size)} · Remove from this page</small></span><b>Remove</b></label>`).join('')}</fieldset>`:''}<label class="resource-upload-field learning-page-upload-field">Add files to the page content<input name="attachments" type="file" accept="${resourceFileAccept}" multiple><small>PDF, Word, Excel, PowerPoint, images, and videos. Up to 15 files per page, 50 MB each and 100 MB total.</small></label><p class="resource-form-hint">These files appear inside the page’s main content box, not in the department Resources library. PDFs, DOCX files, images, and videos preview inline; legacy DOC, Excel, and PowerPoint files can be downloaded.</p></section><div class="category-form-actions"><button type="button" class="btn outline" data-close>Cancel</button><button class="btn">${stage?'Save page':'Add page'}</button></div></form>`;
  }
  else if(type==='learning-page-delete'){
    const stage=a||{};
    body=`<div class="modal-head"><h2>Delete learning page?</h2><button class="close" data-close aria-label="Close dialog">×</button></div><p class="page-intro">Delete <b>${esc(stage.name||'this page')}</b> and its content from ${esc(managedDepartmentName)}?</p><div class="category-form-actions"><button type="button" class="btn outline" data-close>Cancel</button><button type="button" class="btn category-delete-button" data-confirm-delete-learning-page="${esc(stage.id||'')}">Delete page</button></div>`;
  }
  else if(type==='department-resource'){
    const resource=a||null,files=resourceFilesOf(resource),department=departments.find(item=>item.name===managedDepartmentName);
    const stages=normalizeLearningPathStages(department?.learningStages);
    const currentStage=String(resource?.stage||'');
    const stageOptions=[
      ...(currentStage&&!stages.some(stage=>stage.name===currentStage)?[`<option value="${esc(currentStage)}" selected>Existing section: ${esc(currentStage)}</option>`]:[]),
      ...stages.map((stage,index)=>`<option value="${esc(stage.name)}" ${currentStage?stage.name===currentStage?'selected':'':index===0?'selected':''}>${esc(stage.name)}</option>`)
    ].join('')||'<option value="">Not assigned</option>';
    body=`<div class="modal-head"><h2>${resource?'Edit':'Add'} a ${esc(managedDepartmentName)} resource</h2><button class="close" data-close>×</button></div>
      <p class="page-intro">Create one resource, add a short explanation, then attach the complete guide and supporting files. Long documents stay as files; you do not need to copy 30 pages into the form.</p>
      <form class="form resource-editor-form" id="department-resource-form" data-resource-id="${esc(resource?.id||'')}">
        <label>Resource title<input name="title" required maxlength="160" value="${esc(resource?.title||'')}" placeholder="e.g. Network troubleshooting handbook"></label>
        <div class="row"><label>Type<select name="type">${departmentResourceTypes.map(type=>`<option ${type===(resource?.type||'Guide')?'selected':''}>${esc(type)}</option>`).join('')}</select></label><label>Estimated time<input name="duration" maxlength="40" value="${esc(resource?.duration||'')}" placeholder="e.g. 15 min"></label></div>
        <label>Short description<textarea name="description" rows="4" maxlength="12000" placeholder="Explain what this resource covers and who should use it.">${esc(resource?.description||'')}</textarea></label>
        <label>Learning path section<select name="stage">${stageOptions}</select></label>
        <label>Video or reference link (optional)<input type="text" inputmode="url" name="externalUrl" maxlength="1000" value="${esc(resource?.externalUrl||'')}" placeholder="https://… or /demo-resources/file.pdf"><small>Add a trusted HTTP(S) link or bundled demo file path. Uploaded videos can be attached below.</small></label>
        ${files.length?`<fieldset class="resource-existing-files"><legend>Current attachments</legend>${files.map(file=>`<label class="resource-remove-file"><input type="checkbox" name="removeFile" value="${esc(file.id)}"><span>${esc(file.name)} <small>${formatFileSize(file.size)}</small></span><b>Remove</b></label>`).join('')}</fieldset>`:''}
        <label class="resource-upload-field">Add attachments<input name="attachments" type="file" accept="${resourceFileAccept}" multiple><small>PDF, Word, Excel, PowerPoint, PNG/JPG/WebP/GIF, MP4/WebM/MOV. Up to 15 files total, 50 MB each, 100 MB per resource.</small></label>
        <p class="resource-form-hint">PDFs, images and videos are displayed in the library. Office files can be opened or downloaded. Add a description, link or attachment before saving.</p>
        <div class="category-form-actions"><button type="button" class="btn outline" data-close>Cancel</button><button class="btn">${resource?'Save resource':'Add resource'}</button></div>
      </form>`;
  }
  else if(type==='resource-viewer'){
    const resource=a||{};
    body=`<div class="modal-head"><div><span class="eyebrow">${esc(resource.type||'DEPARTMENT RESOURCE')}</span><h2>${esc(resource.title||'Resource')}</h2></div><button class="close" data-close aria-label="Close resource">×</button></div><div class="resource-viewer-content" id="resource-viewer-content"><p class="empty">Loading resource…</p></div>`;
  }
  else if(type==='resource-delete'){
    const resource=a||{};
    body=`<div class="modal-head"><h2>Delete resource?</h2><button class="close" data-close>×</button></div><p class="page-intro">Delete <b>${esc(resource.title||'this resource')}</b> and its attachments? This cannot be undone.</p><div class="category-form-actions"><button type="button" class="btn outline" data-close>Cancel</button><button type="button" class="btn category-delete-button" data-confirm-delete-resource="${esc(resource.id||'')}">Delete resource</button></div>`;
  }
  else if(type==='notifications'){
    const reviewSops=articles.filter(article=>article.isSop&&article.reviewRequired);
    body=`<div class="modal-head"><h2>Notifications</h2><button class="close" data-close>×</button></div>${reviewSops.map(article=>`<div class="notification-card sop-notification"><span class="eyebrow">SOP REVIEW · ${esc(article.category)}</span><b>${esc(article.title)}</b><p>${esc(article.reviewReason||'Related content changed; review this procedure.')}</p><small>Open Administration → SOP versions and review.</small></div>`).join('')}<div class="notification-card"><span class="eyebrow">ENS IT · DEMO</span><b>Security reminder</b><p>Never share a password or one-time MFA code with anyone.</p></div>${load('ens_preferences',{digest:true,compact:false}).digest?weeklyDigestNotification():'<div class="notification-card"><span class="eyebrow">WEEKLY KNOWLEDGE DIGEST</span><b>Digest paused</b><p>Turn on the weekly knowledge digest in Settings to see guide updates here.</p></div>'}`
  }
  else if(type==='signin')body=`<div class="modal-head"><h2>Sign in required</h2><button class="close" data-close>×</button></div><p>Enter your username and password on the sign-in screen.</p>`;
  else if(type==='request')body=`<div class="modal-head"><h2>Report an IT issue</h2><button class="close" data-close>×</button></div><p class="eyebrow">This demo won’t submit or save the request.</p><form class="form" id="support-request-form"><label>Your name<input required value="Junior Malinga"></label><div class="row"><label>Category<select name="category">${categoryOptions(categories[0])}<option>Something else</option></select></label><label>Urgency<select><option>Normal</option><option>High — blocking my work</option><option>Urgent — security risk</option></select></label></div><label>What’s happening?<textarea required rows="4" placeholder="Describe the issue…"></textarea></label><small class="eyebrow">Do not include passwords, MFA codes, or sensitive information.</small><button class="btn">Submit request</button></form>`;
  else if(type==='category'){
    const originalCategory=categories.includes(String(a||''))?String(a):'';
    const guideCount=articles.filter(article=>article.category===originalCategory).length;
    const suggestionCount=requests.filter(request=>request.category===originalCategory).length;
    const hasReferences=guideCount+suggestionCount>0;
    const replacementCategories=categories.filter(category=>category!==originalCategory);
    body=`<div class="modal-head"><h2>${originalCategory?'Edit category':'Add a category'}</h2><button class="close" data-close>×</button></div><p class="page-intro">${originalCategory?'Renaming this category also updates the guides and suggestions that use it.':'Categories help people find related guides.'}</p><form class="form" id="category-form" data-original-category="${esc(originalCategory)}"><label>Category name<input name="category" required maxlength="40" value="${esc(originalCategory)}" placeholder="e.g. Collaboration tools"></label>${originalCategory?`<p class="category-usage-note">${guideCount} ${guideCount===1?'guide':'guides'} and ${suggestionCount} ${suggestionCount===1?'suggestion':'suggestions'} currently use this category.</p>`:''}${originalCategory&&hasReferences?`<label>Move existing guides and suggestions to<select name="replacementCategory"><option value="">Choose a category</option>${replacementCategories.map(category=>`<option value="${esc(category)}">${esc(category)}</option>`).join('')}</select><small class="form-hint">Only used when you delete this category.</small></label>`:''}<div class="category-form-actions">${originalCategory?`<button class="btn outline category-delete-button" type="button" data-delete-category="${esc(originalCategory)}" ${replacementCategories.length?'':'disabled'}>Delete category</button>`:''}<button class="btn">${originalCategory?'Save changes':'Add category'}</button></div></form>`;
  }
  else {
    const videoUrl=a?.videoId?`https://youtu.be/${a.videoId}`:'';
    body=`<div class="modal-head"><h2>${a?'Edit':'Add'} a guide</h2><button class="close" data-close>×</button></div>
      <p class="page-intro">${a?'Update this guide’s main details below.':'Start with a title, department, category, summary, and clear steps.'}</p>
      <form class="form" id="article-form">
        <label>Guide title<input name="title" required value="${esc(a?.title||'')}"></label>
        <div class="row">
          <label>Department<select name="department">${departments.map(department=>`<option ${department.name===(a?.department||activeDepartment)?'selected':''}>${esc(department.name)}</option>`).join('')}</select></label>
          <label>Category<select name="category" required>${categoryOptions(a?.category||categories[0])}</select></label>
        </div>
        <label>Summary<input name="summary" required value="${esc(a?.summary||'')}"></label>
        <label>Steps — one per line<textarea name="steps" required rows="6">${esc(a?.steps.join('\n')||'')}</textarea></label>
        <label class="sop-form-option"><input name="isSop" type="checkbox" ${a?.isSop?'checked':''}><span><b>Track as a Standard Operating Procedure</b><small>Save version history and flag this SOP when related guides in its category change.</small></span></label>
        <details class="admin-details">
          <summary>Optional guide details</summary>
          <div class="admin-details-content">
            <p class="admin-submenu-description">These details help people identify and find the guide. You can leave them blank if they are not needed.</p>
            <div class="row">
              <label>System / topic<input name="topic" value="${esc(a?.topic||'')}"></label>
              <label>Read time<input name="time" value="${esc(a?.time||'3 min')}" placeholder="e.g. 3 min"></label>
            </div>
            <label>Search keywords<input name="keywords" value="${esc(keywordList(a||{}).join(', '))}" placeholder="e.g. login, sign-in, account locked"><small class="form-hint">Separate related terms with commas.</small></label>
            <div class="editor-video-fields">
              <div class="eyebrow">VIDEO PREVIEW (OPTIONAL)</div>
              <label>Video link (YouTube URL or video ID)<input name="videoUrl" value="${esc(videoUrl)}" placeholder="Paste a YouTube link or video ID"></label>
              <div class="row">
                <label>Video title<input name="videoTitle" value="${esc(a?.videoTitle||'')}" placeholder="e.g. Reset your ENS password"></label>
                <label>Channel / source<input name="videoSource" value="${esc(a?.videoSource||'YouTube')}" placeholder="e.g. ENS IT"></label>
              </div>
              <label>Video duration<input name="videoDuration" value="${esc(a?.videoDuration||'')}" placeholder="e.g. 1:24"></label>
            </div>
          </div>
        </details>
        <button class="btn">${a?'Save changes':'Publish guide'}</button>
      </form>`;
  }
  document.querySelector('#modal-root').innerHTML=`<div class="modal-back"><div class="modal ${type==='resource-viewer'?'resource-viewer-modal':''}">${body}</div></div>`;
}
async function openSopHistory(id){
  const article=articles.find(item=>String(item.id)===String(id));
  if(!article?.isSop){toast('Tracked SOP not found');return}
  try{
    const result=LOCAL_DEMO_MODE?{versions:article.sopHistory||[]}:
      await databaseRequest(`/api/sops/${encodeURIComponent(id)}/versions`);
    if(!Array.isArray(result.versions))throw new Error('The SOP history API returned incomplete data');
    const versions=[...result.versions].reverse();
    const rows=versions.map(version=>{
      const snapshot=version.snapshot||version.snapshot_json||{};
      return `<details class="sop-version"><summary><b>Version ${Number(version.version)||1}</b><span>${esc(noticeDate(version.changedAt||version.createdAt||''))}</span></summary><p>${esc(version.changeSummary||'Guide content updated')} · ${esc(version.changedBy||'Administrator')}</p><h4>${esc(snapshot.title||article.title)}</h4><p>${esc(snapshot.summary||'')}</p><ol>${(snapshot.steps||[]).map(step=>`<li>${esc(step)}</li>`).join('')}</ol></details>`
    }).join('');
    document.querySelector('#modal-root').innerHTML=`<div class="modal-back"><section class="modal sop-history-modal"><div class="modal-head"><div><span class="eyebrow">VERSION HISTORY</span><h2>${esc(article.title)}</h2></div><button class="close" type="button" data-close aria-label="Close version history">×</button></div>${rows||'<p class="empty">No saved versions are available.</p>'}</section></div>`
  }catch(error){console.error('[ENSight SOP history]',error);toast(`SOP history could not be loaded: ${error.message}`)}
}
async function markSopReviewed(id){
  if(role!=='admin'){toast('Administrator access is required');return}
  const article=articles.find(item=>String(item.id)===String(id));
  if(!article?.isSop){toast('Tracked SOP not found');return}
  try{
    if(LOCAL_DEMO_MODE){
      articles=articles.map(item=>String(item.id)===String(id)?{...item,reviewRequired:false,reviewReason:'',reviewedAt:new Date().toISOString(),reviewedBy:username||'Administrator'}:item);
      saveLocalDemoState()
    }else{
      const result=await databaseRequest(`/api/sops/${encodeURIComponent(id)}/review`,{method:'POST',body:{}});
      if(!result.article)throw new Error('The SOP review API did not return the updated SOP');
      articles=articles.map(item=>String(item.id)===String(id)?{...item,...result.article}:item)
    }
    render();toast('SOP marked as reviewed')
  }catch(error){console.error('[ENSight SOP review]',error);toast(`SOP could not be marked reviewed: ${error.message}`)}
}
function formatFileSize(value){
  const size=Number(value)||0;
  if(size<1024)return `${size} B`;
  if(size<1024*1024)return `${(size/1024).toFixed(0)} KB`;
  return `${(size/(1024*1024)).toFixed(1)} MB`;
}
function resourceFileType(file){
  const extension=String(file.name||'').split('.').pop().toLowerCase();
  return file.type||resourceFileMimeTypes[extension]||'application/octet-stream';
}
async function renderLearningPageAttachments(){
  const container=document.querySelector('#learning-page-attachments');
  if(!container)return;
  const stage=normalizeLearningPathStages(departmentData().learningStages).find(item=>item.id===currentLearningStageId);
  if(!stage?.files.length)return;
  const renderToken=learningPageRenderToken,previews=[],wordDocuments=[];
  try{
    for(let index=0;index<stage.files.length;index++){
      const file=stage.files[index];
      const url=await loadResourceFile(file);
      if(renderToken!==learningPageRenderToken){URL.revokeObjectURL(url);return}
      learningPageObjectUrls.push(url);
      const type=resourceFileType(file),name=esc(file.name),extension=String(file.name||'').split('.').pop().toLowerCase();
      if(type==='application/pdf'){
        previews.push(`<section class="learning-page-file-preview"><h3>${name}</h3><iframe title="${name}" src="${url}" loading="lazy"></iframe><a class="resource-download" href="${url}" target="_blank" rel="noopener">Open PDF in a new tab ↗</a></section>`);
      }else if(type.startsWith('image/')){
        previews.push(`<figure class="learning-page-file-preview learning-page-image-preview"><img src="${url}" alt="${name}"><figcaption><a class="resource-download" href="${url}" download="${name}">Download image</a></figcaption></figure>`);
      }else if(type.startsWith('video/')){
        previews.push(`<section class="learning-page-file-preview"><h3>${name}</h3><video controls preload="metadata" src="${url}">Your browser cannot play this video. <a href="${url}" download="${name}">Download video</a></video></section>`);
      }else if(extension==='docx'){
        const response=await fetch(url);
        if(!response.ok)throw new Error(`Could not read ${file.name} for preview`);
        wordDocuments.push({index,data:await response.arrayBuffer()});
        previews.push(`<section class="learning-page-file-preview learning-page-word-preview"><h3>${name}</h3><div class="learning-page-docx-preview" data-docx-preview="${index}" role="document" aria-label="Preview of ${name}"></div><a class="resource-download" href="${url}" download="${name}">Download original document ↓</a></section>`);
      }else{
        previews.push(`<a class="resource-attachment-link learning-page-file-download" href="${url}" download="${name}"><span aria-hidden="true">▤</span><span><b>${name}</b><small>${formatFileSize(file.size)} · Download or open in its app</small></span><span>↓</span></a>`);
      }
    }
    if(renderToken!==learningPageRenderToken)return;
    container.innerHTML=`<div class="learning-page-file-list">${previews.join('')}</div>`;
    for(const preview of container.querySelectorAll('.learning-page-file-preview')){
      const title=preview.querySelector('h3')?.textContent||preview.querySelector('img')?.alt||'Attachment preview';
      const heading=document.createElement('h3');
      heading.textContent=title;
      preview.querySelector('h3')?.remove();
      const toolbar=document.createElement('div');
      toolbar.className='learning-page-preview-toolbar';
      const button=document.createElement('button');
      button.type='button';
      button.className='learning-page-preview-toggle';
      button.dataset.action='toggle-learning-page-preview';
      button.textContent='Enlarge';
      button.setAttribute('aria-expanded','false');
      toolbar.append(heading,button);
      preview.prepend(toolbar);
    }
    if(wordDocuments.length){
      const {renderAsync}=await import('docx-preview');
      for(const wordDocument of wordDocuments){
        if(renderToken!==learningPageRenderToken)return;
        const target=container.querySelector(`[data-docx-preview="${wordDocument.index}"]`);
        if(target)await renderAsync(wordDocument.data,target,target,{useBase64URL:true});
      }
    }
  }catch(error){
    if(renderToken!==learningPageRenderToken)return;
    for(const url of learningPageObjectUrls)URL.revokeObjectURL(url);
    learningPageObjectUrls=[];
    container.innerHTML=`<p class="resource-viewer-error" role="alert">Could not load this page’s attachments: ${esc(error.message)}</p>`;
    toast(`Could not load learning page attachments: ${error.message}`);
  }
}
async function openResourceViewer(resource,departmentName=activeDepartment){
  clearResourceObjectUrls();
  openModal('resource-viewer',resource);
  const content=document.querySelector('#resource-viewer-content');
  if(!content)return;
  try{
    const files=resourceFilesOf(resource);
    const previews=[];
    for(const file of files){
      const url=await loadResourceFile(file);
      resourceObjectUrls.push(url);
      const type=resourceFileType(file);
      if(type==='application/pdf'){
        previews.push(`<section class="resource-file-preview"><h3>${esc(file.name)}</h3><iframe title="${esc(file.name)}" src="${url}"></iframe><a class="resource-download" href="${url}" target="_blank" rel="noopener">Open PDF in a new tab ↗</a></section>`);
      }else if(type.startsWith('image/')){
        previews.push(`<figure class="resource-file-preview resource-image-preview"><img src="${url}" alt="${esc(file.name)}"><figcaption>${esc(file.name)} <a class="resource-download" href="${url}" download="${esc(file.name)}">Download</a></figcaption></figure>`);
      }else if(type.startsWith('video/')){
        previews.push(`<section class="resource-file-preview"><h3>${esc(file.name)}</h3><video controls preload="metadata" src="${url}">Your browser cannot play this video. <a href="${url}" download="${esc(file.name)}">Download video</a></video></section>`);
      }else{
        previews.push(`<a class="resource-attachment-link" href="${url}" download="${esc(file.name)}"><span aria-hidden="true">▤</span><span><b>${esc(file.name)}</b><small>${formatFileSize(file.size)} · Download or open in its app</small></span><span>↓</span></a>`);
      }
    }
    let external='';
    if(resource.externalUrl){
      let parsed;
      try{parsed=new URL(resource.externalUrl,window.location.origin)}catch{}
      if(parsed&&['http:','https:'].includes(parsed.protocol)){
        const host=parsed.hostname.toLowerCase(),path=parsed.pathname.toLowerCase();
        const youtubeHost=['youtube.com','www.youtube.com','m.youtube.com','youtu.be'].includes(host);
        const videoId=youtubeHost?(host==='youtu.be'?parsed.pathname.split('/').filter(Boolean)[0]:parsed.searchParams.get('v')||/^\/(?:embed|shorts)\/([^/]+)/.exec(parsed.pathname)?.[1]):'';
        if(videoId&&/^[A-Za-z0-9_-]{11}$/.test(videoId)){
          const embedUrl=`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
          external=`<section class="resource-file-preview"><iframe title="${esc(resource.title||'Resource video')}" src="${embedUrl}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe><a class="resource-download" href="${esc(parsed.href)}" target="_blank" rel="noopener noreferrer">Open video on YouTube ↗</a></section>`;
        }else if(path.endsWith('.pdf')){
          external=`<section class="resource-file-preview"><h3>${esc(resource.title||'PDF resource')}</h3><iframe title="${esc(resource.title||'PDF resource')}" src="${esc(parsed.href)}" loading="lazy"></iframe><a class="resource-download" href="${esc(parsed.href)}" target="_blank" rel="noopener noreferrer">Open PDF in a new tab ↗</a></section>`;
        }else if(parsed.origin===window.location.origin&&/\.(?:docx?|xlsx?|pptx?)$/.test(path)){
          external=`<a class="resource-attachment-link" href="${esc(parsed.href)}" download><span aria-hidden="true">▤</span><span><b>${esc(resource.title||'Download document')}</b><small>Office document · Download or open in its app</small></span><span>↓</span></a>`;
        }else{
          external=`<a class="resource-external-link" href="${esc(parsed.href)}" target="_blank" rel="noopener noreferrer">Open linked video or reference ↗</a>`;
        }
      }
    }
    content.innerHTML=`${resource.description?`<p class="resource-viewer-description">${esc(resource.description)}</p>`:''}<div class="resource-viewer-meta">${esc(departmentName)}${resource.stage?` · ${esc(resource.stage)}`:''}${resource.duration?` · ${esc(resource.duration)}`:''}</div>${external}${previews.length?`<div class="resource-viewer-files">${previews.join('')}</div>`:external?'':'<p class="empty">This resource has no attachments or linked content.</p>'}`;
  }catch(error){
    clearResourceObjectUrls();
    content.innerHTML=`<p class="resource-viewer-error" role="alert">Could not load this resource: ${esc(error.message)}</p>`;
    toast(`Could not open resource: ${error.message}`);
  }
}
function referencedResourceFileIds(){
  return new Set(departments.flatMap(department=>[
    ...(department.resources||[]).flatMap(resource=>resourceFilesOf(resource).map(file=>String(file.id))),
    ...normalizeLearningPathStages(department.learningStages).flatMap(stage=>stage.files.map(file=>String(file.id)))
  ]));
}
async function removeUnreferencedResourceFiles(files){
  const referenced=referencedResourceFileIds(),unused=files.filter(file=>file.id&&!referenced.has(String(file.id)));
  const results=await Promise.allSettled(unused.map(file=>deleteResourceFile(file.id)));
  const failures=results.filter(result=>result.status==='rejected');
  if(failures.length){
    console.error('[ENSight] Could not remove all unreferenced resource files',failures.map(result=>result.reason));
    toast('One or more unused attachment files could not be removed.');
  }
}
function openReviewDeleteConfirmation(request,publishedGuide){
  const removesGuide=Boolean(publishedGuide);
  document.querySelector('#modal-root').innerHTML=`<div class="modal-back"><section class="modal review-confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="review-delete-title" aria-describedby="review-delete-description"><div class="review-confirm-top"><span class="review-confirm-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 4v5m4-5v5"/></svg></span><button class="close" type="button" aria-label="Close dialog" data-close>×</button></div><div class="review-confirm-copy"><span class="eyebrow">GUIDE REVIEW</span><h2 id="review-delete-title">${removesGuide?'Delete this guide?':'Delete this review?'}</h2><p id="review-delete-description"><b>${esc(request.title)}</b> ${removesGuide?'and its published guide will be permanently deleted.':'will be permanently removed from review history.'} This cannot be undone.</p></div><div class="review-confirm-actions"><button class="btn queue-deny" type="button" data-close data-review-delete-cancel>Cancel</button><button class="btn queue-delete" type="button" data-review-delete-confirm="${esc(request.id)}" data-published-guide-id="${esc(publishedGuide?.id||'')}">${removesGuide?'Delete review and guide':'Delete review'}</button></div></section></div>`;
  document.querySelector('[data-review-delete-cancel]')?.focus()
}
const learningPagePreviewPlaceholders=new WeakMap();
document.addEventListener('click',async e=>{
  const t=e.target.closest('button,[data-page]');
  if(!t)return;
  if(t.dataset.action==='dismiss-new-notice'){
    const noticeId=String(t.dataset.noticeId||'');
    try{
      const stored=load(noticeDismissalsStorageKey(),[]),dismissed=Array.isArray(stored)?stored.map(String):[];
      if(noticeId&&!dismissed.includes(noticeId))dismissed.push(noticeId);
      localStorage.setItem(noticeDismissalsStorageKey(),JSON.stringify(dismissed));
      document.querySelector('#new-notice-popup')?.remove();
      showPendingNewNotice()
    }catch(error){console.error('[ENSight Notice Hub notice dismissal]',error);toast(`Notice could not be dismissed: ${error.message}`)}
    return
  }
  if(t.dataset.action==='delete-notice'){
    if(role!=='admin'){toast('Administrator access is required to delete notices');return}
    const notice=notices.find(item=>String(item.id)===String(t.dataset.noticeId));
    if(!notice){toast('Notice not found');return}
    openNoticeDeleteConfirmation(notice);return
  }
  if(t.dataset.action==='confirm-delete-notice'){
    if(role!=='admin'){toast('Administrator access is required to delete notices');return}
    const noticeId=String(t.dataset.noticeId||'');
    if(!notices.some(item=>String(item.id)===noticeId)){toast('Notice not found');return}
    t.disabled=true;
    try{
      if(LOCAL_DEMO_MODE){notices=notices.filter(item=>String(item.id)!==noticeId);saveLocalNoticeHubState()}
      else await databaseRequest(`/api/notices/${encodeURIComponent(noticeId)}`,{method:'DELETE'});
      if(!LOCAL_DEMO_MODE)noticeHubMutationVersion++;
      notices=notices.filter(item=>String(item.id)!==noticeId);
      document.querySelector('#modal-root').innerHTML='';
      if(document.querySelector('#new-notice-popup [data-notice-id]')?.dataset.noticeId===noticeId)document.querySelector('#new-notice-popup')?.remove();
      noticeHubContent();toast('Notice deleted')
    }catch(error){console.error('[ENSight Notice Hub notice deletion]',error);toast(`Notice could not be deleted: ${error.message}`);t.disabled=false}
    return
  }
  if(t.dataset.action==='clear-notice-image'){clearNoticeImagePreview();return}
  if(t.dataset.action==='toggle-learning-page-preview'){
    const preview=t.closest('.learning-page-file-preview');
    if(!preview)return;
    const expanded=preview.classList.toggle('is-expanded');
    document.body.classList.toggle('learning-page-preview-expanded',expanded);
    t.textContent=expanded?'Close full page':'Enlarge';
    t.setAttribute('aria-expanded',String(expanded));
    if(expanded){
      const placeholder=document.createComment('');
      preview.before(placeholder);
      learningPagePreviewPlaceholders.set(preview,placeholder);
      document.body.append(preview);
      preview.setAttribute('role','dialog');
      preview.setAttribute('aria-modal','true');
      preview.setAttribute('aria-label',`Full-page preview: ${preview.querySelector('.learning-page-preview-toolbar h3')?.textContent||'attachment'}`);
    }else{
      const placeholder=learningPagePreviewPlaceholders.get(preview);
      if(placeholder?.parentNode)placeholder.replaceWith(preview);
      learningPagePreviewPlaceholders.delete(preview);
      preview.removeAttribute('role');
      preview.removeAttribute('aria-modal');
      preview.removeAttribute('aria-label');
    }
    t.focus();
    return
  }
  if(t.dataset.learningPageHandle&&suppressLearningPageHandleClick){e.preventDefault();e.stopImmediatePropagation();suppressLearningPageHandleClick=false;return}
  if(t.dataset.departmentAdminTab){
    if(role!=='admin'){toast('Administrator access is required');return}
    departmentAdminTab=t.dataset.departmentAdminTab;
    render();return
  }
  if(t.dataset.resourceTypeFilter!==undefined){
    resourceTypeFilter=t.dataset.resourceTypeFilter;
    render();return
  }
  if(t.dataset.action==='new-department-resource'){
    if(role!=='admin'){toast('Administrator access is required');return}
    openModal('department-resource');return
  }
  if(t.dataset.action==='edit-department-details'){
    if(role!=='admin'){toast('Administrator access is required');return}
    openModal('department-admin',managedDepartmentName);return
  }
  if(t.dataset.action==='new-learning-page'){
    if(role!=='admin'){toast('Administrator access is required');return}
    openModal('learning-page');return
  }
  if(t.dataset.action==='edit-learning-page'){
    if(role!=='admin'){toast('Administrator access is required');return}
    const stage=normalizeLearningPathStages(departments.find(item=>item.name===managedDepartmentName)?.learningStages).find(item=>item.id===t.dataset.stageId);
    if(!stage){toast('Learning page not found');return}
    openModal('learning-page',stage);return
  }
  if(t.dataset.action==='delete-learning-page'){
    if(role!=='admin'){toast('Administrator access is required');return}
    const stage=normalizeLearningPathStages(departments.find(item=>item.name===managedDepartmentName)?.learningStages).find(item=>item.id===t.dataset.stageId);
    if(!stage){toast('Learning page not found');return}
    openModal('learning-page-delete',stage);return
  }
  if(t.dataset.confirmDeleteLearningPage){
    if(role!=='admin'){toast('Administrator access is required');return}
    const department=departments.find(item=>item.name===managedDepartmentName),stages=normalizeLearningPathStages(department?.learningStages);
    const removedStage=stages.find(stage=>stage.id===t.dataset.confirmDeleteLearningPage);
    if(!removedStage){toast('Learning page not found');return}
    if(!await persistDepartmentUpdate(managedDepartmentName,item=>({...item,learningStages:stages.filter(stage=>stage.id!==removedStage.id),resources:(item.resources||[]).map(resource=>resource.stage===removedStage.name?{...resource,stage:''}:resource)})))return;
    document.querySelector('#modal-root').innerHTML='';
    render();toast('Learning page deleted');
    if(removedStage.files.length)await removeUnreferencedResourceFiles(removedStage.files);
    return
  }
  if(t.dataset.action==='edit-department-resource'){
    if(role!=='admin'){toast('Administrator access is required');return}
    const department=departments.find(item=>item.name===managedDepartmentName);
    const resource=department?.resources?.find(item=>String(item.id)===t.dataset.resourceId);
    if(!resource){toast('Resource not found');return}
    openModal('department-resource',resource);return
  }
  if(t.dataset.action==='delete-department-resource'){
    if(role!=='admin'){toast('Administrator access is required');return}
    const resource=departments.find(item=>item.name===managedDepartmentName)?.resources?.find(item=>String(item.id)===t.dataset.resourceId);
    if(!resource){toast('Resource not found');return}
    openModal('resource-delete',resource);return
  }
  if(t.dataset.confirmDeleteResource){
    if(role!=='admin'){toast('Administrator access is required');return}
    const department=departments.find(item=>item.name===managedDepartmentName);
    const resource=department?.resources?.find(item=>String(item.id)===t.dataset.confirmDeleteResource);
    if(!resource){toast('Resource not found');return}
    const previousDepartments=departments;
    departments=departments.map(item=>item.name===department.name?{...item,resources:item.resources.filter(existing=>String(existing.id)!==String(resource.id))}:item);
    if(!await persistDatabaseChanges(()=>{departments=previousDepartments})){render();return}
    document.querySelector('#modal-root').innerHTML='';
    render();
    await removeUnreferencedResourceFiles(resourceFilesOf(resource));
    toast('Resource deleted');return
  }
  if(t.dataset.action==='admin-department-list'){if(role!=='admin'){toast('Administrator access is required');return}document.querySelector('#admin-departments')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});return}
  if(t.dataset.action==='new-department'){if(role!=='admin'){toast('Administrator access is required');return}openModal('department-create');return}
  if(t.dataset.deleteDepartment){
    if(role!=='admin'){toast('Administrator access is required');return}
    if(departments.length<=1){toast('Keep at least one department');return}
    if(!departments.some(item=>item.name===t.dataset.deleteDepartment)){toast('Department not found');return}
    openModal('department-delete',t.dataset.deleteDepartment);return
  }
  if(t.dataset.action==='admin-departments'){
    if(role!=='admin'){toast('Administrator access is required');return}
    managedDepartmentName=activeDepartment;departmentAdminTab='details';navigateTo('DepartmentAdmin');return
  }
  if(t.dataset.adminDepartment){
    if(role!=='admin'){toast('Administrator access is required');return}
    managedDepartmentName=t.dataset.adminDepartment;departmentAdminTab='details';navigateTo('DepartmentAdmin');return
  }
  if(t.dataset.action==='open-resource'){
    const departmentName=page==='DepartmentAdmin'?managedDepartmentName:activeDepartment;
    const department=departments.find(item=>item.name===departmentName);
    const resource=(department?.resources||[]).find(item=>String(item.id)===t.dataset.resourceId);
    if(!resource){toast('Learning resource not found');return}
    await openResourceViewer(resource,departmentName);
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
    if(t.dataset.filter==='Saved'){
      const library=document.querySelector('#saved-guide-library');
      if(!library){toast('Saved guide library is not available');return}
      library.scrollIntoView({behavior:motionLevel===2?'smooth':'auto',block:'center'});
      if(!savedArticles().length)toast('No saved guides yet. Open a guide and choose Save to My Workspace.');
      return
    }
    toast(t.dataset.filter==='Collections'?'Personal collections selected':'Showing your private drafts');
    return
  }
  if(t.dataset.action==='open-stage'){
    const stage=normalizeLearningPathStages(departmentData().learningStages).find(item=>item.id===t.dataset.stageId);
    if(!stage){toast('Learning page not found');return}
    currentLearningStageId=stage.id;
    if(role==='admin')managedDepartmentName=activeDepartment;
    navigateTo('LearningStage');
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
    role=null;username='';savedGuideIds=[];if(!LOCAL_DEMO_MODE)accountUsers=[];navigationHistory=[];current=null;page='Home';render();return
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
    if(['Admin','DepartmentAdmin','Queue','Analytics'].includes(t.dataset.page)&&role!=='admin'){toast('Administrator demo access only');return}
    if(t.dataset.page==='Queue'&&requests.some(request=>request.type==='knowledge-suggestion'&&request.unread===true)){
      const previous=requests;
      t.disabled=true;
      requests=requests.map(request=>request.type==='knowledge-suggestion'&&request.unread?{...request,unread:false}:request);
      if(!await persistDatabaseChanges(()=>{requests=previous})){t.disabled=false;return}
      t.disabled=false;
    }
    navigateTo(t.dataset.page);return
  }
  if(t.hasAttribute('data-edit-category')){
    if(role!=='admin'){toast('Administrator demo access only');return}
    const category=t.dataset.editCategory;
    if(!categories.includes(category)){toast('Category not found');return}
    openModal('category',category);return
  }
  if(t.hasAttribute('data-delete-category')){
    if(role!=='admin'){toast('Administrator demo access only');return}
    const category=t.dataset.deleteCategory,form=t.closest('#category-form');
    if(!categories.includes(category)){toast('Category not found');return}
    if(categories.length<=1){toast('Keep at least one category');return}
    if(!form){toast('Category editor not found');return}
    const replacementCategory=String(new FormData(form).get('replacementCategory')||'').trim();
    const hasReferences=articles.some(article=>article.category===category)||requests.some(request=>request.category===category);
    if(hasReferences&&(!categories.includes(replacementCategory)||replacementCategory===category)){toast('Choose another category for the existing guides and suggestions');return}
    const previousCategories=categories,previousArticles=articles,previousRequests=requests,previousFilter=filter;
    categories=categories.filter(existing=>existing!==category);
    articles=articles.map(article=>article.category===category?{...article,category:replacementCategory,updated:'Just now'}:article);
    flagLocalSopsForReview([replacementCategory],null,`Category content was moved from ${category}`);
    requests=requests.map(request=>request.category===category?{...request,category:replacementCategory,updated:'Just now'}:request);
    if(filter===category)filter='All';
    if(!await persistDatabaseChanges(()=>{categories=previousCategories;articles=previousArticles;requests=previousRequests;filter=previousFilter}))return;
    if(LOCAL_DEMO_MODE)analyticsData=localDemoAnalytics();
    document.querySelector('#modal-root').innerHTML='';page='Admin';render();
    toast(hasReferences?`Category deleted. Existing content moved to ${replacementCategory}.`:'Category deleted');return
  }
  if(t.dataset.category){navigateTo('Articles',{nextFilter:t.dataset.category});return}
  if(t.dataset.action==='sop-history'){await openSopHistory(t.dataset.sopId);return}
  if(t.dataset.action==='mark-sop-reviewed'){await markSopReviewed(t.dataset.sopId);return}
  if(t.dataset.action==='toggle-saved-guide'){
    const id=String(t.dataset.guideId||'');
    if(!id||!active().some(article=>String(article.id)===id)){toast('This guide is no longer available');return}
    const wasSaved=savedGuideIds.includes(id);
    const previous=savedGuideIds;
    savedGuideIds=wasSaved?savedGuideIds.filter(savedId=>savedId!==id):[id,...savedGuideIds];
    try{localStorage.setItem(savedGuideStorageKey(),JSON.stringify(savedGuideIds))}
    catch(error){
      savedGuideIds=previous;
      console.error('[ENSight] Could not update saved guides in browser storage',error);
      toast(`Could not ${wasSaved?'remove':'save'} this guide: ${error.message}`);
      return
    }
    render();
    toast(wasSaved?'Removed from My Learning Workspace':'Saved to My Learning Workspace');
    return
  }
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
  if(t.dataset.action==='hub-search'){navigateTo('Articles',{nextQuery:document.querySelector('#hub-search')?.value.trim()||''});return}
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
    const article=articles.find(item=>String(item.id)===t.dataset.archive);if(!article){toast('Guide not found');return}
    const previous=articles,archived=!article.archived,updatedArticle=versionLocalSop({...article,archived,updated:'Just now'},article);
    articles=articles.map(item=>String(item.id)===String(article.id)?updatedArticle:item);
    flagLocalSopsForReview([article.category],article.id,`Related guide ${archived?'archived':'restored'}: ${article.title}`);
    if(!await persistDatabaseChanges(()=>{articles=previous})){render();return}
    render();toast(archived?'Guide archived':'Guide restored');return
  }
  if(t.hasAttribute('data-close')){clearResourceObjectUrls();document.querySelector('#modal-root').innerHTML=''}
});
let learningPageDrag=null,suppressLearningPageHandleClick=false;
function clearLearningPageDragState(){
  document.querySelectorAll('.learning-page-admin-row').forEach(row=>row.classList.remove('is-dragging','drop-before','drop-after'))
}
function updateLearningPageDropTarget(clientX,clientY){
  if(!learningPageDrag)return;
  const hit=document.elementFromPoint(clientX,clientY);
  const row=hit instanceof Element?hit.closest('.learning-page-admin-row[data-stage-id]'):null;
  document.querySelectorAll('.learning-page-admin-row').forEach(item=>item.classList.remove('drop-before','drop-after'));
  learningPageDrag.targetId='';
  if(!row||row.dataset.stageId===learningPageDrag.stageId)return;
  const bounds=row.getBoundingClientRect(),after=clientY>=bounds.top+bounds.height/2;
  row.classList.add(after?'drop-after':'drop-before');
  learningPageDrag.targetId=row.dataset.stageId;
  learningPageDrag.after=after;
}
document.addEventListener('pointerdown',e=>{
  const handle=e.target instanceof Element?e.target.closest('[data-learning-page-handle]'):null;
  if(!handle||role!=='admin'||!e.isPrimary||e.button!==0)return;
  learningPageDrag={stageId:handle.dataset.learningPageHandle,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,active:false,targetId:'',after:false};
});
document.addEventListener('pointermove',e=>{
  if(!learningPageDrag||e.pointerId!==learningPageDrag.pointerId)return;
  if(!learningPageDrag.active&&Math.hypot(e.clientX-learningPageDrag.startX,e.clientY-learningPageDrag.startY)<6)return;
  e.preventDefault();
  if(!learningPageDrag.active){
    learningPageDrag.active=true;
    document.querySelector(`[data-stage-id="${CSS.escape(learningPageDrag.stageId)}"].learning-page-admin-row`)?.classList.add('is-dragging');
  }
  updateLearningPageDropTarget(e.clientX,e.clientY)
});
document.addEventListener('pointerup',async e=>{
  if(!learningPageDrag||e.pointerId!==learningPageDrag.pointerId)return;
  const drag=learningPageDrag;
  if(drag.active)updateLearningPageDropTarget(e.clientX,e.clientY);
  learningPageDrag=null;
  clearLearningPageDragState();
  if(!drag.active||!drag.targetId)return;
  suppressLearningPageHandleClick=true;
  setTimeout(()=>{suppressLearningPageHandleClick=false},150);
  const stages=normalizeLearningPathStages(departments.find(item=>item.name===managedDepartmentName)?.learningStages);
  const currentIndex=stages.findIndex(stage=>stage.id===drag.stageId),targetIndex=stages.findIndex(stage=>stage.id===drag.targetId);
  const insertIndex=targetIndex+(drag.after?1:0),finalIndex=Math.max(0,Math.min(stages.length-1,insertIndex-(currentIndex<insertIndex?1:0)));
  await moveLearningPage(managedDepartmentName,drag.stageId,finalIndex)
});
document.addEventListener('pointercancel',()=>{
  learningPageDrag=null;
  clearLearningPageDragState()
});
document.addEventListener('keydown',async e=>{
  if(e.key==='Escape'){
    const preview=document.querySelector('.learning-page-file-preview.is-expanded');
    if(preview){
      e.preventDefault();
      preview.querySelector('[data-action="toggle-learning-page-preview"]')?.click();
      return
    }
  }
  const handle=e.target instanceof Element?e.target.closest('[data-learning-page-handle]'):null;
  if(!handle||role!=='admin'||!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  const stageId=handle.dataset.learningPageHandle,stages=normalizeLearningPathStages(departments.find(item=>item.name===managedDepartmentName)?.learningStages);
  const index=stages.findIndex(stage=>stage.id===stageId),targetIndex=index+(e.key==='ArrowUp'?-1:1);
  await moveLearningPage(managedDepartmentName,stageId,targetIndex,{restoreFocus:true})
});
document.addEventListener('input',e=>{
  const searchId=e.target.id;
  const value=e.target.value;
  if(searchId==='admin-guide-search'){
    const term=value.trim().toLocaleLowerCase();
    document.querySelectorAll('.manage-row[data-admin-search]').forEach(row=>{row.hidden=!row.dataset.adminSearch.includes(term)});
    return
  }
  if(searchId==='analytics-guide-search'){
    const term=value.trim().toLocaleLowerCase();
    let visibleCount=0;
    document.querySelectorAll('.analytics-guide-row[data-analytics-search]').forEach(row=>{
      row.hidden=!row.dataset.analyticsSearch.includes(term);
      if(!row.hidden)visibleCount++
    });
    const empty=document.querySelector('#analytics-guide-search-empty');
    if(empty)empty.hidden=visibleCount>0;
    return
  }
  if(searchId==='notice-guide-search'){
    const term=value.trim().toLocaleLowerCase();
    document.querySelectorAll('#notice-guide-select option[data-search]').forEach(option=>{option.hidden=Boolean(term)&&!option.dataset.search.includes(term)});
    return
  }
  if(!['global-search','hero-search','library-search','resource-search'].includes(searchId))return;
  if(searchId==='global-search'){refreshSearchSuggestions();return}
  query=value;render();
  const field=document.querySelector(`#${searchId}`);
  if(field){field.focus();field.setSelectionRange(query.length,query.length)}
  if(searchId!=='resource-search')refreshSearchSuggestions()
});
document.addEventListener('focusin',e=>{if(['global-search','hero-search','library-search'].includes(e.target.id))refreshSearchSuggestions()});
document.addEventListener('change',async e=>{
  if(e.target.id==='notice-image-input'){
    const file=e.target.files?.[0];
    if(!file){clearNoticeImagePreview();return}
    const extension=file.name.split('.').pop().toLowerCase(),type=file.type||resourceFileMimeTypes[extension],preview=document.querySelector('#notice-image-preview');
    clearNoticeImagePreview({clearInput:false});
    if(!noticeImageTypes.has(type)||resourceFileMimeTypes[extension]!==type||file.size<=0||file.size>noticeImageMaxBytes){
      toast('Choose a PNG, JPEG, WebP, or GIF image up to 5 MB');
      return
    }
    if(preview){
      noticeImagePreviewUrl=URL.createObjectURL(file);
      preview.innerHTML=`<img src="${noticeImagePreviewUrl}" alt="${esc(file.name)}"><span>${esc(file.name)}</span><button type="button" class="text-action" data-action="clear-notice-image">Remove image</button>`;
      preview.hidden=false
    }
    return
  }
  if(e.target.id==='managed-department-select'){
    managedDepartmentName=e.target.value;
    render();return
  }
  if(e.target.dataset.pref){
    const preference=e.target.dataset.pref,prefs=load('ens_preferences',{digest:true,compact:false,darkMode:false});
    prefs[preference]=e.target.checked;localStorage.setItem('ens_preferences',JSON.stringify(prefs));
    if(preference==='compact')applyCompactGuidesPreference();
    if(preference==='darkMode')animateDarkModePreference();
    if(preference==='digest'){
      const state=readWeeklyDigestState(),now=Date.now();
      state.lastViewedAt=new Date(now).toISOString();state.nextDigestAt=e.target.checked?new Date(now).toISOString():null;
      localStorage.setItem(weeklyDigestKey,JSON.stringify(state))
    }
    toast('Preference saved for this demo')
  }
});
document.addEventListener('submit',async e=>{
  if(e.target.id==='notice-form'){
    e.preventDefault();
    const form=e.target,formData=new FormData(form),title=String(formData.get('title')||'').trim(),body=String(formData.get('body')||'').trim(),department=String(formData.get('department')||'*');
    if(!title||!body){toast('Add a title and notice update');return}
    if(department!=='*'&&!departments.some(item=>item.name===department)){toast('Choose a valid department');return}
    const button=form.querySelector('button[type="submit"],button:not([type])');
    if(button)button.disabled=true;
    try{
      if(LOCAL_DEMO_MODE){
        notices=[{id:`notice-${crypto.randomUUID()}`,title,body,department,createdBy:username||'Team member',createdAt:new Date().toISOString()},...notices].slice(0,200);
        saveLocalNoticeHubState()
      }else{
        const result=await databaseRequest('/api/notices',{method:'POST',body:{title,body,department}});
        if(!result.notice)throw new Error('The Notice Hub API did not return the published notice');
        noticeHubMutationVersion++;
        notices=[result.notice,...notices]
      }
      form.reset();form.closest('.notice-compose-disclosure')?.removeAttribute('open');
      const departmentSelect=form.querySelector('[name="department"]');if(departmentSelect)departmentSelect.value=activeDepartment;
      noticeHubContent();toast('Notice published')
    }catch(error){console.error('[ENSight Notice Hub notice]',error);toast(`Notice could not be published: ${error.message}`)}
    finally{if(button)button.disabled=false}
    return
  }
  if(e.target.id==='notice-chat-form'){
    e.preventDefault();
    const form=e.target,formData=new FormData(form),message=String(formData.get('message')||'').trim(),guideId=String(formData.get('guideId')||''),guide=active().find(article=>String(article.id)===guideId),imageFile=form.querySelector('#notice-image-input')?.files?.[0];
    if(!message&&!imageFile){toast('Write a message or attach an image');return}
    if(guideId&&!guide){toast('Choose a published guide to link');return}
    const button=form.querySelector('button[type="submit"],button:not([type])');
    if(button)button.disabled=true;
    let uploadedImage=null;
    try{
      if(imageFile)uploadedImage=await uploadNoticeImage(imageFile);
      if(LOCAL_DEMO_MODE){
        noticeMessages=[...noticeMessages,{id:`message-${crypto.randomUUID()}`,message,department:activeDepartment,guideId,guideTitle:guide?.title||'',imageId:uploadedImage?.id||'',imageName:uploadedImage?.name||'',createdBy:username||'Team member',createdAt:new Date().toISOString()}].slice(-300);
        saveLocalNoticeHubState()
      }else{
        const result=await databaseRequest('/api/notice-messages',{method:'POST',body:{message,department:activeDepartment,guideId,imageId:uploadedImage?.id||''}});
        if(!result.message)throw new Error('The Notice Hub API did not return the sent message');
        noticeHubMutationVersion++;
        noticeMessages=[...noticeMessages,result.message].slice(-300)
      }
      form.reset();form.querySelector('.notice-chat-options')?.removeAttribute('open');clearNoticeImagePreview();noticeHubContent()
    }catch(error){
      console.error('[ENSight Notice Hub chat]',error);
      if(uploadedImage){
        try{await deleteNoticeImage(uploadedImage.id)}
        catch(cleanupError){console.error('[ENSight Notice Hub image cleanup]',cleanupError);toast(`Unused chat image could not be removed: ${cleanupError.message}`)}
      }
      toast(`Message could not be sent: ${error.message}`)
    }
    finally{if(button)button.disabled=false}
    return
  }
  if(e.target.id==='department-resource-form'){
    e.preventDefault();
    if(role!=='admin'){toast('Administrator access is required');return}
    const form=e.target,department=departments.find(item=>item.name===managedDepartmentName);
    if(!department){toast('Choose a valid department before adding resources');return}
    const formData=new FormData(form),resourceId=String(form.dataset.resourceId||'');
    const existing=resourceId?(department.resources||[]).find(item=>String(item.id)===resourceId):null;
    if(resourceId&&!existing){toast('This resource no longer exists');return}
    const title=String(formData.get('title')||'').trim();
    const description=String(formData.get('description')||'').trim();
    const externalUrl=String(formData.get('externalUrl')||'').trim();
    const newFiles=Array.from(form.querySelector('input[name="attachments"]')?.files||[]);
    const removedIds=new Set(formData.getAll('removeFile').map(String));
    const currentFiles=resourceFilesOf(existing).filter(file=>!removedIds.has(String(file.id)));
    if(!title){toast('Add a title for this resource');return}
    if(currentFiles.length+newFiles.length>resourceMaxFiles){toast(`A resource can have up to ${resourceMaxFiles} attachments`);return}
    const totalSize=currentFiles.reduce((sum,file)=>sum+(Number(file.size)||0),0)+newFiles.reduce((sum,file)=>sum+file.size,0);
    if(totalSize>resourceTotalMaxBytes){toast('Attachments for one resource must be 100 MB or smaller in total');return}
    if(!description&&!externalUrl&&!currentFiles.length&&!newFiles.length){toast('Add a description, a link, or at least one attachment');return}
    if(externalUrl){
      let parsed;
      try{parsed=new URL(externalUrl,window.location.origin)}catch{}
      const absoluteHttpUrl=/^https?:\/\//i.test(externalUrl);
      const bundledDemoResource=externalUrl.startsWith('/demo-resources/')&&parsed?.origin===window.location.origin&&parsed.pathname.startsWith('/demo-resources/');
      if(!parsed||!['http:','https:'].includes(parsed.protocol)||(!absoluteHttpUrl&&!bundledDemoResource)){toast('Use a valid http or https link or a bundled demo file path');return}
    }
    for(const file of newFiles){
      const extension=file.name.split('.').pop().toLowerCase(),expectedType=resourceFileMimeTypes[extension];
      if(!expectedType){toast(`${file.name}: choose a PDF, Office document, image, or video file`);return}
      if(file.size<=0||file.size>resourceFileMaxBytes){toast(`${file.name}: files must be between 1 byte and 50 MB`);return}
      if(file.type&&file.type!=='application/octet-stream'&&file.type!==expectedType){toast(`${file.name}: the file type does not match its extension`);return}
    }
    const saveButton=form.querySelector('button[type="submit"],button:not([type])');
    if(saveButton){saveButton.disabled=true;saveButton.textContent='Saving…'}
    const uploadedFiles=[];
    try{
      for(const file of newFiles)uploadedFiles.push(await uploadResourceFile(file));
      const updatedResource={
        id:existing?.id||`resource-${crypto.randomUUID()}`,
        title,
        type:String(formData.get('type')||'Guide'),
        duration:String(formData.get('duration')||'').trim(),
        stage:String(formData.get('stage')||''),
        description,
        externalUrl,
        files:[...currentFiles,...uploadedFiles],
        updated:'Just now'
      };
      const previousDepartments=departments;
      const resources=existing
        ?(department.resources||[]).map(item=>String(item.id)===String(existing.id)?updatedResource:item)
        :[...(department.resources||[]),updatedResource];
      departments=departments.map(item=>item.name===department.name?{...item,resources}:item);
      if(!await persistDatabaseChanges(()=>{departments=previousDepartments})){
        await removeUnreferencedResourceFiles(uploadedFiles);
        render();return
      }
      document.querySelector('#modal-root').innerHTML='';
      render();
      const removedFiles=resourceFilesOf(existing).filter(file=>removedIds.has(String(file.id)));
      if(removedFiles.length)await removeUnreferencedResourceFiles(removedFiles);
      toast(existing?'Resource updated':'Resource added to the department library');
    }catch(error){
      if(uploadedFiles.length)await removeUnreferencedResourceFiles(uploadedFiles);
      toast(`Could not save this resource: ${error.message}`);
    }finally{
      const activeForm=document.querySelector('#department-resource-form');
      const activeButton=activeForm?.querySelector('button[type="submit"],button:not([type])');
      if(activeButton){activeButton.disabled=false;activeButton.textContent=existing?'Save resource':'Add resource'}
    }
    return
  }
  if(e.target.id==='learning-page-form'){
    e.preventDefault();
    if(role!=='admin'){toast('Administrator access is required');return}
    const pageForm=e.target,form=new FormData(pageForm),department=departments.find(item=>item.name===managedDepartmentName);
    if(!department){toast('Department not found');return}
    const stageId=String(pageForm.dataset.stageId||'');
    const existing=normalizeLearningPathStages(department.learningStages).find(stage=>stage.id===stageId);
    if(stageId&&!existing){toast('This learning page no longer exists');return}
    const name=String(form.get('name')||'').trim(),detail=String(form.get('detail')||'').trim(),content=String(form.get('content')||'').trim();
    if(!name){toast('Enter a title for this page');return}
    if(!content){toast('Add content to this page before saving');return}
    if(normalizeLearningPathStages(department.learningStages).some(stage=>stage.id!==existing?.id&&stage.name.toLocaleLowerCase()===name.toLocaleLowerCase())){toast('A learning page with this title already exists');return}
    const newFiles=Array.from(pageForm.querySelector('input[name="attachments"]')?.files||[]);
    const removedFileIds=new Set(form.getAll('removePageFile').map(String));
    const retainedFiles=(existing?.files||[]).filter(file=>!removedFileIds.has(String(file.id)));
    if(retainedFiles.length+newFiles.length>resourceMaxFiles){toast(`A learning page can have up to ${resourceMaxFiles} files`);return}
    if(retainedFiles.reduce((total,file)=>total+(Number(file.size)||0),0)+newFiles.reduce((total,file)=>total+file.size,0)>resourceTotalMaxBytes){toast('Files on one learning page must total 100 MB or less');return}
    const savedStage={id:existing?.id||`stage-${crypto.randomUUID()}`,name,detail,content,files:retainedFiles};
    const stages=normalizeLearningPathStages(department.learningStages);
    const nextStages=existing?stages.map(stage=>stage.id===existing.id?savedStage:stage):[...stages,savedStage];
    const saveButton=e.submitter||pageForm.querySelector('button[type="submit"],button:not([type])');
    if(saveButton){saveButton.disabled=true;saveButton.textContent=newFiles.length?`Uploading ${newFiles.length} file${newFiles.length===1?'':'s'}…`:'Saving…'}
    const uploadedFiles=[];
    try{
      for(const file of newFiles)uploadedFiles.push(await uploadResourceFile(file));
      savedStage.files=[...retainedFiles,...uploadedFiles];
      const currentResources=(department.resources||[]).map(resource=>existing&&existing.name!==name&&resource.stage===existing.name?{...resource,stage:name}:resource);
      const previousDepartments=departments;
      departments=departments.map(item=>item.name===department.name?{...item,learningStages:nextStages,resources:currentResources}:item);
      if(!await persistDatabaseChanges(()=>{departments=previousDepartments})){
        if(uploadedFiles.length)await removeUnreferencedResourceFiles(uploadedFiles);
        return
      }
      document.querySelector('#modal-root').innerHTML='';
      currentLearningStageId=savedStage.id;
      render();
      toast(uploadedFiles.length?`${existing?'Learning page updated':'Learning page added'} with ${uploadedFiles.length} file${uploadedFiles.length===1?'':'s'}`:existing?'Learning page updated':'Learning page added');
      const removedFiles=(existing?.files||[]).filter(file=>removedFileIds.has(String(file.id)));
      if(removedFiles.length)await removeUnreferencedResourceFiles(removedFiles);
    }catch(error){
      if(uploadedFiles.length)await removeUnreferencedResourceFiles(uploadedFiles);
      toast(`Could not save this learning page: ${error.message}`);
    }finally{
      if(saveButton?.isConnected){saveButton.disabled=false;saveButton.textContent=existing?'Save page':'Add page'}
    }
    return
  }
  if(e.target.id==='department-delete-form'){
    e.preventDefault();
    if(role!=='admin'){toast('Administrator access is required');return}
    if(departments.length<=1){toast('Keep at least one department');return}
    const form=new FormData(e.target),name=String(e.target.dataset.department||''),destination=String(form.get('destination')||'');
    const department=departments.find(item=>item.name===name),target=departments.find(item=>item.name===destination);
    if(!department){toast('Department not found');return}
    if(!target||target.name===name){toast('Choose another department for the existing content');return}
    const previousDepartments=departments,previousDeletedDepartmentNames=deletedDepartmentNames,previousArticles=articles,previousPersonalGuides=personalGuides,previousActiveDepartment=activeDepartment;
    const resourcePrefix=target.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'department';
    const usedResourceIds=new Set((target.resources||[]).map(resource=>String(resource.id)));
    let resourceNumber=1;
    const transferredResources=(department.resources||[]).map(resource=>{
      let id;
      do{id=`${resourcePrefix}-${resourceNumber++}`}while(usedResourceIds.has(id));
      usedResourceIds.add(id);
      return {...resource,id};
    });
    departments=departments.filter(item=>item.name!==name).map(item=>item.name===destination?{...item,resources:[...(item.resources||[]),...transferredResources]}:item);
    articles=articles.map(article=>departmentForArticle(article)===name?{...article,department:destination,updated:'Just now'}:article);
    personalGuides=personalGuides.map(guide=>guide.department===name?{...guide,department:destination,updated:'Just now'}:guide);
    if(defaultDepartments.some(item=>item.name===name)&&!deletedDepartmentNames.some(item=>item.toLowerCase()===name.toLowerCase()))deletedDepartmentNames=[...deletedDepartmentNames,name];
    if(activeDepartment===name){
      activeDepartment=destination;
      try{localStorage.setItem('ens_department',JSON.stringify(activeDepartment))}
      catch(error){
        departments=previousDepartments;deletedDepartmentNames=previousDeletedDepartmentNames;articles=previousArticles;personalGuides=previousPersonalGuides;activeDepartment=previousActiveDepartment;
        reportDatabaseError(error);return
      }
    }
    const rollback=()=>{
      departments=previousDepartments;deletedDepartmentNames=previousDeletedDepartmentNames;articles=previousArticles;personalGuides=previousPersonalGuides;activeDepartment=previousActiveDepartment;
      try{
        localStorage.setItem('ens_department_config',JSON.stringify(departmentConfigState()));
        localStorage.setItem('ens_personal_guides',JSON.stringify(personalGuides));
        localStorage.setItem('ens_department',JSON.stringify(activeDepartment));
      }catch(error){console.error('[ENSight] Could not restore department data in browser storage',error)}
    };
    try{
      localStorage.setItem('ens_department_config',JSON.stringify(departmentConfigState()));
      localStorage.setItem('ens_personal_guides',JSON.stringify(personalGuides));
    }catch(error){rollback();reportDatabaseError(error);return}
    if(!await persistDatabaseChanges(rollback)){render();return}
    document.querySelector('#modal-root').innerHTML='';
    render();
    toast(`Department deleted. Content moved to ${destination}.`);
    return
  }
  if(e.target.id==='department-admin-form'){
    e.preventDefault();
    if(role!=='admin'){toast('Administrator access is required');return}
    const form=new FormData(e.target);
    const isNew=e.target.dataset.newDepartment==='true';
    const name=String(form.get('department')||'').trim();
    const department=departments.find(item=>item.name===name);
    if(isNew&&departments.some(item=>item.name.toLowerCase()===name.toLowerCase())){toast('A department with that name already exists');return}
    if(!isNew&&!department){toast('Could not find this department');return}
    const focus=String(form.get('focus')||'').trim();
    const overview=String(form.get('overview')||'').trim();
    if(!name||!focus||!overview){toast('Enter a department name, focus, and overview');return}
    const splitLines=value=>String(value||'').split('\n').map(item=>item.trim()).filter(Boolean);
    const resources=department?.resources||[];
    const previousDepartments=departments,previousDeletedDepartmentNames=deletedDepartmentNames;
    const updatedDepartment={
      ...(department||{}),
      name,
      icon:String(form.get('icon')||departmentIconChoices[0].symbol).trim(),
      focus,
      overview,
      responsibilities:splitLines(form.get('responsibilities')),
      environment:splitLines(form.get('environment')),
      resources,
    };
    if(isNew)deletedDepartmentNames=deletedDepartmentNames.filter(deleted=>deleted.toLowerCase()!==name.toLowerCase());
    departments=isNew?[...departments,updatedDepartment]:departments.map(item=>item.name===name?updatedDepartment:item);
    try{localStorage.setItem('ens_department_config',JSON.stringify(departmentConfigState()))}
    catch(error){departments=previousDepartments;deletedDepartmentNames=previousDeletedDepartmentNames;reportDatabaseError(error);return}
    if(!await persistDatabaseChanges(()=>{
      departments=previousDepartments;deletedDepartmentNames=previousDeletedDepartmentNames;
      try{localStorage.setItem('ens_department_config',JSON.stringify(departmentConfigState()))}
      catch(error){console.error('[ENSight] Could not restore department settings in browser storage',error)}
    })){render();return}
    document.querySelector('#modal-root').innerHTML='';
    render();
    toast(isNew?`${name} department added`:`${name} department content updated`);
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
        page=role==='admin'?'Admin':'Home';render();showPendingNewNotice();toast(`Opened local demo as ${username}`);form.reset();return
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
    const category=String(new FormData(e.target).get('category')||'').trim(),originalCategory=String(e.target.dataset.originalCategory||'');
    if(!category){toast('Enter a category name');return}
    if(originalCategory&&!categories.includes(originalCategory)){toast('This category no longer exists');return}
    if(categories.some(existing=>existing!==originalCategory&&existing.toLocaleLowerCase()===category.toLocaleLowerCase())){toast('That category already exists');return}
    if(originalCategory){
      if(category===originalCategory){document.querySelector('#modal-root').innerHTML='';page='Admin';render();return}
      const previousCategories=categories,previousArticles=articles,previousRequests=requests,previousFilter=filter;
      categories=categories.map(existing=>existing===originalCategory?category:existing);
      articles=articles.map(article=>article.category===originalCategory?{...article,category,updated:'Just now'}:article);
      flagLocalSopsForReview([category],null,`Category renamed from ${originalCategory}`);
      requests=requests.map(request=>request.category===originalCategory?{...request,category,updated:'Just now'}:request);
      if(filter===originalCategory)filter=category;
      if(!await persistDatabaseChanges(()=>{categories=previousCategories;articles=previousArticles;requests=previousRequests;filter=previousFilter}))return;
      if(LOCAL_DEMO_MODE)analyticsData=localDemoAnalytics();
      document.querySelector('#modal-root').innerHTML='';page='Admin';render();toast(`Category renamed to “${category}”`);return
    }
    categories.push(category);
    if(!await persistDatabaseChanges(()=>{categories.pop()}))return;
    if(LOCAL_DEMO_MODE)analyticsData=localDemoAnalytics();
    document.querySelector('#modal-root').innerHTML='';page='Admin';render();toast(`Category “${category}” added`);
  }
  if(e.target.id==='article-form'){
    e.preventDefault();
    if(role!=='admin'){toast('Administrator demo access only');return}
    const f=new FormData(e.target),title=String(f.get('title')||'').trim(),department=String(f.get('department')||activeDepartment),category=String(f.get('category')||''),steps=String(f.get('steps')||'').split('\n').map(s=>s.trim()).filter(Boolean),videoId=parseYouTubeId(f.get('videoUrl'));
    if(!title||!String(f.get('summary')||'').trim()||!steps.length){toast('Add a title, summary, and at least one troubleshooting step');return}
    if(!categories.includes(category)){toast('Choose a valid guide category');return}
    if(videoId===null){toast('Enter a valid YouTube URL or 11-character video ID');return}
    const isEditing=Boolean(editing),previous=articles,oldArticle=isEditing?articles.find(article=>String(article.id)===String(editing.id)):null,data={title,department,category,topic:String(f.get('topic')||'').trim(),summary:String(f.get('summary')||'').trim(),steps,keywords:parseKeywords(f.get('keywords')),videoId,videoTitle:videoId?String(f.get('videoTitle')||'').trim()||title:'',videoSource:videoId?String(f.get('videoSource')||'').trim()||'YouTube':'',videoDuration:videoId?String(f.get('videoDuration')||'').trim():'',time:String(f.get('time')||editing?.time||'3 min').trim(),updated:'Just now',views:editing?.views||0,isSop:f.get('isSop')==='on',archived:oldArticle?.archived===true};
    const article=versionLocalSop({...data,id:oldArticle?.id||Date.now()},oldArticle);
    const relatedContentChanged=!oldArticle||JSON.stringify(sopSnapshot(oldArticle))!==JSON.stringify(sopSnapshot(article));
    if(isEditing)articles=articles.map(existing=>String(existing.id)===String(editing.id)?article:existing);else articles=[article,...articles];
    if(relatedContentChanged)flagLocalSopsForReview([oldArticle?.category,category],article.id,`Related guide updated: ${title}`);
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
const demoHistoricalTickets=[
  {ticketId:'DEMO-SENS-1042',department:'IT Service Delivery',issue:'Outlook desktop stopped syncing new email after the device changed networks.',troubleshooting:['Confirmed the user was online and Outlook was not in Work Offline mode.','Checked Send/Receive status and the Outbox for a blocked message.','Restarted Outlook and verified mailbox storage.'],resolution:'Outlook resumed syncing after the queued message was removed and the client restarted.',referenceUrl:'',demo:true},
  {ticketId:'DEMO-SENS-1088',department:'IT Service Delivery',issue:'Microsoft Teams could not use the employee headset microphone during a meeting.',troubleshooting:['Checked the selected microphone in Teams device settings.','Confirmed system microphone permission and reconnected the headset.','Closed other applications that were holding the audio device.'],resolution:'The headset was selected as the Teams input device and the test call confirmed audio.',referenceUrl:'',demo:true},
  {ticketId:'DEMO-SENS-1121',department:'Infrastructure',issue:'Remote user could not connect to the ENS VPN after a wireless network change.',troubleshooting:['Confirmed general internet access without VPN.','Reconnected with the approved ENS profile and completed MFA.','Recorded the VPN client error and connection time for escalation.'],resolution:'VPN access returned after reconnecting to the approved profile; intermittent drops were escalated to the network team.',referenceUrl:'',demo:true},
  {ticketId:'DEMO-SENS-1175',department:'IT Service Delivery',issue:'Employee was locked out after replacing a phone and no longer receiving an MFA prompt.',troubleshooting:['Confirmed the sign-in was initiated by the employee.','Checked Authenticator notification access and available alternate verification methods.','Escalated identity verification through the approved Service Desk process.'],resolution:'The account owner completed identity checks and re-registered the approved MFA method.',referenceUrl:'',demo:true},
  {ticketId:'DEMO-SENS-1204',department:'Infrastructure',issue:'Staff laptop could not join the ENS-Staff Wi-Fi network after forgetting the saved profile.',troubleshooting:['Checked wireless availability and confirmed the selected network name.','Removed the stale profile and rejoined ENS-Staff with the work account.','Verified access to an internal resource.'],resolution:'The device rejoined the secure staff network after the correct account sign-in.',referenceUrl:'',demo:true}
];
function assistantTicketMatches(queryText){
  const terms=assistantQueryTerms(queryText);
  return demoHistoricalTickets.map(ticket=>{
    const text=assistantTokens(`${ticket.department} ${ticket.issue} ${ticket.troubleshooting.join(' ')} ${ticket.resolution}`);
    const score=terms.reduce((total,term)=>total+(text.includes(term)?1:0),0);
    return {ticket,score}
  }).filter(result=>result.score>=2).sort((a,b)=>b.score-a.score).slice(0,3).map(result=>result.ticket)
}
function assistantTicketResults(tickets,sourceConfigured){
  if(tickets.length)return `<section class="assistant-ticket-results"><div class="assistant-ticket-heading"><b>Similar historical support incidents</b><span>${tickets.some(ticket=>ticket.demo)?'DEMO EXAMPLES':'TICKET RECORDS'}</span></div>${tickets.map(ticket=>`<article class="assistant-ticket"><div><b>${esc(ticket.issue)}</b><span>${esc(ticket.ticketId)} · ${esc(ticket.department)}${ticket.demo?' · DEMO':''}</span></div><p><strong>Troubleshooting</strong></p><ol>${(ticket.troubleshooting||[]).map(step=>`<li>${esc(step)}</li>`).join('')}</ol><p><strong>Resolution</strong><br>${esc(ticket.resolution)}</p>${ticket.referenceUrl?`<a href="${esc(ticket.referenceUrl)}" target="_blank" rel="noopener noreferrer">Open original ticket →</a>`:''}</article>`).join('')}</section>`;
  return `<p class="assistant-ticket-empty">${sourceConfigured?'No similar historical tickets were found.':'No SupportENS ticket source or imported records are connected yet.'}</p>`
}
function assistantReply(queryText,tickets=[],sourceConfigured=true,ticketError=''){
  const matches=assistantGuideMatches(queryText),top=matches[0];
  const ticketResults=assistantTicketResults(tickets,sourceConfigured),errorMessage=ticketError?`<p class="assistant-ticket-error">Historical ticket search failed: ${esc(ticketError)}</p>`:'';
  if(!top||top.score<2)return `<div class="bot-msg assistant-reply"><span class="assistant-reply-label">NO CLOSE GUIDE MATCH</span><p>No guide matched that description. Try naming the app or device, what happened, and any error message. Leave out passwords and MFA codes.</p>${ticketResults}${errorMessage}<div class="assistant-suggestions">${['Outlook is not syncing','Teams camera or microphone issue','Connect to Wi-Fi or VPN','Reset my password'].map(s=>`<button type="button" data-ask="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>`;
  const next=matches[1],uncertain=top.score<5&&top.matchCount<2||Boolean(next&&top.score-next.score<1.5&&top.score<8);
  if(uncertain)return `<div class="bot-msg assistant-reply"><span class="assistant-reply-label">POSSIBLE MATCHES</span><p>A few guides might fit. Which one is closest to the problem you’re seeing?</p><div class="assistant-guide-list">${matches.slice(0,3).map(result=>assistantGuideChoice(result.article)).join('')}</div>${ticketResults}${errorMessage}<p class="assistant-follow-up">If none fit, tell me the app or device and any error message.</p></div>`;
  const article=top.article,steps=article.steps||[];
  return `<div class="bot-msg assistant-reply"><div class="assistant-answer-heading"><div><span class="assistant-reply-label">MATCHING GUIDE · ${esc(article.category)}</span><h3>${esc(article.title)}</h3></div><span class="assistant-guide-meta">${esc(article.time)} read</span></div><p class="assistant-answer-summary">${esc(article.summary)}</p><div class="assistant-answer-steps"><b>Try these steps</b><ol>${steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol></div><p class="assistant-follow-up">Try step 1. If the problem continues, open the full guide or contact the IT Service Desk.</p><button type="button" class="btn assistant-open-guide" data-open="${esc(article.id)}">Open full guide →</button><small class="assistant-source-note">From the published ENSight guide.</small>${ticketResults}${errorMessage}</div>`
}
async function ask(text){
  const queryText=String(text||'').trim(),chat=document.querySelector('#chat');
  if(!chat||!queryText)return;
  document.querySelector('#assistant-suggestions')?.remove();
  const responseId=`captens-response-${crypto.randomUUID()}`;
  chat.insertAdjacentHTML('beforeend',`<div class="msg-user">${esc(queryText)}</div><div class="bot-msg assistant-reply" id="${responseId}">Searching guides and ticket records…</div>`);
  const input=document.querySelector('#ask-input');if(input)input.value='';
  chat.lastElementChild?.scrollIntoView({block:'nearest',behavior:motionLevel===2?'smooth':'auto'})
  let tickets=[],sourceConfigured=LOCAL_DEMO_MODE,ticketError='';
  try{
    if(LOCAL_DEMO_MODE)tickets=assistantTicketMatches(queryText);
    else{
      const result=await databaseRequest(`/api/support-tickets/search?q=${encodeURIComponent(queryText)}&department=${encodeURIComponent(activeDepartment)}`);
      if(!Array.isArray(result.tickets))throw new Error('The ticket search API returned incomplete data');
      tickets=result.tickets;sourceConfigured=result.sourceConfigured===true
    }
  }catch(error){ticketError=error.message;console.error('[ENSight historical ticket search]',error)}
  const response=document.getElementById(responseId);
  if(response)response.outerHTML=assistantReply(queryText,tickets,sourceConfigured,ticketError)
  chat.lastElementChild?.scrollIntoView({block:'nearest',behavior:motionLevel===2?'smooth':'auto'})
}
document.querySelectorAll('[data-page]').forEach(()=>{});
document.addEventListener('keydown',e=>{
  if(e.target.id==='hub-search'&&e.key==='Enter'){
    e.preventDefault();
    navigateTo('Articles',{nextQuery:e.target.value.trim()});
    return
  }
  if(e.target.id==='global-search'&&e.key==='Enter'){
    e.preventDefault();
    document.querySelector('#global-search-suggestions').innerHTML='';
    navigateTo('Articles',{nextQuery:e.target.value.trim()});
    return
  }
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.querySelector('#global-search').focus()}
});
initializeDatabase();
