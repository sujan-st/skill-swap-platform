const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const dns = require('dns');

try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {}

dotenv.config({ path: path.join(__dirname, '../.env') });

const User = require('../models/User');
const SkillCategory = require('../models/SkillCategory');
const GroupChat = require('../models/GroupChat');
const ForumPost = require('../models/ForumPost');
const ResourceFile = require('../models/ResourceFile');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
    console.log('MongoDB Connected for Seeding...');
  } catch (error) {
    console.error('Error connecting to Mongo:', error.message);
    process.exit(1);
  }
};

const categories = [
  {
    name: 'Web & Software Development',
    icon: 'Code',
    description: 'React, Node.js, Python, Full-Stack Web Development',
    skills: ['React.js', 'Node.js', 'Python', 'Tailwind CSS', 'TypeScript', 'MongoDB', 'GraphQL', 'Next.js'],
    isPopular: true
  },
  {
    name: 'Data Science & Artificial Intelligence',
    icon: 'Brain',
    description: 'Machine Learning, Deep Learning, Data Analytics & SQL',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Science', 'Pandas', 'SQL', 'Deep Learning'],
    isPopular: true
  },
  {
    name: 'UI/UX & Graphic Design',
    icon: 'Palette',
    description: 'Figma, Adobe XD, User Research & Visual Design',
    skills: ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping', 'Photoshop', 'Illustrator'],
    isPopular: true
  },
  {
    name: 'Language Exchange',
    icon: 'Languages',
    description: 'English, Tamil, Hindi, Spanish, French, German conversation practice',
    skills: ['English', 'Tamil', 'Hindi', 'Spanish', 'French', 'German'],
    isPopular: true
  },
  {
    name: 'Music & Creative Arts',
    icon: 'Music',
    description: 'Guitar, Piano, Vocal Training, Photography, Video Editing',
    skills: ['Acoustic Guitar', 'Piano', 'Vocal Music', 'Digital Photography', 'Premiere Pro'],
    isPopular: false
  },
  {
    name: 'Business & Digital Marketing',
    icon: 'TrendingUp',
    description: 'SEO, Content Strategy, Product Management, Pitching',
    skills: ['SEO', 'Content Marketing', 'Product Management', 'Public Speaking', 'Social Media Ads'],
    isPopular: false
  }
];

