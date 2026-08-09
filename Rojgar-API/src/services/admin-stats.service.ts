import { UserModel } from "../models/user.model";
import { JobModel } from "../models/job.model";
import { CompanyModel } from "../models/company.model";
import { ApplicationModel } from "../models/application.model";
import { ApplicationMongoRepository } from "../repositories/application.repository";

const applicationRepository = new ApplicationMongoRepository();

function monthBounds(offsetMonths = 0) {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() - offsetMonths, 1);
    const end = new Date(now.getFullYear(), now.getMonth() - offsetMonths + 1, 1);
    return { start, end };
}

async function percentChange(model: any, extraFilter: Record<string, any> = {}) {
    const thisMonth = monthBounds(0);
    const lastMonth = monthBounds(1);
    const [current, previous] = await Promise.all([
        model.countDocuments({ ...extraFilter, createdAt: { $gte: thisMonth.start, $lt: thisMonth.end } }),
        model.countDocuments({ ...extraFilter, createdAt: { $gte: lastMonth.start, $lt: lastMonth.end } })
    ]);
    if (previous === 0) return current > 0 ? 100 : 0;
    return Number((((current - previous) / previous) * 100).toFixed(1));
}

export class AdminStatsService {
    async getDashboardStats() {
        const [totalCompanies, activeJobs, totalUsers, totalApplications] = await Promise.all([
            CompanyModel.countDocuments(),
            JobModel.countDocuments({ status: "Published" }),
            UserModel.countDocuments({ role: "user" }),
            ApplicationModel.countDocuments()
        ]);

        const [companiesChange, jobsChange, usersChange, applicationsChange] = await Promise.all([
            percentChange(CompanyModel),
            percentChange(JobModel, { status: "Published" }),
            percentChange(UserModel, { role: "user" }),
            percentChange(ApplicationModel)
        ]);

        // growth trends — jobs vs applications posted per month, last 8 months
        const [jobsByMonth, applicationsByMonth] = await Promise.all([
            this.countByMonth(JobModel, 8),
            applicationRepository.countByMonth(8)
        ]);

        // candidate success rate + avg time to hire, from real Hired applications
        const hiredApps = await ApplicationModel.find({ status: "Hired" });
        const totalDecided = await ApplicationModel.countDocuments({
            status: { $in: ["Hired", "Rejected"] }
        });
        const candidateSuccessRate = totalDecided
            ? Number(((hiredApps.length / totalDecided) * 100).toFixed(1))
            : 0;
        const avgTimeToHireDays = hiredApps.length
            ? Math.round(
                  hiredApps.reduce((sum, app: any) => {
                      const days =
                          (new Date(app.updatedAt).getTime() - new Date(app.createdAt).getTime()) /
                          (1000 * 60 * 60 * 24);
                      return sum + days;
                  }, 0) / hiredApps.length
              )
            : 0;

        // recent activity — latest event across the four collections
        const [recentUser, recentJob, recentCompany, recentApplication] = await Promise.all([
            UserModel.findOne({ role: "user" }).sort({ createdAt: -1 }),
            JobModel.findOne().sort({ createdAt: -1 }),
            CompanyModel.findOne().sort({ createdAt: -1 }),
            ApplicationModel.findOne().sort({ createdAt: -1 }).populate("user", "firstName lastName").populate("job", "title company")
        ]);

        const recentActivity = [
            recentUser && {
                type: "user_registered",
                title: `${recentUser.firstName} ${recentUser.lastName} registered as a new candidate.`,
                time: recentUser.createdAt
            },
            recentJob && {
                type: "job_posted",
                title: `${recentJob.company} posted a new job opening: ${recentJob.title}.`,
                time: recentJob.createdAt
            },
            recentApplication && {
                type: "application_submitted",
                title: `${(recentApplication as any).user?.firstName || "A candidate"} applied for ${
                    (recentApplication as any).job?.title || "a role"
                }.`,
                time: recentApplication.createdAt
            },
            recentCompany && {
                type: "company_added",
                title: `${recentCompany.name} was added to the platform.`,
                time: recentCompany.createdAt
            }
        ]
            .filter(Boolean)
            .sort((a: any, b: any) => new Date(b.time).getTime() - new Date(a.time).getTime());

        return {
            totals: {
                totalCompanies,
                activeJobs,
                totalUsers,
                totalApplications
            },
            changes: {
                totalCompanies: companiesChange,
                activeJobs: jobsChange,
                totalUsers: usersChange,
                totalApplications: applicationsChange
            },
            growthTrends: { jobs: jobsByMonth, applications: applicationsByMonth },
            candidateSuccessRate,
            avgTimeToHireDays,
            recentActivity
        };
    }

    async getReportsStats() {
        const totalApplications = await ApplicationModel.countDocuments();
        const [hired, rejected] = await Promise.all([
            ApplicationModel.countDocuments({ status: "Hired" }),
            ApplicationModel.countDocuments({ status: "Rejected" })
        ]);
        const hiringRate = totalApplications ? Number(((hired / totalApplications) * 100).toFixed(1)) : 0;
        const dropOffRate = totalApplications ? Number(((rejected / totalApplications) * 100).toFixed(1)) : 0;

        const activeJobs = await JobModel.countDocuments({ status: "Published" });
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        const newThisWeek = await JobModel.countDocuments({ status: "Published", createdAt: { $gte: weekAgo } });

        const applicationsChange = await percentChange(ApplicationModel);

        const monthlyApplications = await applicationRepository.countByMonth(6);

        const sourceCounts = await applicationRepository.countBySource();
        const sourceTotal = Object.values(sourceCounts).reduce((a, b) => a + b, 0) || 1;
        const hiringSources = Object.entries(sourceCounts).map(([source, count]) => ({
            source,
            percent: Number(((count / sourceTotal) * 100).toFixed(1))
        }));

        const [newJobsByMonth, closedJobsByMonth] = await Promise.all([
            this.countByMonth(JobModel, 6),
            this.countByMonth(JobModel, 6, { status: "Closed" }, "updatedAt")
        ]);

        const topCompanies = await applicationRepository.topHiringCompanies(4);
        const topHiringPartners = topCompanies.map((c) => ({
            company: c.company,
            hires: c.hires,
            tier:
                c.hires > 100
                    ? "High Volume"
                    : c.hires > 50
                    ? "Premium"
                    : c.hires > 20
                    ? "Steady Growth"
                    : "Emerging"
        }));

        return {
            hiringRate,
            dropOffRate,
            activeJobs,
            newJobsThisWeek: newThisWeek,
            totalApplications,
            applicationsChange,
            monthlyApplications,
            hiringSources,
            monthlyJobTrends: { new: newJobsByMonth, closed: closedJobsByMonth },
            topHiringPartners
        };
    }

    private async countByMonth(
        model: any,
        months: number,
        extraMatch: Record<string, any> = {},
        dateField = "createdAt"
    ): Promise<{ month: string; count: number }[]> {
        const since = new Date();
        since.setMonth(since.getMonth() - (months - 1));
        since.setDate(1);
        since.setHours(0, 0, 0, 0);

        const results = await model.aggregate([
            { $match: { ...extraMatch, [dateField]: { $gte: since } } },
            {
                $group: {
                    _id: { year: { $year: `$${dateField}` }, month: { $month: `$${dateField}` } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]);

        return results.map((r: any) => ({
            month: `${r._id.year}-${String(r._id.month).padStart(2, "0")}`,
            count: r.count
        }));
    }
}
