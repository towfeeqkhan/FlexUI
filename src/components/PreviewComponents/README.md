# PreviewComponents

This directory contains components that are intended for preview purposes in the documentation. These components are designed to be reusable and easily integrated into documentation pages.

## Available Components

### AnimatedList

A customizable animated list component with keyboard navigation, scroll effects, and item selection.

```jsx
import { AnimatedList } from '../components/PreviewComponents';

<AnimatedList 
  items={['Item 1', 'Item 2', 'Item 3']} 
  onItemSelect={(item, index) => console.log(item, index)} 
  showGradients={true} 
  enableArrowNavigation={true} 
  displayScrollbar={true} 
/>
```

#### Props

- `items` (array): List of items to display (default: predefined list of 15 items)
- `onItemSelect` (function): Callback when an item is selected
- `showGradients` (boolean): Show gradient overlays at top and bottom (default: true)
- `enableArrowNavigation` (boolean): Enable keyboard navigation with arrow keys (default: true)
- `className` (string): Additional class names for the container (default: '')
- `itemClassName` (string): Additional class names for each item (default: '')
- `displayScrollbar` (boolean): Show custom scrollbar (default: true)
- `initialSelectedIndex` (number): Initial selected item index (default: -1)

## Adding New Components

1. Create a new component file in this directory
2. Export the component in `index.js`
3. Use the component in documentation pages by importing from `../components/PreviewComponents`