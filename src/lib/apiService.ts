// apiService.ts (Example frontend file)
// This service calls the backend running at http://127.0.0.1:8000/api/data

/**
 * Defines the expected structure of the JSON response from the backend.
 */
interface ApiResponse {
    message: string;
    status: string;
    timestamp: string;
    data: { id: number; name: string; completed: boolean }[];
}

/**
 * Fetches data from the backend server.
 * @returns A Promise that resolves to ApiResponse if successful, or null on failure.
 */
export async function fetchData(): Promise<ApiResponse | null> {
    // Note: The URL matches the route defined in your 'server.ts' file
    const backendUrl = 'http://127.0.0.1:8000/api/data';
    
    try {
        const response = await fetch(backendUrl);

        if (!response.ok) {
            // Throws an error for 4xx or 5xx status codes
            console.error(`Fetch failed with status: ${response.status}`);
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data: ApiResponse = await response.json();
        console.log("Data successfully retrieved from the backend.");
        return data;
    } catch (error) {
        // This catches 'Network Error' if the backend is not running, 
        // or the custom error thrown above.
        console.error('API Call Failed:', (error as Error).message);
        return null;
    }
}

// Example usage (you would typically call this from a component):
// fetchData().then(data => {
//     if (data) {
//         console.log("Received data items:", data.data);
//     }
// });
