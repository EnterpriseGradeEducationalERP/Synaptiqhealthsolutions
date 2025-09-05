# Components Documentation

## MegaMenu Component

The `MegaMenu` component is a sophisticated mega menu implementation for Next.js + React + Tailwind + Framer Motion that provides an enhanced navigation experience.

### Features

- **Desktop**: Two-column mega panel with left navigation and right content panel
- **Mobile**: Accordion-style collapsible menu
- **Accessibility**: Full keyboard navigation and ARIA support
- **Animations**: Smooth transitions using Framer Motion
- **Responsive**: Automatically adapts to different screen sizes

### Usage

```tsx
import MegaMenu from './components/MegaMenu'

// In your component
const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false)

<MegaMenu 
  isOpen={isMegaMenuOpen} 
  onClose={() => setIsMegaMenuOpen(false)}
  onNavigate={(link) => console.log('Navigating to:', link)}
/>
```

### Props

- `isOpen: boolean` - Controls menu visibility
- `onClose: () => void` - Callback when menu should close
- `onNavigate?: (link: string) => void` - Optional callback when a link is clicked

### Customization

To customize the services, edit the `SERVICES` constant in `components/MegaMenu.tsx`:

```tsx
const SERVICES = [
  {
    key: 'your-key',
    title: 'Your Service Title',
    items: [
      'Service Item 1',
      'Service Item 2',
      // ... more items
    ]
  },
  // ... more services
]
```

### Service Structure

Each service should have:
- `key: string` - Unique identifier for routing
- `title: string` - Display name
- `items: string[]` - Array of sub-service names

### Integration with Header

The Header component automatically integrates with MegaMenu when a navigation item has `hasMegaMenu: true`:

```tsx
const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services', hasMegaMenu: true }, // This will trigger mega menu
  { name: 'About', href: '/about' },
]
```

### Styling

The component uses Tailwind CSS classes and can be customized by modifying the className props. The default theme uses:
- Blue accent colors (`blue-500`, `blue-600`)
- Gray neutral colors (`gray-50`, `gray-100`, `gray-700`)
- Rounded corners (`rounded-2xl`, `rounded-xl`)
- Shadows (`shadow-xl`)

### Accessibility Features

- Full keyboard navigation (Arrow keys, Enter, Space, Escape)
- ARIA attributes (`role="menu"`, `aria-expanded`, `aria-current`)
- Focus management
- Screen reader support
- Outside click detection
- Escape key to close
