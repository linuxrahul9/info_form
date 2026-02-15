# Student Survey Form

A modern, responsive student survey form built with Next.js 14, TypeScript, Tailwind CSS, and Firebase Realtime Database.

## Features

- ✨ Modern and clean UI design
- 🌓 Dark mode toggle
- 📱 Fully responsive (works on all devices)
- 🔥 Firebase Realtime Database integration
- ✅ Form validation with React Hook Form
- 🎨 Tailwind CSS for styling
- 📝 TypeScript for type safety
- 🚀 Next.js 14 with App Router

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Installation

1. Install dependencies:
```bash
npm install
```

2. Your Firebase configuration is already set up in `lib/firebase.ts`

## Running the Application

### Development Mode
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm start
```

## Project Structure

```
student-survey-form/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── StudentSurveyForm.tsx  # Main form component
│   └── ThemeToggle.tsx        # Dark mode toggle
├── context/
│   └── ThemeContext.tsx    # Theme context for dark mode
├── lib/
│   └── firebase.ts         # Firebase configuration
└── public/                 # Static files

```

## Form Fields

The survey form collects the following information:

### Personal Information
- First Name
- Last Name
- Email Address
- Phone Number
- Date of Birth
- Gender

### Address Information
- Street Address
- City
- State/Province
- ZIP/Postal Code
- Country

### Academic Information
- Current Grade/Year
- School/Institution Name

### Guardian/Parent Information
- Guardian Full Name
- Guardian Phone
- Guardian Email

### Additional Information
- Areas of Interest
- Extracurricular Activities
- Additional Comments

## Firebase Database Structure

Data is stored in Firebase Realtime Database under the `students` node:

```json
{
  "students": {
    "unique-id-1": {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "timestamp": "2024-02-15T10:30:00.000Z",
      // ... other fields
    }
  }
}
```

## Customization

### Changing Colors
Edit `tailwind.config.ts` to customize the color scheme.

### Adding Fields
1. Add the field to the `StudentFormData` interface in `components/StudentSurveyForm.tsx`
2. Add the input field in the form JSX
3. Register it with `react-hook-form` using `{...register('fieldName')}`

### Firebase Rules
Make sure to set up proper Firebase security rules for production:

```json
{
  "rules": {
    "students": {
      ".write": true,
      ".read": false
    }
  }
}
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Firebase** - Realtime Database
- **React Hook Form** - Form validation and handling

## Features Explanation

### Dark Mode
- Click the moon/sun icon in the top-right corner
- Preference is saved in localStorage
- Automatically detects system preference on first visit

### Responsive Design
- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly on mobile devices

### Form Validation
- All required fields are marked with *
- Email validation
- Real-time error messages
- Submit button disabled during submission

## License

MIT License - feel free to use this project for your own purposes!
