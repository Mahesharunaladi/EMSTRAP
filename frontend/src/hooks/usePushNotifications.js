import { useEffect } from 'react'
import {
  initPushNotificationChannels,
  syncDriverFcmToken,
  syncFcmTokenToServer,
  triggerLocalBuzzerNotification
} from '../utils/notificationChannels'

export default function usePushNotifications({ autoInit = true } = {}) {
  useEffect(() => {
    if (autoInit) {
      initPushNotificationChannels().catch(() => {})
    }
  }, [autoInit])

  return {
    initPushNotificationChannels,
    syncFcmTokenToServer,
    syncDriverFcmToken,
    triggerLocalBuzzerNotification,
  }
}
