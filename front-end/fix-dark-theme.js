const fs = require('fs');
const path = require('path');

const files = [
  'src/ui/LoginPage.tsx',
  'src/ui/CalendarPage.tsx',
  'src/ui/NotesPage.tsx',
  'src/ui/TasksPage.tsx',
  'src/ui/HabitsPage.tsx',
  'src/ui/CategoriesPage.tsx',
  'src/ui/MeetingsPage.tsx',
  'src/ui/AnalyticsPage.tsx',
  'src/ui/UserProfilePage.tsx',
  'src/ui/EventCreatePage.tsx',
  'src/ui/EventDetailPage.tsx',
  'src/ui/AppLayout.tsx',
  'src/ui/AppErrorBoundary.tsx',
  'src/ui/NotFoundPage.tsx',
  'src/ui/LoadingScreen.tsx',
  'src/ui/EventModal.tsx',
];

function fixDarkTheme(content) {
  // Remove dark: prefixes and keep only dark theme styles
  let fixed = content;
  
  // Background colors
  fixed = fixed.replace(/bg-white\s+dark:bg-(\[[^\]]+\]|\S+)/g, 'bg-$1');
  fixed = fixed.replace(/bg-stone-100\s+dark:bg-(\[[^\]]+\]|\S+)/g, 'bg-$1');
  fixed = fixed.replace(/bg-stone-50\s+dark:bg-(\[[^\]]+\]|\S+)/g, 'bg-$1');
  fixed = fixed.replace(/bg-stone-200\s+dark:bg-(\[[^\]]+\]|\S+)/g, 'bg-$1');
  
  // Text colors
  fixed = fixed.replace(/text-stone-900\s+dark:text-white/g, 'text-white');
  fixed = fixed.replace(/text-stone-700\s+dark:text-white/g, 'text-white');
  fixed = fixed.replace(/text-stone-600\s+dark:text-white/g, 'text-white');
  fixed = fixed.replace(/text-stone-500\s+dark:text-stone-400/g, 'text-stone-400');
  fixed = fixed.replace(/text-stone-600\s+dark:text-stone-400/g, 'text-stone-400');
  fixed = fixed.replace(/text-stone-700\s+dark:text-stone-400/g, 'text-stone-400');
  fixed = fixed.replace(/text-stone-500\s+dark:text-stone-500/g, 'text-stone-500');
  fixed = fixed.replace(/text-stone-400\s+dark:text-stone-500/g, 'text-stone-500');
  fixed = fixed.replace(/text-stone-400\s+dark:text-stone-600/g, 'text-stone-600');
  fixed = fixed.replace(/text-stone-600\s+dark:text-stone-300/g, 'text-stone-300');
  fixed = fixed.replace(/text-stone-700\s+dark:text-stone-300/g, 'text-stone-300');
  fixed = fixed.replace(/text-stone-900\s+dark:text-stone-300/g, 'text-stone-300');
  fixed = fixed.replace(/text-stone-900\s+dark:text-stone-400/g, 'text-stone-400');
  
  // Borders
  fixed = fixed.replace(/border-stone-200\s+dark:border-stone-800/g, 'border-stone-800');
  fixed = fixed.replace(/border-stone-200\/50\s+dark:border-stone-800\/50/g, 'border-stone-800/50');
  fixed = fixed.replace(/border-stone-300\s+dark:border-stone-800/g, 'border-stone-800');
  
  // Hover states
  fixed = fixed.replace(/hover:bg-stone-100\s+dark:hover:bg-(\[[^\]]+\]|\S+)/g, 'hover:bg-$1');
  fixed = fixed.replace(/hover:bg-stone-50\s+dark:hover:bg-(\[[^\]]+\]|\S+)/g, 'hover:bg-$1');
  fixed = fixed.replace(/hover:bg-stone-200\s+dark:hover:bg-(\[[^\]]+\]|\S+)/g, 'hover:bg-$1');
  fixed = fixed.replace(/hover:text-stone-900\s+dark:hover:text-white/g, 'hover:text-white');
  fixed = fixed.replace(/hover:text-stone-700\s+dark:hover:text-white/g, 'hover:text-white');
  
  // Remove remaining dark: prefixes
  fixed = fixed.replace(/\s+dark:bg-(\[[^\]]+\]|\S+)/g, ' bg-$1');
  fixed = fixed.replace(/\s+dark:text-(\S+)/g, ' text-$1');
  fixed = fixed.replace(/\s+dark:border-(\S+)/g, ' border-$1');
  fixed = fixed.replace(/\s+dark:hover:bg-(\S+)/g, ' hover:bg-$1');
  fixed = fixed.replace(/\s+dark:hover:text-(\S+)/g, ' hover:text-$1');
  fixed = fixed.replace(/\s+dark:ring-(\S+)/g, ' ring-$1');
  fixed = fixed.replace(/\s+dark:from-(\S+)/g, ' from-$1');
  fixed = fixed.replace(/\s+dark:to-(\S+)/g, ' to-$1');
  
  // Background classes
  fixed = fixed.replace(/bg-background-light\s+dark:bg-background-dark/g, 'bg-background-dark');
  
  return fixed;
}

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8');
    const fixed = fixDarkTheme(content);
    fs.writeFileSync(filePath, fixed, 'utf8');
    console.log(`Fixed: ${file}`);
  } else {
    console.log(`Not found: ${file}`);
  }
});

console.log('Done!');

