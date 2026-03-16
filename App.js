/**
 * O See – Mobile Campus Navigator
 * Admin Login Page – React Native Expo (JavaScript)
 * Light theme — plain View layout, no KeyboardAvoidingView
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
  TouchableOpacity,
  TextInput,
  Platform,
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
} from '@expo-google-fonts/montserrat';
import {
  CormorantGaramond_600SemiBold,
  CormorantGaramond_700Bold,
} from '@expo-google-fonts/cormorant-garamond';

// ─── Theme ────────────────────────────────────────────────────────────────────
const C = {
  maroon:      '#6B0F1A',
  maroonDark:  '#3D0009',
  maroonLight: '#B03045',
  white:       '#FFFFFF',
  black:       '#1A1A1A',
  charcoal:    '#374151',
  gray:        '#9CA3AF',
  grayMid:     '#6B7280',
  grayLight:   '#E5E7EB',
  grayFaint:   '#F3F4F6',
  gold:        '#C9A96E',
  goldDark:    '#A8824A',
  errorRed:    '#DC2626',
  errorFaint:  'rgba(220,38,38,0.07)',
  errorBorder: 'rgba(220,38,38,0.3)',
};

// ─── SVG Icons ────────────────────────────────────────────────────────────────
const IconUser = ({ size = 18, color = C.gray }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.7" />
    <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
      stroke={color} strokeWidth="1.7" strokeLinecap="round" />
  </Svg>
);

const IconLock = ({ size = 18, color = C.gray }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="5" y="11" width="14" height="10" rx="2" stroke={color} strokeWidth="1.7" />
    <Path d="M8 11V7a4 4 0 018 0v4" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
    <Circle cx="12" cy="16" r="1.5" fill={color} />
  </Svg>
);

const IconEye = ({ size = 18, color = C.gray, off = false }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {off ? (
      <>
        <Path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"
          stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        <Path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"
          stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        <Path d="M14.12 14.12a3 3 0 11-4.24-4.24"
          stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        <Line x1="1" y1="1" x2="23" y2="23" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
      </>
    ) : (
      <>
        <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke={color} strokeWidth="1.7" />
        <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.7" />
      </>
    )}
  </Svg>
);

const IconShield = ({ size = 20, color = C.maroon }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2L3 6v6c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V6L12 2z"
      stroke={color} strokeWidth="1.7" fill={color + '12'} />
    <Path d="M9 12l2 2 4-4"
      stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const IconArrow = ({ size = 17, color = C.white }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M5 12h14M13 6l6 6-6 6"
      stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const IconAlert = ({ size = 15, color = C.errorRed }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
      stroke={color} strokeWidth="1.7" fill={color + '15'} />
    <Line x1="12" y1="9" x2="12" y2="13" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
    <Circle cx="12" cy="17" r="0.8" fill={color} />
  </Svg>
);

// ─────────────────────────────────────────────────────────────────────────────
export default function App() {

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    CormorantGaramond_600SemiBold,
    CormorantGaramond_700Bold,
  });

  // ── State ─────────────────────────────────────────────────────────────────
  const [username,     setUsername]     = useState('');
  const [password,     setPassword]     = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState('');

  const canLogin = username.trim().length > 0 && password.length > 0;

  // ── Animations ────────────────────────────────────────────────────────────
  const headerOp = useRef(new Animated.Value(0)).current;
  const headerY  = useRef(new Animated.Value(-20)).current;
  const formOp   = useRef(new Animated.Value(0)).current;
  const formY    = useRef(new Animated.Value(24)).current;
  const btnScale = useRef(new Animated.Value(1)).current;
  const shakeX   = useRef(new Animated.Value(0)).current;
  const ringRot  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerOp, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(headerY,  { toValue: 0, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.sequence([
        Animated.delay(180),
        Animated.parallel([
          Animated.timing(formOp, { toValue: 1, duration: 600, useNativeDriver: true }),
          Animated.timing(formY,  { toValue: 0, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        ]),
      ]),
    ]).start();

    Animated.loop(
      Animated.timing(ringRot, { toValue: 1, duration: 20000, easing: Easing.linear, useNativeDriver: true })
    ).start();
  }, []);

  const triggerShake = () => {
    Animated.sequence([
      Animated.timing(shakeX, { toValue: 9,  duration: 55, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: -9, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 6,  duration: 55, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: -6, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 0,  duration: 55, useNativeDriver: true }),
    ]).start();
  };

  const handleLogin = () => {
    if (!canLogin || loading) return;
    setError('');
    setLoading(true);
    Animated.sequence([
      Animated.timing(btnScale, { toValue: 0.96, duration: 90, useNativeDriver: true }),
      Animated.spring(btnScale, { toValue: 1, tension: 200, friction: 5, useNativeDriver: true }),
    ]).start();
    // Replace with real auth
    setTimeout(() => {
      setLoading(false);
      if (username.trim() !== 'admin') {
        setError('Invalid username or password. Please try again.');
        triggerShake();
      }
    }, 1400);
  };

  const ringDeg = ringRot.interpolate({
    inputRange:  [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.maroonDark} />

      {/* ── HEADER ──────────────────────────────────────────────────────────── */}
      <Animated.View style={[styles.header, { opacity: headerOp, transform: [{ translateY: headerY }] }]}>
        <LinearGradient
          colors={[C.maroonDark, C.maroon]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerGradient}
        >
          {/* Rotating ring watermark */}
          <View style={styles.headerWatermark} pointerEvents="none">
            <Animated.View style={{ transform: [{ rotate: ringDeg }] }}>
              <Svg width={160} height={160} viewBox="0 0 160 160">
                <Circle cx="80" cy="80" r="75"
                  stroke="rgba(201,169,110,0.12)" strokeWidth="1"
                  fill="none" strokeDasharray="5,7" />
                <Circle cx="80" cy="80" r="55"
                  stroke="rgba(201,169,110,0.07)" strokeWidth="1" fill="none" />
              </Svg>
            </Animated.View>
          </View>

          {/* Logo + name */}
          <View style={styles.headerContent}>
            <View style={styles.logoRing}>
              <Text style={styles.logoLetter}>O</Text>
            </View>
            <View>
              <View style={styles.appNameRow}>
                <Text style={styles.appNameO}>O</Text>
                <Text style={styles.appNameSee}> SEE</Text>
              </View>
              <Text style={styles.headerSchool}>Campus Navigator</Text>
            </View>
          </View>

          {/* Admin badge */}
          <View style={styles.adminBadge}>
            <IconShield size={12} color={C.gold} />
            <Text style={styles.adminBadgeText}>ADMIN PORTAL</Text>
          </View>
        </LinearGradient>
        <View style={styles.headerAccent} />
      </Animated.View>

      {/* ── FORM AREA ───────────────────────────────────────────────────────── */}
      <Animated.View
        style={[
          styles.formArea,
          { opacity: formOp, transform: [{ translateY: formY }, { translateX: shakeX }] },
        ]}
      >
        {/* Welcome */}
        <Text style={styles.welcomeTitle}>Welcome Back</Text>
        <Text style={styles.welcomeSub}>Sign in to access the admin panel.</Text>

        {/* Card */}
        <View style={styles.card}>
          <View style={styles.cardAccentBar} />
          <View style={styles.cardInner}>

            {/* ── USERNAME ──────────────────────────────────────────────── */}
            <Text style={styles.fieldLabel}>Username</Text>
            <View style={styles.inputRow}>
              <View style={styles.inputIcon}>
                <IconUser size={17} color={C.grayMid} />
              </View>
              <TextInput
                style={styles.inputField}
                placeholder="Enter your username"
                placeholderTextColor={C.grayMid}
                value={username}
                onChangeText={t => { setUsername(t); setError(''); }}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                selectionColor={C.maroon}
              />
            </View>

            {/* ── PASSWORD ──────────────────────────────────────────────── */}
            <Text style={[styles.fieldLabel, { marginTop: 16 }]}>Password</Text>
            <View style={styles.inputRow}>
              <View style={styles.inputIcon}>
                <IconLock size={17} color={C.grayMid} />
              </View>
              <TextInput
                style={styles.inputField}
                placeholder="Enter your password"
                placeholderTextColor={C.grayMid}
                value={password}
                onChangeText={t => { setPassword(t); setError(''); }}
                secureTextEntry={!showPassword}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
                selectionColor={C.maroon}
              />
              <TouchableOpacity
                style={styles.eyeBtn}
                onPress={() => setShowPassword(v => !v)}
                activeOpacity={0.6}
              >
                <IconEye size={17} color={C.gray} off={!showPassword} />
              </TouchableOpacity>
            </View>

            {/* ── ERROR ─────────────────────────────────────────────────── */}
            {!!error && (
              <View style={styles.errorBox}>
                <IconAlert size={14} color={C.errorRed} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            {/* ── LOGIN BUTTON ──────────────────────────────────────────── */}
            <Animated.View style={[{ marginTop: 20 }, { transform: [{ scale: btnScale }] }]}>
              <TouchableOpacity
                onPress={handleLogin}
                activeOpacity={canLogin ? 0.85 : 1}
                disabled={!canLogin || loading}
              >
                {canLogin ? (
                  <LinearGradient
                    colors={[C.maroon, C.maroonLight]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.loginBtn}
                  >
                    <Text style={styles.loginBtnText}>
                      {loading ? 'Authenticating...' : 'Login'}
                    </Text>
                  </LinearGradient>
                ) : (
                  <View style={[styles.loginBtn, styles.loginBtnOff]}>
                    <Text style={[styles.loginBtnText, { color: C.gray }]}>Login</Text>
                  </View>
                )}
              </TouchableOpacity>
            </Animated.View>

            {/* Hint */}
            {!canLogin && (
              <Text style={styles.hintText}>Fill in both fields to enable login</Text>
            )}

          </View>
        </View>

        {/* Security note */}
        <View style={styles.securityNote}>
          <IconShield size={12} color={C.charcoal} />
          <Text style={styles.securityText}>
            Restricted to authorized administrators only.
          </Text>
        </View>

      </Animated.View>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <View style={styles.footer}>
        <View style={styles.footerDivider} />
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>O See · Campus Navigator</Text>
          <View style={styles.footerDot} />
          <Text style={styles.footerVersion}>v1.0.0</Text>
        </View>
      </View>

    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({

  root: {
    flex: 1,
    backgroundColor: C.grayFaint,
  },

  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    shadowColor: C.maroonDark,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  headerGradient: {
    paddingTop:        Platform.OS === 'ios' ? 56 : 46,
    paddingBottom:     26,
    paddingHorizontal: 24,
    overflow: 'hidden',
    alignItems: 'center',
  },
  headerWatermark: {
    position: 'absolute',
    right: -20,
    top: -10,
    opacity: 0.7,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 14,
  },
  logoRing: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: C.gold,
    backgroundColor: 'rgba(201,169,110,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoLetter: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 34,
    color: C.gold,
    lineHeight: 38,
  },
  appNameRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  appNameO: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 30,
    color: C.white,
    letterSpacing: -1,
    lineHeight: 32,
  },
  appNameSee: {
    fontFamily: 'Montserrat_700Bold',
    fontSize: 13,
    color: 'rgba(250,247,242,0.85)',
    letterSpacing: 6,
  },
  headerSchool: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 9.5,
    color: 'rgba(201,169,110,0.75)',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginTop: 1,
  },
  adminBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(201,169,110,0.3)',
    backgroundColor: 'rgba(201,169,110,0.1)',
  },
  adminBadgeText: {
    fontFamily: 'Montserrat_700Bold',
    fontSize: 9,
    color: C.gold,
    letterSpacing: 3,
  },
  headerAccent: {
    height: 3,
    backgroundColor: C.gold,
    opacity: 0.55,
  },

  // ── Form area ─────────────────────────────────────────────────────────────
  formArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 26,
  },
  welcomeTitle: {
    fontFamily: 'CormorantGaramond_700Bold',
    fontSize: 36,
    color: C.maroon,
    letterSpacing: 0.3,
    lineHeight: 32,
    marginBottom: 4,
  },
  welcomeSub: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: C.charcoal,
    letterSpacing: 0.2,
    marginBottom: 20,
  },

  // ── Card ──────────────────────────────────────────────────────────────────
  card: {
    backgroundColor: C.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.grayLight,
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    marginBottom: 14,
  },
  cardAccentBar: {
    width: 4,
    backgroundColor: C.maroon,
  },
  cardInner: {
    flex: 1,
    padding: 20,
  },

  // ── Inputs ────────────────────────────────────────────────────────────────
  fieldLabel: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 14,
    color: C.charcoal,
    letterSpacing: 0.4,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: C.grayLight,
    backgroundColor: C.grayFaint,
    paddingHorizontal: 4,
  },
  inputIcon: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputField: {
    flex: 1,
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: C.black,
    paddingVertical: 0,
    letterSpacing: 0.2,
  },
  eyeBtn: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ── Error ─────────────────────────────────────────────────────────────────
  errorBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: C.errorFaint,
    borderWidth: 1,
    borderColor: C.errorBorder,
    borderRadius: 10,
    padding: 11,
    marginTop: 14,
  },
  errorText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 11.5,
    color: C.errorRed,
    letterSpacing: 0.2,
    lineHeight: 16,
    flex: 1,
  },

  // ── Button ────────────────────────────────────────────────────────────────
  loginBtn: {
    height: 54,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: C.maroon,
    shadowOpacity: 0.28,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  loginBtnOff: {
    backgroundColor: C.grayLight,
    shadowOpacity: 0,
    elevation: 0,
  },
  loginBtnText: {
    fontFamily: 'Montserrat_700Bold',
    fontSize: 13.5,
    color: C.white,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  hintText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 12,
    color: C.charcoal,
    textAlign: 'center',
    marginTop: 10,
    letterSpacing: 0.3,
  },

  // ── Security note ─────────────────────────────────────────────────────────
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 2,
  },
  securityText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 10.5,
    color: C.charcoal,
    letterSpacing: 0.3,
    flex: 1,
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footer: {
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: C.grayLight,
  },
  footerDivider: {
    height: 2,
    backgroundColor: C.maroon,
    opacity: 0.12,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingBottom: Platform.OS === 'ios' ? 28 : 12,
  },
  footerText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 9,
    color: C.gray,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  footerDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: C.goldDark,
    opacity: 0.5,
  },
  footerVersion: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 9,
    color: C.gold,
    letterSpacing: 1,
  },
});