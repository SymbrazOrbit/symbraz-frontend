// API-aligned mock dashboard stats data
// Shaped to match: { success, statusCode, data: {...}, meta: { timestamp } }
// TODO: Replace with real API calls to GET /users/me (extended) or dedicated stats endpoint

export interface DashboardStats {
  coursesCompleted: number;
  hoursLearned: number;
  certificates: number;
  learningStreak: number;
}

export interface GetDashboardStatsResponse {
  success: boolean;
  statusCode: number;
  data: DashboardStats;
  meta: {
    timestamp: string;
  };
}

// Mock get dashboard stats response - API-aligned
export const getMockDashboardStatsResponse =
  (): GetDashboardStatsResponse => {
    return {
      success: true,
      statusCode: 200,
      data: {
        coursesCompleted: 3,
        hoursLearned: 24.5,
        certificates: 2,
        learningStreak: 5,
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  };
