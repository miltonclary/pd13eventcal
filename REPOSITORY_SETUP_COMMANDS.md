
# 🚀 EXACT COPY-PASTE REPOSITORY SETUP COMMANDS

## About the "pd13eventcal(stable)" File
**Answer:** That file runs because it's a client-side HTML application. When you open any HTML file in a browser, it runs directly - no server needed for basic functionality. It won't cause conflicts since it's just a local file. The server setup (Node.js) is only needed for data persistence and API calls.

## Repository Setup Commands
**Copy and paste these commands ONE BY ONE:**

### Step 1: Initialize Git Repository
```bash
git init
git checkout -b main
```

### Step 2: Clean Up Development Files (Move to Archive)
```bash
mkdir -p archive/docs
mv *DEPLOYMENT*.md archive/docs/ 2>/dev/null || true
mv *FIX*.md archive/docs/ 2>/dev/null || true
mv COPY_*.md archive/docs/ 2>/dev/null || true
mv SIMPLE_*.md archive/docs/ 2>/dev/null || true
mv CREATE_*.md archive/docs/ 2>/dev/null || true
mv EMERGENCY_*.md archive/docs/ 2>/dev/null || true
mv TROUBLESHOOTING_*.md archive/docs/ 2>/dev/null || true
mv Enhanced_*.md archive/docs/ 2>/dev/null || true
mv FUTURE_*.md archive/docs/ 2>/dev/null || true
mv GO_LIVE_*.md archive/docs/ 2>/dev/null || true
mv NEXT_STEPS.md archive/docs/ 2>/dev/null || true
mv src/pd13eventcal-enhanced.html archive/ 2>/dev/null || true
mv src/pd13eventcal-dynamic.html archive/ 2>/dev/null || true
```

