import React, { useState } from 'react';
import { Modal, Descriptions, message, Tabs, Button, Spin, Empty } from 'antd';
import { FilePdfOutlined } from '@ant-design/icons';
import { verifyStudent } from './studentService';
import axiosInstance from 'configs/axiosConfig'; // Assuming you're using the same axios instance

const StudentVerificationModal = ({ visible, student, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [certificateLoading, setCertificateLoading] = useState(false);
  const [currentPdf, setCurrentPdf] = useState(null);
  const [pdfTitle, setPdfTitle] = useState('');
  const [pdfModalVisible, setPdfModalVisible] = useState(false);

  const handleVerification = async () => {
    if (!student) return;

    try {
      setLoading(true);
      await verifyStudent(student._id);
      message.success('Student verified successfully');
      onSuccess();
      onClose();
    } catch (error) {
      message.error('Verification failed');
    } finally {
      setLoading(false);
    }
  };

  // Function to view PDF certificates
  const viewCertificate = async (certificateType) => {
    if (!student) return;

    try {
      setCertificateLoading(true);
      setPdfTitle(certificateType === 'birthCertificate' ? 'Birth Certificate' : 'Supporting Certificate');

      // Fetch the PDF as an ArrayBuffer
      const response = await axiosInstance.get(`/students/${student._id}/certificates/${certificateType}`, {
        responseType: 'arraybuffer'
      });

      // Create a Blob from the PDF ArrayBuffer
      const blob = new Blob([response.data], { type: 'application/pdf' });

      // Create an object URL for the Blob
      const objectUrl = URL.createObjectURL(blob);
      setCurrentPdf(objectUrl);
      setPdfModalVisible(true);
    } catch (error) {
      console.error('Error fetching certificate:', error);
      message.error('Failed to load certificate');
    } finally {
      setCertificateLoading(false);
    }
  };

  // Function to close PDF modal and clean up
  const closePdfModal = () => {
    setPdfModalVisible(false);
    if (currentPdf) {
      URL.revokeObjectURL(currentPdf);
      setCurrentPdf(null);
    }
  };

  if (!student) return null;

  // Check if certificates exist
  const hasBirthCertificate = student.birthCertificate?.data;
  const hasDeathCertificate = student.deathCertificate?.data;

  return (
    <>
      <Modal
        title="Verify Student Details"
        open={visible}
        onCancel={onClose}
        onOk={handleVerification}
        confirmLoading={loading}
        okText="Confirm Verification"
        cancelText="Cancel"
        width={700}
      >
        <Tabs defaultActiveKey="details">
          <Tabs.TabPane tab="Student Information" key="details">
            <Descriptions bordered column={1} size="small">
              <Descriptions.Item label="First Name">{student.firstname}</Descriptions.Item>
              <Descriptions.Item label="Last Name">{student.lastname}</Descriptions.Item>
              <Descriptions.Item label="School">{student.school?.name || 'N/A'}</Descriptions.Item>
              <Descriptions.Item label="Grade">{student.grade || 'N/A'}</Descriptions.Item>
              <Descriptions.Item label="Email">{student.email || 'N/A'}</Descriptions.Item>
              {student.mobile && <Descriptions.Item label="Phone Number">{student.mobile}</Descriptions.Item>}
              <Descriptions.Item label="Gender">{student.gender || 'N/A'}</Descriptions.Item>
              <Descriptions.Item label="Date of Birth">
                {student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString() : 'N/A'}
              </Descriptions.Item>
              <Descriptions.Item label="Guardian Name">{student.guardianName || 'N/A'}</Descriptions.Item>
              <Descriptions.Item label="Guardian Contact">{student.guardianContact || 'N/A'}</Descriptions.Item>
            </Descriptions>
          </Tabs.TabPane>

          <Tabs.TabPane tab="Certificates" key="certificates">
            <div className="certificates-container" style={{ display: 'flex', gap: '20px' }}>
              {/* Birth Certificate Section */}
              <div style={{ flex: 1, border: '1px solid #f0f0f0', borderRadius: '4px', padding: '15px' }}>
                <h3>Birth Certificate</h3>
                {hasBirthCertificate ? (
                  <div style={{ marginTop: '15px', textAlign: 'center' }}>
                    <p style={{ color: 'green' }}>Birth Certificate Available</p>
                    <Button
                      type="primary"
                      icon={<FilePdfOutlined />}
                      onClick={() => viewCertificate('birthCertificate')}
                      loading={certificateLoading && pdfTitle === 'Birth Certificate'}
                    >
                      View Certificate
                    </Button>
                  </div>
                ) : (
                  <Empty description="No birth certificate uploaded" />
                )}
              </div>

              {/* Death Certificate Section */}
              <div style={{ flex: 1, border: '1px solid #f0f0f0', borderRadius: '4px', padding: '15px' }}>
                <h3>Supporting Document</h3>
                {hasDeathCertificate ? (
                  <div style={{ marginTop: '15px', textAlign: 'center' }}>
                    <p style={{ color: 'green' }}>Supporting Certificate Available</p>
                    <Button
                      type="primary"
                      icon={<FilePdfOutlined />}
                      onClick={() => viewCertificate('deathCertificate')}
                      loading={certificateLoading && pdfTitle === 'Death Certificate'}
                    >
                      View Certificate
                    </Button>
                  </div>
                ) : (
                  <Empty description="No supportng certificate uploaded" />
                )}
              </div>
            </div>
          </Tabs.TabPane>
        </Tabs>

        <div className="mt-4 text-red-600 font-semibold">Are you sure you want to verify these student details?</div>
      </Modal>

      {/* PDF Viewer Modal */}
      <Modal
        title={pdfTitle}
        open={pdfModalVisible}
        onCancel={closePdfModal}
        footer={[
          <Button key="close" onClick={closePdfModal}>
            Close
          </Button>
        ]}
        width={800}
        bodyStyle={{ height: '70vh', padding: 0 }}
      >
        {certificateLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
            <Spin size="large" tip="Loading certificate..." />
          </div>
        ) : currentPdf ? (
          <iframe
            src={currentPdf}
            style={{
              width: '100%',
              height: '100%',
              border: 'none'
            }}
            title="PDF Viewer"
          />
        ) : (
          <div style={{ padding: 24, textAlign: 'center' }}>Failed to load the certificate. Please try again.</div>
        )}
      </Modal>
    </>
  );
};

export default StudentVerificationModal;
