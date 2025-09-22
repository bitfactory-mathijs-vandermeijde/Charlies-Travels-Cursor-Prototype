# Charlie's Travels - Vue.js Prototype

A beautiful travel booking application built with Vue.js 3 and Vite, featuring a 10-step wizard for creating personalized travel experiences.

## 🌟 Features

- **10-Step Travel Wizard**: Complete travel booking flow from trip type to contact details
- **Responsive Design**: Beautiful UI that works on all devices
- **Custom Styling**: Uses ClashGrotesk font and custom golden/brown color scheme
- **Interactive Progress Bar**: Visual progress indicator with step navigation
- **Form Validation**: Smart validation and conditional logic throughout the flow
- **Media Integration**: All custom images and assets properly integrated

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/bitfactory-mathijs-vandermeijde/Charlies-Travels-Cursor-Prototype.git
cd Charlies-Travels-Cursor-Prototype
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/          # Vue components for each step
│   ├── Step1.vue       # Travel type selection
│   ├── Step2.vue       # Number of travelers
│   ├── Step3.vue       # Activity types
│   ├── Step4.vue       # Locations
│   ├── Step5.vue       # Preferences
│   ├── Step6.vue       # Travel dates
│   ├── Step7.vue       # Transportation
│   ├── Step8.vue       # Accommodation
│   ├── Step9.vue       # Confirmation
│   └── Step10.vue      # Contact details
├── App.vue             # Main application component
├── main.js             # Application entry point
└── style.css           # Global styles
media/                  # Images, fonts, and assets
```

## 🎨 Design Features

- **Progress Indicator**: 10-step progress bar with active/inactive states
- **Custom Typography**: ClashGrotesk Semibold font integration
- **Interactive Cards**: Hover effects and selection states
- **Responsive Grid**: Adaptive layouts for different screen sizes
- **Form Elements**: Custom styled inputs, buttons, and selectors

## 🛠️ Built With

- [Vue.js 3](https://vuejs.org/) - Progressive JavaScript framework
- [Vite](https://vitejs.dev/) - Fast build tool and dev server
- [Vue Router](https://router.vuejs.org/) - Official router for Vue.js
- Custom CSS with modern design principles

## 📱 Travel Booking Steps

1. **Type Reis** - Select travel type (Lustrum, Familie, Lovebirds, Groep, Vrienden)
2. **Aantal reizigers** - Choose number of travelers (1-10+)
3. **Type Activiteiten** - Select activity preferences
4. **Locaties** - Choose desired locations
5. **Voorkeuren** - Set travel preferences and highlights vs hidden gems
6. **Reisdata** - Specify travel dates or preferred periods
7. **Vervoer** - Select transportation methods
8. **Verblijf** - Choose accommodation types
9. **Bevestiging** - Confirmation and next steps
10. **Contactgegevens** - Contact information for follow-up

## 🚀 Deployment

To build for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📄 License

This project is created as a prototype for Charlie's Travels.

## 🤝 Contributing

This is a prototype project. For any questions or suggestions, please contact the development team.
