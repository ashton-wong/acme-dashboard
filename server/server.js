import express from 'express';
import cors from 'cors'; // Added to allow requests from the React app
import { stringify } from 'csv-stringify';
import { getDashboardData } from './shared/query-module.js';

const app = express();
const PORT = 3001;

// Use CORS to allow our React app (on a different port) to make requests
app.use(cors());

// --- THE REFACTORED "BEFORE" ENDPOINT ---
app.get('/api/dashboard-data/:dashboardId', async (req, res) => {
  const { dashboardId } = req.params;
  const filters = req.query; // e.g., ?region=East
  
  const data = await getDashboardData(dashboardId, filters);
  res.json(data);
});

// --- THE "AFTER" NEW FEATURE ENDPOINT ---
app.get('/api/download-csv/:dashboardId', async (req, res) => {
  try {
    const { dashboardId } = req.params;
    const filters = req.query;
    
    // 1. Get data using the shared module
    const data = await getDashboardData(dashboardId, filters);

    if (!data || data.length === 0) {
      return res.status(404).send("No data found for this dashboard.");
    }

    // 2. Set headers for file download
    const filename = `${dashboardId}-export-${Date.now()}.csv`;
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    // 3. FIX: Add the UTF-8 BOM for Excel
    res.write('\uFEFF');

    // 4. FIX: Stream the results
    const stringifier = stringify({ header: true });
    
    stringifier.pipe(res);

    // 5. Write data rows to the stream
    data.forEach(row => {
      stringifier.write(row);
    });

    // 6. Finish the stream
    stringifier.end();

  } catch (error) {
    console.error("CSV Export Failed:", error);
    res.status(500).send("Error exporting CSV");
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));