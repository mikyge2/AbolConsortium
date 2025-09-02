export const mockBlogPosts = [
  {
    id: 1,
    title: "Transforming Manufacturing Efficiency in Ethiopia",
    excerpt: "How ABOL Consortium helped a textile company increase productivity by 40% through strategic operational improvements.",
    content: "Manufacturing businesses in Ethiopia face unique challenges, from supply chain disruptions to operational inefficiencies. Our recent case study with a leading textile manufacturer demonstrates the power of systematic approach to business transformation...",
    author: "Engineer Getu Kebede",
    date: "2024-01-15",
    category: "Manufacturing",
    tags: ["Operations", "Efficiency", "Case Study"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=400&fit=crop",
    comments: [
      {
        id: 1,
        author: "Meseret Haile",
        date: "2024-01-16",
        content: "Great insights! This really helped our small manufacturing business."
      }
    ]
  },
  {
    id: 2,
    title: "Leadership Development in African Business Context",
    excerpt: "Understanding the unique leadership challenges and opportunities in Ethiopian business environment.",
    content: "Leadership in the African context requires understanding cultural nuances, traditional business practices, and modern management techniques...",
    author: "Dr. Almaz Tesfaye",
    date: "2024-01-10",
    category: "Leadership",
    tags: ["Leadership", "Training", "Culture"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop",
    comments: []
  },
  {
    id: 3,
    title: "Financial Management for Growing Businesses",
    excerpt: "Essential financial strategies every Ethiopian business owner should know to ensure sustainable growth.",
    content: "Cash flow management remains one of the biggest challenges for growing businesses in Ethiopia. Our comprehensive approach to financial management...",
    author: "CPA Dawit Mulugeta",
    date: "2024-01-05",
    category: "Finance",
    tags: ["Finance", "Cash Flow", "Growth"],
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop",
    comments: [
      {
        id: 2,
        author: "Bethlehem Girma",
        date: "2024-01-06",
        content: "This article saved our business from cash flow crisis. Thank you!"
      }
    ]
  }
];

export const mockTeamMembers = [
  {
    id: 1,
    name: "Engineer Getu Kebede",
    position: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    bio: "Engineer Getu Kebede is the visionary founder of ABOL Consortium. With over 20 years of experience in manufacturing and business operations, he has dedicated his career to healing ailing businesses across Ethiopia. His philosophy of 'saving families through business healing' drives every initiative at ABOL.",
    expertise: ["Business Strategy", "Operations Management", "Leadership Development"],
    education: "MSc in Industrial Engineering, BSc in Mechanical Engineering"
  },
  {
    id: 2,
    name: "Dr. Almaz Tesfaye",
    position: "Head of Training & Development",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop",
    bio: "Dr. Almaz brings a wealth of knowledge in organizational psychology and leadership development. She specializes in creating culturally relevant training programs that resonate with Ethiopian business leaders.",
    expertise: ["Leadership Training", "Organizational Development", "Mini-MBA Programs"],
    education: "PhD in Organizational Psychology, MBA in Human Resources"
  },
  {
    id: 3,
    name: "CPA Dawit Mulugeta",
    position: "Financial Advisory Director",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop",
    bio: "Dawit is a certified public accountant with extensive experience in financial restructuring and cost management. He has helped numerous businesses optimize their financial operations and achieve sustainable profitability.",
    expertise: ["Financial Analysis", "Cost Management", "Investment Advisory"],
    education: "CPA, MSc in Finance, BSc in Accounting"
  }
];

export const mockServices = [
  {
    id: 1,
    title: "Business Strategy & Operations Management",
    description: "Comprehensive analysis and optimization of your business operations",
    features: [
      "Gap analysis and process mapping",
      "Operational efficiency improvement",
      "Supply chain optimization",
      "Quality management systems",
      "Performance measurement frameworks"
    ],
    icon: "TrendingUp"
  },
  {
    id: 2,
    title: "Financial & Cost Management",
    description: "Strategic financial planning and cost optimization solutions",
    features: [
      "Cash flow management",
      "Pricing strategy development",
      "Profitability analysis",
      "Budget planning and control",
      "Financial restructuring"
    ],
    icon: "DollarSign"
  },
  {
    id: 3,
    title: "Executive Training & Leadership Development",
    description: "Comprehensive leadership programs tailored for Ethiopian businesses",
    features: [
      "Mini-MBA programs",
      "Leadership coaching",
      "Sales training workshops",
      "Team building exercises",
      "Change management training"
    ],
    icon: "Users"
  },
  {
    id: 4,
    title: "Brand Building & Market Expansion",
    description: "Strategic brand development and market penetration strategies",
    features: [
      "Market research and analysis",
      "Brand positioning strategies",
      "Customer acquisition programs",
      "Digital marketing solutions",
      "Competitive analysis"
    ],
    icon: "Target"
  },
  {
    id: 5,
    title: "Business Advisory & Investment Support",
    description: "Expert guidance for business growth and investment opportunities",
    features: [
      "Feasibility studies",
      "Investment structuring",
      "BPO services",
      "Business plan development",
      "Due diligence support"
    ],
    icon: "Briefcase"
  }
];

export const mockContactSubmissions = [
  {
    id: 1,
    firstName: "Hanna",
    lastName: "Alemayehu",
    email: "hanna.alemayehu@example.com",
    message: "I'm interested in your financial management services for my textile business.",
    date: "2024-01-20",
    status: "new"
  },
  {
    id: 2,
    firstName: "Yohannes",
    lastName: "Tadesse",
    email: "yohannes.t@example.com",
    message: "Would like to discuss leadership training for our management team.",
    date: "2024-01-19",
    status: "read"
  }
];

export const mockAdminUser = {
  id: 1,
  username: "admin",
  email: "admin@abolconsortium.com",
  name: "Admin User"
};