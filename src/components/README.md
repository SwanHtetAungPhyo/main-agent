# Dashboard Components Structure

This directory contains the refactored dashboard components organized in a clean, modular structure.

## Structure

```
src/components/
├── Dashboard.tsx           # Main dashboard component
├── layout/                 # Layout-related components
│   ├── Header.tsx         # Top navigation header
│   ├── Sidebar.tsx        # Left navigation sidebar
│   └── index.ts           # Layout exports
├── dashboard/             # Dashboard-specific components
│   ├── StatsBar.tsx       # Statistics display bar
│   ├── ActivitySidebar.tsx # Right activity sidebar
│   └── index.ts           # Dashboard exports
├── chat/                  # Chat-related components
│   ├── ChatArea.tsx       # Main chat interface
│   └── index.ts           # Chat exports
├── workflow/              # Workflow management components
│   ├── WorkflowArea.tsx   # Main workflow interface
│   ├── WorkflowStats.tsx  # Workflow statistics
│   └── index.ts           # Workflow exports
└── README.md              # This file
```

## Types

All TypeScript interfaces are centralized in `src/types/dashboard.ts` for better maintainability.

## Key Features

- **Modular Architecture**: Each component has a single responsibility
- **Clean Imports**: Organized exports through index files
- **Type Safety**: Centralized TypeScript interfaces
- **Responsive Design**: Mobile-first approach with desktop enhancements
- **Dark Mode Support**: Consistent theming across all components
- **Collapsible Sidebar**: Space-saving sidebar with smooth animations
- **Keyboard Shortcuts**: Multiple shortcuts for efficient navigation
  - `Ctrl+B` to toggle sidebar collapse/expand
  - `Ctrl+W` to switch to Workflow tab
  - `Ctrl+R` to switch to Reports tab
  - Number keys (1-3) for quick tab switching
- **Persistent State**: Sidebar state saved to localStorage
- **Accessibility**: Proper ARIA labels and keyboard navigation

## Components Overview

### Layout Components
- **Header**: Contains user info, theme toggle, notifications, user menu, and sidebar expand button
- **Sidebar**: Collapsible navigation menu with:
  - Expanded state: Full labels and icons
  - Collapsed state: Icons only with tooltips
  - Smooth animations and transitions
  - Keyboard shortcut support (Ctrl+B)

### Dashboard Components
- **StatsBar**: Displays key metrics and statistics
- **ActivitySidebar**: Shows recent activities and analytics preview

### Chat Components
- **ChatArea**: Main chat interface with messages, quick actions, and input

### Workflow Components
- **WorkflowArea**: Main workflow management interface with current/new workflow tabs
- **WorkflowStats**: Statistics display for workflow metrics and status

## Usage

The main `Dashboard.tsx` component orchestrates all sub-components and manages the global state. Each component receives only the props it needs, following the principle of least privilege.

## Styling

All components use Tailwind CSS with consistent design tokens for:
- Colors (dark/light mode)
- Spacing and layout
- Typography
- Animations and transitions
#
# Keyboard Shortcuts

- **Ctrl+B**: Toggle sidebar collapse/expand state

## State Management

The sidebar collapse state is automatically persisted to localStorage, so users' preferences are maintained across sessions.

## Responsive Behavior

- **Desktop**: Sidebar can be collapsed to save space while maintaining functionality
- **Mobile**: Sidebar remains as an overlay with full functionality
- **Animations**: Smooth transitions when collapsing/expanding with proper timing