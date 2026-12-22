import { App as CapApp } from '@capacitor/app'
import { Browser } from '@capacitor/browser'
import { Capacitor } from '@capacitor/core'
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics'
import { LocalNotifications } from '@capacitor/local-notifications'
import { Share } from '@capacitor/share'
import { SplashScreen } from '@capacitor/splash-screen'
import { StatusBar, Style } from '@capacitor/status-bar'

const STUDY_REMINDER_NOTIFICATION_ID = 4201

export function isNativePlatform(): boolean {
  return Capacitor.isNativePlatform()
}

export function getPlatformName(): 'ios' | 'android' | 'web' {
  const p = Capacitor.getPlatform()
  if (p === 'ios' || p === 'android') return p
  return 'web'
}

export async function hapticTap(style: 'light' | 'medium' = 'light'): Promise<void> {
  if (!isNativePlatform()) return
  try {
    await Haptics.impact({
      style: style === 'medium' ? ImpactStyle.Medium : ImpactStyle.Light,
    })
  } catch {
    // ignore unavailable haptics gracefully
  }
}

export async function hapticSelection(): Promise<void> {
  if (!isNativePlatform()) return
  try {
    await Haptics.selectionChanged()
  } catch {
    // ignore
  }
}

export async function hapticSuccess(): Promise<void> {
  if (!isNativePlatform()) return
  try {
    await Haptics.notification({ type: NotificationType.Success })
  } catch {
    // ignore
  }
}

export async function hapticWarning(): Promise<void> {
  if (!isNativePlatform()) return
  try {
    await Haptics.notification({ type: NotificationType.Warning })
  } catch {
    // ignore
  }
}

/**
 * Opens official Australian citation URLs inside native SFSafariViewController (iOS)
 * or Chrome Custom Tabs (Android), keeping users inside the app per Apple Guideline 4.2.
 */
export async function openExternalLink(url: string): Promise<void> {
  if (isNativePlatform()) {
    try {
      await Browser.open({
        url,
        presentationStyle: 'popover',
        toolbarColor: '#fbf8f3',
      })
      return
    } catch {
      // fall through to window.open
    }
  }
  window.open(url, '_blank', 'noopener,noreferrer')
}

export async function shareStudyText(payload: {
  title: string
  text: string
  dialogTitle?: string
}): Promise<'shared' | 'copied' | 'cancelled'> {
  if (isNativePlatform()) {
    try {
      await Share.share({
        title: payload.title,
        text: payload.text,
        dialogTitle: payload.dialogTitle ?? payload.title,
      })
      return 'shared'
    } catch {
      return 'cancelled'
    }
  }

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: payload.title, text: payload.text })
      return 'shared'
    } catch {
      return 'cancelled'
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(payload.text)
      return 'copied'
    } catch {
      return 'cancelled'
    }
  }
  return 'cancelled'
}

export async function syncNativeChrome(theme: 'light' | 'dark'): Promise<void> {
  if (!isNativePlatform()) return
  try {
    await StatusBar.setStyle({
      style: theme === 'dark' ? Style.Dark : Style.Light,
    })
    if (getPlatformName() === 'android') {
      await StatusBar.setBackgroundColor({
        color: theme === 'dark' ? '#1e2639' : '#ffffff',
      })
    }
  } catch {
    // ignore on platforms without StatusBar support
  }
}

export async function hideNativeSplash(): Promise<void> {
  if (!isNativePlatform()) return
  try {
    await SplashScreen.hide()
  } catch {
    // ignore
  }
}

export async function scheduleDailyStudyReminder(
  hour: number,
  minute: number,
): Promise<{ ok: boolean; message: string }> {
  if (!isNativePlatform()) {
    return {
      ok: false,
      message: 'Native daily reminders are available in the iOS and Android mobile apps.',
    }
  }

  try {
    const perms = await LocalNotifications.requestPermissions()
    if (perms.display !== 'granted') {
      return {
        ok: false,
        message: 'Notification permission was denied. Enable notifications in device Settings.',
      }
    }

    await LocalNotifications.cancel({
      notifications: [{ id: STUDY_REMINDER_NOTIFICATION_ID }],
    })

    await LocalNotifications.schedule({
      notifications: [
        {
          id: STUDY_REMINDER_NOTIFICATION_ID,
          title: 'WardWise AU Study Check-In',
          body: 'Take 3 minutes to review a medication card, SI blood test, or acronym drill.',
          schedule: {
            on: { hour, minute },
            repeats: true,
            allowWhileIdle: true,
          },
        },
      ],
    })

    const hh = String(hour).padStart(2, '0')
    const mm = String(minute).padStart(2, '0')
    return { ok: true, message: `Daily study reminder set for ${hh}:${mm}.` }
  } catch {
    return { ok: false, message: 'Could not schedule reminder on this device.' }
  }
}

export async function cancelDailyStudyReminder(): Promise<void> {
  if (!isNativePlatform()) return
  try {
    await LocalNotifications.cancel({
      notifications: [{ id: STUDY_REMINDER_NOTIFICATION_ID }],
    })
  } catch {
    // ignore
  }
}

export function registerNativeBackHandler(onBack: () => boolean): () => void {
  if (!isNativePlatform()) return () => {}
  let removeFn: (() => void) | undefined
  void CapApp.addListener('backButton', ({ canGoBack }) => {
    const handled = onBack()
    if (!handled && !canGoBack) {
      void CapApp.exitApp()
    }
  }).then((handle) => {
    removeFn = () => {
      void handle.remove()
    }
  })

  return () => {
    removeFn?.()
  }
}
