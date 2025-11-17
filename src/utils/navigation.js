/**
 * Utility functions for navigation between pages
 */

/**
 * Navigate to Edge Computing explanation page
 */
export function goToEdgeComputing() {
  window.location.href = '/edge-computing.html'
}

/**
 * Navigate to Version A
 */
export function goToVersionA() {
  window.location.href = '/?version=A'
}

/**
 * Navigate to Version B
 */
export function goToVersionB() {
  window.location.href = '/?version=B'
}

/**
 * Clear A/B test cookie and get reassigned
 */
export function clearABTestCookie() {
  document.cookie = 'ab-test-group=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT'
  window.location.href = '/'
}


