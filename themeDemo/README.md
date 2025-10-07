# 🎨 Simple Theme Toggle Demo

A **beginner-friendly** React app that demonstrates how to create a theme toggle system. Perfect for university students learning React!

## 📚 What You'll Learn

- **React Context** - How to share data between components
- **React Hooks** - useState and useEffect
- **CSS Variables** - Dynamic styling that changes with JavaScript
- **Component Structure** - How to organize React components

## 🗂️ Project Structure (Simplified!)

```
src/
├── App.jsx                 # Main app component
├── App.css                 # App styles
├── index.css               # Global styles
├── context/
│   └── ThemeContext.jsx    # Theme management (the "brain")
└── components/
    ├── ThemeToggle.jsx     # Theme controls
    ├── ThemeToggle.css     # Theme toggle styles
    ├── SampleComponents.jsx # Example components
    └── SampleComponents.css # Component styles
```

## 🧠 How It Works

### 1. **ThemeContext.jsx** - The Brain 🧠

This file manages all the theme logic:

- Stores the current theme (light/dark)
- Stores the current color (blue/purple/green)
- Changes CSS variables when theme changes
- Provides functions to other components

### 2. **ThemeToggle.jsx** - The Controls 🎮

This creates the buttons to:

- Switch between light and dark mode
- Choose different color schemes

### 3. **App.jsx** - The Main App 🏠

This is what users see:

- Header with title
- Theme controls
- Example counter with themed buttons

### 4. **CSS Variables** - The Magic ✨

Instead of fixed colors, we use variables like:

- `--bg-color` - Background color
- `--text-color` - Text color
- `--primary-color` - Main theme color

When you change themes, JavaScript updates these variables and **everything changes automatically!**

## 🚀 Key Concepts for Students

### React Context Pattern

```javascript
// 1. Create context
const ThemeContext = createContext();

// 2. Provide data to children
<ThemeProvider>
  <App />
</ThemeProvider>;

// 3. Use data in any component
const { isDarkMode, toggleDarkMode } = useTheme();
```

### CSS Variables Pattern

```css
/* CSS file */
.button {
  background: var(--primary-color); /* Variable, not fixed color */
}
```

```javascript
// JavaScript updates the variable
root.style.setProperty("--primary-color", "#3b82f6");
```

### Simple State Management

```javascript
// Track current state
const [isDarkMode, setIsDarkMode] = useState(false);

// Function to change state
const toggleDarkMode = () => {
  setIsDarkMode(!isDarkMode);
};
```

## 🎯 Try These Exercises

1. **Add a new color** - Add "pink" to the COLORS object
2. **Add a new component** - Create a themed card component
3. **Save preferences** - Use localStorage to remember user's choice
4. **Add animations** - Make the theme changes smoother

## 🔧 Run the Project

```bash
npm install
npm run dev
```

## 💡 Why This Approach is Good for Learning

- **Simple structure** - Easy to understand file organization
- **Clear separation** - Theme logic is separate from UI components
- **Reusable** - Theme system works with any component
- **Modern React** - Uses hooks and context (current best practices)
- **No complex libraries** - Pure React and CSS

Happy coding! 🚀+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
