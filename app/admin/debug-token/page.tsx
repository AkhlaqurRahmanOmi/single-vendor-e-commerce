'use client';

import { useEffect, useState } from 'react';
import { tokenStorage } from '@/lib/token-storage';
import { debugJWTToken, decodeJWT } from '@/lib/jwt-debug';

export default function DebugTokenPage() {
  const [tokenInfo, setTokenInfo] = useState<any>(null);
  const [localStorageData, setLocalStorageData] = useState<any>({});

  useEffect(() => {
    // Get token from localStorage
    const accessToken = tokenStorage.getAccessToken();
    const user = tokenStorage.getUser();
    const roles = tokenStorage.getRoles();
    const permissions = tokenStorage.getPermissions();

    // Decode JWT
    const decoded = accessToken ? decodeJWT(accessToken) : null;

    setTokenInfo(decoded);
    setLocalStorageData({
      hasAccessToken: !!accessToken,
      accessTokenPreview: accessToken ? accessToken.substring(0, 50) + '...' : 'None',
      user,
      roles,
      permissions,
    });

    // Also log to console
    console.group('🔍 Current Authentication State');
    console.log('Access Token:', accessToken ? 'Present' : 'Missing');
    console.log('User:', user);
    console.log('Roles in LocalStorage:', roles);
    console.log('Permissions:', permissions);
    if (accessToken) {
      debugJWTToken(accessToken);
    }
    console.groupEnd();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">JWT Token Debugger</h1>

      <div className="space-y-6">
        {/* LocalStorage Data */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">LocalStorage Data</h2>
          <div className="space-y-2">
            <div>
              <strong>Has Access Token:</strong>{' '}
              <span className={localStorageData.hasAccessToken ? 'text-green-600' : 'text-red-600'}>
                {localStorageData.hasAccessToken ? 'Yes ✓' : 'No ✗'}
              </span>
            </div>
            <div>
              <strong>Token Preview:</strong>
              <pre className="bg-gray-100 p-2 rounded text-xs mt-1 overflow-x-auto">
                {localStorageData.accessTokenPreview}
              </pre>
            </div>
            <div>
              <strong>User:</strong>
              <pre className="bg-gray-100 p-2 rounded text-xs mt-1 overflow-x-auto">
                {JSON.stringify(localStorageData.user, null, 2)}
              </pre>
            </div>
            <div>
              <strong>Roles in LocalStorage:</strong>
              <pre className="bg-gray-100 p-2 rounded text-xs mt-1 overflow-x-auto">
                {JSON.stringify(localStorageData.roles, null, 2)}
              </pre>
            </div>
          </div>
        </div>

        {/* JWT Token Payload */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">JWT Token Payload (Decoded)</h2>
          {tokenInfo ? (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <strong>User ID:</strong>
                  <p className="text-gray-700">{tokenInfo.sub || tokenInfo.userId || tokenInfo.id || 'Not found'}</p>
                </div>
                <div>
                  <strong>Email:</strong>
                  <p className="text-gray-700">{tokenInfo.email || 'Not found'}</p>
                </div>
                <div>
                  <strong>Issued At:</strong>
                  <p className="text-gray-700">
                    {tokenInfo.iat ? new Date(tokenInfo.iat * 1000).toLocaleString() : 'N/A'}
                  </p>
                </div>
                <div>
                  <strong>Expires At:</strong>
                  <p className="text-gray-700">
                    {tokenInfo.exp ? new Date(tokenInfo.exp * 1000).toLocaleString() : 'N/A'}
                  </p>
                </div>
              </div>

              {/* Critical: Roles in JWT */}
              <div className="mt-4 p-4 border-2 border-yellow-500 rounded bg-yellow-50">
                <strong className="text-lg">🎭 Roles in JWT Token:</strong>
                <pre className="bg-white p-3 rounded text-sm mt-2 overflow-x-auto">
                  {JSON.stringify(tokenInfo.roles || tokenInfo.role || 'NOT FOUND - THIS IS THE PROBLEM!', null, 2)}
                </pre>
                {!tokenInfo.roles && !tokenInfo.role && (
                  <div className="mt-3 text-red-600 font-semibold">
                    ⚠️ WARNING: Your JWT token does NOT contain roles! This is why you're getting 403 errors.
                    <br />
                    💡 The backend needs roles embedded in the JWT token for authorization.
                  </div>
                )}
              </div>

              {/* Full Token Payload */}
              <div className="mt-4">
                <strong>Full Token Payload:</strong>
                <pre className="bg-gray-100 p-3 rounded text-xs mt-2 overflow-x-auto max-h-96">
                  {JSON.stringify(tokenInfo, null, 2)}
                </pre>
              </div>

              {/* Token Status */}
              {tokenInfo.exp && (
                <div className="mt-4">
                  <strong>Token Status:</strong>
                  <p className={Date.now() >= tokenInfo.exp * 1000 ? 'text-red-600' : 'text-green-600'}>
                    {Date.now() >= tokenInfo.exp * 1000 ? '❌ EXPIRED' : '✅ VALID'}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-red-600">No token found or unable to decode</p>
          )}
        </div>

        {/* Recommendations */}
        <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4 text-blue-800">🔧 Next Steps</h2>
          <ol className="list-decimal list-inside space-y-2 text-blue-900">
            <li>
              Check if "Roles in JWT Token" above shows roles. If it says "NOT FOUND", your backend JWT generation needs
              to be fixed.
            </li>
            <li>Your backend must include roles when creating the JWT token (in the payload).</li>
            <li>
              After fixing the backend, logout and login again to get a new token with roles embedded.
            </li>
            <li>The backend should expect roles as either: "roles": ["admin"] or "role": "admin"</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
