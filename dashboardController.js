const dashboardService = require('../services/dashboardService');

exports.adminDashboard = async (req, res) => {
  const summary = await dashboardService.getSummary();
  const recent = await dashboardService.getTransactions(5);
  res.render('admin/dashboard', { title: 'Dashboard Admin', summary, recent });
};

exports.transactions = async (req, res) => {
  const transactions = await dashboardService.getTransactions(100);
  res.render('admin/transactions', { title: 'Log Transaksi', transactions });
};