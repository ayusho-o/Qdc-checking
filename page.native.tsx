/**
 * Jobs screen — React Native version.
 *
 * Converted from the Next.js web page (src/app/jobs/page.tsx). Content/data is
 * unchanged; only the rendering layer was ported to React Native primitives.
 *
 * Requirements:
 *   - react-native-svg  (npm i react-native-svg)
 *
 * Notes on the port:
 *   - HTML tags -> RN primitives (View / Text / TouchableOpacity / TextInput / ScrollView)
 *   - Inline <svg> -> react-native-svg (<Svg>, <Path>, <Circle>, <Rect>, <Line>, <Polyline>, <Polygon>)
 *   - Tailwind classes -> inline style objects (hover/transitions dropped — no equivalent in RN)
 *   - window.open -> Linking.openURL ; alert -> Alert.alert
 *   - Next.js routing (useRouter/useSearchParams/useParams) -> local component state
 */

import React, { useState, useEffect, useRef, useCallback } from "react";

// ─── Web-only global CSS injection ───

if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
*,*::before,*::after{box-sizing:border-box}
html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;scroll-behavior:smooth}
body{margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;background:#F6F7F9;overflow-x:hidden}

/* All pressable/touchable elements */
[data-class="card"]{transition:transform .2s cubic-bezier(.4,0,.2,1),box-shadow .25s cubic-bezier(.4,0,.2,1)!important}
[data-class="card"]:hover{box-shadow:0 8px 28px rgba(16,24,40,.12),0 2px 8px rgba(16,24,40,.06)!important;transform:translateY(-2px)!important}

[data-class="btn-pink"]{transition:transform .15s ease,box-shadow .2s ease!important}
[data-class="btn-pink"]:hover{box-shadow:0 6px 20px rgba(242,19,93,.35)!important;transform:translateY(-1px)!important}
[data-class="btn-pink"]:active{transform:translateY(0) scale(.97)!important}

[data-class="btn-outline"]{transition:transform .15s ease,box-shadow .2s ease,background-color .15s ease!important}
[data-class="btn-outline"]:hover{background-color:#f9fafb!important;box-shadow:0 2px 8px rgba(16,24,40,.08)!important;transform:translateY(-1px)!important}
[data-class="btn-outline"]:active{transform:translateY(0) scale(.97)!important}

[data-class="job-row"]{transition:transform .2s cubic-bezier(.4,0,.2,1),box-shadow .25s cubic-bezier(.4,0,.2,1),border-color .2s ease!important}
[data-class="job-row"]:hover{transform:translateY(-3px)!important;box-shadow:0 10px 28px rgba(16,24,40,.12),0 2px 6px rgba(16,24,40,.06)!important;border-color:rgba(242,19,93,.35)!important;z-index:2}

[data-class="startup-card"]{transition:transform .25s cubic-bezier(.4,0,.2,1),box-shadow .25s cubic-bezier(.4,0,.2,1)!important}
[data-class="startup-card"]:hover{transform:translateY(-4px) scale(1.02)!important;box-shadow:0 12px 32px rgba(16,24,40,.14)!important}

[data-class="nav-link"]{transition:color .15s ease,transform .15s ease!important}
[data-class="nav-link"]:hover{color:#f2135d!important;transform:translateY(-1px)!important}

[data-class="nav-cta"]{transition:transform .15s ease,box-shadow .2s ease,background-color .15s ease!important}
[data-class="nav-cta"]:hover{background-color:#1e293b!important;box-shadow:0 4px 12px rgba(16,24,40,.2)!important;transform:translateY(-1px)!important}

[data-class="badge"]{transition:background-color .15s ease,transform .15s ease!important}
[data-class="badge"]:hover{background-color:#e4e7ec!important;transform:translateY(-1px)!important}

/* Job title link hover inside a tile */
[data-class="job-row"] [role="link"],[data-class="job-row"] a{transition:color .15s ease!important}
[data-class="job-row"]:hover [data-class="job-title"]{color:#f2135d!important}

/* Company logo subtle scale on tile hover */
[data-class="job-row"]:hover [data-class="job-logo"]{transform:scale(1.06)!important}
[data-class="job-logo"]{transition:transform .2s cubic-bezier(.4,0,.2,1)!important}

[data-class="hero-search-btn"]{transition:transform .15s ease,box-shadow .2s ease!important}
[data-class="hero-search-btn"]:hover{box-shadow:0 6px 16px rgba(242,19,93,.4)!important;transform:translateY(-1px)!important}

[data-class="viz-card"]{transition:transform .2s ease,box-shadow .2s ease!important}
[data-class="viz-card"]:hover{transform:translateY(-2px)!important;box-shadow:0 8px 24px rgba(0,0,0,.2)!important}

[data-class="footer-link"]{transition:transform .15s ease!important}
[data-class="footer-link"]:hover{transform:translateX(3px)!important}
[data-class="footer-link"]:hover span{color:#ffffff!important}

[data-class="footer-social"]{transition:transform .15s ease,background-color .15s ease,border-color .15s ease!important}
[data-class="footer-social"]:hover{background-color:#f2135d!important;border-color:#f2135d!important;transform:translateY(-2px)!important}

/* Scrollbar */
::-webkit-scrollbar{width:8px;height:8px}
::-webkit-scrollbar-track{background:#f2f4f7;border-radius:999px}
::-webkit-scrollbar-thumb{background:#d0d5dd;border-radius:999px}
::-webkit-scrollbar-thumb:hover{background:#98a2b3}

/* Input */
input{transition:box-shadow .2s ease,border-color .2s ease!important}
input:focus{outline:none!important;box-shadow:0 0 0 3px rgba(242,19,93,.12)!important}

/* Selection */
::selection{background:rgba(242,19,93,.15);color:inherit}

/* Focus visible */
[role="button"]:focus-visible{outline:2px solid #f2135d!important;outline-offset:2px!important;border-radius:8px!important}

/* SVG on button hover */
[data-class="btn-pink"]:hover svg,[data-class="btn-outline"]:hover svg{transform:scale(1.08)}
svg{transition:transform .15s ease}

/* Fade in animation */
@keyframes fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
[data-class="section"]{animation:fadeInUp .5s cubic-bezier(.4,0,.2,1) both}
[data-class="section"]:nth-child(2){animation-delay:.1s}
[data-class="section"]:nth-child(3){animation-delay:.2s}
[data-class="section"]:nth-child(4){animation-delay:.3s}

/* Responsive font size */
@media(max-width:639px){body{font-size:15px}}
@media(min-width:640px)and(max-width:959px){body{font-size:15.5px}}
@media(min-width:960px){body{font-size:16px}}
`;
  document.head.appendChild(style);
}
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Pressable,
  Animated,
  StyleSheet,
  Linking,
  Alert,
  Platform,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";
import Svg, { Path, Circle, Rect, Line, Polyline, Polygon, G } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";

// Cross-platform alert: uses the native dialog on iOS/Android and the browser
// dialog on web (react-native's Alert is a no-op on web).
const showAlert = (title: string, message?: string) => {
  if (Platform.OS === "web") {
    if (typeof window !== "undefined") {
      window.alert(message ? `${title}\n\n${message}` : title);
    }
  } else {
    Alert.alert(title, message);
  }
};

// ─── Web-aware wrapper components that apply data attributes for CSS hover ───
const WebView = ({ dataClass, style, children, ...props }: any) => (
  <View {...props} style={style} {...(Platform.OS === "web" ? { dataSet: { class: dataClass } } : {})}>
    {children}
  </View>
);

const WebTouchable = ({ dataClass, style, children, ...props }: any) => (
  <TouchableOpacity {...props} style={style} {...(Platform.OS === "web" ? { dataSet: { class: dataClass } } : {})}>
    {children}
  </TouchableOpacity>
);
function AnimatedCard({ children, style, onPress }: { children: React.ReactNode; style?: any; onPress?: () => void }) {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 0.98, useNativeDriver: true, speed: 50, bounciness: 4 }),
      Animated.timing(opacity, { toValue: 0.92, useNativeDriver: true, duration: 80 }),
    ]).start();
  }, [scale, opacity]);

  const handlePressOut = useCallback(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30, bounciness: 6 }),
      Animated.timing(opacity, { toValue: 1, useNativeDriver: true, duration: 120 }),
    ]).start();
  }, [scale, opacity]);

  return (
    <Pressable onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut}>
      <Animated.View style={[style, { transform: [{ scale }], opacity }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}

// ─── Loading Skeleton Pulse ───
function SkeletonPulse({ width: w, height: h, radius = 8 }: { width: number | string; height: number; radius?: number }) {
  const pulse = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.4, duration: 800, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);
  return (
    <Animated.View
      style={{ width: w as any, height: h, borderRadius: radius, backgroundColor: C.border2, opacity: pulse }}
    />
  );
}

// ─── Loading skeleton for job rows ───
function JobRowSkeleton() {
  return (
    <View style={{ paddingVertical: 18, gap: 12 }}>
      <SkeletonPulse width="70%" height={16} radius={6} />
      <SkeletonPulse width="45%" height={12} radius={5} />
      <View style={{ flexDirection: "row", gap: 16, marginTop: 4 }}>
        <SkeletonPulse width={80} height={11} radius={4} />
        <SkeletonPulse width={100} height={11} radius={4} />
        <SkeletonPulse width={60} height={11} radius={4} />
      </View>
    </View>
  );
}

// ─── Slug Helper Functions ───────────────────────────────────────────────────
const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/&/g, "-and-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
};

const getJobSlug = (title: string, company: string, id: string) => {
  const t = title ? slugify(title) : "job";
  const c = company ? slugify(company) : "company";
  return `${t}-${c}-${id}`;
};

// ─── Data Types ──────────────────────────────────────────────────────────────
interface Job {
  id: string;
  title: string;
  company: string;
  logo: React.ReactNode;
  workMode: string;
  location: string;
  extraLocations?: string;
  salary: string;
  equity?: string;
  postedTime: string;
  slug?: string;
  sourceUrl?: string;
}

interface JobPosition {
  id: string;
  title: string;
  type: string;
  salary: string;
  location: string;
  experience?: string;
  equity?: string;
  postedTime: string;
  category: "engineering" | "product" | "design" | "sales" | "marketing" | "other";
  slug?: string;
  sourceUrl?: string;
}

interface CompanyHiring {
  id: string;
  name: string;
  logo: React.ReactNode;
  tagline: string;
  size: string;
  badges: string[];
  jobs: JobPosition[];
}

// ─── Palette ─────────────────────────────────────────────────────────────────
const C = {
  pink: "#f2135d",
  pinkDark: "#db0f52",
  pinkSoft: "#fff0f2",
  pinkBorder: "#ffd0db",
  ink: "#101828",
  slate: "#475467",
  slate700: "#344054",
  muted: "#98a2b3",
  muted2: "#667085",
  border: "#eaecf0",
  border2: "#f2f4f7",
  border3: "#e4e7ec",
  divider: "#d0d5dd",
  bg: "#F6F7F9",
  green: "#16a34a",
  greenSoft: "#f0fdf4",
  greenBorder: "#bbf7d0",
  white: "#ffffff",
  // Hero / accent tokens
  heroFrom: "#3d0a24",
  heroVia: "#7a0f3c",
  heroTo: "#f2135d",
  amber: "#f59e0b",
  amberSoft: "#fffbeb",
  amberBorder: "#fde68a",
  indigo: "#4f46e5",
  indigoSoft: "#eef2ff",
};

// Max content width on large screens (keeps the layout centered on desktop web)
const CONTENT_MAX = 1180;

// Cross-platform soft shadow (maps to box-shadow on web, elevation on Android)
const shadowSm = Platform.select({
  web: { boxShadow: "0 1px 2px rgba(16,24,40,0.06), 0 1px 3px rgba(16,24,40,0.08)" } as any,
  default: {
    shadowColor: "#101828",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
});
const shadowMd = Platform.select({
  web: { boxShadow: "0 4px 12px rgba(16,24,40,0.08), 0 2px 4px rgba(16,24,40,0.06)" } as any,
  default: {
    shadowColor: "#101828",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
});
const shadowLg = Platform.select({
  web: { boxShadow: "0 18px 40px rgba(122,15,60,0.28)" } as any,
  default: {
    shadowColor: "#7a0f3c",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 28,
    elevation: 10,
  },
});

// ─── Small SVG helpers (stroke-style line icons) ───
const SalaryIcon = ({ color = C.muted, size = 14 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </Svg>
);

const LocationIcon = ({ color = C.muted, size = 14 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <Path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </Svg>
);

const ExperienceIcon = ({ color = C.muted, size = 14 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .621-.504 1.125-1.125 1.125H4.875c-.621 0-1.125-.504-1.125-1.125v-4.25m16.5 0a2.25 2.25 0 00-1.5-2.136L12 9.375 4.875 12.014a2.25 2.25 0 00-1.5 2.136m16.5 0v-4.667a2.25 2.25 0 00-1.5-2.136L12 4.875 4.875 7.514a2.25 2.25 0 00-1.5 2.136v4.667" />
  </Svg>
);

const EquityIcon = ({ color = C.muted, size = 14 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
    <Path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
  </Svg>
);

const HeartIcon = ({ color = C.pink, size = 15 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </Svg>
);

const BookmarkIcon = ({ color = C.pink, size = 15 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.022H6.407a2.22 2.22 0 00-2.222 2.222v15.734c0 .89 1.012 1.393 1.72 0.85l6.095-4.675 6.095 4.675c.708.543 1.72.04 1.72-0.85V5.244a2.22 2.22 0 00-2.222-2.222z" />
  </Svg>
);

const ChevronRight = ({ color = C.pink, size = 12 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={3}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </Svg>
);

const ArrowRight = ({ color = C.slate700, size = 15 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </Svg>
);

const ArrowLeft = ({ color = C.slate, size = 15 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </Svg>
);

const CheckIcon = ({ color = C.pink, size = 16 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={3}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </Svg>
);

// ─── Logo wrapper helper ───
const LogoBox = ({
  size = 64,
  radius = 18,
  bg,
  borderColor,
  children,
}: {
  size?: number;
  radius?: number;
  bg: string;
  borderColor?: string;
  children: React.ReactNode;
}) => (
  <View
    style={{
      width: size,
      height: size,
      borderRadius: radius,
      backgroundColor: bg,
      alignItems: "center",
      justifyContent: "center",
      ...(borderColor ? { borderWidth: 1, borderColor } : {}),
    }}
  >
    {children}
  </View>
);

// ─── Startup Card Logos (64x64) ───
const OpenAILogo = () => (
  <LogoBox bg="#000000">
    <Svg viewBox="0 0 24 24" width={34} height={34} fill="white">
      <Path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
    </Svg>
  </LogoBox>
);

const AnthropicLogo = () => (
  <LogoBox bg="#f9f6f0">
    <Svg viewBox="0 0 24 24" width={34} height={34} fill="#191919">
      <Path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
    </Svg>
  </LogoBox>
);

const CursorLogo = () => (
  <LogoBox bg="#0a0a0a">
    <Svg viewBox="0 0 24 24" width={32} height={32} fill="white">
      <Path d="M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z" />
    </Svg>
  </LogoBox>
);

const MistralLogo = () => (
  <LogoBox bg="#fa500f">
    <Svg viewBox="0 0 190.141 135" width={44} height={44} fill="white">
      <Path d="M27.153 0h27.169v27.089H27.153zM135.815 0h27.169v27.089h-27.169z" />
      <Path d="M27.153 27.091h54.329V54.18H27.153zM108.661 27.091h54.329V54.18h-54.329z" />
      <Path d="M27.153 54.168h135.819v27.089H27.153z" />
      <Path d="M27.153 81.259h27.169v27.09H27.153zM81.492 81.259h27.169v27.09H81.492zM135.815 81.259h27.169v27.09h-27.169z" />
      <Path d="M-.001 108.339h81.489v27.09H-.001zM108.661 108.339h81.498v27.09h-81.498z" />
    </Svg>
  </LogoBox>
);

// ─── Job Row Logos (42x42) ───
const rowLogos = {
  smartverify: (
    <LogoBox size={42} radius={10} bg="#0f172a">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="#38bdf8" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M9 12l2 2 4-4" />
        <Path d="M12 3a9 9 0 110 18 9 9 0 010-18z" />
      </Svg>
    </LogoBox>
  ),
  lexi: (
    <LogoBox size={42} radius={10} bg="#6366f1">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </Svg>
    </LogoBox>
  ),
  generalmedicine: (
    <LogoBox size={42} radius={10} bg="#0d9488">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M12 4v16m-8-8h16" />
        <Circle cx={12} cy={12} r={9} />
      </Svg>
    </LogoBox>
  ),
  jerry: (
    <LogoBox size={42} radius={10} bg="#dc2626">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </Svg>
    </LogoBox>
  ),
  vidmob: (
    <LogoBox size={42} radius={10} bg="#059669">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Polygon points="5 3 19 12 5 21 5 3" fill="rgba(255,255,255,0.3)" />
      </Svg>
    </LogoBox>
  ),
  crosby: (
    <LogoBox size={42} radius={10} bg="#1e293b">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
        <Polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <Line x1={12} y1={22.08} x2={12} y2={12} />
      </Svg>
    </LogoBox>
  ),
  traba: (
    <LogoBox size={42} radius={10} bg="#111827">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="#22c55e" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <Circle cx={9} cy={7} r={4} />
        <Path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </Svg>
    </LogoBox>
  ),
  permitflow: (
    <LogoBox size={42} radius={10} bg="#2563eb">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        <Rect x={9} y={3} width={6} height={4} rx={1} />
        <Path d="M9 14l2 2 4-4" />
      </Svg>
    </LogoBox>
  ),
  sardine: (
    <LogoBox size={42} radius={10} bg="#0284c7">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Circle cx={12} cy={12} r={10} />
        <Line x1={2} y1={12} x2={22} y2={12} />
        <Path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </Svg>
    </LogoBox>
  ),
  skylight: (
    <LogoBox size={42} radius={10} bg="#0369a1">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
        <Circle cx={12} cy={12} r={4} />
      </Svg>
    </LogoBox>
  ),
  corvee: (
    <LogoBox size={42} radius={10} bg="#ea580c">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <Polyline points="22 6 12 13 2 6" />
      </Svg>
    </LogoBox>
  ),
  workshop: (
    <LogoBox size={42} radius={10} bg="#047857">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Line x1={12} y1={1} x2={12} y2={23} />
        <Path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </Svg>
    </LogoBox>
  ),
  kolo: (
    <LogoBox size={42} radius={10} bg="#f97316">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        <Circle cx={12} cy={12} r={3} />
        <Path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15 1.65 1.65 0 003.13 14H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68 1.65 1.65 0 0010 3.13V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </Svg>
    </LogoBox>
  ),
  productai: (
    <LogoBox size={42} radius={10} bg="#e11d48">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        <Path d="M8 9h8M8 13h6" />
      </Svg>
    </LogoBox>
  ),
  openai: (
    <LogoBox size={42} radius={10} bg="#000000">
      <Svg viewBox="0 0 24 24" width={20} height={20} fill="white">
        <Path d="M22.28 9.82a6 6 0 00-.51-4.91 6.05 6.05 0 00-6.51-2.9A6.07 6.07 0 0011.27 4.9a6 6 0 00-4 2.9 6.05 6.05 0 00.74 7.1 5.98 5.98 0 00.51 4.91 6.05 6.05 0 006.51 2.9 6.07 6.07 0 004-2.9 6 6 0 004-2.9 6.05 6.05 0 00-.75-7.1z" />
      </Svg>
    </LogoBox>
  ),
};

// ─── Directory Detail Page Company Logos (48x48) ───
const SmartVerifyLogoDetail = () => (
  <LogoBox size={48} radius={12} bg="#0f172a">
    <Svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="#38bdf8" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <Path d="m9 11 2 2 4-4" />
    </Svg>
  </LogoBox>
);

const FutureFitLogo = () => (
  <LogoBox size={48} radius={12} bg="#eff6ff" borderColor="#d0e2ff">
    <Svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="#2563eb" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <Circle cx={12} cy={12} r={10} />
      <Polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="#2563eb" />
    </Svg>
  </LogoBox>
);

const AtaraxisLogo = () => (
  <LogoBox size={48} radius={12} bg="#ffffff" borderColor="#eaecf0">
    <Svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="#0f172a" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <Path d="m4.5 16.5-1.5 3c-.5.5-1 1-1 2s.5 1.5 1.5 1.5 1.5-.5 2-1l3-1.5" />
      <Path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10z" />
    </Svg>
  </LogoBox>
);

const SardineLogoDetail = () => (
  <LogoBox size={48} radius={12} bg="#e0f2fe" borderColor="#bae6fd">
    <Svg viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="#0284c7" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M2 12c4-8 16-8 20 0-4 8-16 8-20 0z" />
      <Circle cx={18} cy={12} r={1} fill="#0284c7" />
    </Svg>
  </LogoBox>
);

const BetterBasketLogo = () => (
  <LogoBox size={48} radius={12} bg="#ffeedb" borderColor="#ffd8b3">
    <Svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="#ea580c" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <Circle cx={8} cy={21} r={1} />
      <Circle cx={19} cy={21} r={1} />
      <Path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </Svg>
  </LogoBox>
);

const DomaLogoDetail = () => (
  <LogoBox size={48} radius={12} bg="#1e3a8a">
    <Svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <Path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </Svg>
  </LogoBox>
);

const AgaveLogo = () => (
  <LogoBox size={48} radius={12} bg="#f0fdf4" borderColor="#bbf7d0">
    <Svg viewBox="0 0 100 100" width={28} height={28} fill="none" stroke="#16a34a" strokeWidth={8} strokeLinecap="round">
      <Path d="M50 85 V20 M50 85 C30 70, 25 45, 30 30 M50 85 C70 70, 75 45, 70 30" />
    </Svg>
  </LogoBox>
);

const FayLogo = () => (
  <LogoBox size={48} radius={12} bg="#fce7f3" borderColor="#fbcfe8">
    <Svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="#db2777" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
      <Path d="M12 6V18M6 12H18" />
    </Svg>
  </LogoBox>
);

const HealthDataAtlasLogo = () => (
  <LogoBox size={48} radius={12} bg="#f0fdf4" borderColor="#bbf7d0">
    <Svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="#16a34a" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7" />
      <Path d="M16 16v1a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2v-1M12 5V21" />
    </Svg>
  </LogoBox>
);

const PronexusLogo = () => (
  <LogoBox size={48} radius={12} bg="#eff6ff" borderColor="#bfdbfe">
    <Svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="#2563eb" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <Circle cx={11} cy={11} r={8} />
      <Line x1={21} y1={21} x2={16.65} y2={16.65} />
    </Svg>
  </LogoBox>
);

const BoomLogo = () => (
  <LogoBox size={48} radius={12} bg="#fff0f2" borderColor="#ffd0db">
    <Svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="#f2135d" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <Polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <Polyline points="17 6 23 6 23 12" />
    </Svg>
  </LogoBox>
);

const JustAppraisedLogo = () => (
  <LogoBox size={48} radius={12} bg="#e0f7fa" borderColor="#b2ebf2">
    <Svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="#00838f" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <Path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <Line x1={9} y1={22} x2={9} y2={16} />
      <Line x1={15} y1={22} x2={15} y2={16} />
    </Svg>
  </LogoBox>
);

// ─── Main Dashboard Job Dataset ───
const TRENDING_JOBS: Job[] = [
  { id: "t1", title: "Principal Backend Engineer (Distributed Systems & Control Planes)", company: "SmartVerify.ai", logo: rowLogos.smartverify, workMode: "Remote only", location: "United States", extraLocations: "+1 more", salary: "$140K–$175K CAD", postedTime: "today" },
  { id: "t2", title: "Founding Software Engineer", company: "Lexi", logo: rowLogos.lexi, workMode: "In office", location: "Boston", extraLocations: "+1 more", salary: "$100K–$150K", equity: "0.1%–1.5%", postedTime: "today" },
  { id: "t3", title: "Frontend Engineer (Boston)", company: "General Medicine", logo: rowLogos.generalmedicine, workMode: "Boston", location: "Boston", salary: "$150K–$225K", postedTime: "today" },
  { id: "t4", title: "Associate, BizOps & Analytics", company: "Jerry.ai", logo: rowLogos.jerry, workMode: "Remote", location: "New York", salary: "$85K–$130K", postedTime: "today" },
  { id: "t5", title: "Senior Account Manager", company: "VidMob", logo: rowLogos.vidmob, workMode: "Remote", location: "New York", salary: "$120K–$130K", postedTime: "today" },
];

const ENGINEERING_JOBS: Job[] = [
  { id: "e1", title: "Full-Stack Engineer (Boston)", company: "General Medicine", logo: rowLogos.generalmedicine, workMode: "Boston", location: "Boston", salary: "$150K–$225K", postedTime: "today" },
  { id: "e2", title: "Staff Frontend Engineer", company: "Crosby", logo: rowLogos.crosby, workMode: "In office", location: "New York City", salary: "$220k–$300k", postedTime: "today" },
  { id: "e3", title: "Senior Software Engineer (AI Agents)", company: "Traba", logo: rowLogos.traba, workMode: "New York City", location: "San Francisco", salary: "$200k–$240k", equity: "0.08%–0.16%", postedTime: "today" },
  { id: "e4", title: "Forward Deployed Engineer", company: "PermitFlow", logo: rowLogos.permitflow, workMode: "New York City", location: "New York City", salary: "$120k–$240k", postedTime: "today" },
  { id: "e5", title: "Senior Software Engineer", company: "Sardine", logo: rowLogos.sardine, workMode: "Remote", location: "United States", salary: "$170k–$170k", postedTime: "today" },
];

const PRODUCT_JOBS: Job[] = [
  { id: "p1", title: "Associate, Business Operations - Product Management", company: "Jerry.ai", logo: rowLogos.jerry, workMode: "Remote", location: "Toronto", salary: "$110k–$140k", postedTime: "today" },
  { id: "p2", title: "Senior Product Manager (AI Agents)", company: "Traba", logo: rowLogos.traba, workMode: "New York City", location: "San Francisco", salary: "$180k–$210k", postedTime: "today" },
  { id: "p3", title: "Product Manager", company: "Skylight", logo: rowLogos.skylight, workMode: "Remote", location: "Remote", salary: "$200k–$240k", postedTime: "today" },
  { id: "p4", title: "Product Manager", company: "Corvee", logo: rowLogos.corvee, workMode: "San Francisco", location: "San Francisco", salary: "$200k–$200k", postedTime: "1 day ago" },
  { id: "p5", title: "Founding Head of Product", company: "Workshop Ventures", logo: rowLogos.workshop, workMode: "Remote only", location: "United States", salary: "$175k–$200k", postedTime: "3 days ago" },
];

const DESIGN_JOBS: Job[] = [
  { id: "d1", title: "Founding Designer — AI-Native Consumer Experience", company: "Product.ai", logo: rowLogos.productai, workMode: "In office", location: "Los Angeles", salary: "$225k–$300k", equity: "1.0%–5.0%", postedTime: "1 week ago" },
  { id: "d2", title: "Founding Designer", company: "kolo", logo: rowLogos.kolo, workMode: "Remote only", location: "Canada", extraLocations: "+3 more", salary: "$150k–$200k", equity: "0.5%–2.5%", postedTime: "2 weeks ago" },
];

// ─── Company-Grouped Detailed Dataset for Directory Page ───
const COMPANY_JOBS: CompanyHiring[] = [
  {
    id: "c1",
    name: "FutureFit AI",
    logo: <FutureFitLogo />,
    tagline: "AI-powered GPS for your Career",
    size: "11-50 Employees",
    badges: ["Responds within two weeks", "B2B", "Early Stage", "+1"],
    jobs: [
      { id: "cj1", title: "Software Engineer", type: "Full-time", salary: "$150k - $185k", location: "Remote - New York City", postedTime: "6 days ago", category: "engineering" },
      { id: "cj2", title: "Product Manager", type: "Full-time", salary: "$130k - $160k", location: "Remote - New York", postedTime: "3 days ago", category: "product" },
    ],
  },
  {
    id: "c2",
    name: "Ataraxis AI",
    logo: <AtaraxisLogo />,
    tagline: "Transforming cancer care with AI precision medicine",
    size: "11-50 Employees",
    badges: ["Top 10% of responders", "Responds within a week", "B2C", "+1"],
    jobs: [
      { id: "cj3", title: "Software Engineer", type: "Full-time", salary: "$110k - $180k", location: "New York", postedTime: "3 days ago", category: "engineering" },
    ],
  },
  {
    id: "c3",
    name: "Sardine",
    logo: <SardineLogoDetail />,
    tagline: "On a mission to make payments instant, global, and risk-free",
    size: "51-200 Employees",
    badges: ["Security Stage", "Top Investors", "+2"],
    jobs: [
      { id: "cj4", title: "Senior Software Engineer", type: "Full-time", salary: "$170k - $170k", location: "Remote - United States", postedTime: "today", category: "engineering" },
      { id: "cj5", title: "Staff Software Engineer - Compliance", type: "Full-time", salary: "$190k - $275k", location: "Remote - United States", postedTime: "1 month ago", category: "engineering" },
      { id: "cj6", title: "Engineering Manager - Banking", type: "Full-time", salary: "$240k - $270k", location: "Remote - United States", postedTime: "1 month ago", category: "engineering" },
    ],
  },
  {
    id: "c4",
    name: "BetterBasket",
    logo: <BetterBasketLogo />,
    tagline: "AI agents for grocery",
    size: "1-10 Employees",
    badges: ["Top 5% of responders", "Responds within a few days"],
    jobs: [
      { id: "cj7", title: "Software Engineer", type: "Full-time", salary: "$120k - $160k", equity: "0.5% - 2.0%", location: "In office - San Francisco", postedTime: "3 weeks ago", category: "engineering" },
      { id: "cj7_sales", title: "Account Executive", type: "Full-time", salary: "$80k - $110k", location: "In office - San Francisco", postedTime: "2 weeks ago", category: "sales" },
    ],
  },
  {
    id: "c5",
    name: "Doma",
    logo: <DomaLogoDetail />,
    tagline: "Machine intelligence making residential real estate simple and efficient",
    size: "1001-5000 Employees",
    badges: ["Responds within two weeks", "B2B", "Public Stage", "+1"],
    jobs: [
      { id: "cj8", title: "Senior Software Engineer", type: "Full-time", salary: "$110k - $200k", location: "San Francisco", postedTime: "4 days ago", category: "engineering" },
      { id: "cj9", title: "Senior Product Manager", type: "Full-time", salary: "$150k - $190k", location: "San Francisco", postedTime: "5 days ago", category: "product" },
    ],
  },
  {
    id: "c6",
    name: "Agave API",
    logo: <AgaveLogo />,
    tagline: "Field and finance, finally in sync",
    size: "11-50 Employees",
    badges: ["Top 5% of responders", "Responds within a few days", "Early Stage", "+2"],
    jobs: [
      { id: "cj10", title: "Software Engineer", type: "Full-time", salary: "$130k - $210k", equity: "0.05% - 0.2%", location: "In office - San Francisco", experience: "1 year of exp", postedTime: "3 weeks ago", category: "engineering" },
    ],
  },
  {
    id: "c7",
    name: "Fay",
    logo: <FayLogo />,
    tagline: "The all-in-one vertical AI platform for preventative care",
    size: "51-200 Employees",
    badges: ["B2C", "Growth Stage", "Valuation $500M+"],
    jobs: [
      { id: "cj11", title: "Software Engineer", type: "Full-time", salary: "$165k - $250k", location: "Remote - New York City", postedTime: "2 weeks ago", category: "engineering" },
    ],
  },
  {
    id: "c8",
    name: "Health Data Atlas",
    logo: <HealthDataAtlasLogo />,
    tagline: "We provide market intelligence to the healthcare industry",
    size: "1-10 Employees",
    badges: ["Top 5% of responders", "Responds within a few days", "B2B", "+1"],
    jobs: [
      { id: "cj12", title: "Software Engineer", type: "Full-time", salary: "$100k - $150k", equity: "0.1% - 1.0%", location: "In office - Atlanta", experience: "2 years of exp", postedTime: "2 weeks ago", category: "engineering" },
    ],
  },
  {
    id: "c9",
    name: "Pronexus",
    logo: <PronexusLogo />,
    tagline: "Autonomous AI Agents for Expert Sourcing",
    size: "11-50 Employees",
    badges: ["B2B", "Early Stage"],
    jobs: [
      { id: "cj13", title: "Software Engineer", type: "Full-time", salary: "$155k - $215k", location: "San Francisco", postedTime: "today", category: "engineering" },
      { id: "cj14", title: "Senior Software Engineer", type: "Full-time", salary: "$160k - $200k", equity: "0.25% - 0.5%", location: "In office - New York City", experience: "3 years of exp", postedTime: "3 weeks ago", category: "engineering" },
      { id: "cj15", title: "Software Engineer", type: "Full-time", salary: "$180k - $220k", location: "Remote only - United States", experience: "3 years of exp", postedTime: "4 weeks ago", category: "engineering" },
    ],
  },
  {
    id: "c10",
    name: "Boom",
    logo: <BoomLogo />,
    tagline: "Modern rental financial services for property managers and renters",
    size: "11-50 Employees",
    badges: ["B2C", "Early Stage", "Growing fast"],
    jobs: [
      { id: "cj16", title: "Senior Software Engineer", type: "Full-time", salary: "$130k - $200k", equity: "0.01% - 0.15%", location: "Austin", postedTime: "5 days ago", category: "engineering" },
      { id: "cj17", title: "QA Engineer", type: "Full-time", salary: "$70k - $95k", equity: "0.02% - 0.09%", location: "Austin", postedTime: "3 weeks ago", category: "engineering" },
    ],
  },
  {
    id: "c11",
    name: "Just Appraised",
    logo: <JustAppraisedLogo />,
    tagline: "Machine learning for local government property tax assessor offices",
    size: "11-50 Employees",
    badges: ["B2B", "Early Stage", "Actively hiring"],
    jobs: [
      { id: "cj18", title: "Software Engineer", type: "Full-time", salary: "$120k - $160k", location: "Remote - United States", postedTime: "today", category: "engineering" },
    ],
  },
];

// ─── Initials avatar ───
const InitialAvatar = ({
  initials,
  bg = C.pinkSoft,
  text = C.pink,
}: {
  initials: string;
  bg?: string;
  text?: string;
}) => (
  <View
    style={{
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: bg,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: C.pinkSoft,
    }}
  >
    <Text style={{ fontWeight: "800", fontSize: 12.5, color: text }}>{initials}</Text>
  </View>
);

type CompanyDetail = {
  tagline: string;
  size: string;
  badges: string[];
  about: string;
  fundingTotal: string;
  fundingRounds: number;
  latestRoundAmount: string;
  latestRoundName: string;
  latestRoundDate: string;
  hiringContact: { name: string; role: string; initials: string };
  founders: { name: string; role: string; location: string; initials: string }[];
};

const COMPANY_DETAILS: Record<string, CompanyDetail> = {
  "FutureFit AI": {
    tagline: "AI-powered GPS for career transitions",
    size: "11-50 Employees",
    badges: ["California", "$10.1M", "Internet", "AI, SaaS", "EdTech", "Growing fast", "Top Investors", "B2B"],
    about: "FutureFit AI is building the AI-powered GPS for career transitions. We partner with Fortune 500 companies, governments, and workforce boards to guide individuals through career navigation, retraining, and job placement.",
    fundingTotal: "$10.1M", fundingRounds: 2, latestRoundAmount: "$5,600,000", latestRoundName: "Strategic Round", latestRoundDate: "Apr 2026",
    hiringContact: { name: "Chloe Dupont", role: "Talent Acquisition", initials: "CD" },
    founders: [
      { name: "Hamoon Ekhtiari", role: "Founder & CEO", location: "New York City", initials: "HE" },
      { name: "Terralynn Forsyth", role: "Co-Founder", location: "New York City", initials: "TF" },
      { name: "Zeeshan Shahid", role: "Co-Founder", location: "New York City", initials: "ZS" },
    ],
  },
  "Ataraxis AI": {
    tagline: "AI-powered diagnostic tools for clinical oncology",
    size: "11-50 Employees",
    badges: ["California", "$24.4M", "Biotech", "AI, Healthcare", "SaaS", "Top Responders", "B2C"],
    about: "Ataraxis AI leverages computational pathology and advanced deep learning models (such as Kestrel) to predict immunotherapy response and treatment outcomes in clinical oncology, helping oncologists select optimal therapies.",
    fundingTotal: "$24.4M", fundingRounds: 2, latestRoundAmount: "$20,400,000", latestRoundName: "Series A", latestRoundDate: "Mar 2025",
    hiringContact: { name: "Libby Odegaard", role: "HR Employee", initials: "LO" },
    founders: [
      { name: "Jan Witowski", role: "Founder & CEO", location: "San Francisco", initials: "JW" },
      { name: "Krzysztof Geras", role: "Co-Founder & CTO", location: "New York", initials: "KG" },
    ],
  },
  "Sardine": {
    tagline: "Real-time fraud prevention and compliance infrastructure",
    size: "51-200 Employees",
    badges: ["California", "$75.2M", "Fintech", "Security", "Fraud Detection", "Top Investors", "B2B"],
    about: "Sardine builds fraud prevention and compliance infrastructure for fintechs and Web3 companies. We provide real-time risk scoring for account openings, funding events, and payment transactions.",
    fundingTotal: "$75.2M", fundingRounds: 3, latestRoundAmount: "$51,000,000", latestRoundName: "Series B", latestRoundDate: "Sep 2022",
    hiringContact: { name: "Sarah Kim", role: "Head of Recruiting", initials: "SK" },
    founders: [
      { name: "Soups Ranjan", role: "CEO & Founder", location: "San Francisco", initials: "SR" },
      { name: "Zahid Sheikh", role: "CTO & Founder", location: "San Francisco", initials: "ZS" },
    ],
  },
  "BetterBasket": {
    tagline: "AI-powered grocery pricing and promotion optimization",
    size: "1-10 Employees",
    badges: ["California", "$500k", "Retail Tech", "AI Agents", "SaaS", "Seed Stage", "B2B"],
    about: "BetterBasket builds artificial intelligence agents that enable grocery stores and supermarkets to dynamically optimize pricing, forecast demand, and reduce food waste in real-time.",
    fundingTotal: "$500,000", fundingRounds: 1, latestRoundAmount: "$500,000", latestRoundName: "Pre-Seed Round", latestRoundDate: "Jan 2024",
    hiringContact: { name: "Marcus Watson", role: "Co-Founder", initials: "MW" },
    founders: [
      { name: "Leon Zhang", role: "Co-Founder & CEO", location: "San Francisco", initials: "LZ" },
      { name: "Vagelis Viskadouros", role: "Co-Founder & CTO", location: "San Francisco", initials: "VV" },
    ],
  },
  "Doma": {
    tagline: "Machine intelligence streamlining title and escrow real estate closings",
    size: "1001-5000 Employees",
    badges: ["California", "Real Estate", "AI, SaaS", "Public Stage", "Growing fast", "Top Investors"],
    about: "Doma uses machine learning to streamline the residential real estate closing process, automating title insurance underwriting, escrow services, and closing documentation to reduce costs and delays.",
    fundingTotal: "$230M", fundingRounds: 5, latestRoundAmount: "$150,000,000", latestRoundName: "Debt Financing", latestRoundDate: "Jan 2021",
    hiringContact: { name: "Robert Vance", role: "Director of Talent", initials: "RV" },
    founders: [{ name: "Max Simkoff", role: "Founder & CEO", location: "San Francisco", initials: "MS" }],
  },
  "Agave API": {
    tagline: "Unified API integrations for construction technology",
    size: "11-50 Employees",
    badges: ["California", "$3.5M", "Construction Tech", "API Platform", "SaaS", "Early Stage", "B2B"],
    about: "Agave API provides unified API integrations for construction software. We connect project management, scheduling, and accounting tools in the cloud to keep construction teams aligned.",
    fundingTotal: "$3.5M", fundingRounds: 2, latestRoundAmount: "$3,000,000", latestRoundName: "Seed Round", latestRoundDate: "Nov 2022",
    hiringContact: { name: "Linus Chen", role: "Co-Founder", initials: "LC" },
    founders: [
      { name: "Tom Reno", role: "Co-Founder", location: "San Francisco", initials: "TR" },
      { name: "John Zucchi", role: "Co-Founder", location: "San Francisco", initials: "JZ" },
      { name: "Pooria Azimi", role: "Co-Founder", location: "San Francisco", initials: "PA" },
      { name: "Samantha Zhang", role: "Co-Founder", location: "San Francisco", initials: "SZ" },
    ],
  },
  "Fay": {
    tagline: "Insurance-covered dietetics and preventative care platform",
    size: "51-200 Employees",
    badges: ["California", "$75M", "Digital Health", "AI, Dietetics", "Growth Stage", "B2C"],
    about: "Fay connects patients with registered dietitians covered by health insurance. Our vertical AI platform guides patients through clinical nutrition therapy to manage diabetes, PCOS, and gut health.",
    fundingTotal: "$75M", fundingRounds: 3, latestRoundAmount: "$50,000,000", latestRoundName: "Series B", latestRoundDate: "Feb 2025",
    hiringContact: { name: "Emily Watson", role: "Lead Recruiter", initials: "EW" },
    founders: [
      { name: "Sammy Faycurry", role: "Founder & CEO", location: "New York City", initials: "SF" },
      { name: "Mark Stefanski", role: "Co-Founder", location: "New York City", initials: "MS" },
    ],
  },
  "Health Data Atlas": {
    tagline: "Market intelligence data platform for the healthcare industry",
    size: "1-10 Employees",
    badges: ["California", "Bootstrapped", "Healthcare Tech", "Data Intelligence", "B2B", "Seed Stage"],
    about: "Health Data Atlas aggregates and analyzes vast healthcare datasets to provide insights and market intelligence for healthcare providers, insurers, and medical device manufacturers.",
    fundingTotal: "Bootstrapped", fundingRounds: 0, latestRoundAmount: "N/A", latestRoundName: "N/A", latestRoundDate: "N/A",
    hiringContact: { name: "Lina Vance", role: "Lead Recruiter", initials: "LV" },
    founders: [{ name: "Michael Stratton", role: "Founder & CEO", location: "Atlanta", initials: "MS" }],
  },
  "Pronexus": {
    tagline: "Autonomous AI agents for expert sourcing and corporate research",
    size: "11-50 Employees",
    badges: ["California", "Venture Backed", "AI Agents", "HR Tech", "SaaS", "Early Stage", "B2B"],
    about: "Pronexus builds autonomous AI agents that identify, screen, and schedule top industry experts for consulting engagements and corporate research studies, saving hours of manual sourcing.",
    fundingTotal: "Venture Backed", fundingRounds: 1, latestRoundAmount: "Undisclosed", latestRoundName: "Seed Round", latestRoundDate: "Jan 2025",
    hiringContact: { name: "Jason Chen", role: "Technical Recruiter", initials: "JC" },
    founders: [
      { name: "Tom Myers", role: "Founder & CEO", location: "New York City", initials: "TM" },
      { name: "Erica Dippold", role: "Co-Founder & CTO", location: "New York City", initials: "ED" },
    ],
  },
  "Boom": {
    tagline: "Rent credit reporting and financial services for renters",
    size: "11-50 Employees",
    badges: ["California", "$5.6M", "PropTech", "Fintech", "Rent Reporting", "Early Stage", "B2C"],
    about: "Boom builds rental financial services, allowing renters to build credit by reporting rent payments to major credit bureaus. We help property managers improve tenant retention and collection rates.",
    fundingTotal: "$5.6M", fundingRounds: 2, latestRoundAmount: "$4,500,000", latestRoundName: "Seed Round", latestRoundDate: "Jun 2023",
    hiringContact: { name: "Marcus Stone", role: "Recruiter", initials: "MS" },
    founders: [
      { name: "Rob Whiting", role: "Founder & CEO", location: "Austin", initials: "RW" },
      { name: "Kirill Moizik", role: "Co-Founder", location: "Austin", initials: "KM" },
    ],
  },
  "Just Appraised": {
    tagline: "Machine learning for local government property tax assessor offices",
    size: "11-50 Employees",
    badges: ["California", "$10M", "GovTech", "Machine Learning", "SaaS", "Early Stage", "B2B"],
    about: "Just Appraised uses machine learning algorithms to automate real estate transfer processing and data collection for local government property tax assessor offices, optimizing revenue cycles.",
    fundingTotal: "$10M", fundingRounds: 2, latestRoundAmount: "$7,000,000", latestRoundName: "Series A", latestRoundDate: "Jul 2024",
    hiringContact: { name: "David Evans", role: "Co-Founder", initials: "DE" },
    founders: [{ name: "David Evans", role: "Co-Founder & CEO", location: "San Francisco", initials: "DE" }],
  },
  "SmartVerify.ai": {
    tagline: "AI security egress control plane for enterprise GenAI data",
    size: "11-50 Employees",
    badges: ["California", "Accelerator Backed", "AI, FinTech", "B2B", "Early Stage"],
    about: "SmartVerify.ai builds an egress control plane and autonomous guardrails to secure enterprise data in the Generative AI era. The company is actively recruiting design partners.",
    fundingTotal: "Accelerator Backed", fundingRounds: 0, latestRoundAmount: "N/A", latestRoundName: "WTIA Founder Cohort", latestRoundDate: "Jun 2026",
    hiringContact: { name: "Sarah Kim", role: "Talent Partner", initials: "SK" },
    founders: [{ name: "Kajal Deepak", role: "Founder & CEO", location: "Seattle", initials: "KD" }],
  },
  "Lexi": {
    tagline: "AI associates for corporate law workflows",
    size: "1-10 Employees",
    badges: ["Boston", "$500k", "AI, LegalTech", "B2B", "Seed Stage"],
    about: "Lexi builds AI legal associates that integrate into law firm workflows to automate drafting, review, and corporate document management.",
    fundingTotal: "$500k", fundingRounds: 1, latestRoundAmount: "$500,000", latestRoundName: "YC Seed Round", latestRoundDate: "Sep 2025",
    hiringContact: { name: "Emily Watson", role: "Talent Partner", initials: "EW" },
    founders: [
      { name: "Harshit Garg", role: "Founder & CEO", location: "San Francisco", initials: "HG" },
      { name: "Kiran Mohan", role: "Co-Founder", location: "San Francisco", initials: "KM" },
    ],
  },
  "General Medicine": {
    tagline: "Online direct consumer marketplace for medical services",
    size: "11-50 Employees",
    badges: ["Boston", "$32M", "Healthcare", "SaaS", "Growth Stage", "B2B"],
    about: "General Medicine operates an online marketplace for medical services, offering a hybrid model that connects users to telehealth consultations, specialist bookings, lab tests, and imaging.",
    fundingTotal: "$32M", fundingRounds: 2, latestRoundAmount: "$32,000,000", latestRoundName: "Series A", latestRoundDate: "Mar 2024",
    hiringContact: { name: "Chloe Dupont", role: "Talent Acquisition", initials: "CD" },
    founders: [
      { name: "TJ Parker", role: "Founder & CEO", location: "Boston", initials: "TP" },
      { name: "Elliot Cohen", role: "Co-Founder", location: "Boston", initials: "EC" },
    ],
  },
  "Jerry.ai": {
    tagline: "The all-car super app for insurance and loans",
    size: "51-200 Employees",
    badges: ["California", "$135M", "Fintech", "Consumer App", "Scale Stage"],
    about: "Jerry.ai is an all-car super app that helps drivers manage insurance, loans, maintenance, and diagnostics with ease. We use AI to compare rates and save users hundreds annually.",
    fundingTotal: "$135M", fundingRounds: 4, latestRoundAmount: "$75,000,000", latestRoundName: "Series C", latestRoundDate: "Sep 2023",
    hiringContact: { name: "Marcus Chen", role: "Talent Lead", initials: "MC" },
    founders: [
      { name: "Art Agrawal", role: "CEO & Founder", location: "San Francisco", initials: "AA" },
      { name: "Lina Zhang", role: "Co-Founder", location: "San Francisco", initials: "LZ" },
    ],
  },
  "VidMob": {
    tagline: "Creative data and performance analytics for video ads",
    size: "201-500 Employees",
    badges: ["New York", "$200M", "AdTech", "AI Analytics", "Scale Stage", "B2B"],
    about: "VidMob is a creative data and intelligence platform that helps brands analyze and optimize the performance of their advertising creative.",
    fundingTotal: "$200M", fundingRounds: 6, latestRoundAmount: "$110,000,000", latestRoundName: "Series D", latestRoundDate: "Aug 2022",
    hiringContact: { name: "Sarah Kim", role: "Recruiter", initials: "SK" },
    founders: [
      { name: "Alex Collmer", role: "CEO & Founder", location: "New York", initials: "AC" },
      { name: "Craig Coblenz", role: "Co-Founder", location: "New York", initials: "CC" },
      { name: "Jason Donnell", role: "Co-Founder", location: "New York", initials: "JD" },
    ],
  },
  "Crosby": {
    tagline: "Hybrid AI law firm for contract review and negotiation",
    size: "11-50 Employees",
    badges: ["New York", "$85.8M", "LegalTech", "AI Legal", "SaaS", "Early Stage"],
    about: "Crosby is a hybrid AI law firm that combines proprietary AI agents with in-house lawyers to provide contract review and negotiation services.",
    fundingTotal: "$85.8M", fundingRounds: 3, latestRoundAmount: "$60,000,000", latestRoundName: "Series B", latestRoundDate: "Mar 2026",
    hiringContact: { name: "Jason Chen", role: "HR Partner", initials: "JC" },
    founders: [
      { name: "Ryan Daniels", role: "Co-Founder & CEO", location: "New York", initials: "RD" },
      { name: "John Sarihan", role: "Co-Founder & CTO", location: "New York", initials: "JS" },
    ],
  },
  "Traba": {
    tagline: "Marketplace connecting light industrial businesses with workers",
    size: "51-200 Employees",
    badges: ["New York", "$43.6M", "Marketplace", "Staffing", "Logistics", "Top Investors"],
    about: "Traba connects warehouses, distribution centers, and event venues with vetted, reliable, and available workers, automating schedules and payroll.",
    fundingTotal: "$43.6M", fundingRounds: 3, latestRoundAmount: "$22,000,000", latestRoundName: "Series A2", latestRoundDate: "Oct 2023",
    hiringContact: { name: "Sarah Robinson", role: "HR Manager", initials: "SR" },
    founders: [
      { name: "Mike Shebat", role: "Co-Founder & CEO", location: "New York", initials: "MS" },
      { name: "Akshay Buddiga", role: "Co-Founder", location: "New York", initials: "AB" },
      { name: "Gonzalo De Mujica", role: "Co-Founder", location: "New York", initials: "GM" },
      { name: "Kyle Beery", role: "Co-Founder", location: "New York", initials: "KB" },
    ],
  },
  "PermitFlow": {
    tagline: "Automating commercial construction permitting for builders",
    size: "11-50 Employees",
    badges: ["New York", "$91M", "PropTech", "SaaS", "Early Stage", "B2B"],
    about: "PermitFlow builds software to automate and streamline construction permitting, reducing processing times for general contractors, developers, and architects.",
    fundingTotal: "$91M", fundingRounds: 3, latestRoundAmount: "$54,000,000", latestRoundName: "Series B", latestRoundDate: "Dec 2025",
    hiringContact: { name: "Jason Chen", role: "Technical Recruiter", initials: "JC" },
    founders: [
      { name: "Francis Thumpasery", role: "Founder & CEO", location: "New York", initials: "FT" },
      { name: "Samuel Lam", role: "Co-Founder & CTO", location: "New York", initials: "SL" },
    ],
  },
  "Skylight": {
    tagline: "Digital platform for managing home remodeling projects",
    size: "11-50 Employees",
    badges: ["Remote", "$18M", "Construction Tech", "SaaS", "B2B", "Early Stage"],
    about: "Skylight operated as a digital platform focused on streamlining home remodeling projects, offering services ranging from pricing and design to construction management, prior to team acquisition.",
    fundingTotal: "$18M", fundingRounds: 2, latestRoundAmount: "$18,000,000", latestRoundName: "Venture Round", latestRoundDate: "Sep 2020",
    hiringContact: { name: "Lina Vance", role: "Talent Partner", initials: "LV" },
    founders: [
      { name: "Jasper Malcolmson", role: "Co-Founder", location: "San Francisco", initials: "JM" },
      { name: "Fiona Lake Waslander", role: "Co-Founder", location: "San Francisco", initials: "FL" },
      { name: "Josh Levitan", role: "Co-Founder", location: "San Francisco", initials: "JL" },
    ],
  },
  "Corvee": {
    tagline: "Tax planning and client accounting software for CPA firms",
    size: "51-200 Employees",
    badges: ["San Francisco", "$10M", "FinTech", "LegalTech", "SaaS", "B2B"],
    about: "Corvee helps CPAs and tax professionals automate tax planning calculations and create customized tax planning strategies for their clients.",
    fundingTotal: "$10M", fundingRounds: 1, latestRoundAmount: "$10,000,000", latestRoundName: "Strategic Round", latestRoundDate: "Aug 2023",
    hiringContact: { name: "Samir Malik", role: "Talent Coordinator", initials: "SM" },
    founders: [{ name: "Andrew Argue", role: "CEO & Co-Founder", location: "San Francisco", initials: "AA" }],
  },
  "Workshop Ventures": {
    tagline: "Venture studio building climate and education startups",
    size: "11-50 Employees",
    badges: ["San Francisco", "Venture Studio", "Enterprise SaaS", "Studio", "B2B"],
    about: "Workshop Ventures is a venture studio and investment firm that builds and invests in early-stage companies, primarily in the climate and education sectors.",
    fundingTotal: "Venture Studio", fundingRounds: 1, latestRoundAmount: "N/A", latestRoundName: "Fund I", latestRoundDate: "May 2021",
    hiringContact: { name: "Chloe Dupont", role: "Talent Acquisition", initials: "CD" },
    founders: [
      { name: "Eleanor Laurans", role: "Co-Founder", location: "San Francisco", initials: "EL" },
      { name: "Chad Laurans", role: "Co-Founder", location: "San Francisco", initials: "CL" },
    ],
  },
  "Product.ai": {
    tagline: "A truth layer verifying commerce product claims and pricing",
    size: "11-50 Employees",
    badges: ["Los Angeles", "Bootstrapped", "AI Agents", "E-commerce", "SaaS", "Seed Stage"],
    about: "Product.ai uses a data-driven methodology to verify product claims, pricing, and recommendations, helping consumers avoid deceptive marketing and bad purchases.",
    fundingTotal: "Bootstrapped", fundingRounds: 0, latestRoundAmount: "N/A", latestRoundName: "N/A", latestRoundDate: "N/A",
    hiringContact: { name: "Alex Mercer", role: "Lead Recruiter", initials: "AM" },
    founders: [{ name: "Michael Quoc", role: "Co-Founder & CEO", location: "Los Angeles", initials: "MQ" }],
  },
  "kolo": {
    tagline: "Social-first digital platform for home construction and design",
    size: "11-50 Employees",
    badges: ["Singapore", "$4.5M", "Productivity", "SaaS", "B2B", "Early Stage"],
    about: "Kolo is a social-first digital platform based in India and Singapore that helps homeowners with home construction, interior design, and renovation.",
    fundingTotal: "$4.5M", fundingRounds: 2, latestRoundAmount: "$4,000,000", latestRoundName: "Seed Round", latestRoundDate: "May 2022",
    hiringContact: { name: "Tina Jenkins", role: "Talent Partner", initials: "TJ" },
    founders: [
      { name: "Jery Althaf", role: "Co-Founder", location: "Singapore", initials: "JA" },
      { name: "Pranav Garg", role: "Co-Founder", location: "Singapore", initials: "PG" },
      { name: "Aayush Sharda", role: "Co-Founder", location: "Singapore", initials: "AS" },
      { name: "Vivek Mittal", role: "Co-Founder", location: "Singapore", initials: "VM" },
    ],
  },
  "OpenAI": {
    tagline: "Building safe and beneficial artificial general intelligence",
    size: "1,000-5,000 Employees",
    badges: ["San Francisco", "AI Research", "Top Investors", "AGI"],
    about: "OpenAI is an AI research and deployment company. Our mission is to ensure that artificial general intelligence benefits all of humanity.",
    fundingTotal: "$13B", fundingRounds: 8, latestRoundAmount: "$6.6B", latestRoundName: "Series G", latestRoundDate: "Oct 2024",
    hiringContact: { name: "Sarah Robinson", role: "Technical Recruiter", initials: "SR" },
    founders: [
      { name: "Sam Altman", role: "CEO & Co-Founder", location: "San Francisco", initials: "SA" },
      { name: "Greg Brockman", role: "President & Co-Founder", location: "San Francisco", initials: "GB" },
    ],
  },
};

const getCompanyDetails = (companyName: string): CompanyDetail => {
  const name = companyName.replace(/\.ai$/i, "").replace(/\.com$/i, "").trim().toLowerCase();
  for (const key of Object.keys(COMPANY_DETAILS)) {
    const cleanKey = key.replace(/\.ai$/i, "").replace(/\.com$/i, "").trim().toLowerCase();
    if (cleanKey === name) return COMPANY_DETAILS[key];
  }
  return {
    tagline: "A leading tech company building the future through our digital ecosystem!",
    size: "51-200 Employees",
    badges: ["California", "$150M", "Internet", "AI, SaaS", "Manufacturing", "Machine Learning", "Artificial Intelligence", "Engineering Focus", "Virtualization", "3D Printing", "Software Engineering", "Rapid Prototyping", "B2B", "Scale Stage", "Top Investors", "4.8 Highly rated", "Growing fast", "4.1 Work / Life Balance", "4.2 Strong Leadership"],
    about: "We are building the future through our digital ecosystem! Our platform guides teams through software engineering, business automation, and data pipelines to optimize growth and reliable delivery.",
    fundingTotal: "$193M", fundingRounds: 5, latestRoundAmount: "$100,000,000", latestRoundName: "Series E", latestRoundDate: "May 2022",
    hiringContact: { name: "Libby Odegaard", role: "Employee", initials: "LO" },
    founders: [
      { name: "David Evans", role: "Founder", location: "San Francisco", initials: "DE" },
      { name: "Nathan Evans", role: "Founder", location: "San Francisco", initials: "NE" },
    ],
  };
};

const getCompanyLogo = (companyName: string, defaultLogo?: React.ReactNode): React.ReactNode => {
  const name = companyName.toLowerCase();
  if (name.includes("smartverify")) return <SmartVerifyLogoDetail />;
  if (name.includes("openai")) return rowLogos.openai;
  if (name.includes("anthropic")) return <AnthropicLogo />;
  if (name.includes("cursor")) return <CursorLogo />;
  if (name.includes("mistral")) return <MistralLogo />;
  if (name.includes("futurefit")) return <FutureFitLogo />;
  if (name.includes("ataraxis")) return <AtaraxisLogo />;
  if (name.includes("sardine")) return <SardineLogoDetail />;
  if (name.includes("betterbasket")) return <BetterBasketLogo />;
  if (name.includes("doma")) return <DomaLogoDetail />;
  if (name.includes("agave")) return <AgaveLogo />;
  if (name.includes("fay")) return <FayLogo />;
  if (name.includes("health data atlas")) return <HealthDataAtlasLogo />;
  if (name.includes("pronexus")) return <PronexusLogo />;
  if (name.includes("boom")) return <BoomLogo />;
  if (name.includes("just appraised")) return <JustAppraisedLogo />;
  if (name.includes("fictiv")) {
    return (
      <LogoBox size={48} radius={12} bg="#00b090">
        <Text style={{ fontSize: 12, fontWeight: "900", color: "#fff" }}>fictiv</Text>
      </LogoBox>
    );
  }
  return (
    defaultLogo || (() => {
      // Generate a visually distinct icon based on company name hash
      const hash = companyName.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
      const iconIndex = hash % 8;
      const colors = ["#6366f1", "#0891b2", "#7c3aed", "#0d9488", "#dc2626", "#2563eb", "#c026d3", "#ea580c"];
      const bgColor = colors[iconIndex];
      const icons: React.ReactNode[] = [
        // Atom / AI
        <Svg key="i0" viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round"><Circle cx={12} cy={12} r={3} /><Path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10" /><Path d="M22 12c0-5.5-4.5-10-10-10" /></Svg>,
        // Rocket
        <Svg key="i1" viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><Path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" /><Path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" /><Path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><Path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></Svg>,
        // Chip / Processor
        <Svg key="i2" viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><Rect x={4} y={4} width={16} height={16} rx={2} /><Rect x={9} y={9} width={6} height={6} /><Path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" /></Svg>,
        // Target / Focus
        <Svg key="i3" viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round"><Circle cx={12} cy={12} r={10} /><Circle cx={12} cy={12} r={6} /><Circle cx={12} cy={12} r={2} /></Svg>,
        // Graph / Analytics
        <Svg key="i4" viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><Path d="M3 3v18h18" /><Path d="M18 17V9M13 17V5M8 17v-3" /></Svg>,
        // Shield / Security
        <Svg key="i5" viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></Svg>,
        // Layers / Stack
        <Svg key="i6" viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><Polygon points="12 2 2 7 12 12 22 7 12 2" /><Polyline points="2 17 12 22 22 17" /><Polyline points="2 12 12 17 22 12" /></Svg>,
        // Zap / Energy
        <Svg key="i7" viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></Svg>,
      ];
      return (
        <LogoBox size={48} radius={12} bg={bgColor}>
          {icons[iconIndex]}
        </LogoBox>
      );
    })()
  );
};

// ─── Job lookup / matching helpers ───
type ResolvedJob = {
  id: string;
  title: string;
  company: string;
  logo: React.ReactNode;
  salary: string;
  location: string;
  postedTime: string;
  type: string;
  equity?: string;
  experience?: string;
  category: "engineering" | "product" | "design" | "sales" | "marketing" | "other";
  slug?: string;
  sourceUrl?: string;
};

const findJobById = (jobId: string, customJobs?: any[]): ResolvedJob | null => {
  if (customJobs) {
    const found = customJobs.find(
      (j) => j.id === jobId || j.slug === jobId || getJobSlug(j.title || "", j.startup?.name || "", j.id) === jobId
    );
    if (found) {
      let category: ResolvedJob["category"] = "other";
      const rf = (found.roleFamily || "").toLowerCase();
      const title = found.title.toLowerCase();
      if (rf.includes("engineer") || rf.includes("tech") || rf.includes("dev") || title.includes("engineer") || title.includes("developer")) category = "engineering";
      else if (rf.includes("product") || rf.includes("pm") || title.includes("product")) category = "product";
      else if (rf.includes("design") || rf.includes("ux") || rf.includes("creative") || title.includes("designer")) category = "design";

      const salaryMin = found.salaryMinUsd;
      const salaryMax = found.salaryMaxUsd;
      const salaryStr =
        salaryMin && salaryMax
          ? `$${Math.round(salaryMin / 1000)}k–$${Math.round(salaryMax / 1000)}k`
          : salaryMin
          ? `$${Math.round(salaryMin / 1000)}k+`
          : salaryMax
          ? `Up to $${Math.round(salaryMax / 1000)}k`
          : "$100k–$150k";

      const locStr = found.location ? `${found.location.city || ""}, ${found.location.country}` : "Remote";

      let postedTime = "today";
      try {
        const pDate = new Date(found.postedAt);
        const now = new Date();
        const diffDays = Math.floor((now.getTime() - pDate.getTime()) / 86400000);
        if (diffDays === 0) postedTime = "today";
        else if (diffDays === 1) postedTime = "1 day ago";
        else postedTime = `${diffDays} days ago`;
      } catch (_) {}

      return {
        id: found.id,
        title: found.title,
        company: found.startup?.name || "Unknown Startup",
        logo: getCompanyLogo(found.startup?.name || "Unknown Startup"),
        salary: salaryStr,
        location: locStr,
        postedTime,
        type: found.isRemote ? "Remote" : "Full-time",
        equity: undefined,
        experience: undefined,
        category,
        slug: found.slug || getJobSlug(found.title, found.startup?.name || "", found.id),
        sourceUrl: found.sourceUrl,
      };
    }
  }

  const trending = TRENDING_JOBS.find((j) => j.id === jobId || j.slug === jobId || getJobSlug(j.title, j.company, j.id) === jobId);
  if (trending)
    return {
      id: trending.id, title: trending.title, company: trending.company, logo: trending.logo,
      salary: trending.salary, location: trending.location, postedTime: trending.postedTime,
      type: "Full-time", equity: trending.equity || undefined, experience: undefined,
      category: "other", slug: trending.slug || getJobSlug(trending.title, trending.company, trending.id),
    };

  const eng = ENGINEERING_JOBS.find((j) => j.id === jobId || j.slug === jobId || getJobSlug(j.title, j.company, j.id) === jobId);
  if (eng)
    return {
      id: eng.id, title: eng.title, company: eng.company, logo: eng.logo,
      salary: eng.salary, location: eng.location, postedTime: eng.postedTime,
      type: "Full-time", equity: eng.equity || undefined, experience: undefined,
      category: "engineering", slug: eng.slug || getJobSlug(eng.title, eng.company, eng.id),
    };

  const prod = PRODUCT_JOBS.find((j) => j.id === jobId || j.slug === jobId || getJobSlug(j.title, j.company, j.id) === jobId);
  if (prod)
    return {
      id: prod.id, title: prod.title, company: prod.company, logo: prod.logo,
      salary: prod.salary, location: prod.location, postedTime: prod.postedTime,
      type: "Full-time", equity: prod.equity || undefined, experience: undefined,
      category: "product", slug: prod.slug || getJobSlug(prod.title, prod.company, prod.id),
    };

  const des = DESIGN_JOBS.find((j) => j.id === jobId || j.slug === jobId || getJobSlug(j.title, j.company, j.id) === jobId);
  if (des)
    return {
      id: des.id, title: des.title, company: des.company, logo: des.logo,
      salary: des.salary, location: des.location, postedTime: des.postedTime,
      type: "Full-time", equity: des.equity || undefined, experience: undefined,
      category: "design", slug: des.slug || getJobSlug(des.title, des.company, des.id),
    };

  for (const company of COMPANY_JOBS) {
    const found = company.jobs.find((j) => j.id === jobId || j.slug === jobId || getJobSlug(j.title, company.name, j.id) === jobId);
    if (found)
      return {
        id: found.id, title: found.title, company: company.name, logo: company.logo,
        salary: found.salary, location: found.location, postedTime: found.postedTime,
        type: found.type, equity: found.equity, experience: found.experience,
        category: found.category, slug: found.slug || getJobSlug(found.title, company.name, found.id),
      };
  }
  return null;
};

const getSimilarJobs = (category: string, currentJobId: string) => {
  const allJobs: { id: string; company: string; logo: React.ReactNode; title: string; location: string }[] = [];
  TRENDING_JOBS.forEach((j) => allJobs.push({ id: j.id, company: j.company, logo: j.logo, title: j.title, location: j.location }));
  ENGINEERING_JOBS.forEach((j) => allJobs.push({ id: j.id, company: j.company, logo: j.logo, title: j.title, location: j.location }));
  PRODUCT_JOBS.forEach((j) => allJobs.push({ id: j.id, company: j.company, logo: j.logo, title: j.title, location: j.location }));
  DESIGN_JOBS.forEach((j) => allJobs.push({ id: j.id, company: j.company, logo: j.logo, title: j.title, location: j.location }));
  COMPANY_JOBS.forEach((c) => {
    c.jobs.forEach((j) => {
      if (j.category === category || category === "all") {
        allJobs.push({ id: j.id, company: c.name, logo: c.logo, title: j.title, location: j.location });
      }
    });
  });

  const seen = new Set<string>([currentJobId]);
  const filtered: typeof allJobs = [];
  for (const j of allJobs) {
    if (!seen.has(j.id)) {
      seen.add(j.id);
      filtered.push(j);
    }
  }
  if (filtered.length < 4) {
    for (const j of allJobs) {
      if (!seen.has(j.id)) {
        seen.add(j.id);
        filtered.push(j);
      }
    }
  }
  return filtered.slice(0, 4);
};

const getJobDetailsInfo = (title: string, company: string, category: string) => {
  const t = title.toLowerCase();
  const c = company;

  if (t.includes("product manager") || category === "product") {
    return {
      impact: `As the Product Manager at ${c}, you will shape and drive the internal systems and customer-facing products that power our operations. You will adopt and build platforms over time to support how the business runs, collaborate directly with engineering and design to define the right solution, build the business case for investment, and drive execution from planning through launch.`,
      responsibilities: [
        "Business acumen and domain awareness to define product strategy and vision",
        "Cross-functional collaboration with engineering, design, and operations teams",
        "Roadmap execution, project delivery, and scope management",
        "Strategy and detailed roadmap definition based on customer research",
        "Execution and risk management to ensure timely, high-quality releases",
      ],
      additionalInfo: [
        "Strong analytical skills, experience with SQL or data analysis tools is a plus",
        "Excellent written and verbal communication skills for stakeholder alignment",
        "Ability to work in a fast-paced, rapidly changing environment",
      ],
    };
  }

  if (t.includes("designer") || t.includes("ux") || t.includes("ui") || category === "design") {
    return {
      impact: `As the Founding Designer at ${c}, you will own the user experience and visual identity of our products. You will design elegant, consumer-grade workflows for complex technical challenges, collaborate closely with founders and developers to prototype concepts, conduct user interviews to identify pain points, and build out our design system from scratch.`,
      responsibilities: [
        "User research, persona definition, and user journey mapping",
        "High-fidelity visual design and interactive prototyping",
        "Collaborative feedback loops with engineering to ensure implementation matches design specs",
        "Defining and expanding the company design system across web and mobile",
        "Branding, marketing design support, and product copywriting",
      ],
      additionalInfo: [
        "Portfolio showcasing end-to-end product design processes and pixel-perfect UI",
        "Proficiency in Figma, prototyping tools, and asset management",
        "Prior experience at an early-stage startup is highly desirable",
      ],
    };
  }

  return {
    impact: `As a Software Engineer at ${c}, you will design, build, and deploy high-throughput, low-latency microservices and interfaces that support our core platform. You will write clean, scalable code, collaborate with product managers and designers to implement new features, perform code reviews, and contribute to our architectural decisions as we scale.`,
    responsibilities: [
      "Technical implementation of scalable, reliable software systems using modern frameworks",
      "API design, database schema management, and backend system performance tuning",
      "Participating in agile sprints, task estimation, and retrospective reviews",
      "Writing unit and integration tests to maintain high code coverage and quality",
      "Debugging production issues and participating in on-call rotations as needed",
    ],
    additionalInfo: [
      "Proficiency in React, Next.js, Node.js, TypeScript, or Go/Python backend systems",
      "Understanding of cloud infrastructure (AWS/GCP), Docker, and CI/CD pipelines",
      "Strong problem-solving skills and a collaborative, team-first attitude",
    ],
  };
};

// ─── Filter Logic Helpers ───
const matchExpertise = (jobTitle: string, category: string, filter: string | null) => {
  if (!filter) return true;
  const f = filter.toLowerCase();
  const title = jobTitle.toLowerCase();
  const cat = category.toLowerCase();
  if (f === "engineering") return cat === "engineering" || title.includes("engineer") || title.includes("developer") || title.includes("qa");
  if (f === "back-end development") return title.includes("backend") || title.includes("software engineer") || title.includes("engineer") || title.includes("systems");
  if (f === "product") return cat === "product" || title.includes("product");
  if (f === "project management") return title.includes("manager") || title.includes("product manager") || title.includes("project");
  if (f === "sales") return cat === "sales" || title.includes("sales") || title.includes("account") || title.includes("executive");
  if (f === "sales & account management") return title.includes("sales") || title.includes("account") || title.includes("manager");
  if (f === "design & creative") return title.includes("designer") || title.includes("creative") || title.includes("ux") || title.includes("ui");
  if (f === "data science") return title.includes("data science") || title.includes("analyst") || title.includes("data");
  if (f === "data & analytics") return title.includes("data") || title.includes("analytics") || title.includes("analyst");
  if (f === "finance") return title.includes("finance") || title.includes("financial") || title.includes("accounting");
  if (f === "accounting") return title.includes("accountant") || title.includes("accounting");
  if (f === "marketing") return title.includes("marketing") || title.includes("growth") || title.includes("advocate");
  return cat.includes(f) || title.includes(f);
};

const matchLocation = (jobLocation: string, filter: string | null) => {
  if (!filter) return true;
  const f = filter.toLowerCase();
  const loc = jobLocation.toLowerCase();
  if (f === "remote") return loc.includes("remote");
  return loc.includes(f);
};

const EXPERTISE_LIST = [
  "Accounting", "Accommodations", "Back-End Development", "Data & Analytics", "Data Science",
  "Design & Creative", "Engineering", "Finance", "Marketing", "Operations", "Product",
  "Project Management", "Recruiting", "Sales", "Sales & Account Management",
];

const LOCATION_LIST = [
  "San Francisco", "Los Angeles", "Boston", "Chicago", "Seattle", "Austin", "New York",
  "Denver", "Washington DC", "Atlanta", "Remote", "London", "Toronto", "Berlin",
  "Singapore", "Sydney", "Tokyo",
];

// ─── Stat / info icons (filled) ───
const PeopleIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 20 20" fill={C.pink}>
    <Path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
  </Svg>
);
const BriefcaseIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 20 20" fill={C.pink}>
    <Path fillRule="evenodd" clipRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" />
    <Path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
  </Svg>
);
const ShieldIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 20 20" fill={C.pink}>
    <Path fillRule="evenodd" clipRule="evenodd" d="M2.166 4.9C2.196 3.86 3.054 3 4.1 3h11.8c1.046 0 1.904.86 1.934 1.9.083 2.873-.807 5.753-2.673 8.167a11.956 11.956 0 01-5.011 3.805a.5.5 0 01-.36 0a11.956 11.956 0 01-5.01-3.805C2.973 10.653 2.083 7.773 2.166 4.9zM10 5a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1zm0 6a1 1 0 100 2a1 1 0 000-2z" />
  </Svg>
);
const NetworkIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={C.pink} strokeWidth={2.5}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477" />
  </Svg>
);

// ─── Sidebar widget icons ───
const SearchIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={C.muted2} strokeWidth={2.2}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </Svg>
);
const DollarIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={C.muted2} strokeWidth={2.2}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
  </Svg>
);
const FilterIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={C.muted2} strokeWidth={2.2}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9" />
  </Svg>
);
const ResumeIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={C.muted2} strokeWidth={2.2}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
  </Svg>
);
const RecruiterIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={C.muted2} strokeWidth={2.2}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
  </Svg>
);
const ExpertiseIconSidebar = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={C.pink} strokeWidth={2.8}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
  </Svg>
);
const LocationIconSidebar = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={C.pink} strokeWidth={2.8}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <Path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </Svg>
);
const GoogleIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24">
    <Path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <Path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <Path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
    <Path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
  </Svg>
);
const BellIcon = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={C.pink} strokeWidth={2.2}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a3 3 0 11-5.714 0m5.714 0a3 3 0 11-5.714 0" />
  </Svg>
);
const EnvelopeIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={C.pink} strokeWidth={2.2}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </Svg>
);
const CheckCircleIcon = () => (
  <Svg width={15} height={15} viewBox="0 0 20 20" fill={C.pink}>
    <Path fillRule="evenodd" clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l5-5z" />
  </Svg>
);

// ─── Shared bits ───
const Badge = ({ text }: { text: string }) => (
  <View style={styles.badge}>
    <Text style={styles.badgeText}>{text}</Text>
  </View>
);

const HiringPill = ({ small }: { small?: boolean }) => (
  <View style={styles.hiringPill}>
    <View style={styles.greenDot} />
    <Text style={[styles.hiringText, small && { fontSize: 8.5 }]}>{small ? "Hiring" : "Actively Hiring"}</Text>
  </View>
);

const Dot = () => <View style={styles.metaDot} />;

// ─── Subcomponents ───
function StartupCard({
  name,
  logoElem,
  stats,
  tagline,
  websiteUrl,
}: {
  name: string;
  logoElem: React.ReactNode;
  stats: { icon: React.ReactNode; value: string }[];
  tagline: string;
  websiteUrl: string;
}) {
  return (
    <TouchableOpacity style={styles.startupCard} activeOpacity={0.85} onPress={() => Linking.openURL(websiteUrl)} {...(Platform.OS === "web" ? { dataSet: { class: "startup-card" } } : {})}>
      <View style={{ alignItems: "center" }}>
        <View style={{ marginBottom: 12 }}>{logoElem}</View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Text style={{ fontSize: 14, fontWeight: "800", color: C.ink }}>{name}</Text>
          <CheckCircleIcon />
        </View>
        <Text style={{ fontSize: 11, color: C.muted2, marginTop: 6, fontWeight: "500", textAlign: "center", maxWidth: 145 }} numberOfLines={2}>
          {tagline}
        </Text>
      </View>
      <View style={styles.startupStats}>
        {stats.map((s, i) => (
          <View key={i} style={{ alignItems: "center", gap: 6, flex: 1 }}>
            <View style={styles.statIconCircle}>{s.icon}</View>
            <Text style={{ fontSize: 10.5, fontWeight: "700", color: C.ink }}>{s.value}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}

function JobRow({ job, isLast, onPress }: { job: Job; isLast?: boolean; onPress?: () => void }) {
  const handleApply = () => {
    if (job.sourceUrl) Linking.openURL(job.sourceUrl);
    else showAlert("Application submitted", `Application submitted for "${job.title}" at ${job.company}!`);
  };

  const metaParts: string[] = [];
  if (job.workMode) metaParts.push(job.workMode);
  if (job.location && job.location !== job.workMode) metaParts.push(job.location);
  if (job.extraLocations) metaParts.push(job.extraLocations);
  if (job.salary) metaParts.push(job.salary);
  if (job.equity) metaParts.push(job.equity);

  return (
    <View style={[styles.jobRow, !isLast && styles.jobRowBorder]} {...(Platform.OS === "web" ? { dataSet: { class: "job-row" } } : {})}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12, flex: 1 }}>
        <TouchableOpacity onPress={onPress} {...(Platform.OS === "web" ? { dataSet: { class: "job-logo" } } : {})}>{job.logo}</TouchableOpacity>
        <View style={{ flex: 1, minWidth: 0 }}>
          <TouchableOpacity onPress={onPress}>
            <Text style={{ fontSize: 14.5, fontWeight: "700", color: C.ink, lineHeight: 19 }} {...(Platform.OS === "web" ? { dataSet: { class: "job-title" } } : {})}>{job.title}</Text>
          </TouchableOpacity>
          <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", marginTop: 4 }}>
            <Text style={{ fontSize: 13, fontWeight: "600", color: C.slate700 }}>{job.company}</Text>
            {metaParts.map((p, i) => (
              <View key={i} style={{ flexDirection: "row", alignItems: "center" }}>
                <Dot />
                <Text style={{ fontSize: 13, color: C.slate, fontWeight: "500" }}>{p}</Text>
              </View>
            ))}
            {!!job.postedTime && (
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Dot />
                <Text style={{ fontSize: 13, color: C.muted, fontWeight: "500" }}>{job.postedTime}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: 10 }}>
        <TouchableOpacity style={styles.outlineBtn} {...(Platform.OS === "web" ? { dataSet: { class: "btn-outline" } } : {})}>
          <Text style={styles.outlineBtnText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.pinkBtn} onPress={handleApply} {...(Platform.OS === "web" ? { dataSet: { class: "btn-pink" } } : {})}>
          <Text style={styles.pinkBtnText}>Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function SectionHeader({ title, linkText, onPress }: { title: string; linkText: string; onPress?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={{ fontSize: 18, fontWeight: "800", color: C.ink }}>{title}</Text>
      <TouchableOpacity style={{ flexDirection: "row", alignItems: "center", gap: 4 }} onPress={onPress} {...(Platform.OS === "web" ? { dataSet: { class: "nav-link" } } : {})}>
        <Text style={{ fontSize: 13, fontWeight: "700", color: C.slate }}>{linkText}</Text>
        <ArrowRight color={C.slate} size={14} />
      </TouchableOpacity>
    </View>
  );
}

// ─── Job Detail View ───
function JobDetailView({
  jobId,
  onBack,
  onJobSelect,
  apiJobs,
}: {
  jobId: string;
  onBack: () => void;
  onJobSelect: (id: string) => void;
  apiJobs?: any[];
}) {
  const job = findJobById(jobId, apiJobs);

  if (!job) {
    return (
      <View style={{ flex: 1, backgroundColor: "#f8f9fb", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <View style={{ alignItems: "center", padding: 32, backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: "700", color: C.ink }}>Job not found</Text>
          <TouchableOpacity style={[styles.pinkBtn, { marginTop: 16, height: 40, paddingHorizontal: 16 }]} onPress={onBack}>
            <Text style={styles.pinkBtnText}>Back to dashboard</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const details = getCompanyDetails(job.company);
  const jobInfo = getJobDetailsInfo(job.title, job.company, job.category);
  const similar = getSimilarJobs(job.category, job.id);

  const handleSave = () => showAlert("Saved", `Job "${job.title}" at ${job.company} saved!`);
  const handleApply = () => {
    if (job.sourceUrl) Linking.openURL(job.sourceUrl);
    else showAlert("Applied", `Application submitted for "${job.title}" at ${job.company}!`);
  };

  const InfoCol = ({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) => (
    <View style={{ flex: 1, minWidth: 130, gap: 4, paddingVertical: 8 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
        {icon}
        <Text style={styles.uppercaseMuted}>{label}</Text>
      </View>
      {children}
    </View>
  );

  return (
    <View style={{ backgroundColor: "#f8f9fb" }}>
      {/* Header Bar */}
      <View style={styles.detailHeaderBar}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} {...(Platform.OS === "web" ? { dataSet: { class: "btn-outline" } } : {})}>
          <ArrowLeft />
          <Text style={styles.backBtnText}>Back to jobs</Text>
        </TouchableOpacity>
      </View>

      <View style={{ padding: 16, gap: 16 }}>
        {/* Top Header Card */}
        <View style={styles.card} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
          <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 16 }}>
            {getCompanyLogo(job.company, job.logo)}
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                <Text style={{ fontSize: 14, fontWeight: "700", color: C.slate, letterSpacing: 0.4 }}>{job.company.toUpperCase()}</Text>
                <HiringPill />
              </View>
              <Text style={{ fontSize: 22, fontWeight: "900", color: C.ink, marginTop: 4, lineHeight: 27 }}>{job.title}</Text>

              {/* Metadata */}
              <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 12, marginTop: 16 }}>
                <View style={styles.metaItem}>
                  <SalaryIcon color={C.pink} />
                  <Text style={{ color: C.pink, fontWeight: "800", fontSize: 13 }}>{job.salary}</Text>
                </View>
                <View style={styles.metaItem}>
                  <LocationIcon />
                  <Text style={styles.metaText}>{job.location}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth={2.5}>
                    <Rect x={3} y={7} width={18} height={13} rx={2} />
                    <Path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
                  </Svg>
                  <Text style={styles.metaText}>{job.type}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth={2.5}>
                    <Circle cx={12} cy={12} r={10} />
                    <Path d="M12 6v6l4 2" />
                  </Svg>
                  <Text style={styles.metaText}>Posted {job.postedTime}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth={2.5}>
                    <Path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                    <Circle cx={9} cy={7} r={4} />
                  </Svg>
                  <Text style={styles.metaText}>Recruiter active</Text>
                </View>
              </View>

              {/* Badges */}
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
                {details.badges.slice(0, 4).map((b, idx) => (
                  <Badge key={idx} text={b} />
                ))}
              </View>
            </View>
          </View>

          <View style={{ flexDirection: "row", gap: 12, marginTop: 16, borderTopWidth: 1, borderTopColor: C.border2, paddingTop: 16 }}>
            <TouchableOpacity style={[styles.outlineBtnLg, { flex: 1 }]} onPress={handleSave} {...(Platform.OS === "web" ? { dataSet: { class: "btn-outline" } } : {})}>
              <BookmarkIcon />
              <Text style={styles.outlineBtnLgText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.pinkBtnLg, { flex: 1 }]} onPress={handleApply} {...(Platform.OS === "web" ? { dataSet: { class: "btn-pink" } } : {})}>
              <Text style={styles.pinkBtnLgText}>Apply Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Secondary Info Bar */}
        <View style={[styles.card, { flexDirection: "row", flexWrap: "wrap" }]} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
          <InfoCol label="Job Location" icon={<LocationIcon />}>
            <Text style={styles.infoValue}>{job.location.split("-").pop()?.trim()}</Text>
          </InfoCol>
          <InfoCol
            label="Visa Sponsorship"
            icon={
              <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth={2.5}>
                <Path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </Svg>
            }
          >
            <Text style={styles.infoValue}>{job.company === "OpenAI" || job.company === "Anthropic" ? "Sponsorship Available" : "Not Available"}</Text>
          </InfoCol>
          <InfoCol
            label="Relocation"
            icon={
              <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth={2.5}>
                <Path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l.406.34a.5.5 0 010 .765l-.406.34a1.125 1.125 0 00-.405.864v.568m0-4.634a9 9 0 100 9m0-9a9 9 0 010 9M10.125 12h4.5m-4.5 3h4.5" />
              </Svg>
            }
          >
            <Text style={styles.infoValue}>Not Allowed</Text>
          </InfoCol>
          <InfoCol
            label="Hiring Contact"
            icon={
              <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth={2.5}>
                <Path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </Svg>
            }
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginTop: 2 }}>
              <InitialAvatar initials={details.hiringContact.initials} bg={C.greenSoft} text={C.green} />
              <View>
                <Text style={{ fontSize: 13.5, fontWeight: "800", color: C.ink }}>{details.hiringContact.name}</Text>
                <Text style={{ fontSize: 11, color: C.slate, fontWeight: "600", marginTop: 2 }}>{details.hiringContact.role}</Text>
              </View>
            </View>
          </InfoCol>
        </View>

        {/* About the job */}
        <View style={styles.card} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
          <Text style={styles.cardTitle}>About the job</Text>
          <Text style={styles.subHeading}>Impact in This Role:</Text>
          <Text style={styles.bodyText}>{jobInfo.impact}</Text>

          <Text style={styles.subHeading}>Areas of Responsibility:</Text>
          {jobInfo.responsibilities.map((r, i) => (
            <View key={i} style={styles.bulletRow}>
              <View style={[styles.bulletDot, { backgroundColor: C.pink }]} />
              <Text style={[styles.bodyText, { flex: 1, marginBottom: 0 }]}>{r}</Text>
            </View>
          ))}

          <Text style={[styles.subHeading, { marginTop: 16 }]}>Additional Information:</Text>
          {jobInfo.additionalInfo.map((a, i) => (
            <View key={i} style={styles.bulletRow}>
              <View style={[styles.bulletDot, { backgroundColor: C.muted }]} />
              <Text style={[styles.bodyText, { flex: 1, marginBottom: 0 }]}>{a}</Text>
            </View>
          ))}

          <View style={styles.envelopeBar}>
            <View style={styles.envelopeCircle}>
              <EnvelopeIcon />
            </View>
            <Text style={{ fontSize: 13, fontWeight: "700", color: C.ink, flex: 1 }}>
              Interested in learning more? We look forward to hearing from you soon.
            </Text>
          </View>
        </View>

        {/* About the company */}
        <View style={styles.card} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
          <Text style={styles.cardTitleSm}>About the company</Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginTop: 12 }}>
            {getCompanyLogo(job.company, job.logo)}
            <View>
              <Text style={{ fontSize: 15, fontWeight: "800", color: C.ink }}>{job.company}</Text>
              <HiringPill />
            </View>
          </View>
          <Text style={[styles.bodyText, { marginTop: 12 }]}>{details.about}</Text>
          <Text style={{ fontSize: 11.5, color: C.muted, fontWeight: "700" }}>{details.size}</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
            {details.badges.map((t, idx) => (
              <View key={idx} style={styles.pinkTag}>
                <Text style={styles.pinkTagText}>{t}</Text>
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.linkRow}>
            <Text style={styles.linkText}>Learn more about {job.company}</Text>
            <ChevronRight />
          </TouchableOpacity>
        </View>

        {/* Funding */}
        <View style={styles.card} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
          <Text style={styles.cardTitleSm}>Funding</Text>
          <View style={{ flexDirection: "row", marginTop: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 20, fontWeight: "900", color: C.pink }}>{details.fundingTotal}</Text>
              <Text style={styles.uppercaseMuted}>Amount Raised</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 20, fontWeight: "900", color: C.ink }}>{details.fundingRounds}</Text>
              <Text style={styles.uppercaseMuted}>Rounds</Text>
            </View>
          </View>
          <View style={{ borderTopWidth: 1, borderTopColor: C.border2, paddingTop: 16, marginTop: 12 }}>
            <Text style={styles.uppercaseMuted}>Latest Round</Text>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginTop: 8 }}>
              <View style={styles.roundCircle}>
                <Text style={{ fontWeight: "900", fontSize: 12, color: "#00838f" }}>{details.latestRoundName.split(" ").pop()?.slice(0, 1) || "S"}</Text>
              </View>
              <View>
                <Text style={{ fontSize: 13, fontWeight: "800", color: C.ink }}>{details.latestRoundAmount}</Text>
                <Text style={{ fontSize: 11, color: C.slate, fontWeight: "600", marginTop: 2 }}>
                  {details.latestRoundName} • {details.latestRoundDate}
                </Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.linkRow}>
            <Text style={styles.linkText}>View {job.company}'s funding history</Text>
            <ChevronRight />
          </TouchableOpacity>
        </View>

        {/* Founders */}
        <View style={styles.card} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
          <Text style={styles.cardTitleSm}>Founders</Text>
          <View style={{ gap: 16, marginTop: 12 }}>
            {details.founders.map((f, i) => (
              <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <InitialAvatar initials={f.initials} />
                <View>
                  <Text style={{ fontSize: 13.5, fontWeight: "800", color: C.ink }}>{f.name}</Text>
                  <Text style={{ fontSize: 11.5, color: C.slate, fontWeight: "600", marginTop: 2 }}>
                    {f.role} • {f.location}
                  </Text>
                </View>
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.linkRow}>
            <Text style={styles.linkText}>View the team</Text>
            <ChevronRight />
          </TouchableOpacity>
        </View>

        {/* Similar Jobs */}
        <View style={{ marginTop: 24 }}>
          <Text style={{ fontSize: 18, fontWeight: "900", color: C.ink, marginBottom: 16 }}>Similar Jobs</Text>
          <View style={{ gap: 16 }}>
            {similar.map((s) => (
              <TouchableOpacity key={s.id} style={styles.card} activeOpacity={0.85} onPress={() => onJobSelect(s.id)} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
                <View style={{ flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between" }}>
                  {getCompanyLogo(s.company, s.logo)}
                  <HiringPill small />
                </View>
                <View style={{ marginTop: 16 }}>
                  <Text style={{ fontSize: 11, fontWeight: "700", color: C.slate, letterSpacing: 0.4 }}>{s.company.toUpperCase()}</Text>
                  <Text style={{ fontSize: 13.5, fontWeight: "800", color: C.ink, marginTop: 4 }} numberOfLines={2}>
                    {s.title}
                  </Text>
                  <Text style={{ fontSize: 12, color: C.slate, fontWeight: "600", marginTop: 10 }} numberOfLines={2}>
                    {getCompanyDetails(s.company).tagline}
                  </Text>
                </View>
                <View style={styles.viewJobRow}>
                  <Text style={{ fontSize: 11.5, fontWeight: "700", color: C.pink }}>View job</Text>
                  <ChevronRight />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

// ─── Top navigation bar ───
function TopBar({ isWide }: { isWide?: boolean }) {
  const navItems = ["Jobs", "Companies", "Salaries", "Resources"];
  return (
    <View style={[styles.topBar, shadowSm]}>
      <View style={[styles.topBarInner, { maxWidth: CONTENT_MAX }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={styles.brandMark}>
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
              <Path d="M12 2 2 7l10 5 10-5-10-5z" />
              <Path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
            </Svg>
          </View>
          <Text style={{ fontSize: 19, fontWeight: "900", color: C.ink, letterSpacing: -0.3 }}>
            Saral<Text style={{ color: C.pink }}>Recruitments</Text>
          </Text>
        </View>

        {isWide && (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 28 }}>
            {navItems.map((n, i) => (
              <TouchableOpacity key={n} {...(Platform.OS === "web" ? { dataSet: { class: "nav-link" } } : {})}>
                <Text style={{ fontSize: 14, fontWeight: "700", color: i === 0 ? C.ink : C.slate }}>{n}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          {isWide && (
            <TouchableOpacity>
              <Text style={{ fontSize: 13.5, fontWeight: "800", color: C.slate700 }}>Sign in</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.navCta} {...(Platform.OS === "web" ? { dataSet: { class: "nav-cta" } } : {})}>
            <Text style={{ fontSize: 13, fontWeight: "800", color: C.white }}>Post a job</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// ─── Data-viz: weekly hiring bar chart (pure View bars, fully responsive) ───
function WeeklyBars({ data, labels }: { data: number[]; labels: string[] }) {
  const max = Math.max(...data, 1);
  const CH = 96;
  return (
    <View>
      <View style={{ flexDirection: "row", alignItems: "flex-end", height: CH, gap: 8 }}>
        {data.map((v, i) => {
          const h = Math.max(6, Math.round((v / max) * CH));
          const isPeak = v === max;
          return (
            <View key={i} style={{ flex: 1, alignItems: "center", justifyContent: "flex-end" }}>
              <Text style={styles.vizBarValue}>{v}</Text>
              <View
                style={{
                  width: "100%",
                  height: h,
                  borderRadius: 6,
                  backgroundColor: isPeak ? "#ffffff" : "rgba(255,255,255,0.35)",
                }}
              />
            </View>
          );
        })}
      </View>
      <View style={{ flexDirection: "row", gap: 8, marginTop: 8 }}>
        {labels.map((l, i) => (
          <Text key={i} style={styles.vizBarLabel}>{l}</Text>
        ))}
      </View>
    </View>
  );
}

// ─── Data-viz: category breakdown with progress bars ───
function CategoryBreakdown({ items }: { items: { label: string; value: number; color: string }[] }) {
  const total = items.reduce((s, x) => s + x.value, 0) || 1;
  return (
    <View style={{ gap: 12 }}>
      {items.map((it) => {
        const pct = Math.round((it.value / total) * 100);
        return (
          <View key={it.label}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 6 }}>
              <Text style={styles.vizRowLabel}>{it.label}</Text>
              <Text style={styles.vizRowPct}>{pct}%</Text>
            </View>
            <View style={styles.vizTrack}>
              <View style={{ width: `${pct}%`, height: "100%", borderRadius: 999, backgroundColor: it.color }} />
            </View>
          </View>
        );
      })}
    </View>
  );
}

// ─── Data-viz panel shown on the right of the hero ───
function HeroViz({ categories }: { categories: { label: string; value: number; color: string }[] }) {
  const weekly = [42, 58, 47, 73, 66, 31, 24];
  const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <View style={{ gap: 14 }}>
      <View style={styles.vizCard} {...(Platform.OS === "web" ? { dataSet: { class: "viz-card" } } : {})}>
        <View style={styles.vizCardHead}>
          <Text style={styles.vizCardTitle}>New jobs this week</Text>
          <View style={styles.vizLivePill}>
            <View style={styles.greenDotLive} />
            <Text style={styles.vizLiveText}>Live</Text>
          </View>
        </View>
        <WeeklyBars data={weekly} labels={weekLabels} />
      </View>

      <View style={styles.vizCard} {...(Platform.OS === "web" ? { dataSet: { class: "viz-card" } } : {})}>
        <Text style={[styles.vizCardTitle, { marginBottom: 14 }]}>Roles by category</Text>
        <CategoryBreakdown items={categories} />
      </View>
    </View>
  );
}

// ─── Hero banner (dashboard only) ───
function Hero({
  isWide,
  totalJobs,
  totalCompanies,
  onSearch,
  categories,
}: {
  isWide?: boolean;
  totalJobs: number;
  totalCompanies: number;
  onSearch?: () => void;
  categories: { label: string; value: number; color: string }[];
}) {
  const stats = [
    { value: `${totalJobs.toLocaleString()}+`, label: "Open roles" },
    { value: `${totalCompanies.toLocaleString()}+`, label: "AI companies" },
    { value: "50K+", label: "Members" },
    { value: "$180K", label: "Avg. salary" },
  ];

  const leftContent = (
    <View style={isWide ? { flex: 1, minWidth: 0, alignItems: "flex-start" } : { alignItems: "flex-start" }}>
      <View style={styles.heroPill}>
        <View style={styles.greenDotLive} />
        <Text style={{ color: "#ffe4ec", fontSize: 12, fontWeight: "800", letterSpacing: 0.3 }}>Fresh roles added every day</Text>
      </View>
      <Text style={[styles.heroTitle, { fontSize: isWide ? 42 : 30, textAlign: "left" }]}>
        Find your next role at the world's best AI companies
      </Text>
      <Text style={[styles.heroSubtitle, { fontSize: isWide ? 16.5 : 14.5, textAlign: "left", maxWidth: 560 }]}>
        Curated engineering, product, and design jobs at fast-growing startups — with salary and equity shown upfront, no guesswork.
      </Text>

      <View style={[styles.heroSearch, isWide ? { flexDirection: "row" } : { flexDirection: "column", gap: 10 }]}>
        <View style={styles.heroSearchField}>
          <SearchIcon />
          <TextInput style={styles.heroSearchInput} placeholder="Job title, skill, or company" placeholderTextColor={C.muted} />
        </View>
        <TouchableOpacity style={styles.heroSearchBtn} onPress={onSearch} {...(Platform.OS === "web" ? { dataSet: { class: "hero-search-btn" } } : {})}>
          <Text style={{ color: C.white, fontWeight: "800", fontSize: 14.5 }}>Search jobs</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.heroStats, isWide ? {} : { flexWrap: "wrap" }]}>
        {stats.map((s, i) => (
          <View key={s.label} style={[styles.heroStat, i < stats.length - 1 && isWide ? styles.heroStatDivider : null]}>
            <Text style={styles.heroStatValue}>{s.value}</Text>
            <Text style={styles.heroStatLabel}>{s.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <LinearGradient
      colors={[C.heroFrom, C.heroVia, C.heroTo]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.hero, shadowLg, { paddingVertical: isWide ? 48 : 32, paddingHorizontal: isWide ? 44 : 24 }]}
    >
      {isWide ? (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 44 }}>
          {leftContent}
          <View style={{ width: 360 }}>
            <HeroViz categories={categories} />
          </View>
        </View>
      ) : (
        <View style={{ gap: 24 }}>
          {leftContent}
          <HeroViz categories={categories} />
        </View>
      )}
    </LinearGradient>
  );
}

// ─── Main Jobs Screen ───
export default function JobsScreen() {
  const [email, setEmail] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeExpertise, setActiveExpertise] = useState<string | null>(null);
  const [activeLocation, setActiveLocation] = useState<string | null>(null);
  const [activeJobId, setActiveJobId] = useState<string | null>(null);
  const [apiJobs, setApiJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const scrollRef = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();
  const isWide = width >= 960;
  const isMedium = width >= 640 && width < 960;
  const isNarrow = width < 640;

  const formatSalary = (min?: number | null, max?: number | null): string => {
    if (min && max) return `$${Math.round(min / 1000)}k–$${Math.round(max / 1000)}k`;
    if (min) return `$${Math.round(min / 1000)}k+`;
    if (max) return `Up to $${Math.round(max / 1000)}k`;
    return "$100k–$150k";
  };

  const getJobPostedTime = (dateStr: string): string => {
    try {
      const pDate = new Date(dateStr);
      const now = new Date();
      const diffDays = Math.floor((now.getTime() - pDate.getTime()) / 86400000);
      if (diffDays === 0) return "today";
      if (diffDays === 1) return "1 day ago";
      return `${diffDays} days ago`;
    } catch (_) {
      return "today";
    }
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("https://graph-one-api.vcscorecard.workers.dev/api/v1/jobs");
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const json = await res.json();
        const data = json.jobs || json.data || [];
        setApiJobs(data);
      } catch (err) {
        console.error("Failed to fetch jobs from API, using fallback preseeded jobs:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // Map API jobs -> UI Job format
  const mappedApiJobs: Job[] = apiJobs.map((job: any) => ({
    id: job.id,
    title: job.title,
    company: job.startup?.name || "Unknown Startup",
    logo: getCompanyLogo(job.startup?.name || "Unknown Startup"),
    workMode: job.isRemote ? "Remote" : "In office",
    location: job.location ? `${job.location.city || ""}, ${job.location.country}` : "Remote",
    salary: formatSalary(job.salaryMinUsd, job.salaryMaxUsd),
    postedTime: getJobPostedTime(job.postedAt),
    slug: job.slug || getJobSlug(job.title, job.startup?.name || "", job.id),
    sourceUrl: job.sourceUrl,
  }));

  const mergedTrendingJobs = [...mappedApiJobs, ...TRENDING_JOBS];

  const mergedEngineeringJobs = [
    ...mappedApiJobs.filter((j) => {
      const found = apiJobs.find((x) => x.id === j.id);
      if (found) {
        const rf = (found.roleFamily || "").toLowerCase();
        const title = found.title.toLowerCase();
        return rf.includes("engineer") || rf.includes("tech") || rf.includes("dev") || title.includes("engineer") || title.includes("developer");
      }
      return false;
    }),
    ...ENGINEERING_JOBS,
  ];

  const mergedProductJobs = [
    ...mappedApiJobs.filter((j) => {
      const found = apiJobs.find((x) => x.id === j.id);
      if (found) {
        const rf = (found.roleFamily || "").toLowerCase();
        const title = found.title.toLowerCase();
        return rf.includes("product") || rf.includes("pm") || title.includes("product");
      }
      return false;
    }),
    ...PRODUCT_JOBS,
  ];

  const mergedDesignJobs = [
    ...mappedApiJobs.filter((j) => {
      const found = apiJobs.find((x) => x.id === j.id);
      if (found) {
        const rf = (found.roleFamily || "").toLowerCase();
        const title = found.title.toLowerCase();
        return rf.includes("design") || rf.includes("ux") || rf.includes("creative") || title.includes("designer");
      }
      return false;
    }),
    ...DESIGN_JOBS,
  ];

  // Group API jobs by company
  const groupedCompanies: Record<string, CompanyHiring> = {};
  apiJobs.forEach((job: any) => {
    const startup = job.startup;
    const startupName = startup?.name || "Unknown Startup";
    if (!groupedCompanies[startupName]) {
      groupedCompanies[startupName] = {
        id: startup?.id || "unknown",
        name: startupName,
        logo: getCompanyLogo(startupName),
        tagline: startup?.shortDescription || `${startupName} is building the future of AI.`,
        size: startup?.employeeRange || "11-50 Employees",
        badges: [
          startup?.companyStage || "Early Stage",
          startup?.totalFundingUsd ? `$${Math.round(startup.totalFundingUsd / 1000000)}M Funding` : "Venture Backed",
          "AI Focus",
        ],
        jobs: [],
      };
    }
    let category: JobPosition["category"] = "other";
    const rf = (job.roleFamily || "").toLowerCase();
    const title = job.title.toLowerCase();
    if (rf.includes("engineer") || rf.includes("tech") || rf.includes("dev") || title.includes("engineer") || title.includes("developer")) category = "engineering";
    else if (rf.includes("product") || rf.includes("pm") || title.includes("product")) category = "product";
    else if (rf.includes("design") || rf.includes("ux") || rf.includes("creative") || title.includes("designer")) category = "design";
    else if (rf.includes("sales") || rf.includes("growth")) category = "sales";
    else if (rf.includes("marketing")) category = "marketing";

    groupedCompanies[startupName].jobs.push({
      id: job.id,
      title: job.title,
      type: job.isRemote ? "Remote" : "Full-time",
      salary: formatSalary(job.salaryMinUsd, job.salaryMaxUsd),
      location: job.location ? `${job.location.city || ""}, ${job.location.country}` : "Remote",
      postedTime: getJobPostedTime(job.postedAt),
      category,
      slug: job.slug || getJobSlug(job.title, startupName, job.id),
      sourceUrl: job.sourceUrl,
    });
  });

  const apiCompanyJobs: CompanyHiring[] = Object.values(groupedCompanies);
  const mergedCompanyJobs = [...apiCompanyJobs, ...COMPANY_JOBS];

  const scrollTop = () => scrollRef.current?.scrollTo({ y: 0, animated: true });

  const handleJobClick = (jobId: string) => {
    setActiveJobId(jobId);
    scrollTop();
  };
  const handleBackToJobs = () => {
    setActiveJobId(null);
    scrollTop();
  };
  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    if (category === "engineering") setActiveExpertise("Engineering");
    else if (category === "product") setActiveExpertise("Product");
    else if (category === "design") setActiveExpertise("Design & Creative");
    else setActiveExpertise(null);
    setActiveLocation(null);
    scrollTop();
  };
  const handleBackToDashboard = () => {
    setSelectedCategory(null);
    setActiveExpertise(null);
    setActiveLocation(null);
    scrollTop();
  };

  const filteredCompanies = mergedCompanyJobs
    .map((company) => ({
      ...company,
      jobs: company.jobs.filter((job) => matchExpertise(job.title, job.category, activeExpertise) && matchLocation(job.location, activeLocation)),
    }))
    .filter((company) => company.jobs.length > 0);

  // ─── RENDER ───
  const totalJobsCount = mergedTrendingJobs.length + mergedEngineeringJobs.length + mergedProductJobs.length + mergedDesignJobs.length + 1200;
  const totalCompaniesCount = mergedCompanyJobs.length + 320;
  const heroCategories = [
    { label: "Engineering", value: mergedEngineeringJobs.length + 48, color: "#ffffff" },
    { label: "Product", value: mergedProductJobs.length + 22, color: "rgba(255,255,255,0.75)" },
    { label: "Design", value: mergedDesignJobs.length + 14, color: "rgba(255,255,255,0.55)" },
    { label: "Sales & Growth", value: 18, color: "rgba(255,255,255,0.38)" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <TopBar isWide={isWide || isMedium} />
      <ScrollView ref={scrollRef} contentContainerStyle={{ paddingBottom: 56, alignItems: "center" }}>
        <View style={{ width: "100%", maxWidth: CONTENT_MAX, paddingHorizontal: isWide ? 24 : isMedium ? 20 : 14, paddingTop: 16 }}>
        {activeJobId ? (
          <JobDetailView jobId={activeJobId} onBack={handleBackToJobs} onJobSelect={handleJobClick} apiJobs={apiJobs} />
        ) : selectedCategory ? (
          // ─── Category Directory View ───
          <View>
            <View style={{ flexDirection: "row", justifyContent: "flex-end", marginBottom: 16 }}>
              <TouchableOpacity style={styles.backBtn} onPress={handleBackToDashboard} {...(Platform.OS === "web" ? { dataSet: { class: "btn-outline" } } : {})}>
                <ArrowLeft />
                <Text style={styles.backBtnText}>Back to dashboard</Text>
              </TouchableOpacity>
            </View>

            {filteredCompanies.length > 0 ? (
              filteredCompanies.map((company) => (
                <View key={company.id} style={[styles.card, { marginBottom: 16 }]} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
                  <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 16 }}>
                    {company.logo}
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                        <Text style={{ fontSize: 17, fontWeight: "800", color: C.ink }}>{company.name}</Text>
                        <HiringPill />
                      </View>
                      <Text style={{ fontSize: 13.5, color: C.slate, fontWeight: "600", marginTop: 4 }}>{company.tagline}</Text>
                      <Text style={{ fontSize: 11.5, color: C.muted, fontWeight: "700", marginTop: 6 }}>{company.size}</Text>
                    </View>
                  </View>

                  <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
                    {company.badges.map((badge, idx) => (
                      <Badge key={idx} text={badge} />
                    ))}
                  </View>

                  <View style={{ borderTopWidth: 1, borderTopColor: C.border2, marginTop: 20, paddingTop: 12 }}>
                    {company.jobs.map((job, idx) => (
                      <View key={job.id} style={[styles.dirJobRow, idx !== company.jobs.length - 1 && styles.jobRowBorder]} {...(Platform.OS === "web" ? { dataSet: { class: "job-row" } } : {})}>
                        <View style={{ flex: 1, minWidth: 0 }}>
                          <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                            <TouchableOpacity onPress={() => handleJobClick(job.id)}>
                              <Text style={{ fontSize: 15, fontWeight: "700", color: C.ink }}>{job.title}</Text>
                            </TouchableOpacity>
                            <View style={styles.typeChip}>
                              <Text style={styles.typeChipText}>{job.type}</Text>
                            </View>
                          </View>
                          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, marginTop: 10 }}>
                            <View style={styles.metaItem}>
                              <SalaryIcon />
                              <Text style={styles.metaText}>{job.salary}</Text>
                            </View>
                            <View style={styles.metaItem}>
                              <LocationIcon />
                              <Text style={styles.metaText}>{job.location}</Text>
                            </View>
                            {!!job.experience && (
                              <View style={styles.metaItem}>
                                <ExperienceIcon />
                                <Text style={styles.metaText}>{job.experience}</Text>
                              </View>
                            )}
                            {!!job.equity && (
                              <View style={styles.metaItem}>
                                <EquityIcon />
                                <Text style={styles.metaText}>{job.equity}</Text>
                              </View>
                            )}
                          </View>
                        </View>
                        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 12, gap: 12 }}>
                          <Text style={{ fontSize: 11.5, fontWeight: "700", color: C.muted }}>{job.postedTime}</Text>
                          <View style={{ flexDirection: "row", gap: 8 }}>
                            <TouchableOpacity style={styles.outlineBtnLg} {...(Platform.OS === "web" ? { dataSet: { class: "btn-outline" } } : {})}>
                              <HeartIcon />
                              <Text style={styles.outlineBtnLgText}>Save</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={styles.pinkBtnLg}
                              {...(Platform.OS === "web" ? { dataSet: { class: "btn-pink" } } : {})}
                              onPress={() => {
                                if (job.sourceUrl) Linking.openURL(job.sourceUrl);
                                else showAlert("Applied", `Application submitted for "${job.title}" at ${company.name}!`);
                              }}
                            >
                              <Text style={styles.pinkBtnLgText}>Apply</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    ))}
                  </View>
                </View>
              ))
            ) : (
              <View style={[styles.card, { alignItems: "center", padding: 40 }]}>
                <Text style={{ fontSize: 18, fontWeight: "700", color: C.ink }}>No matching jobs found</Text>
                <Text style={{ fontSize: 13, color: C.slate, marginTop: 4 }}>Try resetting your filters below.</Text>
                <TouchableOpacity
                  style={[styles.pinkBtn, { marginTop: 16, height: 40, paddingHorizontal: 16 }]}
                  onPress={() => {
                    setActiveExpertise(null);
                    setActiveLocation(null);
                  }}
                >
                  <Text style={styles.pinkBtnText}>Clear all filters</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Expertise filter */}
            <View style={[styles.card, { marginTop: 8 }]}>
              <View style={styles.sidebarTitleRow}>
                <ExpertiseIconSidebar />
                <Text style={styles.sidebarTitle}>EXPERTISE</Text>
              </View>
              {EXPERTISE_LIST.map((exp) => {
                const isActive = activeExpertise === exp;
                return (
                  <TouchableOpacity key={exp} style={[styles.filterItem, isActive && styles.filterItemActive]} onPress={() => setActiveExpertise(isActive ? null : exp)}>
                    <Text style={[styles.filterItemText, isActive && { color: C.pink }]}>{exp}</Text>
                    {isActive && <CheckIcon />}
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Locations filter */}
            <View style={[styles.card, { marginTop: 16 }]}>
              <View style={styles.sidebarTitleRow}>
                <LocationIconSidebar />
                <Text style={styles.sidebarTitle}>EXPLORE LOCATIONS</Text>
              </View>
              {LOCATION_LIST.map((loc) => {
                const isActive = activeLocation === loc;
                return (
                  <TouchableOpacity key={loc} style={[styles.filterItem, isActive && styles.filterItemActive]} onPress={() => setActiveLocation(isActive ? null : loc)}>
                    <Text style={[styles.filterItemText, isActive && { color: C.pink }]}>{loc}</Text>
                    {isActive && <CheckIcon />}
                  </TouchableOpacity>
                );
              })}
              <TouchableOpacity style={[styles.linkRow, { paddingLeft: 12 }]} onPress={() => setActiveLocation(null)}>
                <Text style={[styles.linkText, { fontWeight: "800" }]}>View all locations</Text>
                <ChevronRight />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          // ─── Main Dashboard View ───
          <View>
            <Hero isWide={isWide} totalJobs={totalJobsCount} totalCompanies={totalCompaniesCount} onSearch={() => handleCategorySelect("all")} categories={heroCategories} />
            <View style={(isWide || isMedium) ? { flexDirection: "row", alignItems: "flex-start", gap: isWide ? 24 : 18, marginTop: 28 } : { marginTop: 20 }}>
              <View style={(isWide || isMedium) ? { flex: 1, minWidth: 0 } : undefined}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <Text style={{ fontSize: 19, fontWeight: "800", color: C.ink, flex: 1 }}>Trending startups hiring now</Text>
              <TouchableOpacity style={{ flexDirection: "row", alignItems: "center", gap: 6 }} onPress={() => handleCategorySelect("all")}>
                <Text style={{ fontSize: 13, fontWeight: "700", color: C.slate700 }}>View all</Text>
                <ArrowRight size={14} />
              </TouchableOpacity>
            </View>

            {/* Startup carousel */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16, paddingBottom: 8, paddingRight: 16 }}>
              <StartupCard name="OpenAI" logoElem={<OpenAILogo />} tagline="Building safe & beneficial AGI" websiteUrl="https://openai.com" stats={[{ icon: <PeopleIcon />, value: "15,000+" }, { icon: <BriefcaseIcon />, value: "84" }, { icon: <ShieldIcon />, value: "Private" }]} />
              <StartupCard name="Anthropic" logoElem={<AnthropicLogo />} tagline="AI safety & research lab" websiteUrl="https://anthropic.com" stats={[{ icon: <PeopleIcon />, value: "1,200+" }, { icon: <BriefcaseIcon />, value: "51" }, { icon: <NetworkIcon />, value: "Series B" }]} />
              <StartupCard name="Cursor" logoElem={<CursorLogo />} tagline="AI-first code editor" websiteUrl="https://cursor.com" stats={[{ icon: <PeopleIcon />, value: "65+" }, { icon: <BriefcaseIcon />, value: "28" }, { icon: <NetworkIcon />, value: "Series A" }]} />
              <StartupCard name="Mistral AI" logoElem={<MistralLogo />} tagline="Frontier generative AI models" websiteUrl="https://mistral.ai" stats={[{ icon: <PeopleIcon />, value: "250+" }, { icon: <BriefcaseIcon />, value: "20" }, { icon: <NetworkIcon />, value: "Series B" }]} />
            </ScrollView>

            {/* Job list sections */}
            <SectionHeader title="Trending startup jobs" linkText="View all jobs" onPress={() => handleCategorySelect("trending")} />
            <View style={styles.listCard}>
              {mergedTrendingJobs.slice(0, 5).map((job, idx) => (
                <JobRow key={job.id} job={job} isLast={idx === Math.min(4, mergedTrendingJobs.length - 1)} onPress={() => handleJobClick(job.id)} />
              ))}
            </View>

            <SectionHeader title="Engineering jobs" linkText="View all engineering jobs" onPress={() => handleCategorySelect("engineering")} />
            <View style={styles.listCard}>
              {mergedEngineeringJobs.slice(0, 5).map((job, idx) => (
                <JobRow key={job.id} job={job} isLast={idx === Math.min(4, mergedEngineeringJobs.length - 1)} onPress={() => handleJobClick(job.id)} />
              ))}
            </View>

            <SectionHeader title="Product jobs" linkText="View all product jobs" onPress={() => handleCategorySelect("product")} />
            <View style={styles.listCard}>
              {mergedProductJobs.slice(0, 5).map((job, idx) => (
                <JobRow key={job.id} job={job} isLast={idx === Math.min(4, mergedProductJobs.length - 1)} onPress={() => handleJobClick(job.id)} />
              ))}
            </View>

            <SectionHeader title="Design jobs" linkText="View all design jobs" onPress={() => handleCategorySelect("design")} />
            <View style={styles.listCard}>
              {mergedDesignJobs.slice(0, 5).map((job, idx) => (
                <JobRow key={job.id} job={job} isLast={idx === Math.min(4, mergedDesignJobs.length - 1)} onPress={() => handleJobClick(job.id)} />
              ))}
            </View>

            <View style={{ alignItems: "center", marginTop: 24, marginBottom: 16 }}>
              <TouchableOpacity style={styles.loadMoreBtn} onPress={() => handleCategorySelect("all")} {...(Platform.OS === "web" ? { dataSet: { class: "btn-outline" } } : {})}>
                <Text style={{ fontSize: 13.5, fontWeight: "700", color: C.slate700 }}>Load more jobs</Text>
                <Svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke={C.slate700} strokeWidth={2.2}>
                  <Path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </Svg>
              </TouchableOpacity>
            </View>
              </View>

              <View style={(isWide || isMedium) ? { width: isWide ? 360 : 280 } : { marginTop: 4 }}>
            {/* Widget: inbox sign up */}
            <View style={[styles.card, { marginTop: 8 }]} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
              <Text style={{ fontSize: 17, fontWeight: "800", color: C.ink, marginBottom: 10 }}>Get new jobs in your inbox</Text>
              <Text style={{ fontSize: 13, color: C.slate, marginBottom: 16, fontWeight: "500" }}>Join 50K+ professionals getting AI jobs handpicked daily.</Text>
              <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Enter your email" placeholderTextColor={C.muted} keyboardType="email-address" autoCapitalize="none" />
              <TouchableOpacity style={[styles.pinkBtnLg, { marginTop: 12 }]} {...(Platform.OS === "web" ? { dataSet: { class: "btn-pink" } } : {})}>
                <Text style={styles.pinkBtnLgText}>Sign up</Text>
              </TouchableOpacity>
              <Text style={{ textAlign: "center", fontSize: 12, fontWeight: "700", color: C.muted, marginVertical: 14 }}>or</Text>
              <TouchableOpacity style={styles.outlineBtnLg} {...(Platform.OS === "web" ? { dataSet: { class: "btn-outline" } } : {})}>
                <GoogleIcon />
                <Text style={styles.outlineBtnLgText}>Sign up with Google</Text>
              </TouchableOpacity>
              <Text style={{ fontSize: 11.5, color: C.muted, textAlign: "center", fontWeight: "500", marginTop: 10 }}>No spam. Unsubscribe anytime.</Text>
            </View>

            {/* Widget: level up */}
            <View style={[styles.card, { marginTop: 16 }]} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
              <Text style={{ fontSize: 16, fontWeight: "800", color: C.ink, marginBottom: 16 }}>Level up your job search</Text>
              {[
                { icon: <SearchIcon />, text: "Unique jobs in niche industries" },
                { icon: <DollarIcon />, text: "Set salary & equity upfront" },
                { icon: <FilterIcon />, text: "Personalized job filters" },
                { icon: <ResumeIcon />, text: "Showcase skills beyond a resume" },
                { icon: <RecruiterIcon />, text: "Let founders and recruiters reach out" },
              ].map((item, i) => (
                <View key={i} style={{ flexDirection: "row", alignItems: "flex-start", gap: 12, marginBottom: 16 }}>
                  <View style={{ marginTop: 2 }}>{item.icon}</View>
                  <Text style={{ fontSize: 13, color: C.slate, fontWeight: "500", flex: 1 }}>{item.text}</Text>
                </View>
              ))}
              <TouchableOpacity style={styles.outlineBtnLg} onPress={() => handleCategorySelect("all")} {...(Platform.OS === "web" ? { dataSet: { class: "btn-outline" } } : {})}>
                <Text style={styles.outlineBtnLgText}>Sign up & search</Text>
              </TouchableOpacity>
            </View>

            {/* Widget: know your worth */}
            <View style={[styles.card, { marginTop: 16 }]} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
              <Text style={{ fontSize: 16, fontWeight: "800", color: C.ink, marginBottom: 8 }}>Know your worth</Text>
              <Text style={{ fontSize: 13, color: C.slate, marginBottom: 16, fontWeight: "500" }}>Know your worth. Filter by industry, job title, location & more.</Text>
              <TouchableOpacity style={styles.outlineBtnLg} onPress={() => handleCategorySelect("all")} {...(Platform.OS === "web" ? { dataSet: { class: "btn-outline" } } : {})}>
                <Text style={styles.outlineBtnLgText}>Salary calculator</Text>
              </TouchableOpacity>
            </View>

            {/* Widget: never miss */}
            <View style={[styles.card, { marginTop: 16, backgroundColor: "#fff8f9", borderColor: C.pinkBorder }]} {...(Platform.OS === "web" ? { dataSet: { class: "card" } } : {})}>
              <View style={[styles.envelopeCircle, { marginBottom: 16 }]}>
                <BellIcon />
              </View>
              <Text style={{ fontSize: 16, fontWeight: "800", color: C.ink, marginBottom: 8 }}>Never miss the right opportunity</Text>
              <Text style={{ fontSize: 13, color: C.slate, marginBottom: 16, fontWeight: "500" }}>Get notified when new AI jobs match your interests and skills.</Text>
              <TouchableOpacity style={styles.pinkBtnLg} {...(Platform.OS === "web" ? { dataSet: { class: "btn-pink" } } : {})}>
                <Text style={styles.pinkBtnLgText}>Set up job alerts</Text>
              </TouchableOpacity>
            </View>

            {isLoading && (
              <View style={[styles.listCard, { paddingVertical: 4 }]}>
                <JobRowSkeleton />
                <JobRowSkeleton />
                <JobRowSkeleton />
              </View>
            )}
              </View>
            </View>
          </View>
        )}
        </View>
        <Footer isWide={isWide} />
      </ScrollView>
    </View>
  );
}

// ─── Footer ───
function Footer({ isWide }: { isWide?: boolean }) {
  const year = new Date().getFullYear();
  const columns: { title: string; links: string[] }[] = [
    { title: "Product", links: ["Browse jobs", "Browse companies", "Salary insights", "Post a job", "Pricing"] },
    { title: "Company", links: ["About us", "Careers", "Blog", "Press kit", "Contact"] },
    { title: "Resources", links: ["Resume tips", "Interview guides", "Career advice", "Job alerts", "FAQ"] },
    { title: "Legal", links: ["Privacy policy", "Terms of service", "Cookie policy", "Security"] },
  ];
  const socials: { label: string; icon: React.ReactNode }[] = [
    {
      label: "Twitter",
      icon: (
        <Svg width={17} height={17} viewBox="0 0 24 24" fill="currentColor">
          <Path d="M23.643 4.937c-.835.37-1.732.62-2.675.733.962-.576 1.7-1.49 2.048-2.578-.9.534-1.897.922-2.958 1.13-.85-.904-2.06-1.47-3.4-1.47-2.572 0-4.658 2.086-4.658 4.66 0 .364.042.718.12 1.06-3.873-.195-7.304-2.05-9.602-4.868-.4.69-.63 1.49-.63 2.342 0 1.616.823 3.043 2.072 3.878-.764-.025-1.482-.234-2.11-.583v.06c0 2.257 1.605 4.14 3.737 4.568-.392.106-.803.162-1.227.162-.3 0-.593-.028-.877-.082.593 1.85 2.313 3.198 4.352 3.234-1.595 1.25-3.604 1.995-5.786 1.995-.376 0-.747-.022-1.112-.065 2.062 1.323 4.51 2.096 7.14 2.096 8.57 0 13.255-7.098 13.255-13.254 0-.2-.005-.402-.014-.602.91-.658 1.7-1.477 2.323-2.41z" />
        </Svg>
      ),
    },
    {
      label: "LinkedIn",
      icon: (
        <Svg width={17} height={17} viewBox="0 0 24 24" fill="currentColor">
          <Path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 110-4.125 2.062 2.062 0 010 4.125zM7.114 20.452H3.56V9h3.554v11.452z" />
        </Svg>
      ),
    },
    {
      label: "GitHub",
      icon: (
        <Svg width={17} height={17} viewBox="0 0 24 24" fill="currentColor">
          <Path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.303-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23A11.5 11.5 0 0112 5.803c1.02.005 2.045.138 3.005.404 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.225.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </Svg>
      ),
    },
  ];

  return (
    <View style={styles.footer}>
      <View style={{ width: "100%", maxWidth: CONTENT_MAX, paddingHorizontal: isWide ? 24 : 16 }}>
        {/* Top: brand + newsletter */}
        <View style={isWide ? { flexDirection: "row", justifyContent: "space-between", gap: 40 } : { gap: 28 }}>
          <View style={{ maxWidth: 320 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <View style={styles.brandMark}>
                <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
                  <Path d="M12 2 2 7l10 5 10-5-10-5z" />
                  <Path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                </Svg>
              </View>
              <Text style={{ fontSize: 18, fontWeight: "900", color: C.white, letterSpacing: -0.3 }}>
                Saral<Text style={{ color: C.pink }}>Recruitments</Text>
              </Text>
            </View>
            <Text style={styles.footerTagline}>
              Connecting ambitious talent with the world's fastest-growing AI companies. Salary and equity shown upfront, always.
            </Text>
            <View style={{ flexDirection: "row", gap: 10, marginTop: 20 }}>
              {socials.map((s) => (
                <TouchableOpacity key={s.label} style={styles.footerSocialBtn} {...(Platform.OS === "web" ? { dataSet: { class: "footer-social" } } : {})}>
                  {s.icon}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={isWide ? { flexDirection: "row", gap: 48 } : { gap: 24 }}>
            {columns.map((col) => (
              <View key={col.title} style={{ minWidth: 140 }}>
                <Text style={styles.footerColTitle}>{col.title}</Text>
                {col.links.map((link) => (
                  <TouchableOpacity key={link} style={{ marginBottom: 10 }} {...(Platform.OS === "web" ? { dataSet: { class: "footer-link" } } : {})}>
                    <Text style={styles.footerLinkText}>{link}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>
        </View>

        {/* Bottom bar */}
        <View style={styles.footerDivider} />
        <View style={isWide ? { flexDirection: "row", justifyContent: "space-between", alignItems: "center" } : { gap: 10, alignItems: "flex-start" }}>
          <Text style={styles.footerCopyright}>© {year} Saral Recruitments. All rights reserved.</Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <View style={styles.greenDotLive} />
            <Text style={styles.footerCopyright}>All systems operational</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

// ─── Styles ───
const styles = StyleSheet.create({
  topBar: {
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
    zIndex: 10,
  },
  topBarInner: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandMark: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: C.pink,
    alignItems: "center",
    justifyContent: "center",
  },
  navCta: {
    backgroundColor: C.ink,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  // Hero
  hero: {
    borderRadius: 24,
    overflow: "hidden",
  },
  heroPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 18,
  },
  greenDotLive: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#4ade80" },
  heroTitle: {
    color: C.white,
    fontWeight: "900",
    letterSpacing: -0.8,
    lineHeight: undefined,
    marginBottom: 14,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.82)",
    fontWeight: "500",
    lineHeight: 24,
    marginBottom: 26,
  },
  heroSearch: {
    backgroundColor: C.white,
    borderRadius: 14,
    padding: 8,
    alignItems: "center",
    gap: 8,
    maxWidth: 620,
    width: "100%",
    ...(shadowMd as object),
  },
  heroSearchField: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    height: 46,
    width: "100%",
  },
  heroSearchInput: {
    flex: 1,
    fontSize: 15,
    color: C.ink,
    fontWeight: "500",
    ...(Platform.OS === "web" ? ({ outlineStyle: "none" } as any) : {}),
  },
  heroSearchBtn: {
    backgroundColor: C.pink,
    borderRadius: 10,
    height: 46,
    paddingHorizontal: 22,
    alignItems: "center",
    justifyContent: "center",
    ...(Platform.OS === "web" ? ({ width: "auto" } as any) : { alignSelf: "stretch" }),
  },
  heroStats: {
    flexDirection: "row",
    gap: 14,
    marginTop: 30,
  },
  heroStat: {
    paddingRight: 14,
  },
  heroStatDivider: {
    borderRightWidth: 1,
    borderRightColor: "rgba(255,255,255,0.2)",
  },
  heroStatValue: { color: C.white, fontSize: 24, fontWeight: "900", letterSpacing: -0.5 },
  heroStatLabel: { color: "rgba(255,255,255,0.72)", fontSize: 12.5, fontWeight: "600", marginTop: 2 },
  // Hero data-viz panel
  vizCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    borderRadius: 18,
    padding: 18,
  },
  vizCardHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  vizCardTitle: { color: C.white, fontSize: 14, fontWeight: "800", letterSpacing: 0.2 },
  vizLivePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  vizLiveText: { color: "#ffffff", fontSize: 10.5, fontWeight: "800", letterSpacing: 0.4 },
  vizBarValue: { color: "rgba(255,255,255,0.85)", fontSize: 9.5, fontWeight: "800", marginBottom: 5 },
  vizBarLabel: { flex: 1, textAlign: "center", color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: "700" },
  vizRowLabel: { color: "rgba(255,255,255,0.9)", fontSize: 12.5, fontWeight: "700" },
  vizRowPct: { color: "#ffffff", fontSize: 12.5, fontWeight: "800" },
  vizTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.16)",
    overflow: "hidden",
  },
  // Footer
  footer: {
    width: "100%",
    backgroundColor: C.ink,
    alignItems: "center",
    paddingTop: 48,
    paddingBottom: 28,
    marginTop: 40,
  },
  footerTagline: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 13.5,
    lineHeight: 21,
    fontWeight: "500",
  },
  footerSocialBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
  },
  footerColTitle: {
    color: C.white,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.3,
    marginBottom: 16,
  },
  footerLinkText: {
    color: "rgba(255,255,255,0.62)",
    fontSize: 13.5,
    fontWeight: "500",
  },
  footerDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginVertical: 28,
  },
  footerCopyright: {
    color: "rgba(255,255,255,0.45)",
    fontSize: 12.5,
    fontWeight: "500",
  },
  card: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 20,
    ...(shadowSm as object),
    ...(Platform.OS === "web" ? ({ transition: "transform 0.15s ease, box-shadow 0.15s ease" } as any) : {}),
  },
  listCard: {
    marginTop: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 24,
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  jobRow: {
    paddingVertical: 16,
    paddingHorizontal: 18,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    marginBottom: 10,
    ...(shadowSm as object),
  },
  jobRowBorder: {},
  dirJobRow: {
    paddingVertical: 16,
    paddingHorizontal: 18,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    marginBottom: 10,
    ...(shadowSm as object),
  },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  metaText: { fontSize: 13, color: C.slate, fontWeight: "600" },
  metaDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: C.divider, marginHorizontal: 6 },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: C.border2,
    borderWidth: 1,
    borderColor: C.border3,
    borderRadius: 8,
  },
  badgeText: { fontSize: 12, fontWeight: "700", color: C.slate },
  pinkTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: C.pinkSoft,
    borderWidth: 1,
    borderColor: C.pinkBorder,
    borderRadius: 6,
  },
  pinkTagText: { fontSize: 10.5, fontWeight: "700", color: C.pink },
  typeChip: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: C.border2,
    borderWidth: 1,
    borderColor: C.border3,
    borderRadius: 6,
  },
  typeChipText: { fontSize: 11, fontWeight: "700", color: C.slate },
  hiringPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: C.greenSoft,
    borderWidth: 1,
    borderColor: C.greenBorder,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: "flex-start",
    marginTop: 2,
  },
  greenDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.green },
  hiringText: { color: C.green, fontWeight: "800", fontSize: 10 },
  outlineBtn: {
    height: 36,
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.divider,
    borderRadius: 8,
  },
  outlineBtnText: { fontSize: 12.5, fontWeight: "700", color: C.slate700 },
  pinkBtn: {
    height: 36,
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: C.pink,
    borderRadius: 8,
  },
  pinkBtnText: { fontSize: 12.5, fontWeight: "700", color: C.white },
  outlineBtnLg: {
    height: 44,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.divider,
    borderRadius: 12,
  },
  outlineBtnLgText: { fontSize: 13.5, fontWeight: "800", color: C.slate700 },
  pinkBtnLg: {
    height: 44,
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: C.pink,
    borderRadius: 12,
  },
  pinkBtnLgText: { fontSize: 13.5, fontWeight: "800", color: C.white },
  loadMoreBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 10,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.divider,
    borderRadius: 12,
  },
  input: {
    height: 44,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: C.divider,
    borderRadius: 12,
    fontSize: 14,
    color: C.ink,
    backgroundColor: C.white,
  },
  startupCard: {
    width: 180,
    minHeight: 265,
    padding: 20,
    paddingVertical: 28,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    backgroundColor: C.white,
    alignItems: "center",
    justifyContent: "space-between",
  },
  startupStats: {
    flexDirection: "row",
    width: "100%",
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: C.border2,
  },
  statIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: C.pinkSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  detailHeaderBar: {
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
    backgroundColor: C.white,
  },
  backBtnText: { fontSize: 13, fontWeight: "700", color: C.slate },
  cardTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: C.ink,
    letterSpacing: 0.5,
    borderBottomWidth: 1,
    borderBottomColor: C.border2,
    paddingBottom: 12,
    marginBottom: 16,
  },
  cardTitleSm: {
    fontSize: 15,
    fontWeight: "900",
    color: C.ink,
    letterSpacing: 0.5,
    borderBottomWidth: 1,
    borderBottomColor: C.border2,
    paddingBottom: 10,
  },
  subHeading: { fontSize: 15.5, fontWeight: "700", color: C.ink, marginBottom: 10 },
  bodyText: { fontSize: 14, color: C.slate, fontWeight: "500", lineHeight: 22, marginBottom: 16 },
  bulletRow: { flexDirection: "row", alignItems: "flex-start", gap: 10, marginBottom: 10 },
  bulletDot: { width: 6, height: 6, borderRadius: 3, marginTop: 8 },
  uppercaseMuted: { fontSize: 10, fontWeight: "700", color: C.muted, letterSpacing: 0.5 },
  infoValue: { fontSize: 14.5, fontWeight: "800", color: C.ink, marginTop: 4 },
  envelopeBar: {
    backgroundColor: "#fff8f9",
    borderWidth: 1,
    borderColor: C.pinkBorder,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginTop: 8,
  },
  envelopeCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.pinkBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  linkRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 12 },
  linkText: { fontSize: 12.5, fontWeight: "700", color: C.pink },
  roundCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#e0f7fa",
    borderWidth: 1,
    borderColor: "#b2ebf2",
    alignItems: "center",
    justifyContent: "center",
  },
  viewJobRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: C.border2,
  },
  sidebarTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: C.border2,
    paddingBottom: 12,
    marginBottom: 12,
  },
  sidebarTitle: { fontSize: 15, fontWeight: "900", color: C.ink, letterSpacing: 0.5 },
  filterItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "transparent",
  },
  filterItemActive: {
    backgroundColor: C.pinkSoft,
    borderColor: C.pinkBorder,
  },
  filterItemText: { fontSize: 13, fontWeight: "700", color: C.slate },
});
