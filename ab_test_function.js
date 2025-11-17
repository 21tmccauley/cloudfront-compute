/*
 * CloudFront Function for A/B Testing - Edge Computing Demo
 *
 * Updated Logic Order:
 * 1. Check for manual override query parameter (?version=A, ?version=B, or ?version=hub) - set cookie and redirect
 * 2. Check for existing A/B test cookie (ab-test-group) - redirect to assigned version (demonstrates persistence)
 * 3. If no cookie and no query param - automatically assign A or B (50/50 random split)
 *
 * This demonstrates edge computing:
 * - Automatic assignment happens at CloudFront edge locations (< 1ms latency)
 * - Cookie persistence ensures users see the same version on return visits
 * - Manual overrides allow testing specific versions or accessing the hub page
 */

// Use the new cloudfront-js-2.0 runtime
function handler(event) {
    const request = event.request;
    const cookies = request.cookies;
    const queryParams = request.querystring;

    // Only apply this logic to the homepage
    if (request.uri === '/' || request.uri === '/index.html') {
        // Priority 1: Check for manual override query parameter
        // This allows explicit testing and demonstration of edge computing
        if (queryParams.version) {
            const version = queryParams.version.value;
            // Allow override to A, B, or hub (which shows hub page)
            if (version === 'A' || version === 'B') {
                // Set the cookie using cookies object and redirect
                // This demonstrates edge computing - logic runs at edge, sets cookie, redirects
                const response = {
                    statusCode: 302,
                    statusDescription: 'Found',
                    headers: {
                        'location': { 'value': '/' }
                    },
                    cookies: {
                        'ab-test-group': {
                            value: version,
                            attributes: 'Path=/; Max-Age=31536000'
                        }
                    }
                };
                return response;
            } else if (version === 'hub') {
                // Clear cookie and redirect to hub page
                const response = {
                    statusCode: 302,
                    statusDescription: 'Found',
                    headers: {
                        'location': { 'value': '/hub.html' }
                    },
                    cookies: {
                        'ab-test-group': {
                            value: '',
                            attributes: 'Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT'
                        }
                    }
                };
                return response;
            }
        }

        // Priority 2: Check for existing cookie
        // If user has been assigned before, redirect to their version
        // This demonstrates cookie persistence - key feature of edge computing
        if (cookies['ab-test-group'] && cookies['ab-test-group'].value) {
            const version = cookies['ab-test-group'].value;
            if (version === 'A') {
                request.uri = '/versionA.html';
            } else if (version === 'B') {
                request.uri = '/versionB.html';
            }
            // Return the rewritten request to CloudFront
            // Edge computing in action - request modified before serving content
            return request;
        }

        // Priority 3: No cookie and no query param - automatically assign A or B
        // This demonstrates edge computing: automatic assignment happens at the edge
        // Generate random number (0-1) for 50/50 split
        const random = Math.random();
        const assignedVersion = random < 0.5 ? 'A' : 'B';
        
        // Set cookie with assigned version and redirect
        // Edge computing in action: assignment + cookie setting at edge
        const response = {
            statusCode: 302,
            statusDescription: 'Found',
            headers: {
                'location': { 'value': '/' }
            },
            cookies: {
                'ab-test-group': {
                    value: assignedVersion,
                    attributes: 'Path=/; Max-Age=31536000'
                }
            }
        };
        return response;
    } // else (not the homepage), just pass the request through
    
    return request;
}

