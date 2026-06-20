export const phishingEmails = [
  {
    id: 1,
    type: "email",
    sender: "PayPal Security <billing-alerts@paypa1-support.com>",
    recipient: "user@cybershield.ai",
    subject: "URGENT: Your account has been temporarily restricted",
    date: "June 20, 2026",
    body: `Dear Customer,

We detected suspicious login attempts on your account from an unknown IP address in Russia. For your safety, we have temporarily restricted access to your funds.

To restore your account and verify your identity, please click the secure link below within 24 hours:

https://verify.paypal-security-update.com/restore-access

If you do not complete the verification, your account will be permanently closed.

Sincerely,
PayPal Security Team`,
    correctAnswer: "phishing",
    suspiciousElements: [
      { text: "Sender Domain: @paypa1-support.com", detail: "Uses a lookalike typo domain (paypa1 with a '1' instead of 'l')." },
      { text: "Urgency and Threats", detail: "Demands action within 24 hours or the account will be permanently closed, a classic social engineering tactic." },
      { text: "Suspicious Destination URL", detail: "The link points to 'paypal-security-update.com' which is not the official PayPal domain." }
    ],
    explanation: "This is a typical phishing email. It creates artificial urgency, threatens account suspension, and uses a look-alike sender address and hyperlink to trick you into entering your credentials on a fake website.",
    points: 150
  },
  {
    id: 2,
    type: "email",
    sender: "Google Workspace <workspace-noreply@google.com>",
    recipient: "user@cybershield.ai",
    subject: "Security Alert: New sign-in on Windows 11 device",
    date: "June 19, 2026",
    body: `Hi User,

Your Google Account was just used to sign in on a new Windows 11 device in Chicago, IL.

If this was you, you don't need to do anything. If this wasn't you, please review your recent device activity and secure your account.

Review Activity: https://myaccount.google.com/security-devices

Google security team,`,
    correctAnswer: "safe",
    suspiciousElements: [],
    explanation: "This is a legitimate security notification from Google. The sender domain matches Google's official domain (@google.com), and the URL redirects directly to the official Google MyAccount portal.",
    points: 100
  },
  {
    id: 3,
    type: "sms",
    sender: "+1 (555) 304-9812",
    recipient: "user's device",
    subject: "SMS Notification",
    date: "June 20, 2026",
    body: "FEDEX: Your package could not be delivered due to an incorrect address. To update your address and schedule re-delivery, click here: http://fedex-package-tracking.info/delivery",
    correctAnswer: "phishing",
    suspiciousElements: [
      { text: "Unknown Mobile Sender", detail: "Legitimate alerts typically originate from official short codes, not standard 10-digit mobile numbers." },
      { text: "Shortened/Typo Link", detail: "Points to '.info' domain instead of official fedex.com." }
    ],
    explanation: "This is an SMS phishing attack (smishing). Attackers leverage package deliveries, sending SMS messages with spoofed tracking addresses to steal address information or credentials.",
    points: 120
  },
  {
    id: 4,
    type: "chat",
    sender: "Sarah Jenkins (HR Manager)",
    recipient: "Internal Chat",
    subject: "Direct Message",
    date: "June 18, 2026",
    body: "Hi! Can you quickly review the updated bonus policy PDF before I present it to the executives? I uploaded it here: http://company-hr-benefits-portal.net/files/BonusPolicy_2026.pdf.scr",
    correctAnswer: "suspicious",
    suspiciousElements: [
      { text: "Executable File Extension", detail: "The file ends with '.pdf.scr' which is a screen saver/executable script file, not a real PDF document." },
      { text: "Unusual Link Domain", detail: "Shared via a generic portal '.net' rather than internal corporate domains." }
    ],
    explanation: "This is a highly suspicious internal message, potentially indicating a compromised account (Business Email Compromise) or a spear phishing attempt. The file extension '.scr' is executable and could install malware.",
    points: 150
  },
  {
    id: 5,
    type: "email",
    sender: "Netflix Billing <billing@netflix.com>",
    recipient: "user@cybershield.ai",
    subject: "Reminder: Update your payment information",
    date: "June 17, 2026",
    body: `Hello,

We were unable to process your monthly subscription fee because your card details are expiring. Please log in to your account and update your billing details to avoid interruption of service.

Update Payment: https://www.netflix.com/youraccount

Thanks,
Netflix Team`,
    correctAnswer: "safe",
    suspiciousElements: [],
    explanation: "This email is safe. It is sent from the official @netflix.com domain, does not present aggressive threats of account deletion, and the link leads directly to netflix.com.",
    points: 100
  }
];

