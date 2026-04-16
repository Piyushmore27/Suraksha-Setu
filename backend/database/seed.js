const fs = require('fs');
const path = require('path');

const DB_DIR = path.join(__dirname);

const users = [
  {
    id: "user-1",
    name: "Dr. Eleanor Vance",
    email: "senior@suraksha.com",
    password: "senior123",
    role: "senior",
    avatar: null,
    location: "Seattle, WA",
    createdAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "user-2",
    name: "Julian Vance",
    email: "guardian@suraksha.com",
    password: "guardian123",
    role: "guardian",
    avatar: null,
    seniorId: "user-1",
    createdAt: "2024-01-01T00:00:00Z"
  }
];

const systemOverview = {
  seniorId: "user-1",
  safetyIndex: 94,
  safetyStatus: "Stable",
  battery: 82,
  signal: "Strong",
  lastSynced: "2m ago",
  location: "Home",
  locationStatus: "IN SAFE ZONE",
  aiThreats: {
    commsGuard: "No suspicious calls or phishing attempts detected in last 24h.",
    routineCheck: "Unusual activity alert: Senior is currently at Central Park. This is a new destination."
  },
  activityFeed: [
    { id: "af-1", type: "call", icon: "phone", title: "Incoming Call from Sarah", detail: "Duration: 14 minutes • Verified Safe Caller", time: "12:42 PM" },
    { id: "af-2", type: "meds", icon: "pill", title: "Meds taken", detail: "Morning dosage confirmed via smart pillbox", time: "10:15 AM" },
    { id: "af-3", type: "motion", icon: "walk", title: "Motion detected in Hallway", detail: "Standard morning routine detected", time: "09:02 AM" }
  ]
};

const contacts = [
  {
    id: "contact-1",
    seniorId: "user-1",
    name: "Ananya Sharma",
    relation: "Daughter",
    detail: "Lives 2km away",
    role: "PRIMARY GUARDIAN",
    status: "IDENTITY VERIFIED",
    verified: true,
    lastActive: "14 mins ago",
    available: null,
    phone: "+91 98765 43210",
    email: "ananya@email.com"
  },
  {
    id: "contact-2",
    seniorId: "user-1",
    name: "Dr. Vikram Mehra",
    relation: "Family Doctor",
    detail: "City Hospital",
    role: "MEDICAL SUPPORT",
    status: "VERIFIED PROFESSIONAL",
    verified: true,
    lastActive: null,
    available: "09:00 - 21:00",
    phone: "+91 99887 76655",
    email: "vikram@cityhospital.com"
  },
  {
    id: "contact-3",
    seniorId: "user-1",
    name: "Rajesh Kumar",
    relation: "Neighbor",
    detail: "Apartment 402",
    role: "SECONDARY",
    status: "VERIFICATION PENDING",
    verified: false,
    lastActive: null,
    available: null,
    phone: "+91 97654 32109",
    email: "rajesh@email.com"
  }
];

const aiInsights = {
  seniorId: "user-1",
  riskScore: 12,
  riskLabel: "VERY LOW RISK",
  lastUpdated: "12 minutes ago",
  riskHistory: [
    { day: "MON", value: 10 },
    { day: "TUE", value: 8 },
    { day: "WED", value: 14 },
    { day: "THU", value: 9 },
    { day: "FRI", value: 11 },
    { day: "SAT", value: 13 },
    { day: "SUN", value: 12 }
  ],
  proactiveObservations: [
    { id: "obs-1", icon: "moon", title: "Unusual night-time activity", detail: "Sensor detected kitchen activity at 03:14 AM (Normal range: 11 PM – 7 AM sleep)" },
    { id: "obs-2", icon: "phone", title: "Increased interaction with unknown number", detail: "3 calls received from +91 XXXXX-XX89 in the last 24 hours." },
    { id: "obs-3", icon: "walk", title: "Gait Deviation Detected", detail: "Slight hesitation noted in walking rhythm during morning walk." }
  ],
  communicationHealth: {
    sentimentCalm: 82,
    sentimentPanic: 4,
    socialCircle: "Strong",
    dailyContactFrequency: 4.2,
    routineConsistency: 90,
    digitalEngagement: 60
  }
};

const activityFeed = [
  {
    id: "act-1",
    seniorId: "user-1",
    type: "SUSPECTED FRAUD CALL",
    severity: "high",
    title: "Incoming: +1 (555) 012–9934",
    detail: "Risk score peaked at 82% during mention of \"Internal Revenue\" and \"Immediate Payment\".",
    time: "2 mins ago",
    status: "ALERT"
  },
  {
    id: "act-2",
    seniorId: "user-1",
    type: "SAFE CONTACT CALL",
    severity: "low",
    title: "Outgoing: Dr. Julian Vance (Son)",
    detail: "Duration: 14m 22s. Risk score remained at 2% throughout.",
    time: "45 mins ago",
    status: "SAFE"
  },
  {
    id: "act-3",
    seniorId: "user-1",
    type: "SECURITY ALERT BLOCKED",
    severity: "medium",
    title: "Inbound SMS: +44 0932 881 22",
    detail: "AI automatically moved to spam. Contained high-risk phishing link.",
    time: "2 hours ago",
    status: "BLOCKED"
  },
  {
    id: "act-4",
    seniorId: "user-1",
    type: "SCAM CALL BLOCKED",
    severity: "high",
    title: "Automated Bank Fraud alert detected.",
    detail: "Voice fingerprint match. Risk Score: 94%.",
    time: "Oct 24, 2:15 PM",
    status: "BLOCKED"
  },
  {
    id: "act-5",
    seniorId: "user-1",
    type: "HIGH RISK SMS",
    severity: "high",
    title: "Smishing attempt from \"USPS\" with malicious link.",
    detail: "Sarah Lee reviewed and confirmed block.",
    time: "Oct 22, 9:05 PM",
    status: "GUARDIAN INTERVENED"
  }
];

const settings = {
  seniorId: "user-1",
  aiSensitivity: "OPTIMIZED",
  geofenceRadius: 500,
  smsAlerts: true,
  pushNotifications: true,
  emailAlerts: false,
  safeWord: "GOLDEN ORCHARD",
  deviceSyncStatus: "ACTIVE"
};

// Write all seed files
const files = { users, systemOverview, contacts, aiInsights, activityFeed, settings };

Object.entries(files).forEach(([name, data]) => {
  const filePath = path.join(DB_DIR, `${name}.json`);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log(`✅ Created ${name}.json`);
  } else {
    console.log(`⏭  ${name}.json already exists, skipping`);
  }
});

console.log('✅ Database seed complete');
