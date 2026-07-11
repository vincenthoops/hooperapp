import { Platform } from "react-native";

// The backend runs on your machine during development. Android emulators
// can't reach `localhost` (it points at the emulator itself), so it needs
// the special 10.0.2.2 alias instead. iOS simulator, web, and physical
// devices on the same network can use your machine's actual address.
// Override with EXPO_PUBLIC_API_URL if you're testing on a physical device.
const DEFAULT_HOST = Platform.select({ android: "10.0.2.2", default: "localhost" });

export const API_URL = process.env.EXPO_PUBLIC_API_URL || `http://${DEFAULT_HOST}:4000`;