export const riskAssessmentQuestions = [
  {
    id: 1,
    category: "Password Habits",
    question: "How do you manage your passwords for different online accounts?",
    options: [
      { text: "I use the same or a very similar password for multiple accounts to remember them easily.", score: 20, recommendation: "Stop password reuse immediately. Use a password manager to store and create complex passwords." },
      { text: "I write passwords down on a notepad or store them in a text file on my computer.", score: 50, recommendation: "Keeping physical papers or unencrypted files is unsafe. Move your passwords to a digital password manager." },
      { text: "I create unique passwords with variations (e.g. P@ssword1, P@ssword2) for my accounts.", score: 60, recommendation: "Pattern-based passwords are easily guessable by hacking algorithms. Generate completely randomized strings." },
      { text: "I use a secure, encrypted password manager to generate and store unique passwords for every account.", score: 100, recommendation: "Excellent job! Keep using your password manager, and make sure to protect it with a very strong master passphrase." }
    ]
  },
  {
    id: 2,
    category: "Two-Factor Authentication",
    question: "Where do you enable and how do you configure Multi-Factor/Two-Factor Authentication (MFA/2FA)?",
    options: [
      { text: "I don't use 2FA anywhere. It takes too much time to sign in.", score: 10, recommendation: "Enable 2FA on all important accounts (email, banking, socials) immediately to add a second layer of defense." },
      { text: "I use SMS verification codes as my second factor when it's available.", score: 70, recommendation: "SMS 2FA is vulnerable to SIM-swapping. Transition to authenticator apps (like Google Authenticator) or security keys." },
      { text: "I use authenticator apps (Google Authenticator, Duo) or security keys (YubiKey) on critical accounts.", score: 100, recommendation: "Outstanding security practice! Authenticator apps and physical security keys are highly resilient against interception." }
    ]
  },
  {
    id: 3,
    category: "Public WiFi Usage",
    question: "What is your approach when logging into personal or work accounts while on public WiFi (e.g. coffee shops, hotels)?",
    options: [
      { text: "I connect freely and log into whatever accounts I need without any extra safety measures.", score: 15, recommendation: "Public WiFi is highly vulnerable to Man-in-the-Middle (MitM) attacks. Never sign into sensitive accounts on open networks." },
      { text: "I only connect if the network has a password, thinking it makes it safe.", score: 40, recommendation: "Even public networks with passwords can have malicious actors intercepting traffic. Treat all shared networks as hostile." },
      { text: "I connect to public WiFi but run a trusted Virtual Private Network (VPN) before logging in.", score: 90, recommendation: "Very good! VPNs encrypt your data tunnel. Always ensure the VPN connection is active before transferring data." },
      { text: "I avoid public WiFi entirely for sensitive tasks and use my mobile hotspot.", score: 100, recommendation: "Optimal security! Using a personal mobile data hotspot removes the risk of shared public network sniffing entirely." }
    ]
  },
  {
    id: 4,
    category: "Software Updates",
    question: "How do you handle OS (Windows/macOS/iOS) and software updates on your devices?",
    options: [
      { text: "I ignore updates or click 'Remind Me Later' for weeks or months.", score: 20, recommendation: "Outdated software is the #1 vector for hackers. Enable automatic updates to patch zero-day vulnerabilities immediately." },
      { text: "I update them manually but only when I have free time or a notification keeps popping up.", score: 60, recommendation: "Delaying updates leaves you exposed. Check for patches weekly or set a specific time to update." },
      { text: "I have automatic updates enabled for my operating system and all key software.", score: 100, recommendation: "Perfect! Automated updates keep security patches applied with zero friction, keeping exploits out." }
    ]
  },
  {
    id: 5,
    category: "Phishing Vigilance",
    question: "What is your immediate action when you receive an email from your bank claiming your account is locked and asking you to verify?",
    options: [
      { text: "I immediately click the link and fill out the details to make sure my money is safe.", score: 0, recommendation: "Never click links in panic emails. Banks will never ask for credentials or PIN updates via email links." },
      { text: "I reply to the email asking if it's real or click the link just to check the website.", score: 30, recommendation: "Replying confirms your email is active to spammers, and clicking can download malware. Never engage with suspicious mail." },
      { text: "I search for the official bank contact number, call them, or log into the official portal in a new browser tab.", score: 100, recommendation: "Spot-on! Always verify claims through out-of-band communication (calling support or opening official domains manually)." }
    ]
  }
];

