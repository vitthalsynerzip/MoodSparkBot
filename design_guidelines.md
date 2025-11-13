# Design Guidelines: AI-Powered Motivational Quote Chatbot

## Design Approach
**Hybrid Approach**: Combining wellness app principles (Calm, Headspace) with modern chat interface patterns (Linear, ChatGPT). Focus on creating a calming, focused environment that promotes emotional well-being while maintaining functional clarity.

## Core Design Principles
- **Emotional Comfort**: Soft, rounded corners and generous spacing create a safe, welcoming space
- **Focus-Driven**: Minimize distractions, center the conversation experience
- **Breathing Room**: Allow content to breathe with intentional whitespace
- **Progressive Disclosure**: Guide users through mood → quote → action flow naturally

## Typography System
- **Primary Font**: Inter or Plus Jakarta Sans (via Google Fonts CDN) for clean, modern readability
- **Display**: 2xl to 4xl for quotes (the star of the show), semi-bold weight
- **Headings**: xl to 2xl, medium weight for section headers
- **Body**: base to lg for comfortable reading, regular weight
- **UI Elements**: sm to base for buttons and labels, medium weight
- **Mood Labels**: sm, uppercase, tracking-wide for visual distinction

## Layout & Spacing System
**Tailwind Spacing Primitives**: Use 4, 6, 8, 12, and 16 units consistently
- Component padding: p-6 to p-8
- Section gaps: gap-6 to gap-8
- Button padding: px-6 py-3 to px-8 py-4
- Card spacing: p-8 to p-12
- Container margins: mx-4 md:mx-auto

**Layout Structure**:
- **Max Container Width**: max-w-4xl for main content area
- **Chat Container**: max-w-2xl for optimal reading width
- **Centered Layout**: All content centered with mx-auto
- **Responsive Breakpoints**: Mobile-first, stack on mobile, expand on md and lg

## Component Library

### Hero Section
- **Layout**: Full-width gradient background, centered content
- **Height**: min-h-screen on initial load with centered vertical alignment
- **Content**: Large heading (3xl to 4xl), descriptive subheading (lg to xl), immediate CTA
- **Image**: Abstract, calming gradient mesh or soft geometric patterns (not photographic)
- **CTA**: Primary button to start mood selection, prominent placement

### Mood Selection Interface
- **Layout**: Grid layout (grid-cols-2 md:grid-cols-3 gap-4 to gap-6)
- **Mood Cards**: 
  - Rounded-2xl corners for softness
  - Padding: p-6 to p-8
  - Icon + Label combination (centered, vertical stack)
  - Icons: Use Heroicons (outline style) at size h-10 to h-12
  - Hover state: Subtle scale transform (scale-105)
  - Active state: Border or shadow treatment
- **Moods**: Happy, Sad, Anxious, Tired, Motivated, Stressed (6 total)
- **Visual Hierarchy**: Icons above labels, equal card sizes

### Chat Interface
- **Container**: max-w-2xl, min-h-96, centered
- **Message Bubbles**:
  - User messages: Aligned right, max-w-xs to max-w-sm, rounded-2xl, px-4 py-3
  - AI quotes: Aligned left or centered (full width for emphasis), rounded-2xl, p-8 to p-12
  - Quote typography: Larger than normal text (xl to 2xl), line-height relaxed
  - Spacing between messages: space-y-4 to space-y-6
- **Input Area**: Fixed at bottom, sticky positioning, px-4 py-4, border-top
- **Send Button**: Icon-only (Heroicons paper airplane), rounded-full, p-3

### Quote Display Card
- **Structure**: Large card with rounded-3xl corners, p-8 to p-12
- **Quote Text**: Center-aligned, text-xl to text-2xl, italic styling optional
- **Attribution**: If present, text-sm, opacity-70, mt-4
- **Actions Row**: Flex row with gap-4, mt-6 to mt-8
  - Copy button with icon (Heroicons clipboard)
  - Regenerate button with icon (Heroicons arrow-path)
  - Share button with icon (Heroicons share)
- **Buttons**: Outline style or ghost style, px-4 py-2, rounded-lg

### Quote History Section
- **Layout**: Vertical list (space-y-4), max-w-2xl
- **History Cards**: 
  - Smaller than main quote card, rounded-xl, p-4 to p-6
  - Mood indicator badge (rounded-full, px-3 py-1, text-xs)
  - Quote preview (text-sm to text-base, line-clamp-2)
  - Timestamp (text-xs, opacity-60)
  - Click to expand or view full quote
- **Empty State**: Centered content with icon and message when no history

### Navigation/Header
- **Layout**: Sticky top-0, px-4 py-4, border-bottom or backdrop-blur
- **Content**: Logo/Title left, minimal navigation right
- **Height**: h-16 to h-20
- **Links**: text-sm to text-base, gap-6 to gap-8

### Action Buttons
- **Primary**: Solid fill, px-6 to px-8, py-3 to py-4, rounded-xl, font-medium
- **Secondary**: Outline or ghost style, same padding
- **Icon Buttons**: p-2 to p-3, rounded-lg or rounded-full for icons only
- **Loading State**: Add spinner icon (Heroicons arrow-path with animate-spin)

## Animations & Interactions
**Minimal, Purposeful Motion**:
- Quote reveal: Fade-in with subtle slide-up (translate-y-2 to translate-y-0)
- Mood card selection: Scale on hover (scale-105), smooth transition
- Message appearance: Slide-in animation for new chat messages
- Copy confirmation: Brief scale pulse or checkmark animation
- **Duration**: transition-all duration-200 to duration-300
- **Easing**: Use default ease-in-out

## Accessibility
- All mood cards: Clear focus states with ring-2 ring-offset-2
- Buttons: Minimum touch target 44x44px
- Form inputs: Associated labels, clear error states
- Icon buttons: aria-label attributes for screen readers
- Keyboard navigation: Full support with visible focus indicators
- Color contrast: Ensure all text meets WCAG AA standards

## Responsive Behavior
**Mobile (base)**:
- Single column layout
- Full-width components with px-4 horizontal padding
- Mood grid: 2 columns (grid-cols-2)
- Font sizes: Scale down by 1-2 steps
- Quote cards: Smaller padding (p-6)

**Tablet (md)**:
- Mood grid: 3 columns (grid-cols-3)
- Maintain max-w constraints
- Increase spacing slightly

**Desktop (lg)**:
- Full layout with max-w-4xl containers
- Optimal spacing (gap-8, p-12)
- Larger typography for quotes

## Images
**Hero Background**: Use abstract gradient mesh or soft geometric patterns (NOT photographic). Consider using CSS gradients or procedural patterns rather than image files for performance. If image needed: soft, abstract, calming visuals with low contrast.

No other images required - rely on icons and typography for visual interest.