# Bloom — Plan

## Ship to Google Play Store

### 1. Google Play Console account
- [ ] Sign up at https://play.google.com/console (~$25 one-time fee)
- [ ] Complete identity verification (1–2 days, kick off early)

### 2. EAS Build setup
- [ ] `npm install -g eas-cli`
- [ ] `eas login`
- [ ] `eas build:configure` (creates `eas.json`)

### 3. Production build
- [ ] `eas build --platform android --profile production`
- [ ] Cloud build (~20 min) → produces signed `.aab`

### 4. Store listing assets
- [ ] App name + short description (80 chars) + full description (4000 chars)
- [ ] Screenshots: 2–8, phone + tablet sizes
- [ ] Feature graphic: 1024×500 PNG/JPG
- [ ] App icon: 512×512 PNG
- [ ] **Privacy policy** hosted at a public URL (mandatory)
- [ ] Content rating questionnaire
- [ ] Data Safety section (declare any collected data truthfully)

### 5. Submit
- [ ] `eas submit --platform android` (or upload `.aab` manually)
- [ ] First review: 1–7 days

### Watch-outs (pregnancy/health app)
- Add clear "not medical advice" disclaimer in-app and listing
- Privacy policy must cover any health data, notifications, analytics
- Content rating likely 12+ — answer honestly
- If using HealthKit-equivalent data or sensitive permissions, expect extra review

### Suggested order
Kick off #1 today (verification takes days), draft #4 in parallel, then #2–3 once verified.

---

## Apple App Store
TBD — separate flow, requires Apple Developer Program ($99/year). Add when ready.
