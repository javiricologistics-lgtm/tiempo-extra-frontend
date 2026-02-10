export const base44 = {
  auth: {
    me: async () => null,
    logout: async () => {}   // ← ESTA FUNCIÓN ES LA QUE FALTABA
  },
  appLogs: {
    logUserInApp: async () => {}
  },
  analytics: {
    track: async () => {}
  }
};