export const securityQuizQuestions = [
  {
    id: 1,
    question: "What does the term 'Phishing' refer to?",
    options: [
      "Securing your wireless router using encryption keys.",
      "A social engineering attack where bad actors masquerade as trusted entities to steal credentials/data.",
      "Searching for software code errors in web browsers.",
      "Monitoring internet packets on a private network."
    ],
    correctAnswer: 1,
    explanation: "Phishing is a cyber attack that uses disguised email, SMS, or websites as a weapon. The goal is to trick the recipient into believing that the message is something they want or need, leading them to click links, download attachments, or input passwords."
  },
  {
    id: 2,
    question: "Which of the following creates the MOST secure password?",
    options: [
      "Using your pet's name followed by your birth year (e.g. Rocky1998).",
      "Using a long sequence of characters containing a word with simple substitutions (e.g. C0ff33!).",
      "A long, random sequence of lowercase and uppercase letters, numbers, and special characters (e.g. 7k#P$9m!Lq).",
      "Using the same strong password across all five of your major online profiles."
    ],
    correctAnswer: 2,
    explanation: "Password security scales with complexity and randomness. A completely random mixture of characters prevents dictionary attacks, brute-force algorithms, and social engineering guesses. Remember: it must also be unique for every single account!"
  },
  {
    id: 3,
    question: "You receive a phone call from 'Microsoft Support' claiming your computer has malware and they need remote access to fix it. What should you do?",
    options: [
      "Provide them with remote access immediately so they can secure your machine.",
      "Hang up. Legitimate tech companies like Microsoft do not call you out of the blue to report issues.",
      "Give them your credit card details to buy their security software package.",
      "Ask them to prove their identity by providing their employee ID before giving access."
    ],
    correctAnswer: 1,
    explanation: "This is a classic 'Tech Support Scam'. Microsoft, Apple, and banks do not proactively call consumers regarding security faults. Hang up immediately, as giving remote access allows malicious actors to install ransomware or extract passwords."
  },
  {
    id: 4,
    question: "What security vulnerability does a Virtual Private Network (VPN) primarily protect you from?",
    options: [
      "Malicious email attachments.",
      "Data snooping and traffic interception on insecure or public WiFi networks.",
      "Physical device theft.",
      "Weak passwords on database servers."
    ],
    correctAnswer: 3, // Index 1: data snooping
    explanation: "Wait, the index is 1 (index-0 offset). Let's specify index 1. Wait, in options: index 0 = email, index 1 = data snooping, index 2 = physical theft, index 3 = weak passwords. So correctAnswer is 1."
  },
  {
    id: 5,
    question: "What is ransomware?",
    options: [
      "Software that speeds up computer performance by deleting temporary cache files.",
      "A type of malware that locks/encrypts files and demands payment to restore them.",
      "An antivirus system that quarantines browser cookies.",
      "A hardware component that prevents electric shocks on server racks."
    ],
    correctAnswer: 1,
    explanation: "Ransomware is malware designed to deny a user or organization access to files on their computer. By encrypting these files and demanding a ransom payment, cybercriminals hold your digital files hostage."
  }
];

// Re-adjusting the VPN question correct answer to be exact
securityQuizQuestions[3].correctAnswer = 1;

export const analyticsData = {
  scoreTrend: [
    { week: "Wk 1", score: 62 },
    { week: "Wk 2", score: 65 },
    { week: "Wk 3", score: 60 },
    { week: "Wk 4", score: 72 },
    { week: "Wk 5", score: 75 },
    { week: "Wk 6", score: 78 },
    { week: "Wk 7", score: 85 },
    { week: "Wk 8", score: 82 },
    { week: "Wk 9", score: 88 },
    { week: "Wk 10", score: 91 },
    { week: "Wk 11", score: 94 },
    { week: "Wk 12", score: 96 }
  ],
  quizScores: [
    { category: "Phishing", user: 90, average: 65 },
    { category: "Passwords", user: 100, average: 75 },
    { category: "Public WiFi", user: 80, average: 58 },
    { category: "Updates", user: 95, average: 70 },
    { category: "Social Eng.", user: 85, average: 62 }
  ],
  threatCategories: [
    { name: "Phishing Prevented", value: 34, color: "#38BDF8" },
    { name: "Malicious URLs Blocked", value: 18, color: "#EF4444" },
    { name: "Safe Sites Scanned", value: 42, color: "#22C55E" },
    { name: "Suspicious Flagged", value: 12, color: "#F59E0B" }
  ],
  weeklyHeatmap: [
    { day: "Mon", sessions: 3, mins: 45 },
    { day: "Tue", sessions: 1, mins: 15 },
    { day: "Wed", sessions: 5, mins: 90 },
    { day: "Thu", sessions: 2, mins: 30 },
    { day: "Fri", sessions: 4, mins: 60 },
    { day: "Sat", sessions: 6, mins: 120 },
    { day: "Sun", sessions: 3, mins: 50 }
  ],
  badges: [
    { id: 1, name: "Human Firewall", description: "Completed risk assessment with a score above 85%.", icon: "ShieldCheck", date: "Unlocked Jun 10, 2026", status: "unlocked" },
    { id: 2, name: "Phishing Detective", description: "Spot 5 consecutive phishing emails correctly in the game.", icon: "MailCheck", date: "Unlocked Jun 15, 2026", status: "unlocked" },
    { id: 3, name: "Domain Sentinel", description: "Successfully scan 10 suspicious URLs with the threat scanner.", icon: "Globe", date: "Unlocked Jun 18, 2026", status: "unlocked" },
    { id: 4, name: "Crypto Novice", description: "Score a perfect 100% on the Cryptography & Passwords quiz.", icon: "KeyRound", date: "Locked", status: "locked" },
    { id: 5, name: "Ultimate Defender", description: "Achieve Level 10 across all training paths.", icon: "Crown", date: "Locked", status: "locked" }
  ],
  statsSummary: {
    securityScore: 88,
    globalRank: 124,
    pointsTotal: 2450,
    scansCompleted: 24,
    phishStreak: 7,
    completedModules: 4
  }
};

