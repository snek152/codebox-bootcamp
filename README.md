# Social Media App - Beginner Bootcamp Project

A simple social media application built with Next.js and Supabase. This project is perfect for learning modern web development!

## 🎯 What You'll Learn

- **Next.js 15** - React framework with App Router
- **Supabase** - Backend-as-a-Service for database and authentication
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript
- **Real-time Features** - Live updates with Supabase

## ✨ Features

- User authentication (sign up, sign in)
- Create and view posts
- Like posts
- User profiles
- Real-time updates

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd codebox-bootcamp
npm install
```

### 2. Set up Supabase

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings > API and copy your project URL and anon key
4. Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Set up Database

1. In your Supabase dashboard, go to SQL Editor
2. Copy and paste the contents of `supabase-schema.sql`
3. Click "Run" to create the database tables

### 4. Start Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app!

## 📁 Project Structure

```
├── app/                    # Next.js pages
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── profile/           # Profile page
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── auth/              # Auth components
│   ├── layout/            # Layout components
│   └── posts/             # Post components
├── lib/                   # Utilities
│   ├── supabase/          # Supabase client
│   └── types/             # TypeScript types
└── supabase-schema.sql    # Database setup
```

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Icons**: Lucide React

## 📚 Learning Path

1. **Week 1**: Set up project and understand the structure
2. **Week 2**: Build authentication system
3. **Week 3**: Create posts and user profiles
4. **Week 4**: Add real-time features and polish

## 🎨 Customization Ideas

- Add user avatars
- Implement comments
- Add post categories
- Create a search feature
- Add notifications

## 🐛 Troubleshooting

**Can't connect to Supabase?**

- Check your `.env.local` file has the correct keys
- Make sure your Supabase project is active

**Database errors?**

- Run the SQL schema in your Supabase dashboard
- Check that RLS policies are enabled

**App won't start?**

- Make sure you've run `npm install`
- Check that all environment variables are set

## 📖 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

This is a learning project! Feel free to:

- Add new features
- Improve the UI
- Fix bugs
- Share your improvements

---

Happy coding! 🚀
