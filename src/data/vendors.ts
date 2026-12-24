export type VendorCategory = {
  id: string;
  title: string;
  description: string;
  vendors: string[];
};

export const vendorCategories: VendorCategory[] = [
  {
    id: "datacenter",
    title: "Datacentre & Hosting",
    description:
      "Where the servers live. AWS, Azure, and the smaller hosts, picked for the workload.",
    vendors: ["Amazon Web Services", "Microsoft Azure", "RackSpace", "OVH", "DigitalOcean", "Bluehost"],
  },
  {
    id: "collaboration",
    title: "Collaboration",
    description:
      "Mail, files, and the Microsoft 365 apps people already open.",
    vendors: ["Exchange Online", "SharePoint Online", "Defender for 365", "Autopilot", "Office Apps", "Windows 365"],
  },
  {
    id: "cloud",
    title: "Cloud Platform",
    description:
      "AWS, Azure, and Google Cloud for a system that is already in place. We watch the bill.",
    vendors: ["AWS", "Microsoft Azure", "Google Cloud"],
  },
  {
    id: "network",
    title: "Network & Connectivity",
    description:
      "Firewalls, switches, and the links between sites. The layout depends on the offices you have.",
    vendors: ["Cisco", "Sophos", "Watchguard", "Extreme Networks", "Dell Technologies", "VMware"],
  },
];
