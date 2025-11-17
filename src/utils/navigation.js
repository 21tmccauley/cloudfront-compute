/**
 * Utility functions for navigation, especially related to A/B test cookie management
 */

/**
 * Navigates to the hub page (informational landing page)
 * Uses query parameter to tell CloudFront function to clear cookie and serve hub
 */
export function goToHome() {
  // Navigate to hub page via query parameter - CloudFront will clear cookie and redirect
  window.location.href = '/?version=hub';
}

