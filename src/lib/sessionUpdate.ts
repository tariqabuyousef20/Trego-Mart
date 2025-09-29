// Helper function to update session data manually
export const updateSessionData = (updatedUserData: Record<string, unknown>) => {
    // Try to update the session object if possible
    if (typeof window !== 'undefined') {
        // Store updated data in a way that can be accessed by components
        // Include email to ensure proper user isolation
        localStorage.setItem('sessionUpdate', JSON.stringify({
            ...updatedUserData,
            _lastSessionUpdate: Date.now(),
            email: updatedUserData.email // Ensure email is included for user verification
        }))

        // Dispatch a custom event to notify components of session update
        window.dispatchEvent(new CustomEvent('sessionUpdated', {
            detail: updatedUserData
        }))
    }
}

export const getSessionUpdate = () => {
    if (typeof window !== 'undefined') {
        const sessionUpdate = localStorage.getItem('sessionUpdate')
        if (sessionUpdate) {
            try {
                const parsed = JSON.parse(sessionUpdate)
                // Check if update is recent (within 1 hour)
                if (parsed._lastSessionUpdate && (Date.now() - parsed._lastSessionUpdate) < 60 * 60 * 1000) {
                    return parsed
                }
            } catch (error) {
                console.warn('Failed to parse session update:', error)
            }
        }
    }
    return null
}
