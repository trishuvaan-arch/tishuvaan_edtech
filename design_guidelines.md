# Trishuvaan EdTech - Design Guidelines

## Design Approach
**System-Based Approach**: Modern education platform using Material Design principles adapted for edtech, emphasizing clarity, accessibility, and professional credibility.

## Core Design Principles
- **Education-First**: Professional, trustworthy aesthetic that appeals to students and administrators
- **Role Clarity**: Visual distinction between admin and student interfaces
- **Mobile-First**: Prioritize mobile experience, enhance for desktop
- **Efficiency**: Quick access to classes, jobs, and administrative functions

## Typography
- **Primary Font**: Inter or Poppins (Google Fonts)
- **Headings**: Font weight 700, sizes ranging from text-3xl (admin headers) to text-lg (card titles)
- **Body Text**: Font weight 400-500, text-sm to text-base
- **Brand Name**: Display "Trishuvaan EdTech" in font weight 700, text-xl to text-2xl

## Layout System
**Spacing Units**: Use Tailwind spacing: 2, 4, 6, 8, 12, 16, 20, 24 units
- Component padding: p-4 to p-6
- Card spacing: gap-4 to gap-6
- Section margins: mb-6 to mb-8
- Container max-width: max-w-7xl

## Responsive Structure

### Desktop (lg and above)
- Sidebar navigation: Fixed left sidebar, w-64
- Main content area: Full remaining width with px-8 py-6
- Dashboard stats: 3-4 column grid
- Data tables: Full-width with horizontal scroll if needed

### Mobile (base to md)
- Bottom navigation bar: Fixed bottom with 4-5 primary navigation items
- Main content: Full-width with px-4 py-4
- Dashboard stats: Single column stack
- Cards: Full-width stacked layout

## Component Library

### Navigation
**Desktop Sidebar**:
- Brand logo/name at top with py-6 px-4
- Navigation items as vertical list
- Active state: Background gradient or accent color with left border
- Logout button at bottom

**Mobile Bottom Nav**:
- Fixed bottom bar with h-16
- Icon + label for each route
- Active state: Icon color change + small indicator dot

### Dashboard Components
**Stat Cards** (Admin Dashboard):
- Rounded cards (rounded-xl)
- Gradient backgrounds for visual interest
- Large number display (text-4xl font-bold)
- Icon in top-right corner
- Label text below number

**Class Cards** (Student View):
- White/dark card with rounded-lg borders
- Class title (text-lg font-semibold)
- Course badge with gradient background
- Time display with clock icon
- "Join Google Meet" button with gradient (from-blue-500 to-purple-600)

**Job/Notice Cards**:
- Card layout with border accent
- Title (font-semibold)
- Description preview (text-sm text-gray-600)
- Course tag if applicable
- Timestamp with calendar icon

### Forms
**Login Page**:
- Centered card layout (max-w-md mx-auto)
- "Trishuvaan EdTech" heading prominently displayed
- Input fields with labels above
- Full-width gradient submit button
- Remember me checkbox

**Admin Forms** (Create User, Schedule Class, Create Job):
- Form sections with clear headings
- Input fields with floating labels or top-aligned labels
- Dropdown selects for role/course selection
- Date/time pickers for class scheduling
- Submit button: Gradient background, rounded-lg, px-8 py-3

### Data Tables
- Responsive tables with alternating row backgrounds
- Header row with font-semibold
- Action buttons (Edit/Delete) in last column as icon buttons
- Mobile: Card-based view instead of table

### Interactive Elements
**Buttons**:
- Primary: Gradient backgrounds (blue to purple), rounded-lg, px-6 py-2.5
- Secondary: Border with transparent background, hover fills
- Icon buttons: Rounded-full, p-2, hover background
- All buttons include smooth hover transitions

**Cards**:
- Border or subtle shadow (shadow-sm)
- Hover state: shadow-md with transform scale-[1.02]
- Rounded corners: rounded-lg to rounded-xl
- Padding: p-6

### Light/Dark Mode
- Toggle switch in header/sidebar
- Light mode: White backgrounds, gray-900 text
- Dark mode: Gray-900 backgrounds, white/gray-100 text
- Maintain gradient accents in both modes
- Ensure sufficient contrast for accessibility

## Icons
Use **HeroIcons** via CDN:
- Dashboard: ChartBarIcon
- Users: UsersIcon
- Classes: AcademicCapIcon
- Jobs: BriefcaseIcon
- Calendar: CalendarIcon
- Link: LinkIcon (for Google Meet)
- Logout: ArrowRightOnRectangleIcon

## Visual Enhancements
- **Gradient Accents**: Use throughout for buttons, stat cards, and badges (blue to purple, teal to emerald based on context)
- **Hover Animations**: Subtle scale transforms (scale-105) and shadow increases
- **Rounded Elements**: Consistent use of rounded-lg for cards, rounded-md for inputs
- **Professional Polish**: Subtle shadows, clean borders, generous whitespace

## Brand Integration
Display "Trishuvaan EdTech" prominently in:
- Login page heading (text-3xl font-bold with gradient text)
- Sidebar header (text-xl font-bold)
- Dashboard page headers (text-2xl)
- Browser title/favicon

## Images
No hero images required. This is a dashboard/portal application focused on functionality. All visual interest comes from gradients, cards, and data visualization. Profile placeholders can use initials in colored circles.