export const chatbotKnowledge = {
  suggestions: [
    "How do I spot a phishing email?",
    "What is Multi-Factor Authentication (MFA)?",
    "How can I secure my home WiFi network?",
    "What is the best way to handle password reuse?"
  ],
  responses: [
    {
      keywords: ["phishing", "email", "fake", "spam"],
      answer: "To identify a phishing email: 1) Verify the sender address (look for typos like support@paypa1.com). 2) Look for generic greetings (like 'Dear customer'). 3) Check for spelling or grammatical errors. 4) Watch out for urgent calls to action or threats. 5) Hover over links to reveal the actual URL target before clicking."
    },
    {
      keywords: ["mfa", "2fa", "authentication", "factor"],
      answer: "Multi-Factor Authentication (MFA) or Two-Factor Authentication (2FA) is a security system that requires two or more separate forms of identification to log in. This typically includes something you know (password) and something you have (an app authenticator code or physical token). Using MFA blocks 99% of bulk automated cyber attacks!"
    },
    {
      keywords: ["wifi", "public", "network", "coffee", "hotel"],
      answer: "Public WiFi is insecure because traffic can be sniffed by anyone on the network. Avoid logging into banking or sensitive email. If you must use it, enable a Virtual Private Network (VPN) to encrypt your traffic tunnel, or use your phone's cellular data hotspot, which is much more secure."
    },
    {
      keywords: ["password", "manager", "reuse", "passphrase"],
      answer: "Reusing passwords across accounts creates a domino effect: if one site gets hacked, all your accounts are compromised. The solution is to use a secure Password Manager (e.g. Bitwarden, 1Password) to generate and store long, random passwords. We recommend using a passphrase (a sequence of 4+ random words like 'correct-horse-battery-staple') for your master password."
    },
    {
      keywords: ["virus", "malware", "ransomware", "antivirus"],
      answer: "Malware includes viruses, spyware, and ransomware. To protect yourself: keep your operating system updated automatically, run a reputable antivirus/antimalware scanner, and never execute downloaded files with double extensions (like file.pdf.exe) or download files from unknown sites."
    },
    {
      keywords: ["vpn", "virtual", "private"],
      answer: "A Virtual Private Network (VPN) encrypts all data sent to and from your device, protecting your online traffic from being intercepted on public networks. Note that a VPN does not protect against phishing or weak passwords, but it is excellent for network layer privacy."
    }
  ],
  fallback: "I'm your CyberShield Security Assistant. I can help you with questions about phishing, passwords, MFA, public WiFi, and malware. Try asking one of the suggested prompts or search for terms like 'phishing protection' or 'MFA'."
};

export const leaderboard = [
  { rank: 1, name: "Alice_CyberSec", points: 3450, badge: "Master Defender", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Alice" },
  { rank: 2, name: "NetWatch_99", points: 3120, badge: "Human Firewall", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=NetWatch" },
  { rank: 3, name: "HackSniffer", points: 2890, badge: "Phishing Detective", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=HackSniffer" },
  { rank: 4, name: "User_9024 (You)", points: 2450, badge: "Domain Sentinel", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=User" },
  { rank: 5, name: "ZeroTrust_Fan", points: 2180, badge: "Newbie Defender", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Zero" },
  { rank: 6, name: "SecOps_Dev", points: 1950, badge: "Newbie Defender", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=SecOps" }
];

export const recentActivity = [
  { id: 1, type: "quiz", title: "Completed Passwords Quiz", desc: "Scored 100% (5/5) and earned 200 pts.", time: "2 hours ago" },
  { id: 2, type: "scan", title: "URL Threat Scan", desc: "Scanned 'secure-bank-update.net' and flagged it as Danger.", time: "5 hours ago" },
  { id: 3, type: "game", title: "Phishing Level Completed", desc: "Identified Russian PayPal phishing mail correctly.", time: "Yesterday" },
  { id: 4, type: "badge", title: "Badge Unlocked: Human Firewall", desc: "Achieved risk score of 88% in cybersecurity assessment.", time: "2 days ago" }
];