const seedDB = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await SkillCategory.deleteMany();
    await GroupChat.deleteMany();
    await ForumPost.deleteMany();
    await ResourceFile.deleteMany();

    console.log('Existing collections cleared.');

    // Seed Categories
    await SkillCategory.insertMany(categories);
    console.log('Skill Categories seeded.');

    // Seed Admin User
    const admin = await User.create({
      name: 'Admin Moderator',
      email: 'admin@skillswap.com',
      password: 'adminpassword123',
      role: 'admin',
      isVerified: true,
      bio: 'Official Moderator & Administrator of Skill Swap Platform.',
      stats: { totalSessions: 50, xp: 999, level: 10 }
    });

    // Seed Demo Users
    const user1 = await User.create({
      name: 'Aarav Sharma',
      email: 'aarav@gmail.com',
      password: 'password123',
      preferredLanguage: 'hi',
      profilePhoto: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
      coverPhoto: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80',
      bio: 'AI Researcher & Data Engineer. Eager to teach Python/ML and learn React & Tamil!',
      occupation: 'AI Engineer at TechCorp',
      country: 'India',
      languages: ['Hindi', 'English'],
      skillsToTeach: [
        { skillName: 'Python', level: 'Expert', yearsOfExperience: 4, description: 'Core Python, Automation, Pandas & Numpy' },
        { skillName: 'Machine Learning', level: 'Intermediate', yearsOfExperience: 3, description: 'Scikit-learn, Regression, Classification models' }
      ],
      skillsToLearn: [
        { skillName: 'React.js', targetLevel: 'Intermediate', priority: 'High' },
        { skillName: 'Tamil', targetLevel: 'Beginner', priority: 'Medium' }
      ],
      stats: { totalSessions: 14, learningHours: 12, teachingHours: 18, averageRating: 4.9, totalReviews: 8, xp: 450, level: 3 },
      badges: [{ id: 'mentor', name: 'Master Mentor', icon: 'Award', description: 'Taught over 15 hours' }]
    });

    const user2 = await User.create({
      name: 'Priya Sundaram',
      email: 'priya@gmail.com',
      password: 'password123',
      preferredLanguage: 'ta',
      profilePhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
      coverPhoto: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80',
      bio: 'Frontend Architect & UI Designer. Native Tamil speaker. Loving to swap React & Figma for Python!',
      occupation: 'Senior UX Designer',
      country: 'India',
      languages: ['Tamil', 'English'],
      skillsToTeach: [
        { skillName: 'React.js', level: 'Expert', yearsOfExperience: 5, description: 'Component patterns, Redux, Hooks & Tailwind' },
        { skillName: 'Figma', level: 'Expert', yearsOfExperience: 4, description: 'Design systems, prototyping & micro-interactions' },
        { skillName: 'Tamil', level: 'Expert', yearsOfExperience: 10, description: 'Spoken and conversational Tamil language' }
      ],
      skillsToLearn: [
        { skillName: 'Python', targetLevel: 'Intermediate', priority: 'High' },
        { skillName: 'Machine Learning', targetLevel: 'Beginner', priority: 'Medium' }
      ],
      stats: { totalSessions: 22, learningHours: 20, teachingHours: 30, averageRating: 5.0, totalReviews: 12, xp: 620, level: 4 },
      badges: [{ id: 'scholar', name: 'Eager Scholar', icon: 'BookOpen', description: 'Completed 20+ swap sessions' }]
    });

    const user3 = await User.create({
      name: 'Carlos Rodriguez',
      email: 'carlos@gmail.com',
      password: 'password123',
      preferredLanguage: 'es',
      profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
      bio: 'Mobile App Developer & Spanish Tutor. Looking for Node.js backend guidance & Acoustic Guitar basics.',
      occupation: 'Flutter Developer',
      country: 'Spain',
      languages: ['Spanish', 'English'],
      skillsToTeach: [
        { skillName: 'Spanish', level: 'Expert', yearsOfExperience: 10, description: 'Native Spanish conversation and grammar' },
        { skillName: 'Flutter', level: 'Intermediate', yearsOfExperience: 3, description: 'Cross platform iOS and Android app building' }
      ],
      skillsToLearn: [
        { skillName: 'Node.js', targetLevel: 'Intermediate', priority: 'High' },
        { skillName: 'Acoustic Guitar', targetLevel: 'Beginner', priority: 'Low' }
      ],
      stats: { totalSessions: 9, learningHours: 8, teachingHours: 11, averageRating: 4.8, totalReviews: 5, xp: 310, level: 2 }
    });

    console.log('Demo Users seeded successfully.');

    // Seed Group Chat
    const group = await GroupChat.create({
      name: 'React & Frontend Developers Hub',
      description: 'Community for swapping React tips, component libraries, and Tailwind CSS tricks.',
      skillCategory: 'Web & Software Development',
      members: [user1._id, user2._id, user3._id],
      admin: user2._id
    });

    // Seed Forum Posts
    await ForumPost.create([
      {
        author: user1._id,
        title: 'How do you structure Redux Toolkit slices for complex state in peer learning apps?',
        content: 'I am transitioning from local useState to Redux Toolkit. What are best practices for tracking real-time socket updates alongside standard REST API calls?',
        skillCategory: 'Web & Software Development',
        tags: ['React', 'Redux', 'Architecture'],
        upvotes: [user2._id, user3._id]
      },
      {
        author: user2._id,
        title: 'Tips for learning spoken conversational Tamil for non-native speakers',
        content: 'The key to mastering Tamil quickly is focusing on high-frequency verbs and everyday dialogues rather than formal literary grammar first!',
        skillCategory: 'Language Exchange',
        tags: ['Tamil', 'LanguageSwap', 'Learning'],
        upvotes: [user1._id]
      }
    ]);

    // Seed Resource Files
    await ResourceFile.create([
      {
        title: 'Complete React 18 & Redux Toolkit Cheat Sheet',
        description: 'Comprehensive PDF guide covering hooks, context, state management, and performance optimization.',
        skillName: 'React.js',
        fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        fileName: 'react_redux_cheatsheet.pdf',
        fileSize: '2.4 MB',
        fileType: 'pdf',
        uploadedBy: user2._id,
        downloadsCount: 42
      },
      {
        title: 'Python for Data Science Master Roadmap',
        description: 'Step-by-step roadmap from basic syntax to Pandas, Matplotlib, and ML model training.',
        skillName: 'Python',
        fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        fileName: 'python_datascience_roadmap.pdf',
        fileSize: '1.8 MB',
        fileType: 'pdf',
        uploadedBy: user1._id,
        downloadsCount: 68
      }
    ]);

    console.log('Group chats, forum posts, and resource files seeded.');
    console.log('DATABASE SEEDING COMPLETE! 🎉');
    process.exit(0);
  } catch (error) {
    console.error('Seeding Error:', error.message);
    process.exit(1);
  }
};

seedDB();
