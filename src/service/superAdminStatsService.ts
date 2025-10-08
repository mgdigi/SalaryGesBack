import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class SuperAdminStatsService {
  static async getGlobalStats() {
    // Statistiques générales
    const [totalCompanies, totalUsers, totalEmployees, totalPayRuns, totalPayments, totalAmount] = await Promise.all([
      prisma.company.count(),
      prisma.user.count(),
      prisma.employee.count(),
      prisma.payRun.count(),
      prisma.payment.count(),
      prisma.payment.aggregate({
        _sum: { amount: true }
      })
    ]);

    // Répartition des rôles utilisateurs
    const userRoleStats = await prisma.user.groupBy({
      by: ['role'],
      _count: true
    });

    // Statistiques des entreprises (actives/inactives)
    const companyStats = await prisma.company.findMany({
      select: {
        id: true,
        name: true,
        _count: {
          select: {
            employees: true,
            users: true,
            payRuns: true
          }
        }
      }
    });

    // Statistiques mensuelles des 6 derniers mois
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const rawMonthlyStats = await prisma.$queryRaw`
      SELECT
        DATE_FORMAT(c.createdAt, '%Y-%m') as month,
        COUNT(DISTINCT c.id) as companies,
        COUNT(DISTINCT u.id) as users,
        COUNT(DISTINCT e.id) as employees
      FROM companies c
      LEFT JOIN users u ON u.companyId = c.id
      LEFT JOIN employees e ON e.companyId = c.id
      WHERE c.createdAt >= ${sixMonthsAgo}
      GROUP BY DATE_FORMAT(c.createdAt, '%Y-%m')
      ORDER BY month DESC
      LIMIT 6
    ` as any[];

    // Convertir les BigInt en nombres JavaScript
    const monthlyStats = rawMonthlyStats.map((stat: any) => ({
      month: stat.month,
      companies: Number(stat.companies),
      users: Number(stat.users),
      employees: Number(stat.employees)
    }));

    // Top entreprises par nombre d'employés
    const topCompaniesByEmployees = await prisma.company.findMany({
      select: {
        id: true,
        name: true,
        _count: {
          select: {
            employees: true
          }
        }
      },
      orderBy: {
        employees: {
          _count: 'desc'
        }
      },
      take: 5
    });

    // Statistiques de paiement récentes
    const recentPayments = await prisma.payment.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        payslip: {
          include: {
            employee: {
              select: {
                firstName: true,
                lastName: true
              }
            },
            payRun: {
              include: {
                company: {
                  select: { name: true }
                }
              }
            }
          }
        }
      }
    });

    // Répartition des types de contrats
    const contractTypeStats = await prisma.employee.groupBy({
      by: ['contractType'],
      _count: true
    });

    return {
      overview: {
        totalCompanies,
        totalUsers,
        totalEmployees,
        totalPayRuns,
        totalPayments,
        totalAmount: totalAmount._sum.amount || 0
      },
      userRoleStats,
      companyStats,
      monthlyStats,
      topCompaniesByEmployees,
      recentPayments,
      contractTypeStats
    };
  }

  static async getSystemHealth() {
    // Vérifier la santé du système
    const dbConnection = await prisma.$queryRaw`SELECT 1 as health_check`;

    return {
      database: dbConnection ? 'healthy' : 'unhealthy',
      timestamp: new Date().toISOString()
    };
  }
}