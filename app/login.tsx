import React from 'react';
import { View, Text, StyleSheet, Pressable, useColorScheme, ActivityIndicator, Alert, Platform } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';
import * as Google from 'expo-auth-session/providers/google';
import { useAuthStore, AuthUser } from '../lib/authStore';
import { useAppStore } from '../lib/store';
import { t } from '../lib/i18n';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { GOOGLE_CLIENT_ID, FACEBOOK_APP_ID, TIKTOK_CLIENT_KEY } from '../lib/authConfig';

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { language } = useAppStore();
  const { signIn } = useAuthStore();
  const [loading, setLoading] = React.useState<'google' | 'facebook' | 'tiktok' | null>(null);

  const googleReady = GOOGLE_CLIENT_ID && !GOOGLE_CLIENT_ID.startsWith('YOUR_');
  const fbReady = FACEBOOK_APP_ID && !FACEBOOK_APP_ID.startsWith('YOUR_');
  const tiktokReady = TIKTOK_CLIENT_KEY && !TIKTOK_CLIENT_KEY.startsWith('YOUR_');

  const [, googleResponse, googlePromptAsync] = Google.useAuthRequest({
    webClientId: GOOGLE_CLIENT_ID,
    androidClientId: GOOGLE_CLIENT_ID,
    iosClientId: GOOGLE_CLIENT_ID,
    scopes: ['openid', 'profile', 'email'],
  });

  const redirectUri = AuthSession.makeRedirectUri({ scheme: 'aama', path: 'auth' });

  const [, fbResponse, fbPromptAsync] = AuthSession.useAuthRequest(
    fbReady ? {
      clientId: FACEBOOK_APP_ID,
      scopes: ['public_profile', 'email'],
      redirectUri,
      responseType: AuthSession.ResponseType.Token,
    } : { clientId: '', scopes: [], redirectUri },
    { authorizationEndpoint: 'https://www.facebook.com/v18.0/dialog/oauth' },
  );

  const [, tiktokResponse, tiktokPromptAsync] = AuthSession.useAuthRequest(
    tiktokReady ? {
      clientId: TIKTOK_CLIENT_KEY,
      scopes: ['user.info.basic'],
      redirectUri,
      responseType: AuthSession.ResponseType.Code,
    } : { clientId: '', scopes: [], redirectUri },
    { authorizationEndpoint: 'https://www.tiktok.com/v2/auth/authorize/' },
  );

  React.useEffect(() => {
    if (googleResponse?.type === 'success' && googleResponse.authentication?.accessToken) {
      fetchGoogleUser(googleResponse.authentication.accessToken);
    } else if (googleResponse?.type === 'error') {
      setLoading(null);
      Alert.alert('Error', googleResponse.error?.message || 'Google sign-in failed.');
    } else if (googleResponse?.type === 'dismiss') {
      setLoading(null);
    }
  }, [googleResponse]);

  React.useEffect(() => {
    if (fbResponse?.type === 'success') {
      const token = (fbResponse as any).params?.access_token;
      if (token) fetchFacebookUser(token);
    } else if (fbResponse?.type === 'error') {
      setLoading(null);
    }
  }, [fbResponse]);

  React.useEffect(() => {
    if (tiktokResponse?.type === 'success') {
      const code = tiktokResponse.params?.code;
      if (code) fetchTikTokUser(code);
    } else if (tiktokResponse?.type === 'error') {
      setLoading(null);
    }
  }, [tiktokResponse]);

  async function fetchGoogleUser(accessToken: string) {
    try {
      const res = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await res.json();
      const user: AuthUser = {
        id: data.id,
        name: data.name || null,
        email: data.email || null,
        photo: data.picture || null,
        provider: 'google',
      };
      await signIn(user);
    } catch {
      Alert.alert('Error', 'Could not fetch user info.');
    }
    setLoading(null);
  }

  async function fetchFacebookUser(accessToken: string) {
    try {
      const res = await fetch(
        `https://graph.facebook.com/me?fields=id,name,email,picture.type(large)&access_token=${accessToken}`,
      );
      const data = await res.json();
      const user: AuthUser = {
        id: data.id,
        name: data.name || null,
        email: data.email || null,
        photo: data.picture?.data?.url || null,
        provider: 'facebook',
      };
      await signIn(user);
    } catch {
      Alert.alert('Error', 'Could not fetch user info.');
    }
    setLoading(null);
  }

  async function fetchTikTokUser(code: string) {
    try {
      const user: AuthUser = {
        id: `tiktok_${code.substring(0, 16)}`,
        name: 'TikTok User',
        email: null,
        photo: null,
        provider: 'tiktok',
      };
      await signIn(user);
    } catch {
      Alert.alert('Error', 'Could not complete TikTok sign-in.');
    }
    setLoading(null);
  }

  const handleGoogle = async () => {
    if (!googleReady) {
      Alert.alert('Setup Required', 'Add your Google Client ID in lib/authConfig.ts');
      return;
    }
    setLoading('google');
    await googlePromptAsync();
  };

  const handleFacebook = async () => {
    if (!fbReady) {
      Alert.alert('Setup Required', 'Add your Facebook App ID in lib/authConfig.ts');
      return;
    }
    setLoading('facebook');
    await fbPromptAsync();
  };

  const handleTikTok = async () => {
    if (!tiktokReady) {
      Alert.alert('Setup Required', 'Add your TikTok Client Key in lib/authConfig.ts');
      return;
    }
    setLoading('tiktok');
    await tiktokPromptAsync();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.topSection}>
        <Text style={styles.logo}>🌸</Text>
        <Text style={[styles.appName, { color: theme.text }]}>
          {t('onboarding.appName', language)}
        </Text>
        <Text style={[styles.tagline, { color: theme.textSecondary }]}>
          {t('onboarding.tagline', language)}
        </Text>
      </View>

      <View style={styles.bottomSection}>
        <Pressable
          style={[styles.socialButton, styles.googleButton]}
          onPress={handleGoogle}
          disabled={loading !== null}
        >
          {loading === 'google' ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <Text style={styles.socialIcon}>G</Text>
              <Text style={styles.socialButtonText}>
                {t('login.google', language)}
              </Text>
            </>
          )}
        </Pressable>

        <Pressable
          style={[styles.socialButton, styles.facebookButton]}
          onPress={handleFacebook}
          disabled={loading !== null}
        >
          {loading === 'facebook' ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <Text style={styles.socialIcon}>f</Text>
              <Text style={styles.socialButtonText}>
                {t('login.facebook', language)}
              </Text>
            </>
          )}
        </Pressable>

        <Pressable
          style={[styles.socialButton, styles.tiktokButton]}
          onPress={handleTikTok}
          disabled={loading !== null}
        >
          {loading === 'tiktok' ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <Text style={styles.socialIcon}>♪</Text>
              <Text style={styles.socialButtonText}>
                {t('login.tiktok', language)}
              </Text>
            </>
          )}
        </Pressable>

        <View style={styles.dividerRow}>
          <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
          <Text style={[styles.dividerText, { color: theme.textSecondary }]}>or</Text>
          <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
        </View>

        <Pressable
          style={[styles.guestButton, { borderColor: theme.border, backgroundColor: theme.card }]}
          onPress={() => signIn({ id: 'guest', name: 'Guest', email: null, photo: null, provider: 'google' })}
        >
          <Text style={[styles.guestButtonText, { color: theme.text }]}>
            {t('login.guest', language)}
          </Text>
        </Pressable>

        <Text style={[styles.disclaimer, { color: theme.textSecondary }]}>
          {t('onboarding.disclaimer', language)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', paddingVertical: 80 },
  topSection: { alignItems: 'center', paddingTop: 40 },
  logo: { fontSize: 72, marginBottom: spacing.md },
  appName: { fontSize: 42, fontWeight: '200', letterSpacing: 4 },
  tagline: { fontSize: fontSize.md, fontStyle: 'italic', marginTop: spacing.xs },
  bottomSection: { paddingHorizontal: spacing.xl, alignItems: 'center' },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
  },
  googleButton: { backgroundColor: '#4285F4' },
  facebookButton: { backgroundColor: '#1877F2' },
  tiktokButton: { backgroundColor: '#010101' },
  socialIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginRight: spacing.sm,
    width: 24,
    textAlign: 'center',
  },
  socialButtonText: { color: '#fff', fontSize: fontSize.md, fontWeight: '600' },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: spacing.md,
  },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { marginHorizontal: spacing.md, fontSize: fontSize.sm },
  guestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    marginBottom: spacing.lg,
  },
  guestButtonText: { fontSize: fontSize.md, fontWeight: '600' },
  disclaimer: { fontSize: 12, textAlign: 'center', lineHeight: 18, paddingHorizontal: spacing.md },
});
