import * as Google from 'expo-auth-session/providers/google';
import { signInWithCredential, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '@/firebase/config';

export async function signInWithGoogleAsync() {
  try {
    // Use Expo AuthSession to get Google credential
    const [request, response, promptAsync] = Google.useAuthRequest({
      expoClientId: 'YOUR_EXPO_CLIENT_ID',
      androidClientId: 'YOUR_ANDROID_CLIENT_ID',
      iosClientId: 'YOUR_IOS_CLIENT_ID',
      webClientId: 'YOUR_WEB_CLIENT_ID',
    });
    // This function should be called from a React component to handle the prompt
    // and response. For now, this is a placeholder for the logic.
    // See: https://docs.expo.dev/guides/authentication/
    // and https://docs.expo.dev/versions/latest/sdk/auth-session/
    return { request, response, promptAsync };
  } catch (e) {
    throw e;
  }
}

export async function firebaseSignInWithGoogle(idToken) {
  const credential = GoogleAuthProvider.credential(idToken);
  return signInWithCredential(auth, credential);
}
