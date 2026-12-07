import {
  getDashboardStats,
} from "../services/analyticsService.js";

export async function getAnalytics(req, res) {
  const data = await getDashboardStats();

  res.json({ success: true, data });
}