import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { StatusBar, Style } from '@capacitor/status-bar';

export const isNative = (): boolean => Capacitor.isNativePlatform();

export async function hapticLight(): Promise<void> {
  if (!isNative()) return;
  try {
    await Haptics.impact({ style: ImpactStyle.Light });
  } catch {
    // Sin soporte háptico en este dispositivo
  }
}

export async function hapticSuccess(): Promise<void> {
  if (!isNative()) return;
  try {
    await Haptics.notification({ type: NotificationType.Success });
  } catch {
    // Ignorar
  }
}

export async function hapticError(): Promise<void> {
  if (!isNative()) return;
  try {
    await Haptics.notification({ type: NotificationType.Error });
  } catch {
    // Ignorar
  }
}

export async function syncStatusBarTheme(isDark: boolean): Promise<void> {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', isDark ? '#091714' : '#059669');
  }

  if (!isNative()) return;
  try {
    await StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light });
    await StatusBar.setBackgroundColor({ color: isDark ? '#091714' : '#F8FAF7' });
  } catch {
    // Ignorar en plataformas que no lo soporten
  }
}

export function listenBackButton(handler: () => boolean): () => void {
  if (!isNative()) return () => {};

  let active = true;
  let removeFn: (() => Promise<void>) | null = null;

  CapApp.addListener('backButton', ({ canGoBack }) => {
    const handled = handler();
    if (!handled && !canGoBack) {
      void CapApp.exitApp();
    }
  }).then((listener) => {
    if (!active) {
      void listener.remove();
    } else {
      removeFn = () => listener.remove();
    }
  });

  return () => {
    active = false;
    if (removeFn) void removeFn();
  };
}
