import Contact from "../models/contact.js";
import Job from "../models/job.js";
import Application from "../models/jobApplication.js";
import SubscribeModel from "../models/subscribe.js";
import Team from "../models/team.js";
import User from "../models/user.js";

export const getDashboardData = async (req, res) => {
  try {
    const { timeRange = "7d" } = req.query;

    const now = new Date();
    let startDate;

    switch (timeRange) {
      case "7d":
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "30d":
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case "90d":
        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    }

    const [
      totalContacts,
      totalJobs,
      totalApplications,
      totalSubscribers,
      totalTeamMembers,
      totalUsers,
      recentContacts,
      recentApplications,
      recentSubscribers,
      activeJobs,
      topPerformingJobs,
      monthlyStats,
      weeklyStats,
    ] = await Promise.all([
      Contact.countDocuments(),
      Job.countDocuments(),
      Application.countDocuments(),
      SubscribeModel.countDocuments(),
      Team.countDocuments(),
      User.countDocuments(),

      Contact.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name email message createdAt"),

      Application.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("job", "title")
        .select("applicantName email job createdAt status"),

      SubscribeModel.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("email createdAt"),

      Job.find({ status: "active" })
        .sort({ createdAt: -1 })
        .limit(10)
        .select("title description createdAt requirements"),

      Job.aggregate([
        {
          $lookup: {
            from: "applications",
            localField: "_id",
            foreignField: "job",
            as: "applications",
          },
        },
        {
          $addFields: {
            applicationCount: { $size: "$applications" },
          },
        },
        {
          $sort: { applicationCount: -1 },
        },
        {
          $limit: 5,
        },
        {
          $project: {
            title: 1,
            applicationCount: 1,
            createdAt: 1,
            status: 1,
          },
        },
      ]),

      Contact.aggregate([
        {
          $match: {
            createdAt: {
              $gte: new Date(now.getTime() - 6 * 30 * 24 * 60 * 60 * 1000),
            },
          },
        },
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        {
          $sort: { "_id.year": 1, "_id.month": 1 },
        },
      ]),

      Contact.aggregate([
        {
          $match: {
            createdAt: {
              $gte: new Date(now.getTime() - 4 * 7 * 24 * 60 * 60 * 1000),
            },
          },
        },
        {
          $group: {
            _id: {
              week: { $week: "$createdAt" },
              year: { $year: "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        {
          $sort: { "_id.year": 1, "_id.week": 1 },
        },
      ]),
    ]);

    const [
      contactsInRange,
      jobsInRange,
      applicationsInRange,
      subscribersInRange,
    ] = await Promise.all([
      Contact.countDocuments({ createdAt: { $gte: startDate } }),
      Job.countDocuments({ createdAt: { $gte: startDate } }),
      Application.countDocuments({ createdAt: { $gte: startDate } }),
      SubscribeModel.countDocuments({ createdAt: { $gte: startDate } }),
    ]);

    const previousPeriodStart = new Date(
      startDate.getTime() - (now.getTime() - startDate.getTime())
    );
    const [
      previousContacts,
      previousJobs,
      previousApplications,
      previousSubscribers,
    ] = await Promise.all([
      Contact.countDocuments({
        createdAt: { $gte: previousPeriodStart, $lt: startDate },
      }),
      Job.countDocuments({
        createdAt: { $gte: previousPeriodStart, $lt: startDate },
      }),
      Application.countDocuments({
        createdAt: { $gte: previousPeriodStart, $lt: startDate },
      }),
      SubscribeModel.countDocuments({
        createdAt: { $gte: previousPeriodStart, $lt: startDate },
      }),
    ]);

    const calculateChange = (current, previous) => {
      if (previous === 0) return current > 0 ? 100 : 0;
      return Math.round(((current - previous) / previous) * 100);
    };

    const recentActivity = await Promise.all([
      Contact.find()
        .sort({ createdAt: -1 })
        .limit(3)
        .select("name email createdAt")
        .then((contacts) =>
          contacts.map((c) => ({
            type: "contact",
            message: `New contact from ${c.name}`,
            time: c.createdAt,
            data: c,
          }))
        ),

      Application.find()
        .sort({ createdAt: -1 })
        .limit(3)
        .populate("job", "title")
        .select("applicantName job createdAt")
        .then((apps) =>
          apps.map((a) => ({
            type: "application",
            message: `New application for ${
              a.job?.title || "Unknown Position"
            }`,
            time: a.createdAt,
            data: a,
          }))
        ),

      Job.find()
        .sort({ createdAt: -1 })
        .limit(2)
        .select("title createdAt")
        .then((jobs) =>
          jobs.map((j) => ({
            type: "job",
            message: `New job posted: ${j.title}`,
            time: j.createdAt,
            data: j,
          }))
        ),
    ]);

    const allActivity = [
      ...recentActivity[0],
      ...recentActivity[1],
      ...recentActivity[2],
    ]
      .sort((a, b) => new Date(b.time) - new Date(a.time))
      .slice(0, 10);

    const dashboardData = {
      totalContacts,
      totalJobs,
      totalApplications,
      totalSubscribers,
      totalTeamMembers,
      totalUsers,

      changes: {
        contacts: calculateChange(contactsInRange, previousContacts),
        jobs: calculateChange(jobsInRange, previousJobs),
        applications: calculateChange(
          applicationsInRange,
          previousApplications
        ),
        subscribers: calculateChange(subscribersInRange, previousSubscribers),
      },

      recentContacts,
      recentApplications,
      recentSubscribers,
      recentActivity: allActivity,

      activeJobs,
      topPerformingJobs,

      monthlyStats: monthlyStats.map((stat) => ({
        month: `${stat._id.year}-${stat._id.month.toString().padStart(2, "0")}`,
        contacts: stat.count,
      })),

      weeklyStats: weeklyStats.map((stat) => ({
        week: `${stat._id.year}-W${stat._id.week}`,
        contacts: stat.count,
      })),

      metrics: {
        averageApplicationsPerJob:
          totalJobs > 0 ? Math.round(totalApplications / totalJobs) : 0,
        contactToSubscriberRatio:
          totalContacts > 0
            ? Math.round((totalSubscribers / totalContacts) * 100)
            : 0,
        activeJobsPercentage:
          totalJobs > 0 ? Math.round((activeJobs.length / totalJobs) * 100) : 0,
      },

      timeRange,
      generatedAt: new Date(),
    };

    res.status(200).json(dashboardData);
  } catch (err) {
    console.error("Dashboard fetch error:", err);
    res.status(500).json({
      message: "Failed to fetch dashboard stats",
      error: err.message,
    });
  }
};

export const getDashboardChartData = async (req, res) => {
  try {
    const { type = "contacts", period = "30d" } = req.query;

    const now = new Date();
    let startDate;
    let groupBy;

    switch (period) {
      case "7d":
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        groupBy = { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } };
        break;
      case "30d":
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        groupBy = { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } };
        break;
      case "90d":
        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        groupBy = { $dateToString: { format: "%Y-%U", date: "$createdAt" } };
        break;
      default:
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        groupBy = { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } };
    }

    let Model;
    switch (type) {
      case "contacts":
        Model = Contact;
        break;
      case "applications":
        Model = Application;
        break;
      case "jobs":
        Model = Job;
        break;
      case "subscribers":
        Model = SubscribeModel;
        break;
      default:
        Model = Contact;
    }

    const chartData = await Model.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate },
        },
      },
      {
        $group: {
          _id: groupBy,
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    res.status(200).json({
      type,
      period,
      data: chartData.map((item) => ({
        date: item._id,
        value: item.count,
      })),
    });
  } catch (err) {
    console.error("Chart data fetch error:", err);
    res.status(500).json({
      message: "Failed to fetch chart data",
      error: err.message,
    });
  }
};
