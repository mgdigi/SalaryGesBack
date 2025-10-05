import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class PaymentService {
  static async createPayment(data: {
    payslipId: string;
    amount: number;
    method: string;
  }) {
    const payslip = await prisma.payslip.findUnique({
      where: { id: data.payslipId },
      include: {
        payments: true,
        payRun: true
      }
    });

    if (!payslip) {
      throw new Error('Bulletin de salaire non trouvé');
    }

    if (payslip.payRun.status === 'CLOTURE') {
      throw new Error('Impossible de payer un bulletin d\'un cycle clôturé');
    }

    const totalPaid = payslip.payments.reduce((sum: number, payment: any) => sum + payment.amount, 0);
    const remainingAmount = payslip.net - totalPaid;

    if (data.amount > remainingAmount) {
      throw new Error(`Montant trop élevé. Montant restant à payer: ${remainingAmount} FCFA`);
    }

    const payment = await prisma.payment.create({
      data: {
        payslipId: data.payslipId,
        amount: data.amount,
        method: data.method as any
      },
      include: {
        payslip: {
          include: {
            employee: true,
            payRun: true
          }
        }
      }
    });

    const newTotalPaid = totalPaid + data.amount;
    let newStatus: any = 'PARTIEL';

    if (newTotalPaid >= payslip.net) {
      newStatus = 'PAYE';
    }

    await prisma.payslip.update({
      where: { id: data.payslipId },
      data: { status: newStatus }
    });

    return payment;
  }

  static async getPaymentsByPayslip(payslipId: string) {
    const payments = await prisma.payment.findMany({
      where: { payslipId },
      include: {
        payslip: {
          include: {
            employee: true,
            payRun: true
          }
        }
      },
      orderBy: { date: 'desc' }
    });

    return payments;
  }

  static async getPaymentsByCompany(companyId: string) {
    const payments = await prisma.payment.findMany({
      where: {
        payslip: {
          payRun: {
            companyId
          }
        }
      },
      include: {
        payslip: {
          include: {
            employee: true,
            payRun: true
          }
        }
      },
      orderBy: { date: 'desc' }
    });

    return payments;
  }

  static async getAllPayments(companyId?: string) {
    const where = companyId ? {
      payslip: {
        payRun: { companyId }
      }
    } : {};

    const payments = await prisma.payment.findMany({
      where,
      include: {
        payslip: {
          include: {
            employee: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                position: true
              }
            },
            payRun: {
              include: {
                company: true
              }
            }
          }
        }
      },
      orderBy: { date: 'desc' }
    });

    return payments;
  }

  static async deletePayment(id: string) {
    const payment = await prisma.payment.findUnique({
      where: { id },
      include: {
        payslip: {
          include: {
            payRun: true
          }
        }
      }
    });

    if (!payment) {
      throw new Error('Paiement non trouvé');
    }

    if (payment.payslip.payRun.status === 'CLOTURE') {
      throw new Error('Impossible de supprimer un paiement d\'un cycle clôturé');
    }

    await prisma.payment.delete({
      where: { id }
    });

    const remainingPayments = await prisma.payment.findMany({
      where: { payslipId: payment.payslipId }
    });

    const totalPaid = remainingPayments.reduce((sum: number, p: any) => sum + p.amount, 0);
    let newStatus: any = 'EN_ATTENTE';

    if (totalPaid > 0 && totalPaid < payment.payslip.net) {
      newStatus = 'PARTIEL';
    } else if (totalPaid >= payment.payslip.net) {
      newStatus = 'PAYE';
    }

    await prisma.payslip.update({
      where: { id: payment.payslipId },
      data: { status: newStatus }
    });

    return { message: 'Paiement supprimé avec succès' };
  }

  static async getPaymentStats(companyId?: string) {
    const whereClause = companyId ? {
      payslip: {
        payRun: { companyId }
      }
    } : {};

    const [totalPayments, totalAmount, paymentsByMethod, monthlyPayments] = await Promise.all([
      prisma.payment.count({ where: whereClause }),
      prisma.payment.aggregate({
        where: whereClause,
        _sum: { amount: true }
      }),
      prisma.payment.groupBy({
        by: ['method'],
        where: whereClause,
        _sum: { amount: true },
        _count: true
      }),
      // Paiements groupés par mois pour l'évolution
      companyId
        ? prisma.$queryRaw`
            SELECT
              DATE_FORMAT(date, '%Y-%m') as month,
              SUM(amount) as amount
            FROM payments
            WHERE payslipId IN (
              SELECT id FROM payslips WHERE payRunId IN (
                SELECT id FROM pay_runs WHERE companyId = ${companyId}
              )
            )
            GROUP BY DATE_FORMAT(date, '%Y-%m')
            ORDER BY month DESC
            LIMIT 6
          `
        : prisma.$queryRaw`
            SELECT
              DATE_FORMAT(date, '%Y-%m') as month,
              SUM(amount) as amount
            FROM payments
            GROUP BY DATE_FORMAT(date, '%Y-%m')
            ORDER BY month DESC
            LIMIT 6
          `
    ]);

    return {
      totalPayments,
      totalAmount: totalAmount._sum.amount || 0,
      paymentsByMethod,
      monthlyPayments: monthlyPayments as Array<{ month: string; amount: number }>
    };
  }
}