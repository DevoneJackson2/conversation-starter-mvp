# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install Node.js

2. Install dependencies

   ```bash
   npm install
   ```

3. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo


## Things to Improve

One thing I would improve if I had more time is the UI layout. 
I feel that there may be a better way to ask for confirmation from the user, such as a confirmation menu.
Secondly, I would look more into styling the button so that not only does it not stretch across the screen, but it would also disappear along with the dropdowns.

Of course, aside from general UI fixes, I would also aim to make the dialogue system properly functional.
The specifics of making it work seem difficult, but I believe that with more time, I could solve this issue.
Perhaps it might involve using a FlatList and TextInput.

## Technical Decisions I Am Proud of

I am proud of my decision to use a modal for the drop down menu. 
Initially, I planned on using a generic drop down menu that would show a list dropping down from the menu head. 
However, this would come with the issue of shifting other UI elements present. Separating it into its own modal view was the better decision.
# conversation-starter-mvp
