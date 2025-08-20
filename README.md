# A personal basic blog

personal-blog/
├── src/                           # TypeScript Backend
│   ├── config/
│   │   └── database.ts           # MongoDB connection config
│   ├── controllers/
│   │   ├── authController.ts     # Authentication logic
│   │   ├── blogController.ts     # Blog post CRUD operations
│   │   └── userController.ts     # User management
│   ├── middleware/
│   │   ├── auth.ts              # Authentication middleware
│   │   └── validation.ts        # Input validation middleware
│   ├── models/
│   │   ├── User.ts              # User schema/model
│   │   └── Post.ts              # Blog post schema/model
│   ├── routes/
│   │   ├── auth.ts              # Authentication routes (/api/auth/*)
│   │   ├── blog.ts              # Blog routes (/api/blog/*)
│   │   └── user.ts              # User routes (/api/user/*)
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── utils/
│   │   ├── helpers.ts           # Utility functions
│   │   └── validators.ts        # Validation helpers
│   └── app.ts                   # Main Express application
├── public/                       # Vanilla Frontend (Static Files)
│   ├── css/
│   │   ├── style.css            # Your main CSS file
│   │   ├── auth.css             # Authentication pages styles
│   │   ├── blog.css             # Blog-specific styles
│   │   └── components.css       # Reusable component styles
│   ├── js/
│   │   ├── auth/
│   │   │   ├── login.js         # Login page functionality
│   │   │   ├── register.js      # Registration page functionality
│   │   │   └── logout.js        # Logout functionality
│   │   ├── blog/
│   │   │   ├── dashboard.js     # Blog dashboard
│   │   │   ├── create-post.js   # Create/edit post functionality
│   │   │   └── view-post.js     # Single post view
│   │   ├── shared/
│   │   │   ├── api.js           # API communication utilities
│   │   │   ├── utils.js         # Common JavaScript utilities
│   │   │   └── auth-check.js    # Client-side auth checking
│   │   └── main.js              # Global JavaScript
│   ├── images/
│   │   ├── logo.png
│   │   └── avatars/
│   ├── pages/                   # HTML Pages
│   │   ├── auth/
│   │   │   ├── login.html       # Your login page
│   │   │   ├── register.html    # Registration page
│   │   │   └── forgot-password.html
│   │   ├── blog/
│   │   │   ├── dashboard.html   # User's blog dashboard
│   │   │   ├── create-post.html # Create/edit post page
│   │   │   ├── view-post.html   # Single post view
│   │   │   └── all-posts.html   # Public blog listing
│   │   └── user/
│   │       ├── profile.html     # User profile page
│   │       └── settings.html    # User settings
│   ├── index.html               # Homepage/landing page
│   └── 404.html                 # Error page
├── dist/                        # Compiled TypeScript (auto-generated)
│   └── (compiled .js files)
├── node_modules/                # Dependencies (auto-generated)
├── .env                         # Environment variables
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Project documentation

## URL Structure

Frontend Pages (HTML):
├── /                    → public/index.html
├── /login              → public/pages/auth/login.html
├── /register           → public/pages/auth/register.html
├── /dashboard          → public/pages/blog/dashboard.html
└── /create-post        → public/pages/blog/create-post.html

Backend API (JSON):
├── /api/auth/login     → src/routes/auth.ts
├── /api/auth/register  → src/routes/auth.ts
├── /api/blog/posts     → src/routes/blog.ts
└── /api/user/profile   → src/routes/user.ts

Static Assets:
├── /css/style.css      → public/css/style.css
├── /js/login.js        → public/js/auth/login.js
└── /images/logo.png    → public/images/logo.png