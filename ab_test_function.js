/*
 * This function implements the logic from the updated project_plan.md
 *
 * Logic Order:
 * 1. Check for manual override query parameter (?version=A, ?version=B, or ?version=control)
 * 2. Check for existing A/B test cookie (ab-test-group)
 * 3. Randomly assign any new user (no cookie)
 *
 * V4 FIX: Replaced 'var' with 'let' and 'const' to fix linter errors.
 * 'let' and 'const' are block-scoped, which prevents "already defined" errors.
 *
 * V6 FIX: Corrected cookie format - use 'cookies' object with 'value' and 'attributes' fields.
 * The 'attributes' field should be a string containing cookie attributes like 'Path=/; Max-Age=31536000'.
 */

// Use the new cloudfront-js-2.0 runtime
function handler(event) {
    const request = event.request;
    const cookies = request.cookies;
    const queryParams = request.querystring;

    // Only apply this logic to the homepage
    if (request.uri === '/' || request.uri === '/index.html') {
        // Priority 1: Check for manual override
        if (queryParams.version) {
            const version = queryParams.version.value;
            // Allow override to A, B, or the control page
            if (version === 'A' || version === 'B' || version === 'control') {
                // Set the cookie using cookies object and redirect back to '/'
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
            }
        }

        // Priority 2: Check for existing cookie
        if (cookies['ab-test-group']) {
            const version = cookies['ab-test-group'].value;
            if (version === 'A') {
                request.uri = '/versionA.html';
            } else if (version === 'B') {
                request.uri = '/versionB.html';
            } else {
                // This will catch 'control' or any other value
                request.uri = '/index.html';
            }
            // Return the rewritten request to CloudFront
            return request;
        }

        // Priority 3: Assign New User (no override, no cookie)
        // We'll do a 3-way split (A, B, Control)
        const rand = Math.random();
        let newVersion;
        
        if (rand < 0.33) {
            newVersion = 'A';
        } else if (rand < 0.66) {
            newVersion = 'B';
        } else {
            newVersion = 'control';
        }

        // Set the cookie using cookies object and redirect back to '/'
        const response = {
            statusCode: 302,
            statusDescription: 'Found',
            headers: {
                'location': { 'value': '/' }
            },
            cookies: {
                'ab-test-group': {
                    value: newVersion,
                    attributes: 'Path=/; Max-Age=31536000'
                }
            }
        };
        return response;
    } // else (not the homepage), just pass the request through
    
    return request;
}

