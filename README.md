# PD13 Event Calendar

A comprehensive volunteer opportunity management system for PD13 community events.

## 🌟 Features

- **Event Management**: Create, edit, and delete volunteer events
- **Volunteer Signup**: Position-based volunteer registration system
- **Admin Dashboard**: Comprehensive event and signup management
- **Email Integration**: Send event notifications and calendar links
- **Category Management**: Organize events by type and purpose
- **Tag System**: Flexible event labeling and filtering

## 🚀 Quick Start

### Production Deployment
```bash
npm install
node server.js
```
Access at: `http://10.172.1.63:3000/pd13eventcal.html`

### Development
```bash
git checkout development
npm install
node server.js
```

## 📁 Repository Structure

```
pd13eventcal/
├── src/                     # Frontend files
│   ├── pd13eventcal.html   # Main calendar application
│   └── *.png               # Assets and images
├── server.js               # Express server
├── package.json            # Dependencies
├── data.json              # Application data
└── docs/                  # Documentation
```

## 🔧 Branch Strategy

- **`main`** - Production-ready, stable code deployed to live server
- **`development`** - Active development with new features and enhancements

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Data**: JSON file storage with automatic backups
- **Icons**: Font Awesome 4.7.0

## 👥 Admin Access

Contact system administrator for admin credentials and access permissions.

## 📋 Current Production Features

- Event creation and management
- Volunteer position management
- User signup system
- Email notifications
- Data persistence with backups
- Health monitoring endpoints

## 🚧 Development Features (In Progress)

- URL parameter navigation for email links
- Enhanced email functionality
- Updated admin credentials
- 2025 date support
- Improved user interface

## 📞 Support

For technical support or feature requests, contact the development team.

---

**Last Updated**: December 2024  
**Version**: 1.0.0  
**Environment**: Production