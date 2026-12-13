# Ark Investments

Ark Investments is a dynamic React-based real estate application that allows users to explore, list, and manage properties efficiently. The app integrates Firebase as a backend for data storage and authentication, making it a secure and scalable solution for real estate businesses.

## Features

### User-Friendly Interface

- Explore properties with detailed descriptions and images.
- Search for specific properties by location or type.

### Property Management

- Add new properties, including name, description, price, and image URL.
- View properties in a structured card layout.

### Interactive Map

- Explore highlighted locations in Uganda, including Entebbe, Buwate, and Najjera, through an embedded interactive map.

### Firebase Integration

- Cloud Firestore is used to store property data.
- Allows unauthenticated users to add properties for seamless accessibility.

## Technologies Used

- **React 19** with **React Router 7**: For building the front-end user interface.
- **Vite 8**: For the development server and the production build (replaces Create React App).
- **Firebase**: For backend services including Firestore for data and Hosting.
- **CSS**: Custom styling for the app layout.
- **Google Maps**: For interactive map integration.

## Installation

### Prerequisites

- Node.js 20.19 or newer and npm installed.
- Firebase account set up.

### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/marthaea/ARK-Investments-APP.git
   cd ARK-Investments-APP
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure Firebase:

   - Create a Firebase project.
   - Enable Firestore and Hosting.
   - Replace `firebaseConfig` in `src/components/firebase.js` with your Firebase configuration.

4. Start the development server (it opens on http://localhost:3000):

   ```bash
   npm start
   ```

5. Build for production. The site is written to the `build/` folder, the same folder as before:

   ```bash
   npm run build
   npm run preview   # check the built site locally
   ```

## File Structure

- **index.html**: The page Vite starts from.
- **src/main.jsx**: Starts the React app.
- **src/App.jsx**: The routes (pages) of the site.
- **src/components**: The pages and parts (`Home`, `Properties`, `PropertyDetails`, `BookTour`, `LogIn`, `SignUp`, `Profile`, `Navbar`, `Footer`) and their CSS files.
- **src/components/firebase.js**: Firebase configuration and initialization.
- **public**: Images and icons served as they are.

## Usage

### Adding a Property

1. Navigate to the **Add New Property** section.
2. Fill in the property details, including name, description, price, and image URL.
3. Submit the form to add the property to the database.

### Viewing Properties

- Browse the list of properties on the homepage.
- Each property card displays an image, name, description, and price.

### Map Interaction

- Scroll to the **Explore Uganda** section.
- View highlighted locations via the interactive map.

## Known Issues

- Ensure the image URLs used are publicly accessible (e.g., Imgur links in the correct embed format).
- The app relies on Firestore rules to allow unauthenticated users to add properties.

## Future Enhancements

- Add user authentication for secure property management.
- Implement advanced search and filter options.

## Contributors

- **Katusiime Praise Martha**: Front end developer
- **Morgan Owanyi**: Back end developer

## License

This project is licensed under the MIT License. Feel free to use, modify, and distribute as needed.

---

Thank you for using Ark Investments! If you encounter any issues or have suggestions for improvement, feel free to reach out.


## Who can add properties

Only admins can add properties. The page hides the form from everyone else, and `firestore.rules` refuses the change even if someone tries another way.

1. Sign up on the site, then copy your user ID from Firebase console > Authentication > Users.
2. In Firestore, create a collection called `admins` and add a document whose ID is your user ID. It needs no fields.
3. Publish the rules: `npx firebase-tools deploy --only firestore:rules` (or paste `firestore.rules` into Firestore > Rules and press Publish).

The same rules let anyone book a tour, and only admins read the bookings.
