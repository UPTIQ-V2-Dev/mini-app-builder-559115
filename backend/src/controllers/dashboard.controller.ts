import { dashboardService } from '../services/index.ts';
import ApiError from '../utils/ApiError.ts';
import catchAsyncWithAuth from '../utils/catchAsyncWithAuth.ts';
import httpStatus from 'http-status';

const getDashboardStats = catchAsyncWithAuth(async (req, res) => {
    const userId = req.user.id;
    const stats = await dashboardService.getDashboardStats(userId);
    res.send(stats);
});

const getRecentActivity = catchAsyncWithAuth(async (req, res) => {
    const userId = req.user.id;
    const activities = await dashboardService.getRecentActivity(userId);
    res.send(activities);
});

export default {
    getDashboardStats,
    getRecentActivity
};