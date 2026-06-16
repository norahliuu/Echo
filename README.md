# This is Echo 

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Why Echo?
Most tools tell you what you can do, this one tells you who you are. 

We live in a world where we are constantly measured by our grades, achievements, skills, and productivity. As a result, many young people know what they can do, but struggle to answer a much deeper question: Who am I beyond my achievements?

That's where Echo comes in, an AI-powered self-discovery app that helps users better understand and develop their character over time.

Based on the survey I conducted, **96%** of young participants seek to learn more about themselves as they believe understanding their charatcers is an important part to their growth, and **67%** of them would love to try using an AI-powered tool to help them dicover the charatcer strengths they may have overlooked. 

But with Echo, it visualizes how these character strengths emerge and evolve, allowing users to see their growth not through achievements, but through who they are becoming.

## How Echo thinks of character?

**Character is more than simply individual achievement.** It’s the intersection of our thoughts, our feelings, and our behaviors. 

Character is the aggregate of who we are; it’s “what’s inside every one of us.”

Echo believes character is never fixed, it's growing with us. 

Echo will be a growing mirror where you can can see yourself improve and envolve a little every single day. 


## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

3. Start the local AI backend

   Copy the example environment file and add your real Gemini API key:

   ```bash
   cp .env.example .env.local
   ```

   Then edit `.env.local` and replace `your-gemini-api-key-here`.

   In a second terminal, run:

   ```bash
   npm run api
   ```

   The Expo app calls this backend at `http://localhost:8787` by default. If you test on a physical phone, set `API_HOST=0.0.0.0` and set `EXPO_PUBLIC_ECHO_API_URL` to your computer's LAN address, for example `http://192.168.1.20:8787`.

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).