### Step 3: Reset Production HTML to Your Actual Working Code
```bash
cat > src/pd13eventcal.html << 'PRODUCTION_HTML_EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PD13 Event Calendar</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #0099b5 0%, #00778f 100%);
            min-height: 100vh;
            color: #333;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }

        .header {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            padding: 30px;
            margin-bottom: 30px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

            .header h1 {
                font-size: 2.5rem;
                background: linear-gradient(135deg, #0099b5, #00778f);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                margin-bottom: 10px;
            }

        .auth-section {
            display: flex;
            gap: 15px;
            align-items: center;
            margin-top: 20px;
        }

        .btn {
            padding: 12px 24px;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
        }

        .btn-primary {
            background: linear-gradient(135deg, #0099b5, #00778f);
            color: white;
        }

            .btn-primary:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 20px rgba(0, 153, 181, 0.3);
            }

        .btn-secondary {
            background: rgba(255, 255, 255, 0.8);
            color: #333;
            border: 1px solid rgba(0, 0, 0, 0.1);
        }

        .btn-success {
            background: linear-gradient(135deg, #48bb78, #38a169);
            color: white;
        }

        .btn-warning {
            background: linear-gradient(135deg, #ed8936, #dd6b20);
            color: white;
        }

        .btn-danger {
            background: linear-gradient(135deg, #e53e3e, #c53030);
            color: white;
        }

        .btn-small {
            padding: 6px 12px;
            font-size: 12px;
        }

        .main-content {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            padding: 30px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .calendar-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
        }

        .calendar-nav {
            display: flex;
            gap: 15px;
            align-items: center;
        }

        .calendar-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 1px;
            background: #e2e8f0;
            border-radius: 15px;
            overflow: hidden;
            margin-bottom: 30px;
        }

        .calendar-day {
            background: white;
            min-height: 120px;
            padding: 10px;
            position: relative;
            transition: all 0.3s ease;
        }

            .calendar-day:hover {
                background: #f7fafc;
            }

        .day-number {
            font-weight: 600;
            margin-bottom: 8px;
            color: #4a5568;
        }

        .day-header {
            background: #4a5568;
            color: white;
            padding: 15px;
            text-align: center;
            font-weight: 600;
        }

        .event-item {
            background: #0099b5;
            color: white;
            padding: 4px 8px;
            border-radius: 8px;
            font-size: 0.75rem;
            margin-bottom: 4px;
            cursor: pointer;
            transition: all 0.3s ease;
        }

            .event-item:hover {
                transform: scale(1.05);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
            }

        .event-volunteer {
            background: linear-gradient(135deg, #48bb78, #38a169);
        }

        .event-staff {
            background: linear-gradient(135deg, #4299e1, #3182ce);
        }

        .event-training {
            background: linear-gradient(135deg, #ed8936, #dd6b20);
        }

        .event-social {
            background: linear-gradient(135deg, #00b3cc, #008fa3);
        }

        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(5px);
            z-index: 1000;
        }

        .modal-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            border-radius: 20px;
            padding: 30px;
            max-width: 600px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
        }

        .close {
            position: absolute;
            top: 15px;
            right: 20px;
            font-size: 24px;
            cursor: pointer;
            color: #999;
        }

        .form-group {
            margin-bottom: 20px;
        }

            .form-group label {
                display: block;
                margin-bottom: 8px;
                font-weight: 600;
                color: #4a5568;
            }

        .form-control {
            width: 100%;
            padding: 12px;
            border: 2px solid #e2e8f0;
            border-radius: 10px;
            font-size: 16px;
            transition: border-color 0.3s ease;
        }

            .form-control:focus {
                outline: none;
                border-color: #0099b5;
                box-shadow: 0 0 0 3px rgba(0, 153, 181, 0.1);
            }

        .legend {
            display: flex;
            gap: 20px;
            margin-bottom: 20px;
            flex-wrap: wrap;
        }

        .legend-item {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .legend-color {
            width: 16px;
            height: 16px;
            border-radius: 4px;
        }

        .slots-container {
            background: #f7fafc;
            border-radius: 10px;
            padding: 15px;
            margin-top: 15px;
        }

        .slot-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px;
            background: white;
            border-radius: 8px;
            margin-bottom: 10px;
            border-left: 4px solid #0099b5;
        }

        .signup-list {
            max-height: 200px;
            overflow-y: auto;
            background: #f7fafc;
            border-radius: 10px;
            padding: 15px;
            margin-top: 15px;
        }

        .signup-item {
            padding: 8px 12px;
            background: white;
            border-radius: 6px;
            margin-bottom: 8px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .admin-panel {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 15px;
            padding: 20px;
            margin-bottom: 20px;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .current-user {
            color: #0099b5;
            font-weight: 600;
        }

        .tag {
            display: inline-block;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 0.75rem;
            margin: 2px;
            color: white;
            font-weight: 500;
        }

        .tag-list {
            display: flex;
            flex-wrap: wrap;
            gap: 5px;
            margin-top: 10px;
        }

        .volunteer-positions {
            background: #f7fafc;
            border-radius: 10px;
            padding: 15px;
            margin-top: 15px;
        }

        .position-item {
            background: white;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 10px;
            border-left: 4px solid #0099b5;
        }

        .position-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }

        .position-name {
            font-weight: 600;
            color: #4a5568;
        }

        .position-slots {
            background: #e2e8f0;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 0.8rem;
            color: #4a5568;
        }

        .position-management {
            border: 2px dashed #e2e8f0;
            border-radius: 10px;
            padding: 20px;
            margin-top: 15px;
        }

        .position-form {
            display: flex;
            gap: 10px;
            align-items: end;
            margin-bottom: 15px;
        }

        .position-form .form-group {
            margin-bottom: 0;
            flex: 1;
        }

        .position-list {
            max-height: 200px;
            overflow-y: auto;
        }

        .position-list-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px;
            background: #f7fafc;
            border-radius: 8px;
            margin-bottom: 8px;
        }

        .tag-management {
            border: 2px dashed #e2e8f0;
            border-radius: 10px;
            padding: 20px;
            margin-top: 15px;
        }

        .tag-form {
            display: flex;
            gap: 10px;
            align-items: end;
            margin-bottom: 15px;
        }

        .tag-form .form-group {
            margin-bottom: 0;
            flex: 1;
        }

        .color-picker {
            width: 50px;
            height: 40px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
        }

        .tag-selection {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 10px;
        }

        .tag-checkbox {
            display: flex;
            align-items: center;
            gap: 5px;
            padding: 8px 12px;
            border: 2px solid #e2e8f0;
            border-radius: 20px;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .tag-checkbox:hover {
            border-color: #0099b5;
        }

        .tag-checkbox.selected {
            border-color: #0099b5;
            background: rgba(0, 153, 181, 0.1);
        }

        .tag-checkbox input {
            margin: 0;
        }

        .tag-selection-container {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 8px;
            max-height: 120px;
            overflow-y: auto;
            padding: 8px;
            border: 1px solid #ddd;
            border-radius: 4px;
            background-color: #f9f9f9;
        }

        .tag-selection-item {
            display: flex;
            align-items: center;
            padding: 6px 10px;
            border-radius: 16px;
            cursor: pointer;
            transition: all 0.2s ease;
            border: 2px solid transparent;
            background-color: white;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }

        .tag-selection-item:hover {
            transform: translateY(-1px);
            box-shadow: 0 2px 6px rgba(0,0,0,0.15);
        }

        .tag-selection-item.selected {
            border-color: #007bff;
            background-color: #e3f2fd;
        }


        .tag-selection-item .tag-color {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            margin-right: 8px;
            border: 1px solid rgba(0,0,0,0.1);
        }

        .tag-selection-item .tag-name {
            font-size: 0.9em;
            font-weight: 500;
        }

        .selected-tags-preview {
            margin-top: 8px;
            padding: 8px;
            background-color: #f0f8ff;
            border-radius: 4px;
            border: 1px solid #b3d9ff;
            min-height: 20px;
        }

        .selected-tags-preview .tag {
            margin: 2px 4px 2px 0;
        }

        .no-tags-message {
            color: #666;
            font-style: italic;
            text-align: center;
            padding: 20px;
        }

        .login-form {
            max-width: 400px;
            margin: 0 auto;
        }

        .error-message {
            color: #e53e3e;
            font-size: 0.9rem;
            margin-top: 5px;
        }

        .success-message {
            color: #38a169;
            font-size: 0.9rem;
            margin-top: 5px;
        }

        /* Category Management Styles */
        .category-form {
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 1px solid #ddd;
        }

        .color-input-group {
            display: flex;
            gap: 10px;
            align-items: center;
            margin-bottom: 10px;
        }

        .color-input-group input[type="color"] {
            width: 50px;
            height: 40px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }

        .color-input-group input[type="text"] {
            flex: 1;
        }

        .gradient-btn {
            padding: 8px 12px;
            background: #007bff;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 12px;
        }

        .gradient-btn:hover {
            background: #0056b3;
        }

        .color-preview {
            width: 100%;
            height: 40px;
            border-radius: 5px;
            border: 1px solid #ddd;
            margin-top: 10px;
        }

        .category-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px;
            margin: 10px 0;
            background: #f8f9fa;
            border-radius: 8px;
            border-left: 4px solid transparent;
        }

        .category-info {
            flex: 1;
        }

        .category-name {
            font-weight: bold;
            font-size: 16px;
            margin-bottom: 5px;
        }

        .category-description {
            color: #666;
            font-size: 14px;
            margin-bottom: 5px;
        }

        .category-color-display {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            margin-right: 15px;
            border: 2px solid #fff;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .category-actions {
            display: flex;
            gap: 5px;
        }

        .category-actions button {
            padding: 6px 12px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
        }

        .edit-category-btn {
            background: #ffc107;
            color: #000;
        }

        .delete-category-btn {
            background: #dc3545;
            color: white;
        }

        .category-actions button:hover {
            opacity: 0.8;
        }

        /* Category Colors */
        .event-community_celebrations {
            background: #FF6B6B;
        }

        .event-service_volunteer {
            background: #4ECDC4;
        }

        .event-educational_awareness {
            background: #45B7D1;
        }

        .event-civic_engagement {
            background: #96CEB4;
        }

        .event-office_sponsored {
            background: #FFEAA7;
            color: #333;
        }

        /* Event List Styles */
        .signup-sections {
            max-height: 70vh;
            overflow-y: auto;
        }

        .upcoming-events-section, .archive-section {
            margin-bottom: 30px;
        }

        .upcoming-events-section h3, .archive-section h3 {
            color: #4a5568;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 10px;
            margin-bottom: 20px;
        }

        .events-list {
            max-height: 300px;
            overflow-y: auto;
        }

        .event-list-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px;
            margin-bottom: 10px;
            background: #f7fafc;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.3s ease;
            border-left: 4px solid #0099b5;
        }

        .event-list-item:hover {
            background: #edf2f7;
            transform: translateX(5px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .event-list-item.archive-item {
            border-left-color: #a0aec0;
            opacity: 0.8;
        }

        .event-summary h4 {
            margin: 0 0 5px 0;
            color: #2d3748;
            font-size: 1.1rem;
        }

        .event-date {
            color: #4a5568;
            font-size: 0.9rem;
            margin: 5px 0;
        }

        .signup-count {
            color: #0099b5;
            font-weight: 600;
            font-size: 0.9rem;
            margin: 5px 0 0 0;
        }

        .event-arrow {
            font-size: 1.5rem;
            color: #a0aec0;
            font-weight: bold;
        }

        .no-events {
            text-align: center;
            color: #a0aec0;
            font-style: italic;
            padding: 40px 20px;
        }

        /* Event Signup Details */
        .event-signup-details {
            max-height: 70vh;
            overflow-y: auto;
        }

        .event-header {
            background: #f7fafc;
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 20px;
        }

        .event-header h2 {
            color: #2d3748;
            margin-bottom: 10px;
        }

        .archive-badge {
            display: inline-block;
            background: #a0aec0;
            color: white;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 0.8rem;
            margin-top: 10px;
        }

        .signup-details h3 {
            color: #4a5568;
            margin-bottom: 15px;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 8px;
        }

        .signup-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px;
            background: white;
            border-radius: 8px;
            margin-bottom: 8px;
            border-left: 3px solid #0099b5;
        }

        .signup-number {
            font-weight: bold;
            color: #0099b5;
            margin-right: 10px;
        }

        .signup-name {
            flex: 1;
            font-weight: 600;
            color: #2d3748;
        }

        .signup-time {
            color: #a0aec0;
            font-size: 0.8rem;
        }

        .no-signups {
            text-align: center;
            color: #a0aec0;
            font-style: italic;
            padding: 30px;
            background: #f7fafc;
            border-radius: 8px;
        }

        .export-actions {
            display: flex;
            gap: 10px;
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
        }

        @media (max-width: 768px) {
            .calendar-grid {
                font-size: 0.8rem;
            }

            .calendar-day {
                min-height: 80px;
                padding: 5px;
            }

            .btn {
                padding: 8px 16px;
                font-size: 0.9rem;
            }

            .event-list-item {
                flex-direction: column;
                align-items: flex-start;
            }

            .event-arrow {
                align-self: flex-end;
                margin-top: 10px;
            }

            .export-actions {
                flex-direction: column;
            }
        }

        #adminLoginBtn {
            background: #94c926; /* New color for Admin Login button */
        }

            #adminLoginBtn:hover {
                background: #82b020; /* Darker shade for hover */
                box-shadow: 0 10px 20px rgba(148, 201, 38, 0.3);
            }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <img src="Lisa-Circular-PD-Logo-1-MIN.png" alt="PD13 Logo" width="62.5" height="62.5">
                    <div>
                        <h1 style="margin: 0;">PD13 Event Calendar</h1>
                        <p style="margin: 5px 0 0 0;">Enhanced volunteer opportunity management system</p>
                    </div>
                </div>
                <div class="auth-section">
                    <span class="current-user" id="currentUser" style="display: none;"></span>
                    <button class="btn btn-primary" id="adminLoginBtn" onclick="showAdminLogin()">Admin Login</button>
                    <button class="btn btn-secondary btn-small" id="logoutBtn" onclick="logout()" style="display: none;">Logout</button>
                </div>
            </div>
        </div>

        <div class="admin-panel" id="adminPanel" style="display: none;">
            <button class="btn btn-success" onclick="openEventModal()">➕ Create New Event</button>
            <button class="btn btn-warning" onclick="viewAllSignups()">📋 View All Signups</button>
            <button class="btn btn-secondary" onclick="openTagManagementModal()">🏷️ Manage Tags</button>
            <button class="btn btn-secondary" onclick="openCategoryManagement()">📁 Manage Categories</button>
        </div>

        <div class="main-content">
            <div class="calendar-header">
                <h2 id="currentMonth">December 2024</h2>
                <div class="calendar-nav">
                    <button class="btn btn-secondary" onclick="previousMonth()">‹ Previous</button>
                    <button class="btn btn-secondary" onclick="nextMonth()">Next ›</button>
                </div>
            </div>


            <div class="calendar-grid" id="calendarGrid">
                <!-- Calendar will be generated here -->
            </div>
        </div>
    </div>

    <!-- Admin Login Modal -->
    <div id="adminLoginModal" class="modal">
        <div class="modal-content">
            <span class="close" onclick="closeModal('adminLoginModal')">&times;</span>
            <h2>Admin Login</h2>
            <form id="adminLoginForm" class="login-form">
                <div class="form-group">
                    <label for="adminEmail">Email</label>
                    <input type="email" id="adminEmail" class="form-control" required>
                </div>
                <div class="form-group">
                    <label for="adminPassword">Password</label>
                    <input type="password" id="adminPassword" class="form-control" required>
                </div>
                <button type="submit" class="btn btn-primary">Login</button>
                <div id="loginError" class="error-message" style="display: none;"></div>
            </form>
        </div>
    </div>

    <!-- Tag Management Modal -->
    <div id="tagManagementModal" class="modal">
        <div class="modal-content">
            <span class="close" onclick="closeModal('tagManagementModal')">&times;</span>
            <h2>Tag Management</h2>
            
            <div class="tag-management">
                <h3>Create New Tag</h3>
                <div class="tag-form">
                    <div class="form-group">
                        <label for="tagName">Tag Name</label>
                        <input type="text" id="tagName" class="form-control" placeholder="e.g., Family Friendly">
                    </div>
                    <div class="form-group">
                        <label for="tagColor">Color</label>
                        <input type="color" id="tagColor" class="color-picker" value="#9B59