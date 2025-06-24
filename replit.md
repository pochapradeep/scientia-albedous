# SCIENTIA - Renewable Energy Learning Ecosystem

## Overview
SCIENTIA is a comprehensive gamified renewable energy learning platform targeting high school students at DPS Vizag. The platform combines AI-driven personalization, micro-learning modules, case study-based content, experimental activities, and community features to create an engaging educational experience focused on green hydrogen technology and sustainable energy solutions.

## Project Architecture

### Frontend (React + TypeScript)
- **Framework**: React with Vite, TypeScript, TailwindCSS
- **UI Components**: Shadcn/ui component library
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state
- **Styling**: TailwindCSS with custom color scheme

### Backend (Express + TypeScript)
- **Server**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Session-based with passport-local
- **AI Integration**: OpenAI GPT-4o for chatbot functionality

### Database Schema
- **Users**: Student profiles with progress tracking
- **Modules**: Learning content organized by difficulty/category
- **Lessons**: Individual learning units within modules
- **Progress**: User completion and achievement tracking
- **Communities**: Public/private groups with invite codes
- **Events**: Competitions and workshops
- **Challenges**: Daily learning activities

## Current Features

### Navigation Structure
1. **Dashboard** - Personal progress, achievements, leaderboards, communities
2. **Learn** - Interactive learning modules with case studies
3. **Community** - Public/private renewable energy groups
4. **Events** - Competitions and workshops
5. **Your Chatbot** - Hydro AI assistant for renewable energy topics
6. **About Us** - Mission and platform information

### Learning Modules
- **Solar Power Basics** (Beginner, 45min, 200 points)
- **Wind Power Systems** (Intermediate, 35min, 150 points)
- **Green Hydrogen Tech** (Advanced, 60min, 300 points)
- **Electrolyser Technology** (Advanced, 75min, 350 points)

### AI Chatbot - Hydro
- Natural conversational AI that feels like chatting with a friend
- Casual, humorous tone with random varied responses
- Only shares technical knowledge when specifically asked
- Can discuss weather, general topics, and everyday conversation
- Knows user's name, progress, points, and learning streak for personalized context
- Maintains conversation memory and asks engaging follow-up questions
- Specialized in green hydrogen, electrolysers, solar, wind, climate when requested

### Community System
- **Public Communities**: Green Hydrogen in Aviation, PEM Electrolysers, Automobile & Fuel Cells, Marine Hydrogen Systems
- **Private Communities**: Industrial H2 Applications, Research Lab Network
- **Unique Invite Codes**: Each community has specific access codes
- **Search Functionality**: Find communities by topic/category

### Gamification Elements
- **Points System**: Earn points for module completion
- **Achievements**: Eco Explorer, Solar Pioneer, Wind Champion badges
- **Leaderboards**: DPS Vizag school rankings with class sections
- **Streak Tracking**: Daily learning streaks
- **Progress Visualization**: Module completion percentages

## Recent Changes (January 2025)

### Navigation Restructuring
- Moved "About Us" to final position in navigation
- Added "Your Chatbot" section between Events and About Us
- Updated all navigation components (header, mobile, dashboard)

### Chatbot Implementation
- Transformed Hydro into natural conversational AI with casual, humorous personality
- Implemented varied random responses for greetings and general conversation
- Added weather discussion capability and everyday topic engagement
- Technical knowledge only shared when specifically requested by user
- Integrated user context awareness for personalized stats and progress updates
- Created memory-based conversation flow with contextual follow-up questions
- Designed responsive chat interface with suggestion questions and typing indicators

### Chatbot UI Enhancement (January 24, 2025)
- Completely redesigned chatbot interface with modern aesthetics
- Implemented dark mode for chat section with elegant gray color scheme
- Added emerald-green gradient theme for branding consistency
- Enhanced message bubbles with rounded corners, shadows, and proper avatars
- Improved visual hierarchy with structured layout and better spacing
- Added animated typing indicators and smooth hover effects
- Maintained light header theme for visual contrast

### Dashboard Enhancements
- Connected Quick Actions to actual lesson navigation
- Added "Your Communities" section showing joined groups
- Integrated school leaderboard with DPS Vizag context
- Fixed event duplication issues in database

### Database Optimization
- Cleaned up duplicate event entries
- Standardized event dates to 2025 timeline
- Improved data consistency across modules and lessons

## Technical Implementation Notes

### AI Chatbot Features
- **Specialized Knowledge Base**: Green hydrogen, electrolysers, solar, wind, climate science
- **Educational Focus**: High school level explanations with technical accuracy
- **Company References**: Siemens, thyssenkrupp Nucera, Toyota, Hyundai, Airbus
- **India Context**: National Green Hydrogen Mission, renewable energy targets
- **Conversation Memory**: Maintains context across message exchanges

### Performance Optimizations
- Efficient database queries with Drizzle ORM
- React Query caching for API responses
- Optimized component re-renders
- Lazy loading for module content

### Security Considerations
- Environment variable management for API keys
- Input validation for chatbot messages
- Session-based authentication
- CORS configuration for API access

## User Preferences
- Clean, educational interface design
- Focus on Indian renewable energy context
- Gamified learning with clear progress indicators
- Community-driven engagement features

## Deployment Status
- Development environment fully functional
- Database seeded with educational content
- All navigation routes operational
- Chatbot ready for OpenAI API key integration

## Next Steps
- User testing with DPS Vizag students
- Performance monitoring and optimization
- Content expansion based on curriculum feedback
- Advanced AI features for personalized learning paths