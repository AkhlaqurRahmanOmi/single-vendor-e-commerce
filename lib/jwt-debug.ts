/**
 * JWT Token Debugging Utility
 * Helps debug JWT token contents without needing to verify the signature
 */

export function decodeJWT(token: string): any {
  try {
    // JWT tokens have 3 parts separated by dots: header.payload.signature
    const parts = token.split('.');

    if (parts.length !== 3) {
      console.error('❌ Invalid JWT format - expected 3 parts, got:', parts.length);
      return null;
    }

    // Decode the payload (second part)
    const payload = parts[1];

    // Base64 decode (handle URL-safe base64)
    const decodedPayload = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));

    // Parse JSON
    const parsedPayload = JSON.parse(decodedPayload);

    return parsedPayload;
  } catch (error) {
    console.error('❌ Error decoding JWT:', error);
    return null;
  }
}

export function debugJWTToken(token: string | null) {
  if (!token) {
    console.warn('⚠️ No token provided to debug');
    return;
  }

  console.group('🔍 JWT Token Debug');

  const decoded = decodeJWT(token);

  if (decoded) {
    console.log('📦 Token Payload:', decoded);
    console.log('👤 User ID:', decoded.sub || decoded.userId || decoded.id);
    console.log('📧 Email:', decoded.email);
    console.log('🎭 Roles:', decoded.roles || decoded.role || 'Not found in token');
    console.log('⏰ Issued At:', decoded.iat ? new Date(decoded.iat * 1000).toLocaleString() : 'N/A');
    console.log('⏳ Expires At:', decoded.exp ? new Date(decoded.exp * 1000).toLocaleString() : 'N/A');
    console.log('🏢 Issuer:', decoded.iss || 'N/A');

    // Check if token is expired
    if (decoded.exp) {
      const isExpired = Date.now() >= decoded.exp * 1000;
      console.log('⏱️ Token Status:', isExpired ? '❌ EXPIRED' : '✅ VALID');
    }
  }

  console.groupEnd();

  return decoded;
}
