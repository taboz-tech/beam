import React from 'react';
import { Document, Page, Text, View, StyleSheet, pdf } from '@react-pdf/renderer';
import moment from 'moment';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    padding: 20
  },
  section: {
    marginVertical: 10
  },
  heading: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'blue'
  },
  text: {
    fontSize: 12,
    marginBottom: 5,
    fontWeight: 'bold'
  },
  table: {
    display: 'table',
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    marginVertical: 10
  },
  tableRow: {
    flexDirection: 'row'
  },
  tableCell: {
    flex: 1,
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    fontSize: 11
  },
  lastCell: {
    borderRightWidth: 1
  }
});

export const handleDownloadPDF = async (filteredReports) => {
  const currentDate = moment().format('YYYY-MM-DD');
  const fileName = `reports_${currentDate}.pdf`;
  const reportsPerPage = 50;

  try {
    const pdfDocument = (
      <Document>
        {Array.from({ length: Math.ceil(filteredReports.length / reportsPerPage) }).map((_, pageIndex) => (
          <Page key={pageIndex} size="A4" style={styles.page}>
            <View style={styles.section}>
              <Text style={styles.heading}>Reports (Page {pageIndex + 1})</Text>
              <View style={styles.section}>
                <View style={styles.table}>
                  <View style={styles.tableRow}>
                    <View style={styles.tableCell}>
                      <Text style={styles.text}>Date</Text>
                    </View>
                    <View style={styles.tableCell}>
                      <Text style={styles.text}>Total Amount</Text>
                    </View>
                    <View style={styles.tableCell}>
                      <Text style={styles.text}>Total Expenses</Text>
                    </View>
                    <View style={styles.tableCell}>
                      <Text style={styles.text}>Packages Received</Text>
                    </View>
                    <View style={[styles.tableCell, styles.lastCell]}>
                      <Text style={styles.text}>Packages Delivered</Text>
                    </View>
                  </View>
                  {filteredReports.slice(pageIndex * reportsPerPage, (pageIndex + 1) * reportsPerPage).map((report, reportIndex) => (
                    <View key={reportIndex} style={styles.tableRow}>
                      <View style={styles.tableCell}>
                        <Text>{moment(report.createdAt).format('YYYY-MM-DD')}</Text>
                      </View>
                      <View style={styles.tableCell}>
                        <Text>{`$ ${report.totalSales}`}</Text>
                      </View>
                      <View style={styles.tableCell}>
                        <Text>{`$ ${report.totalExpenses}`}</Text>
                      </View>
                      <View style={styles.tableCell}>
                        <Text>{report.packagesReceived}</Text>
                      </View>
                      <View style={[styles.tableCell, styles.lastCell]}>
                        <Text>{report.packagesDelivered}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </Page>
        ))}
      </Document>
    );

    const pdfBlob = await pdf(pdfDocument).toBlob();
    const blobUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Error downloading PDF:', error);
  }
};
