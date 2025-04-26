import { useState, useEffect } from 'react';
import { Grid, Card, CardContent, Typography, Box, CircularProgress, Alert } from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import axiosInstance from 'configs/axiosConfig';
import MainCard from 'components/MainCard';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement);

const AuditDashboard = () => {
  const [institutionSummary, setInstitutionSummary] = useState([]);
  const [findingTypeSummary, setFindingTypeSummary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError('');

    try {
      const [institutionRes, findingTypeRes] = await Promise.all([
        axiosInstance.get('/audit-trails/summary/by-institution'),
        axiosInstance.get('/audit-trails/summary/by-finding-type')
      ]);

      setInstitutionSummary(institutionRes.data);
      setFindingTypeSummary(findingTypeRes.data);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="300px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {error}
      </Alert>
    );
  }

  // Prepare data for bar chart - Audits by Institution
  const institutionBarData = {
    labels: institutionSummary.map((item) => item.institutionName),
    datasets: [
      {
        label: 'Completed Audits',
        data: institutionSummary.map((item) => item.completedAudits),
        backgroundColor: 'rgba(54, 162, 235, 0.7)'
      },
      {
        label: 'Pending Audits',
        data: institutionSummary.map((item) => item.pendingAudits),
        backgroundColor: 'rgba(255, 159, 64, 0.7)'
      }
    ]
  };

  // Prepare data for pie chart - Finding Types
  const findingTypePieData = {
    labels: findingTypeSummary.map((item) => item.findingType),
    datasets: [
      {
        data: findingTypeSummary.map((item) => item.totalCount),
        backgroundColor: ['rgba(255, 99, 132, 0.7)', 'rgba(54, 162, 235, 0.7)', 'rgba(255, 206, 86, 0.7)', 'rgba(75, 192, 192, 0.7)'],
        borderWidth: 1
      }
    ]
  };

  // Prepare data for horizontal bar chart - Critical and High Findings
  const severityBarData = {
    labels: findingTypeSummary.map((item) => item.findingType),
    datasets: [
      {
        label: 'High Severity',
        data: findingTypeSummary.map((item) => item.highSeverityCount),
        backgroundColor: 'rgba(255, 159, 64, 0.7)'
      },
      {
        label: 'Critical Severity',
        data: findingTypeSummary.map((item) => item.criticalSeverityCount),
        backgroundColor: 'rgba(255, 99, 132, 0.7)'
      }
    ]
  };

  // Calculate top-level metrics
  const totalAudits = institutionSummary.reduce((sum, item) => sum + item.totalAudits, 0);
  const completedAudits = institutionSummary.reduce((sum, item) => sum + item.completedAudits, 0);
  const pendingAudits = totalAudits - completedAudits;
  const criticalFindings = findingTypeSummary.reduce((sum, item) => sum + item.criticalSeverityCount, 0);

  return (
    <Grid container spacing={3}>
      {/* Summary Cards */}
      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ bgcolor: 'primary.light', color: 'primary.contrastText' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Total Audits
            </Typography>
            <Typography variant="h3">{totalAudits}</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ bgcolor: 'success.light', color: 'success.contrastText' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Completed Audits
            </Typography>
            <Typography variant="h3">{completedAudits}</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ bgcolor: 'warning.light', color: 'warning.contrastText' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Pending Audits
            </Typography>
            <Typography variant="h3">{pendingAudits}</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ bgcolor: 'error.light', color: 'error.contrastText' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Critical Findings
            </Typography>
            <Typography variant="h3">{criticalFindings}</Typography>
          </CardContent>
        </Card>
      </Grid>

      {/* Charts */}
      <Grid item xs={12} md={6}>
        <MainCard title="Audits by Institution">
          <Box height={300}>
            <Bar
              data={institutionBarData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'top'
                  },
                  tooltip: {
                    mode: 'index',
                    intersect: false
                  }
                },
                scales: {
                  x: {
                    stacked: false
                  },
                  y: {
                    stacked: false,
                    beginAtZero: true
                  }
                }
              }}
            />
          </Box>
        </MainCard>
      </Grid>

      <Grid item xs={12} md={6}>
        <MainCard title="Findings by Type">
          <Box height={300} display="flex" alignItems="center" justifyContent="center">
            <Pie
              data={findingTypePieData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'right'
                  },
                  tooltip: {
                    callbacks: {
                      label: function (context) {
                        const label = context.label || '';
                        const value = context.raw || 0;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(1);
                        return `${label}: ${value} (${percentage}%)`;
                      }
                    }
                  }
                }
              }}
            />
          </Box>
        </MainCard>
      </Grid>

      <Grid item xs={12}>
        <MainCard title="Critical and High Severity Findings by Type">
          <Box height={300}>
            <Bar
              data={severityBarData}
              options={{
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'top'
                  }
                },
                scales: {
                  x: {
                    beginAtZero: true,
                    stacked: false
                  },
                  y: {
                    stacked: false
                  }
                }
              }}
            />
          </Box>
        </MainCard>
      </Grid>

      {/* Institutions Summary Table */}
      <Grid item xs={12}>
        <MainCard title="Institutions Summary">
          <Box sx={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #ddd' }}>Institution</th>
                  <th style={{ textAlign: 'center', padding: '12px', borderBottom: '1px solid #ddd' }}>Total Audits</th>
                  <th style={{ textAlign: 'center', padding: '12px', borderBottom: '1px solid #ddd' }}>Completed</th>
                  <th style={{ textAlign: 'center', padding: '12px', borderBottom: '1px solid #ddd' }}>Pending</th>
                  <th style={{ textAlign: 'center', padding: '12px', borderBottom: '1px solid #ddd' }}>Total Findings</th>
                </tr>
              </thead>
              <tbody>
                {institutionSummary.map((item) => (
                  <tr key={item.institutionId}>
                    <td style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>{item.institutionName}</td>
                    <td style={{ textAlign: 'center', padding: '12px', borderBottom: '1px solid #ddd' }}>{item.totalAudits}</td>
                    <td style={{ textAlign: 'center', padding: '12px', borderBottom: '1px solid #ddd' }}>{item.completedAudits}</td>
                    <td style={{ textAlign: 'center', padding: '12px', borderBottom: '1px solid #ddd' }}>{item.pendingAudits}</td>
                    <td style={{ textAlign: 'center', padding: '12px', borderBottom: '1px solid #ddd' }}>{item.findingsCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>
        </MainCard>
      </Grid>
    </Grid>
  );
};

export default AuditDashboard;
