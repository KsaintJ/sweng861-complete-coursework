export const GOOGLE_CONFIG = {
  client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
  redirect_uri: `${window.location.origin}/auth/google/callback`,
  scope: 'openid profile email',
  response_type: 'code'
}
