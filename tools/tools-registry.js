/**
 * XESTUS Tools Platform - Central Registry & Discovery Mesh
 * Comprehensive catalog of practical daily digital tools.
 * All tools are 100% client-side, private, fast, and zero-telemetry.
 */

window.XESTUS_TOOLS_REGISTRY = {
  categories: [
    {
      id: "all",
      title: "All Tools",
      icon: "layout-grid",
      description: "Browse the complete collection of daily practical digital utilities."
    },
    {
      id: "calculators",
      title: "Calculators & Finance",
      icon: "calculator",
      description: "GST calculator, percentage, discount, EMI, salary, and age calculators.",
      color: "#00ff88"
    },
    {
      id: "office",
      title: "Office & Productivity",
      icon: "briefcase",
      description: "Word counter, case converter, QR code maker, invoice generator, and receipt builder.",
      color: "#ffaa00"
    },
    {
      id: "developer",
      title: "Developer Tools",
      icon: "code-2",
      description: "JSON formatter, Base64, JWT decoder, UUID generator, Regex tester, and Diff tool.",
      color: "#00bfff"
    },
    {
      id: "image",
      title: "Image Utilities",
      icon: "image",
      description: "Browser-side image compressor, dimension resizer, and format converters.",
      color: "#a855f7"
    },
    {
      id: "pdf",
      title: "PDF & Documents",
      icon: "file-text",
      description: "Client-side Image to PDF, document merge, and page utilities.",
      color: "#ff5588"
    },
    {
      id: "student",
      title: "Student Tools",
      icon: "graduation-cap",
      description: "CGPA to percentage calculator, Pomodoro study timer, and notes tools.",
      color: "#38d6ff"
    },
    {
      id: "security",
      title: "Security & Crypto",
      icon: "shield-check",
      description: "Cryptographic hash generators, password generators, and entropy checkers.",
      color: "#22c55e"
    }
  ],

  tools: [
    // --- CALCULATORS & FINANCE ---
    {
      slug: "gst-calculator",
      title: "GST Calculator (India Inclusive & Exclusive)",
      category: "calculators",
      icon: "calculator",
      badge: "Popular",
      description: "Calculate GST amount, total price, and CGST/SGST/IGST breakdown for standard rates (5%, 12%, 18%, 28%) or custom tax.",
      keywords: ["gst calculator", "calculate gst online", "gst inclusive exclusive", "india gst tax", "cgst sgst calculator"],
      url: "/tools/calculators/gst-calculator/",
      related: ["percentage-calculator", "discount-calculator", "invoice-generator"]
    },
    {
      slug: "percentage-calculator",
      title: "Percentage Calculator",
      category: "calculators",
      icon: "percent",
      badge: "Essential",
      description: "Calculate percentage of a number, percentage increase/decrease, and what percentage one number is of another in real time.",
      keywords: ["percentage calculator", "percent off calculator", "calculate percentage increase", "percent of number"],
      url: "/tools/calculators/percentage-calculator/",
      related: ["gst-calculator", "discount-calculator", "cgpa-calculator"]
    },
    {
      slug: "age-calculator",
      title: "Age & Govt Job Cut-Off Eligibility Calculator",
      category: "calculators",
      icon: "calendar",
      badge: "🎯 Govt Cut-Off",
      description: "Calculate exact chronological age and verify cutoff eligibility for WBP Police, WBPSC, WBCS, SSC, Railway, and WBFR Farmer Registry with category relaxations.",
      keywords: ["age calculator", "calculate exact age", "wbfr.age", "govt job age calculator", "cut off age calculator", "wbp age limit", "wbpsc age eligibility", "days between dates"],
      url: "/tools/calculators/age-calculator/",
      related: ["date-calculator", "timestamp-converter", "percentage-calculator"]
    },
    {
      slug: "discount-calculator",
      title: "Discount & Savings Calculator",
      category: "calculators",
      icon: "tag",
      badge: "Shopping",
      description: "Calculate final sale price, total savings, and double discounts instantly for shopping and retail stores.",
      keywords: ["discount calculator", "sale price calculator", "percentage discount", "calculate savings"],
      url: "/tools/calculators/discount-calculator/",
      related: ["gst-calculator", "percentage-calculator"]
    },
    {
      slug: "emi-calculator",
      title: "Loan EMI Calculator",
      category: "calculators",
      icon: "landmark",
      badge: "Finance",
      description: "Calculate monthly EMI, total interest payable, and loan amortization for home, personal, car, or business loans.",
      keywords: ["emi calculator", "loan emi calculator", "home loan emi", "car loan calculator", "interest calculator"],
      url: "/tools/calculators/emi-calculator/",
      related: ["gst-calculator", "salary-calculator"]
    },
    {
      slug: "salary-calculator",
      title: "In-Hand Salary Calculator (India 2026)",
      category: "calculators",
      icon: "banknote",
      badge: "Trending",
      description: "Calculate exact monthly take-home salary from annual CTC with New vs Old Tax Regime comparison, EPF, and tax deductions.",
      keywords: ["in hand salary calculator", "ctc to in hand calculator", "salary calculator 2026", "take home salary", "new tax regime salary"],
      url: "/tools/calculators/salary-calculator/",
      related: ["gst-calculator", "emi-calculator", "invoice-generator"]
    },
    {
      slug: "unit-converter",
      title: "Universal Unit Converter",
      category: "calculators",
      icon: "scale",
      badge: "Multi-Unit",
      description: "Convert units of Length (km, m, ft, in), Weight (kg, g, lb), Temperature (°C, °F, K), Area, and Data Storage in real time.",
      keywords: ["unit converter", "length converter", "kg to lbs", "celsius to fahrenheit", "data storage converter"],
      url: "/tools/calculators/unit-converter/",
      related: ["percentage-calculator", "timestamp-converter"]
    },

    // --- OFFICE & PRODUCTIVITY ---
    {
      slug: "word-counter",
      title: "Word & Character Counter",
      category: "office",
      icon: "file-text",
      badge: "Productivity",
      description: "Count words, characters (with & without spaces), sentences, paragraphs, reading time, and speaking time in real time.",
      keywords: ["word counter", "character counter", "word count tool", "sentence counter", "reading time calculator"],
      url: "/tools/office/word-counter/",
      related: ["case-converter", "notes-formatter"]
    },
    {
      slug: "case-converter",
      title: "Text Case Converter",
      category: "office",
      icon: "type",
      badge: "Fast",
      description: "Convert text instantly between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, and kebab-case.",
      keywords: ["case converter", "text uppercase lowercase", "title case converter", "camelcase converter", "snake case"],
      url: "/tools/office/case-converter/",
      related: ["word-counter", "json-formatter"]
    },
    {
      slug: "qr-generator",
      title: "QR Code Generator (Custom & Downloadable)",
      category: "office",
      icon: "qr-code",
      badge: "High-Res",
      description: "Create custom QR codes for URLs, WiFi, plain text, UPI payments, and phone numbers with custom color palette and PNG download.",
      keywords: ["qr code generator", "make qr code", "free qr generator", "upi qr code maker", "wifi qr code"],
      url: "/tools/office/qr-generator/",
      related: ["invoice-generator", "url-encode-decode"]
    },
    {
      slug: "invoice-generator",
      title: "Simple Invoice & Bill Generator",
      category: "office",
      icon: "receipt",
      badge: "Business",
      description: "Generate professional client invoices and receipts client-side with tax calculation, itemized tables, and instant print/PDF download.",
      keywords: ["invoice generator", "free invoice maker", "create bill online", "receipt generator", "simple gst invoice"],
      url: "/tools/office/invoice-generator/",
      related: ["gst-calculator", "qr-generator"]
    },
    {
      slug: "resume-builder",
      title: "Smart Resume & Bio-Data Maker (English & বাংলা)",
      category: "office",
      icon: "file-text",
      badge: "High Demand",
      description: "Create professional job resumes, CVs, and government contractual bio-data in English and Bengali. Free instant A4 PDF download.",
      keywords: ["resume builder", "biodata maker", "cv maker online", "bengali biodata", "govt job biodata format"],
      url: "/tools/office/resume-builder/",
      related: ["word-counter", "invoice-generator", "image-resizer"]
    },

    // --- IMAGE UTILITIES ---
    {
      slug: "image-compressor",
      title: "Image Compressor & Optimizer",
      category: "image",
      icon: "image-down",
      badge: "100% In-Browser",
      description: "Compress JPG, PNG, and WebP images to reduce file size without noticeable loss of quality. 100% client-side with instant download.",
      keywords: ["image compressor", "compress image size", "reduce photo kb", "compress jpg online", "png optimizer"],
      url: "/tools/image/image-compressor/",
      related: ["image-resizer", "image-to-pdf"]
    },
    {
      slug: "image-resizer",
      title: "Image Dimension Resizer",
      category: "image",
      icon: "crop",
      badge: "Pixel Perfect",
      description: "Resize photo dimensions by exact pixels, percentage, or aspect ratio. Perfect for passport photos, social media, and web assets.",
      keywords: ["image resizer", "resize photo online", "change photo dimensions", "passport size photo resize"],
      url: "/tools/image/image-resizer/",
      related: ["image-compressor", "image-to-pdf"]
    },

    // --- PDF & DOCUMENTS ---
    {
      slug: "pdf-compressor",
      title: "PDF Compressor (Govt Exam Form: Under 200KB & 100KB)",
      category: "pdf",
      icon: "file-archive",
      badge: "🎯 Govt Preset",
      description: "Compress PDF files online to exact sizes (under 200KB, 100KB, 300KB) for WBPSC, WBP, SSC, UPSC, Railway & AgriStack forms. 100% in-browser privacy.",
      keywords: ["compress pdf to 200kb", "compress pdf to 100kb", "pdf compressor online", "wbpsc pdf size", "ssc pdf compressor", "reduce pdf size", "farmer id pdf compress"],
      url: "/tools/pdf/pdf-compressor/",
      related: ["pdf-merge", "image-to-pdf", "image-compressor"]
    },
    {
      slug: "pdf-merge",
      title: "PDF Merge & Document Combiner",
      category: "pdf",
      icon: "file-plus-2",
      badge: "⚡ In-Browser",
      description: "Merge multiple PDF files into one document in seconds. Combine Aadhaar front and back, college marksheets, and job documents 100% privately.",
      keywords: ["merge pdf online", "combine pdf files", "pdf merger free", "combine aadhaar card pdf", "merge marksheets pdf", "join pdfs online"],
      url: "/tools/pdf/pdf-merge/",
      related: ["pdf-compressor", "image-to-pdf", "image-compressor"]
    },
    {
      slug: "image-to-pdf",
      title: "Image to PDF Converter",
      category: "pdf",
      icon: "file-plus",
      badge: "Clean Output",
      description: "Convert single or multiple JPG/PNG images into a single, high-quality PDF document directly in your browser without uploading to servers.",
      keywords: ["image to pdf", "jpg to pdf", "convert photo to pdf", "png to pdf online", "combine images to pdf"],
      url: "/tools/pdf/image-to-pdf/",
      related: ["pdf-merge", "pdf-compressor", "image-compressor"]
    },

    // --- STUDENT TOOLS ---
    {
      slug: "cgpa-calculator",
      title: "CGPA to Percentage & GPA Calculator",
      category: "student",
      icon: "graduation-cap",
      badge: "Students",
      description: "Convert 10-point and 4-point CGPA into percentage (CBSE, Mumbai Univ, VTU, KTU formulas) and calculate semester SGPA/CGPA.",
      keywords: ["cgpa to percentage", "cgpa calculator", "gpa calculator", "cbse cgpa to percentage", "sgpa calculator"],
      url: "/tools/student/cgpa-calculator/",
      related: ["percentage-calculator", "pomodoro-timer"]
    },
    {
      slug: "pomodoro-timer",
      title: "Pomodoro Study & Focus Timer",
      category: "student",
      icon: "timer",
      badge: "Focus",
      description: "Boost study and coding productivity with customizable 25-minute focus intervals, short breaks, long breaks, and audio chimes.",
      keywords: ["pomodoro timer", "study timer online", "focus timer", "productivity timer", "25 minute study timer"],
      url: "/tools/student/pomodoro-timer/",
      related: ["cgpa-calculator", "word-counter"]
    },

    // --- DEVELOPER TOOLS ---
    {
      slug: "json-formatter",
      title: "JSON Formatter & Minifier",
      category: "developer",
      icon: "brackets",
      badge: "Popular",
      description: "Format, beautify, validate, and minify JSON with custom indentation, syntax error pointer, and instant copy/download.",
      keywords: ["json formatter", "json beautifier", "json minifier", "pretty json", "json parser"],
      url: "/tools/developer/json-formatter/",
      related: ["json-validator", "jwt-decoder", "base64-encode-decode"]
    },
    {
      slug: "json-validator",
      title: "JSON Schema & Syntax Validator",
      category: "developer",
      icon: "check-circle-2",
      badge: "Essential",
      description: "Validate JSON syntax in real time with line-and-column error highlighting, structure metrics, and tree inspection.",
      keywords: ["json validator", "json syntax check", "validate json schema", "json lint"],
      url: "/tools/developer/json-validator/",
      related: ["json-formatter", "text-diff", "jwt-decoder"]
    },
    {
      slug: "base64-encode-decode",
      title: "Base64 Encoder & Decoder",
      category: "developer",
      icon: "binary",
      badge: "Fast",
      description: "Encode and decode text or files to/from Base64 with full UTF-8 Unicode support and URL-safe mode toggle.",
      keywords: ["base64 encode", "base64 decode", "base64 string converter", "url safe base64"],
      url: "/tools/developer/base64-encode-decode/",
      related: ["url-encode-decode", "jwt-decoder", "hash-generator"]
    },
    {
      slug: "jwt-decoder",
      title: "JWT Debugger & Token Decoder",
      category: "developer",
      icon: "key",
      badge: "Security",
      description: "Inspect JSON Web Tokens (JWT) client-side. Decode Header, Payload, and Signature with real-time expiration validation.",
      keywords: ["jwt decoder", "decode jwt token", "jwt debugger", "jwt expiration checker", "json web token"],
      url: "/tools/developer/jwt-decoder/",
      related: ["base64-encode-decode", "hash-generator", "json-formatter"]
    },
    {
      slug: "uuid-generator",
      title: "UUID / GUID Generator",
      category: "developer",
      icon: "fingerprint",
      badge: "Crypto Safe",
      description: "Generate cryptographically secure RFC 4122 Version 4 UUIDs in bulk (1 to 100) with uppercase and hyphen options.",
      keywords: ["uuid generator", "guid generator", "random uuid v4", "bulk uuid generator"],
      url: "/tools/developer/uuid-generator/",
      related: ["password-generator", "hash-generator"]
    },
    {
      slug: "regex-tester",
      title: "Regex Tester & Matcher",
      category: "developer",
      icon: "search-code",
      badge: "Interactive",
      description: "Test regular expressions with real-time match highlighting, capture group extraction, and flags (g, i, m, s, u).",
      keywords: ["regex tester", "regular expression online", "regex matcher", "regex debugger"],
      url: "/tools/developer/regex-tester/",
      related: ["text-diff", "json-formatter"]
    },
    {
      slug: "url-encode-decode",
      title: "URL Encoder & Decoder",
      category: "developer",
      icon: "link",
      badge: "Utility",
      description: "Encode and decode standard URLs, URI components, and query parameters with full RFC 3986 compliance.",
      keywords: ["url encoder", "url decoder", "percent encoding", "encode uri component"],
      url: "/tools/developer/url-encode-decode/",
      related: ["base64-encode-decode", "jwt-decoder"]
    },
    {
      slug: "timestamp-converter",
      title: "Unix Timestamp & Epoch Converter",
      category: "developer",
      icon: "clock",
      badge: "Epoch",
      description: "Convert Unix timestamps (seconds, milliseconds, microseconds) to human-readable UTC/Local dates and vice versa.",
      keywords: ["unix timestamp converter", "epoch converter", "timestamp to date", "current unix epoch"],
      url: "/tools/developer/timestamp-converter/",
      related: ["age-calculator", "uuid-generator"]
    },
    {
      slug: "text-diff",
      title: "Text & Code Diff Comparator",
      category: "developer",
      icon: "git-compare",
      badge: "Visual Diff",
      description: "Compare two text blocks or code snippets side-by-side with line-by-line additions, deletions, and whitespace toggles.",
      keywords: ["text diff online", "code diff checker", "compare two texts", "diff viewer tool"],
      url: "/tools/developer/text-diff/",
      related: ["json-validator", "case-converter"]
    },

    // --- SECURITY & CRYPTOGRAPHY ---
    {
      slug: "hash-generator",
      title: "Cryptographic Hash Generator",
      category: "security",
      icon: "shield",
      badge: "WebCrypto",
      description: "Calculate SHA-256, SHA-512, SHA-384, SHA-1, and MD5 cryptographic checksums instantly using native Web Crypto API.",
      keywords: ["hash generator", "sha256 online", "sha512 generator", "sha1 checksum", "md5 hash"],
      url: "/tools/developer/hash-generator/",
      related: ["password-generator", "jwt-decoder", "base64-encode-decode"]
    },
    {
      slug: "password-generator",
      title: "Strong Password Generator",
      category: "security",
      icon: "lock",
      badge: "High Entropy",
      description: "Generate high-entropy passwords with custom length (8 to 64), symbols, numbers, and real-time brute-force crack time estimator.",
      keywords: ["password generator", "strong password generator", "random password maker", "secure password tool"],
      url: "/tools/developer/password-generator/",
      related: ["hash-generator", "uuid-generator"]
    },
    {
      slug: "date-calculator",
      title: "Date Difference & Duration Calculator",
      category: "calculators",
      icon: "calendar-days",
      badge: "Calendar",
      description: "Calculate duration between two calendar dates, count working business days, and add/subtract days.",
      keywords: ["date calculator", "days between dates", "date difference calculator", "business days count"],
      url: "/tools/calculators/date-calculator/",
      related: ["age-calculator", "timestamp-converter"]
    },
    {
      slug: "character-counter",
      title: "Character & Letter Limit Counter",
      category: "office",
      icon: "binary",
      badge: "Social Media",
      description: "Count characters with and without whitespace, words, sentences, and check Twitter/Instagram/LinkedIn character limits.",
      keywords: ["character counter", "letter counter", "word count", "twitter limit checker"],
      url: "/tools/office/character-counter/",
      related: ["word-counter", "case-converter"]
    },
    {
      slug: "stopwatch",
      title: "Precision Digital Stopwatch & Lap Timer",
      category: "student",
      icon: "watch",
      badge: "Productivity",
      description: "High-precision millisecond stopwatch with split lap tracking for productivity and timing tasks.",
      keywords: ["online stopwatch", "digital stopwatch", "lap timer", "stopwatch milliseconds"],
      url: "/tools/student/stopwatch/",
      related: ["pomodoro-timer", "age-calculator"]
    },
    {
      slug: "speed-test",
      title: "Instant Internet Speed Test",
      category: "productivity",
      icon: "gauge",
      badge: "Zero Ads",
      description: "Test real internet download speed, upload speed, latency (ping), and jitter in 10 seconds. Free lightweight broadband meter.",
      keywords: ["internet speed test", "broadband speed meter", "check wifi speed", "ping test online"],
      url: "/tools/productivity/speed-test/",
      related: ["pomodoro-timer", "stopwatch"]
    },
    {
      slug: "jpg-to-png",
      title: "JPG to PNG & PNG to JPG Converter",
      category: "image",
      icon: "file-output",
      badge: "Format",
      description: "Convert JPG photographs to PNG or PNG images to JPG in seconds directly inside your browser.",
      keywords: ["jpg to png", "png to jpg", "convert image format", "image converter online"],
      url: "/tools/image/jpg-to-png/",
      related: ["image-compressor", "image-resizer", "image-to-pdf"]
    }    ,
  {
        "slug": "fire-calculator",
        "title": "F.I.R.E. Retirement & Wealth Freedom Calculator",
        "category": "calculators",
        "icon": "flame",
        "badge": "🔥 Financial Freedom",
        "description": "Calculate your exact FIRE Number, early retirement age, compound wealth accumulation, and 4% Trinity Rule safe withdrawal corpus with live interactive charts.",
        "keywords": [
              "fire calculator",
              "financial independence retire early",
              "early retirement calculator",
              "coast fire",
              "trinity study 4 percent",
              "wealth freedom"
        ],
        "url": "/tools/calculators/fire-calculator/",
        "related": [
              "emi-calculator",
              "salary-calculator",
              "percentage-calculator"
        ]
  }    ,
  {
        "slug": "student-credit-card",
        "title": "WB Student Credit Card EMI & Repayment Planner",
        "category": "calculators",
        "icon": "graduation-cap",
        "badge": "🎓 4% Govt Loan",
        "description": "Calculate monthly EMI, simple interest during moratorium, and 1% prompt servicing rebate for the West Bengal Student Credit Card Scheme (up to ₹10 Lakhs).",
        "keywords": [
              "wb student credit card",
              "wbscc emi calculator",
              "student loan emi",
              "moratorium calculator",
              "higher education wb loan"
        ],
        "url": "/tools/calculators/student-credit-card/",
        "related": [
              "emi-calculator",
              "salary-calculator",
              "eligibility-matcher"
        ]
  }    ,
  {
        "slug": "code-visualizer",
        "title": "Online Code Compiler & Interactive Studio",
        "category": "developer",
        "icon": "play-circle",
        "badge": "⚡ Multi-Lang",
        "description": "Write, compile, and run Python 3, JavaScript, C++, and Java online with real-time terminal output, live variable memory inspection, and smart error diagnosis.",
        "keywords": [
              "online compiler",
              "python compiler online",
              "javascript playground",
              "c++ compiler online",
              "java compiler online",
              "programiz alternative",
              "code visualizer"
        ],
        "url": "/tools/developer/code-visualizer/",
        "related": [
              "json-formatter",
              "regex-tester",
              "diff-checker"
        ]
  }    ,
  {
        "slug": "eligibility-matcher",
        "title": "Govt Scheme & Job Eligibility Matcher",
        "category": "student",
        "icon": "sparkles",
        "badge": "🎯 30s Match",
        "description": "Instantly check which West Bengal and Central Government jobs, welfare schemes, and scholarships you qualify for based on age, education, and category.",
        "keywords": [
              "job eligibility matcher",
              "sarkari scheme matcher",
              "wbpsc eligibility",
              "wb govt scholarship eligibility",
              "lakshmir bhandar qualification"
        ],
        "url": "/tools/student/eligibility-matcher/",
        "related": [
              "student-credit-card",
              "age-calculator",
              "cgpa-calculator"
        ]
  },
  {
        "slug": "omr-practice",
        "title": "Digital OMR Practice Sheet & Exam Timer",
        "category": "student",
        "icon": "check-circle",
        "badge": "🎯 Exam Mock",
        "description": "Practice offline mock tests on an interactive A/B/C/D OMR bubble sheet with a live exam countdown timer and instant negative-marking score evaluation.",
        "keywords": [
              "digital omr sheet",
              "online omr practice timer",
              "wbpsc mock omr",
              "ssc omr practice",
              "neet omr timer",
              "negative marking scorer"
        ],
        "url": "/tools/student/omr-practice/",
        "related": [
              "age-calculator",
              "cgpa-calculator",
              "image-resizer"
        ]
  }
  ]
};
