# Code Connect Demo - Component Library

A React component library built with Next.js, TypeScript, and Styled Components, designed to integrate with Figma via Code Connect.

## Overview

This project demonstrates how to build a component library that can be connected to Figma components using Figma Code Connect. Components are designed to match exact Figma specifications, ensuring design-to-code consistency.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Styled Components
- **Integration**: Figma Code Connect

## Project Structure

```
CodeConnectDemo/
├── components/           # Reusable component library
│   ├── Button/          # Button component
│   │   ├── Button.tsx
│   │   ├── Button.styles.ts
│   │   ├── Button.types.ts
│   │   └── index.ts
│   └── index.ts         # Library exports
├── .figma/              # Figma Code Connect configuration
│   └── code-connect.json
├── app/                 # Next.js app directory
│   ├── demo/           # Component demo page
│   └── ...
└── ...
```

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser
4. View the component demo at [http://localhost:3000/demo](http://localhost:3000/demo)

## Components

### Button

The Button component matches the exact Figma design specifications:

**Figma Design Specs:**
- Background color: `#00bc7d` (primary green)
- Height: `48px` (medium size)
- Border radius: Fully rounded pill shape
- Typography:
  - Font: Inter Bold
  - Font size: `16px`
  - Line height: `24px`
  - Letter spacing: `-0.3125px`
  - Text color: `#0b0f13`

**Usage:**

```tsx
import { Button } from '@/components/Button';

// Primary variant (matches Figma design)
<Button variant="primary">Register Now</Button>

// Secondary variant
<Button variant="secondary">Click Me</Button>

// Outline variant
<Button variant="outline">Learn More</Button>

// Different sizes
<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>

// Disabled state
<Button disabled>Disabled</Button>

// With click handler
<Button onClick={() => console.log('Clicked!')}>
  Click Me
</Button>
```

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | Required | Button content |
| `variant` | `'primary' \| 'secondary' \| 'outline'` | `'primary'` | Button style variant |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Button size |
| `disabled` | `boolean` | `false` | Whether the button is disabled |
| `onClick` | `() => void` | - | Click handler function |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type |
| `className` | `string` | - | Additional CSS class name |

## Figma Code Connect Setup

This project is configured to connect with Figma components using Code Connect. The configuration is located in `.figma/code-connect.json`.

### Connecting Components in Figma

1. **Open your Figma file** containing the design components
2. **Switch to Dev Mode** in Figma
3. **Connect to Code:**
   - Click the dropdown menu next to the file name
   - Select **Library → Connect components to code**
4. **Map Components:**
   - For each Figma component, map it to the corresponding code component
   - Use the component path: `components/Button/Button.tsx`
   - Component name: `Button`
   - Match the Figma component name (e.g., "Button/Primary") to the variant prop

### Code Connect Configuration

The `.figma/code-connect.json` file contains the mapping between Figma components and code components:

```json
{
  "figmaNodeName": "Button/Primary",
  "component": "Button",
  "source": "components/Button/Button.tsx",
  "props": {
    "children": { ... },
    "variant": { ... }
  }
}
```

### Using Code Connect CLI (Alternative)

You can also use the Code Connect CLI for more advanced configurations:

1. Install the CLI:
```bash
npm install -g @figma/code-connect-cli
```

2. Run the interactive setup:
```bash
figma-code-connect init
```

3. Follow the prompts to map your components

## Development Workflow

1. **Design in Figma**: Create or update components in Figma
2. **Extract Design Specs**: Use Figma MCP to get design specifications
3. **Implement in Code**: Create/update components to match Figma specs exactly
4. **Connect via Code Connect**: Map Figma components to code components
5. **Test**: View components in the demo page and verify they match Figma

## Firebase Hosting Deployment

This project is configured for Firebase Hosting with static export.

### Prerequisites

1. Install Firebase CLI globally:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase project (if not already done):
```bash
firebase init hosting
```
   - Select "Use an existing project" or "Create a new project"
   - Set public directory to: `out`
   - Configure as single-page app: `Yes`
   - Set up automatic builds and deploys with GitHub: `No` (or `Yes` if desired)

### Deploy to Firebase Hosting

1. Build the project:
```bash
npm run build
```
   This creates a static export in the `out/` directory.

2. Deploy to Firebase:
```bash
firebase deploy --only hosting
```

   Or use the convenience script:
```bash
npm run firebase:deploy
```

3. Test locally before deploying:
```bash
npm run firebase:serve
```

### Firebase Configuration

- **Hosting directory**: `out` (Next.js static export output)
- **Configuration file**: `firebase.json`
- **Project configuration**: `.firebaserc` (update with your Firebase project ID)

### Update Firebase Project ID

Edit `.firebaserc` and replace `your-project-id` with your actual Firebase project ID:
```json
{
  "projects": {
    "default": "your-actual-project-id"
  }
}
```

## Building for Production

```bash
npm run build
npm start
```

For static export (Firebase Hosting), the build output is in the `out/` directory.

## Linting

```bash
npm run lint
```

## Design Tokens

Design tokens are defined in the component style files. For the Button component:

- **Primary Color**: `#00bc7d`
- **Text Color**: `#0b0f13`
- **Font Family**: Inter (with fallbacks)
- **Font Weight**: 700 (Bold)

## Contributing

When adding new components:

1. Create component directory in `components/`
2. Follow the structure: `ComponentName.tsx`, `ComponentName.styles.ts`, `ComponentName.types.ts`, `index.ts`
3. Match exact Figma design specifications
4. Add to `.figma/code-connect.json` for Figma integration
5. Add demo examples to `app/demo/page.tsx`
6. Update this README

## Resources

- [Figma Code Connect Documentation](https://developers.figma.com/docs/code-connect/)
- [Code Connect UI Setup Guide](https://developers.figma.com/docs/code-connect/code-connect-ui-setup/)
- [Code Connect CLI Documentation](https://www.figma.com/code-connect-docs/)
- [Figma MCP Server Documentation](https://developers.figma.com/docs/figma-mcp-server)

## License

MIT

