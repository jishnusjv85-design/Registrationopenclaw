/**
 * Reports Page - Weekly reports with download functionality
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockAPI, workers, equipment } from '../utils/mockData';
import { useCart } from '../context/CartContext';
import Card from '../components/Card';
import Button from '../components/Button';
import { scrollToTop } from '../utils/scrollUtils';

const Reports = () => {
  const navigate = useNavigate();
  const { bookings } = useCart();
  const [workersList, setWorkersList] = useState([]);
  const [equipmentList, setEquipmentList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const workersData = await mockAPI.getWorkers();
      const equipmentData = await mockAPI.getEquipment();
      
      // Load from localStorage
      const savedWorkers = JSON.parse(localStorage.getItem('workhiveWorkers') || '[]');
      const savedEquipment = JSON.parse(localStorage.getItem('workhiveEquipment') || '[]');
      
      setWorkersList([...workersData, ...savedWorkers]);
      setEquipmentList([...equipmentData, ...savedEquipment]);
      setLoading(false);
    };

    loadData();
  }, []);

  // Generate weekly reports for the last 4 weeks
  const generateWeeklyReports = () => {
    const reports = [];
    const today = new Date();
    
    for (let i = 0; i < 4; i++) {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - (7 * (i + 1)));
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      
      reports.push({
        id: i + 1,
        weekNumber: i + 1,
        startDate: weekStart.toLocaleDateString('en-IN'),
        endDate: weekEnd.toLocaleDateString('en-IN'),
        period: `${weekStart.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} - ${weekEnd.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}`,
      });
    }
    
    return reports.reverse(); // Show oldest first
  };

  const weeklyReports = generateWeeklyReports();

  // Generate CSV content for Excel
  const generateCSV = (report) => {
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - (7 * (5 - report.weekNumber)));
    
    // Calculate statistics
    const totalWorkers = workersList.length;
    const totalEquipment = equipmentList.length;
    const availableWorkers = workersList.filter(w => w.available).length;
    const availableEquipment = equipmentList.filter(e => e.available > 0).length;
    const totalBookings = bookings.length;
    const totalRevenue = bookings.reduce((sum, b) => sum + (b.price || 0), 0);
    
    // Worker details
    const workerDetails = workersList.map(w => ({
      Name: w.name,
      Category: w.category,
      'Hourly Rate (₹)': w.price,
      Location: w.location,
      Rating: w.rating,
      Reviews: w.reviews,
      Status: w.available ? 'Available' : 'Unavailable',
    }));
    
    // Equipment details
    const equipmentDetails = equipmentList.map(e => ({
      Name: e.name,
      Category: e.category,
      'Daily Rate (₹)': e.price,
      Available: e.available,
      Description: e.description,
    }));
    
    // Booking details
    const bookingDetails = bookings.map((b, idx) => ({
      'Booking ID': b.bookingId || `BK-${idx + 1}`,
      'Worker/Service': b.workerName || 'Equipment Rental',
      Date: b.date || 'N/A',
      Time: b.time || 'N/A',
      'Amount (₹)': b.price || 0,
      Status: b.status || 'Confirmed',
    }));

    // Create CSV content
    let csv = `WorkHive - Weekly Report\n`;
    csv += `Period: ${report.period}\n`;
    csv += `Generated: ${new Date().toLocaleDateString('en-IN')}\n\n`;
    
    csv += `SUMMARY STATISTICS\n`;
    csv += `Total Workers,${totalWorkers}\n`;
    csv += `Available Workers,${availableWorkers}\n`;
    csv += `Total Equipment,${totalEquipment}\n`;
    csv += `Available Equipment,${availableEquipment}\n`;
    csv += `Total Bookings,${totalBookings}\n`;
    csv += `Total Revenue (₹),${totalRevenue}\n\n`;
    
    csv += `WORKERS LIST\n`;
    csv += `Name,Category,Hourly Rate (₹),Location,Rating,Reviews,Status\n`;
    workerDetails.forEach(w => {
      csv += `${w.Name},${w.Category},${w['Hourly Rate (₹)']},${w.Location},${w.Rating},${w.Reviews},${w.Status}\n`;
    });
    
    csv += `\nEQUIPMENT LIST\n`;
    csv += `Name,Category,Daily Rate (₹),Available,Description\n`;
    equipmentDetails.forEach(e => {
      csv += `${e.Name},${e.Category},${e['Daily Rate (₹)']},${e.Available},"${e.Description}"\n`;
    });
    
    csv += `\nBOOKINGS LIST\n`;
    csv += `Booking ID,Worker/Service,Date,Time,Amount (₹),Status\n`;
    bookingDetails.forEach(b => {
      csv += `${b['Booking ID']},${b['Worker/Service']},${b.Date},${b.Time},${b['Amount (₹)']},${b.Status}\n`;
    });
    
    return csv;
  };

  // Download report as CSV (Excel compatible)
  const downloadReport = (report) => {
    const csv = generateCSV(report);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `WorkHive_Report_Week_${report.weekNumber}_${report.startDate.replace(/\//g, '-')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl">Loading reports...</p>
      </div>
    );
  }

  // Calculate current statistics
  const stats = {
    totalWorkers: workersList.length,
    totalEquipment: equipmentList.length,
    availableWorkers: workersList.filter(w => w.available).length,
    availableEquipment: equipmentList.filter(e => e.available > 0).length,
    totalBookings: bookings.length,
    totalRevenue: bookings.reduce((sum, b) => sum + (b.price || 0), 0),
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
          <button
            onClick={() => {
              navigate('/admin');
              scrollToTop();
            }}
            className="text-primary-600 hover:text-primary-700 mb-4 flex items-center space-x-2"
          >
          <span>←</span>
          <span>Back to Admin Dashboard</span>
        </button>
        <h1 className="text-4xl font-bold text-graphite-900 mb-2">Reports & Analytics</h1>
        <p className="text-gray-600">Download weekly reports with complete business statistics.</p>
      </div>

      {/* Current Statistics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card>
          <div className="text-center">
            <div className="text-4xl mb-2">👷</div>
            <div className="text-3xl font-bold text-primary-600 mb-1">{stats.totalWorkers}</div>
            <div className="text-gray-600">Total Workers</div>
            <div className="text-sm text-green-600 mt-1">{stats.availableWorkers} available</div>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-4xl mb-2">🔧</div>
            <div className="text-3xl font-bold text-primary-600 mb-1">{stats.totalEquipment}</div>
            <div className="text-gray-600">Total Equipment</div>
            <div className="text-sm text-green-600 mt-1">{stats.availableEquipment} available</div>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-4xl mb-2">📅</div>
            <div className="text-3xl font-bold text-primary-600 mb-1">{stats.totalBookings}</div>
            <div className="text-gray-600">Total Bookings</div>
            <div className="text-sm text-primary-600 mt-1">₹{stats.totalRevenue.toLocaleString('en-IN')} revenue</div>
          </div>
        </Card>
      </div>

      {/* Weekly Reports List */}
      <Card>
        <h2 className="text-2xl font-bold text-graphite-900 mb-6">Weekly Reports</h2>
        <p className="text-gray-600 mb-6">
          Download comprehensive weekly reports containing all workers, equipment, bookings, and statistics.
        </p>

        <div className="space-y-4">
          {weeklyReports.map((report) => (
            <div
              key={report.id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📊</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-graphite-900">
                      Week {report.weekNumber} Report
                    </h3>
                    <p className="text-sm text-gray-600">{report.period}</p>
                  </div>
                </div>
                <div className="ml-16 text-sm text-gray-600">
                  <p>Includes: Workers List, Equipment List, Bookings, Statistics</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="text-right mr-4">
                  <div className="text-sm text-gray-500">Format</div>
                  <div className="font-semibold text-graphite-700">CSV/Excel</div>
                </div>
                <Button
                  variant="primary"
                  onClick={() => downloadReport(report)}
                  className="flex items-center space-x-2"
                >
                  <span>📥</span>
                  <span>Download</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Report Information */}
      <Card className="mt-6">
        <h3 className="text-xl font-bold text-graphite-900 mb-4">Report Contents</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
          <div>
            <h4 className="font-semibold mb-2">Summary Statistics</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Total Workers</li>
              <li>Available Workers</li>
              <li>Total Equipment</li>
              <li>Available Equipment</li>
              <li>Total Bookings</li>
              <li>Total Revenue</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Detailed Lists</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Complete Workers List with details</li>
              <li>Complete Equipment List with details</li>
              <li>All Bookings with transaction details</li>
              <li>Worker ratings and reviews</li>
              <li>Equipment availability status</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Reports;
