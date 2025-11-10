// This is the shared module Alex and Jordan refactored.
// It can be imported by both the dashboard API and the new CSV API.

// A mock database to simulate the customer's data
const MOCK_DB = {
  dashboard_1: [
    { id: 1, user: "Tom", action: "login", value: 100 },
    { id: 2, user: "Jennifer", action: "view_report", value: 150 },
    { id: 3, user: "Analyst", action: "query", value: 75 },
    { id: 4, user: "Sales", action: "export_data", value: 0 },
  ],
  dashboard_8: [
    { id: 101, item: "Widget A", revenue: 5000, region: "East" },
    { id: 102, item: "Widget B", revenue: 2500, region: "West" },
    // This is the data that caused the encoding bug
    { id: 103, item: "Café Machine", revenue: 7200, region: "South" },
  ],
};

/**
 * Fetches data for a given dashboard, applying filters.
 * This is the SINGLE source of truth for dashboard data.
 */
export async function getDashboardData(dashboardId, filters) {
  console.log(`[Shared Module] Running query for ${dashboardId} with filters:`, filters);
  
  let data = MOCK_DB[dashboardId] || [];

  // In a real app, this would be a complex SQL/NoSQL query builder
  if (filters && filters.region) {
    data = data.filter(row => row.region === filters.region);
  }
  
  // Simulates an async database call
  return Promise.resolve(data);
}