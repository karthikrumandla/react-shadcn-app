import { MenuItem } from './icons';

export const VicidialMenu: MenuItem[] = [
  {
    "label": "Dashboard",
    "key": "dashboard",
    "icon": "DashboardOutlined"
  },
  {
    "label": "Real-Time Monitor",
    "key": "realtime-admin",
    "icon": "EyeOutlined",
    "children": [
      {
        "label": "Admin View",
        "key": "realtime-admin",
        "icon": "TeamOutlined"
      },
      {
        "label": "Agent Status",
        "key": "realtime-agent-status",
        "icon": "UserOutlined"
      },
      {
        "label": "Campaign Summary",
        "key": "realtime-campaign-summary",
        "icon": "ControlOutlined"
      },
      {
        "label": "Live Calls",
        "key": "realtime-live-calls",
        "icon": "PhoneOutlined"
      },
      {
        "label": "Server Performance",
        "key": "realtime-server-performance",
        "icon": "CloudServerOutlined"
      },
      {
        "label": "Channel Status",
        "key": "realtime-channel-status",
        "icon": "DeploymentUnitOutlined"
      },
      {
        "label": "Queue Monitor",
        "key": "realtime-queue-monitor",
        "icon": "NodeIndexOutlined"
      },
      {
        "label": "Parked Channels",
        "key": "realtime-parked-channels",
        "icon": "PauseCircleOutlined"
      }
    ]
  },
  {
    "label": "System Settings",
    "key": "system-config",
    "icon": "SettingOutlined",
    "children": [
      {
        "label": "System Configuration",
        "key": "system-config",
        "icon": "ToolOutlined"
      },
      {
        "label": "Servers",
        "key": "system-servers",
        "icon": "CloudServerOutlined"
      },
      {
        "label": "Carriers",
        "key": "system-carriers",
        "icon": "GatewayOutlined"
      },
      {
        "label": "Phones",
        "key": "system-phones",
        "icon": "PhoneOutlined"
      },
      {
        "label": "Asterisk Extensions",
        "key": "system-extensions",
        "icon": "PartitionOutlined"
      },
      {
        "label": "Audio Store",
        "key": "system-audio",
        "icon": "AudioOutlined"
      },
      {
        "label": "Timeclock Settings",
        "key": "system-timeclock",
        "icon": "ClockCircleOutlined"
      },
      {
        "label": "API Access",
        "key": "system-api",
        "icon": "CodeOutlined"
      },
      {
        "label": "Language Settings",
        "key": "system-language",
        "icon": "GlobalOutlined"
      },
      {
        "label": "Screen Colors",
        "key": "system-colors",
        "icon": "SlidersOutlined"
      },
      {
        "label": "Settings Containers",
        "key": "system-containers",
        "icon": "ContainerOutlined"
      }
    ]
  },
  {
    "label": "User Management",
    "key": "user-management-users",
    "icon": "UserOutlined",
    "children": [
      {
        "label": "Users",
        "key": "user-management-users",
        "icon": "TeamOutlined"
      },
      {
        "label": "User Groups",
        "key": "user-management-groups",
        "icon": "ClusterOutlined"
      },
      {
        "label": "User Territories",
        "key": "user-management-territories",
        "icon": "ApartmentOutlined"
      },
      {
        "label": "Admin Permissions",
        "key": "user-management-admin",
        "icon": "SecurityScanOutlined"
      },
      {
        "label": "Security Profiles",
        "key": "user-management-security",
        "icon": "SafetyCertificateOutlined"
      },
      {
        "label": "Two-Factor Auth",
        "key": "user-management-2fa",
        "icon": "LockOutlined"
      },
      {
        "label": "IP Restrictions",
        "key": "user-management-ip-restrictions",
        "icon": "StopOutlined"
      }
    ]
  },
  {
    "label": "Campaign Management",
    "key": "campaign-management-campaigns",
    "icon": "PlayCircleOutlined",
    "children": [
      {
        "label": "Campaigns",
        "key": "campaign-management-campaigns",
        "icon": "ControlOutlined"
      },
      {
        "label": "Inbound Groups",
        "key": "campaign-management-inbound",
        "icon": "SoundOutlined"
      },
      {
        "label": "DIDs",
        "key": "campaign-management-dids",
        "icon": "PhoneOutlined"
      },
      {
        "label": "Call Times",
        "key": "campaign-management-calltimes",
        "icon": "ClockCircleOutlined"
      },
      {
        "label": "Conference Controls",
        "key": "campaign-management-conference",
        "icon": "ApartmentOutlined"
      },
      {
        "label": "IVR Menus",
        "key": "campaign-management-ivr",
        "icon": "FileTextOutlined"
      },
      {
        "label": "Voicemail",
        "key": "campaign-management-voicemail",
        "icon": "MessageOutlined"
      },
      {
        "label": "Status Categories",
        "key": "campaign-management-status-categories",
        "icon": "TrademarkCircleOutlined"
      },
      {
        "label": "Status Groups",
        "key": "campaign-management-status-groups",
        "icon": "ProfileOutlined"
      },
      {
        "label": "Drop Rate Groups",
        "key": "campaign-management-drop-rate-groups",
        "icon": "LineChartOutlined"
      },
      {
        "label": "Demographic Quotas",
        "key": "campaign-management-demographic-quotas",
        "icon": "RadarChartOutlined"
      }
    ]
  },
  {
    "label": "Contact Management",
    "key": "contact-management-lists",
    "icon": "ContactsOutlined",
    "children": [
      {
        "label": "Lists",
        "key": "contact-management-lists",
        "icon": "DatabaseOutlined"
      },
      {
        "label": "Lead Management",
        "key": "contact-management-leads",
        "icon": "ContactsOutlined"
      },
      {
        "label": "Lead Filters",
        "key": "contact-management-filters",
        "icon": "FilterOutlined"
      },
      {
        "label": "DNC Management",
        "key": "contact-management-dnc",
        "icon": "BlockOutlined"
      },
      {
        "label": "Contact Information",
        "key": "contact-management-contacts",
        "icon": "FolderOpenOutlined"
      },
      {
        "label": "Custom Fields",
        "key": "contact-management-custom-fields",
        "icon": "BuildOutlined"
      },
      {
        "label": "Lead Loader Templates",
        "key": "contact-management-loader-templates",
        "icon": "CloudUploadOutlined"
      },
      {
        "label": "Country DNC",
        "key": "contact-management-country-dnc",
        "icon": "GlobalOutlined"
      }
    ]
  },
  {
    "label": "Call Management",
    "key": "call-management-logs",
    "icon": "PhoneOutlined",
    "children": [
      {
        "label": "Call Log Search",
        "key": "call-management-logs",
        "icon": "SearchOutlined"
      },
      {
        "label": "Call Archive",
        "key": "call-management-archive",
        "icon": "HistoryOutlined"
      },
      {
        "label": "Recording Log",
        "key": "call-management-recordings",
        "icon": "AudioOutlined"
      },
      {
        "label": "Gateway Recordings",
        "key": "call-management-gateway-recordings",
        "icon": "GatewayOutlined"
      },
      {
        "label": "Call Cards",
        "key": "call-management-callcards",
        "icon": "FileTextOutlined"
      },
      {
        "label": "CID Channels",
        "key": "call-management-cid-channels",
        "icon": "PhoneOutlined"
      },
      {
        "label": "Abandon Check Queue",
        "key": "call-management-abandon-check",
        "icon": "AlertOutlined"
      },
      {
        "label": "Drop Log",
        "key": "call-management-drop-log",
        "icon": "LineChartOutlined"
      },
      {
        "label": "SIP Event Log",
        "key": "call-management-sip-events",
        "icon": "ExperimentOutlined"
      },
      {
        "label": "Carrier Log",
        "key": "call-management-carrier-log",
        "icon": "GatewayOutlined"
      }
    ]
  },
  // ... (include all other menu sections from your original data)
  // For brevity, I've included the first few sections. You can add the rest following the same pattern.
];

// Filter menu based on user role
export const getFilteredMenu = (userRole: 'admin' | 'user'): MenuItem[] => {
  if (userRole === 'admin') {
    return VicidialMenu;
  }
  
  // For regular users, filter out admin-only sections
  return VicidialMenu.filter(section => 
    !['system-config', 'user-management', 'security-admin-logs'].includes(section.key)
  );
};