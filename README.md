# MindMap Pro - MERN Stack Application

A full-stack mind mapping application built with MongoDB, Express.js, React, and Node.js.

## Features

- 🧠 **Intuitive Mind Mapping**: Create beautiful mind maps with drag-and-drop simplicity
- 👥 **User Authentication**: Secure login and registration system
- 💾 **Persistent Storage**: Save and load your mind maps
- 🌐 **Public Sharing**: Share mind maps with the community
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile
- 🎨 **Customizable Themes**: Personalize your mind maps with colors and styles
- ⚡ **Real-time Updates**: Live collaboration features (planned)

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware

### Frontend
- **React** - UI library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

## Project Structure

```
Mind_map/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── store/
│   │   └── utils/
│   ├── package.json
│   └── .env.example
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Mind_map
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   ```
   
   Edit the `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/mindmap
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=30d
   CLIENT_URL=http://localhost:3000
   ```

3. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env
   ```
   
   Edit the `.env` file:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_APP_NAME=MindMap Pro
   REACT_APP_VERSION=1.0.0
   ```

### Running the Application

1. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

2. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on http://localhost:5000

3. **Start the frontend development server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Mind Maps
- `GET /api/mindmaps` - Get user's mind maps
- `GET /api/mindmaps/:id` - Get specific mind map
- `POST /api/mindmaps` - Create new mind map
- `PUT /api/mindmaps/:id` - Update mind map
- `DELETE /api/mindmaps/:id` - Delete mind map
- `POST /api/mindmaps/:id/duplicate` - Duplicate mind map
- `GET /api/mindmaps/public` - Get public mind maps

## Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mindmap
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_APP_NAME=MindMap Pro
REACT_APP_VERSION=1.0.0
```

## Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Database Schema

### User Model
```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  firstName: String,
  lastName: String,
  avatar: String
}
```

### MindMap Model
```javascript
{
  title: String (required),
  description: String,
  owner: ObjectId (ref: User),
  nodes: [NodeSchema],
  connections: [ConnectionSchema],
  settings: Object,
  isPublic: Boolean,
  tags: [String],
  collaborators: [CollaboratorSchema]
}
```

## Deployment

### Backend Deployment (Heroku example)
1. Create a Heroku app
2. Set environment variables
3. Deploy:
   ```bash
   git subtree push --prefix backend heroku main
   ```

### Frontend Deployment (Netlify example)
1. Build the project:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy the `build` folder to Netlify

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- React community for excellent documentation
- Tailwind CSS for the utility-first approach
- Lucide for beautiful icons
- MongoDB team for the robust database solution

## Support

For support, email support@mindmappro.com or join our Slack channel.

## Roadmap

- [x] Basic mind map creation
- [x] User authentication
- [x] Data persistence
- [ ] Real-time collaboration
- [ ] Export to various formats
- [ ] Mobile app
- [ ] Advanced theming
- [ ] AI-powered suggestions
- [ ] Integration with external tools