import {
  Table,
  Button,
  Switch,
  Drawer,
  Space,
  Tooltip,
  Watermark,
  Tag,
  Upload,
  message,
  Spin,
  Select,
  DatePicker,
  Row,
  Col,
  Form
} from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState, useEffect } from 'react';
import {
  EditOutlined,
  FileTextOutlined,
  FilePdfOutlined,
  DeleteOutlined,
  UploadOutlined,
  FilterOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import avatar1 from 'assets/images/users/coatofarms.png';
import PropTypes from 'prop-types';
import moment from 'moment';
import DeleteStudent from './DeleteStudent';
import EditStudentForm from './EditStudent';
import axiosInstance from 'configs/axiosConfig';
import Swal from 'sweetalert2';

export default function StudentTable({ students, searchTerm, onDelete, onEdit, onStatusUpdate, onCertificateUpdate }) {
  const [studentDetails, setStudentDetails] = useState(null);
  const [open, setOpen] = useState(false);
  const [openCertificates, setOpenCertificates] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [certificateType, setCertificateType] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [form] = Form.useForm();

  // Filter states
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [schoolFilter, setSchoolFilter] = useState(null);
  const [genderFilter, setGenderFilter] = useState(null);
  const [gradeFilter, setGradeFilter] = useState(null);
  const [statusFilter, setStatusFilter] = useState(null);
  const [verifiedFilter, setVerifiedFilter] = useState(null);
  const [dateRangeFilter, setDateRangeFilter] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Extract unique schools from students data
  const schools = [...new Set(students.filter((s) => s.school).map((s) => s.school._id))].map((id) => {
    const school = students.find((s) => s.school && s.school._id === id).school;
    return { value: school._id, label: school.name };
  });

  // Extract unique grades
  const grades = [...new Set(students.map((s) => s.grade))].map((grade) => ({
    value: grade,
    label: grade
  }));

  // New state for PDF viewer drawer
  const [pdfViewerOpen, setPdfViewerOpen] = useState(false);
  const [pdfObjectUrl, setPdfObjectUrl] = useState('');
  const [pdfTitle, setPdfTitle] = useState('');
  const [loadingPdf, setLoadingPdf] = useState(false);

  // Drawer management
  const showDrawer = (record) => {
    setOpen(true);
    setStudentDetails(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [openEdit, setOpenEdit] = useState(false);
  const [studentDetailsEdit, setStudentDetailsEdit] = useState(null);

  const showEditDrawer = (record) => {
    setOpenEdit(true);
    setStudentDetailsEdit(record);
  };

  const onCloseEdit = () => {
    setOpenEdit(false);
  };

  // Certificate management
  const showCertificatesDrawer = (record) => {
    setSelectedStudentId(record._id);
    setOpenCertificates(true);
  };

  const onCloseCertificates = () => {
    setOpenCertificates(false);
    setSelectedStudentId(null);
  };

  // Function to close PDF viewer and revoke object URL
  const closePdfViewer = () => {
    setPdfViewerOpen(false);
    if (pdfObjectUrl) {
      URL.revokeObjectURL(pdfObjectUrl);
      setPdfObjectUrl('');
    }
  };

  // Modified function to fetch PDF data and display it in a drawer
  const viewCertificate = async (studentId, type) => {
    try {
      setLoadingPdf(true);
      setPdfViewerOpen(true);
      setPdfTitle(type === 'birthCertificate' ? 'Birth Certificate' : 'Support Document');

      // Fetch the PDF as an ArrayBuffer
      const response = await axiosInstance.get(`/students/${studentId}/certificates/${type}`, {
        responseType: 'arraybuffer'
      });

      // Create a Blob from the PDF ArrayBuffer
      const blob = new Blob([response.data], { type: 'application/pdf' });

      // Create an object URL for the Blob
      const objectUrl = URL.createObjectURL(blob);
      setPdfObjectUrl(objectUrl);
    } catch (error) {
      console.error('Error fetching PDF:', error);
      message.error('Failed to load the certificate');
      setPdfViewerOpen(false);
    } finally {
      setLoadingPdf(false);
    }
  };

  // Handle certificate upload
  const uploadCertificate = async (options, certType) => {
    const { file, onSuccess, onError } = options;

    // Validate file type
    if (file.type !== 'application/pdf') {
      message.error('Only PDF files are allowed');
      onError('File type error');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      message.error('File size should be less than 5MB');
      onError('File size error');
      return;
    }

    setUploading(true);
    setCertificateType(certType);

    try {
      const formData = new FormData();
      // Use the exact field name expected by Multer
      formData.append(certType, file);

      await axiosInstance.put(`/students/${selectedStudentId}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      Swal.fire({
        title: 'Success!',
        text: `${certType === 'birthCertificate' ? 'Birth' : 'Supporting'} certificate uploaded successfully`,
        icon: 'success'
      });

      onSuccess('ok');

      // Call the parent component's update function
      if (onCertificateUpdate) {
        onCertificateUpdate();
      }
    } catch (error) {
      console.error('Error uploading certificate:', error);

      // Use SweetAlert for error
      Swal.fire({
        title: 'Error!',
        text: 'Failed to upload certificate',
        icon: 'error'
      });

      onError('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  // Handle certificate deletion
  const deleteCertificate = async (studentId, type) => {
    try {
      await axiosInstance.delete(`/students/${studentId}/certificates/${type}`);
      // Use SweetAlert instead of message
      Swal.fire({
        title: 'Success!',
        text: `${type === 'birthCertificate' ? 'Birth' : 'Supporting'} certificate deleted successfully`,
        icon: 'success'
      });

      // Call the parent component's update function
      if (onCertificateUpdate) {
        onCertificateUpdate();
      }
    } catch (error) {
      console.error('Error deleting certificate:', error);

      // Use SweetAlert for error
      Swal.fire({
        title: 'Error!',
        text: 'Failed to delete certificate',
        icon: 'error'
      });
    }
  };

  // Handle delete
  const handleDelete = () => {
    onDelete();
    onClose();
  };

  // Handle edit
  const handleEdit = () => {
    onEdit();
    onCloseEdit();
  };

  // Verify student
  const verifyStudent = async (studentId) => {
    try {
      await axiosInstance.patch(`/students/${studentId}/verify`);
      // Use SweetAlert instead of message
      Swal.fire({
        title: 'Success!',
        text: 'Student verified successfully',
        icon: 'success'
      });

      // Call the parent component's update function
      if (onCertificateUpdate) {
        onCertificateUpdate();
      }
    } catch (error) {
      console.error('Error verifying student:', error);

      // Use SweetAlert for error
      Swal.fire({
        title: 'Error!',
        text: 'Failed to verify student',
        icon: 'error'
      });
    }
  };

  // Apply all filters function
  const applyFilters = () => {
    let result = [...students];

    // Apply search term filter
    if (searchTerm) {
      result = result.filter(
        (student) =>
          student.firstname.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.lastname.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply school filter
    if (schoolFilter) {
      result = result.filter((student) => student.school && student.school._id === schoolFilter);
    }

    // Apply gender filter
    if (genderFilter) {
      result = result.filter((student) => student.gender === genderFilter);
    }

    // Apply grade filter
    if (gradeFilter) {
      result = result.filter((student) => student.grade === gradeFilter);
    }

    // Apply status filter
    if (statusFilter) {
      result = result.filter((student) => student.status === statusFilter);
    }

    // Apply verified filter
    if (verifiedFilter !== null) {
      result = result.filter((student) => student.isVerified === verifiedFilter);
    }

    // Apply date range filter
    if (dateRangeFilter && dateRangeFilter[0] && dateRangeFilter[1]) {
      const startDate = dateRangeFilter[0].startOf('day');
      const endDate = dateRangeFilter[1].endOf('day');

      result = result.filter((student) => {
        const createdDate = moment(student.createdAt);
        return createdDate.isBetween(startDate, endDate, null, '[]');
      });
    }

    setFilteredStudents(result);
  };

  // Reset all filters
  const resetFilters = () => {
    setSchoolFilter(null);
    setGenderFilter(null);
    setGradeFilter(null);
    setStatusFilter(null);
    setVerifiedFilter(null);
    setDateRangeFilter(null);
    form.resetFields();
    setFilteredStudents(students);
  };

  // Effect to apply filters whenever filter states change
  useEffect(() => {
    applyFilters();
  }, [students, searchTerm, schoolFilter, genderFilter, gradeFilter, statusFilter, verifiedFilter, dateRangeFilter]);

  // Add a certificate column to the student table
  const studentColumns = [
    {
      title: 'Name',
      dataIndex: 'firstname',
      key: 'firstname',
      sorter: (a, b) => a.firstname.localeCompare(b.firstname)
    },
    {
      title: 'Surname',
      dataIndex: 'lastname',
      key: 'lastname',
      sorter: (a, b) => a.lastname.localeCompare(b.lastname)
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email'
    },
    {
      title: 'Phone',
      dataIndex: 'mobile',
      key: 'mobile'
    },
    {
      title: 'Gender',
      dataIndex: 'gender',
      key: 'gender',
      filters: [
        { text: 'Male', value: 'male' },
        { text: 'Female', value: 'female' }
      ],
      onFilter: (value, record) => record.gender === value
    },
    {
      title: 'School',
      dataIndex: 'school',
      key: 'school',
      render: (record) => (record ? record.name : ''),
      sorter: (a, b) => {
        const schoolA = a.school ? a.school.name : '';
        const schoolB = b.school ? b.school.name : '';
        return schoolA.localeCompare(schoolB);
      },
      filters: schools.map((school) => ({ text: school.label, value: school.value })),
      onFilter: (value, record) => record.school && record.school._id === value
    },
    {
      title: 'Grade',
      dataIndex: 'grade',
      key: 'grade',
      filters: grades.map((grade) => ({ text: grade.label, value: grade.value })),
      onFilter: (value, record) => record.grade === value,
      sorter: (a, b) => {
        // Handle numeric sorting for grade
        const gradeA = parseInt(a.grade) || 0;
        const gradeB = parseInt(b.grade) || 0;
        return gradeA - gradeB;
      }
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status, record) => <Switch checked={status === 'active'} onChange={() => onStatusUpdate(record._id, status)} />,
      filters: [
        { text: 'Active', value: 'active' },
        { text: 'Inactive', value: 'inactive' }
      ],
      onFilter: (value, record) => record.status === value
    },
    {
      title: 'Verified',
      dataIndex: 'isVerified',
      key: 'isVerified',
      render: (isVerified, record) =>
        isVerified ? (
          <Tag color="green">Verified</Tag>
        ) : (
          <Button size="small" type="primary" onClick={() => verifyStudent(record._id)}>
            Verify
          </Button>
        ),
      filters: [
        { text: 'Verified', value: true },
        { text: 'Not Verified', value: false }
      ],
      onFilter: (value, record) => record.isVerified === value
    },
    {
      title: 'Certificates',
      key: 'certificates',
      render: (record) => (
        <Button icon={<FileTextOutlined />} size="small" onClick={() => showCertificatesDrawer(record)}>
          Certificates
        </Button>
      )
    },
    {
      title: 'Date Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt) => moment(createdAt).format('YYYY-MM-DD HH:mm:ss'),
      sorter: (a, b) => moment(a.createdAt).unix() - moment(b.createdAt).unix()
    },
    {
      title: 'Action',
      key: 'action',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          <Space size="middle">
            <Tooltip title="Delete Student" color="grey">
              <BsTrashFill size={12} color="blue" style={{ cursor: 'pointer' }} onClick={() => showDrawer(record)} />
            </Tooltip>
            <Tooltip title="Edit Student" color="grey">
              <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showEditDrawer(record)} />
            </Tooltip>
          </Space>
        </div>
      )
    }
  ];

  return (
    <Box>
      <Watermark>
        {/* Delete Student Drawer */}
        <Drawer
          title="Delete Student"
          width={600}
          onClose={onClose}
          open={open}
          extra={
            <Space>
              <Button>Cancel</Button>
              <Button type="primary">OK</Button>
            </Space>
          }
        >
          <DeleteStudent studentDetails={studentDetails} onClose={handleDelete} />
        </Drawer>

        {/* Edit Student Drawer */}
        <Drawer
          title="Edit Student"
          width={600}
          onClose={onCloseEdit}
          open={openEdit}
          extra={
            <Space>
              <Button>Cancel</Button>
              <Button type="primary">OK</Button>
            </Space>
          }
        >
          <EditStudentForm studentDetails={studentDetailsEdit} onClose={handleEdit} />
        </Drawer>

        {/* PDF Viewer Drawer */}
        <Drawer
          title={pdfTitle}
          width={800}
          onClose={closePdfViewer}
          open={pdfViewerOpen}
          bodyStyle={{ padding: 0, height: 'calc(100% - 55px)' }}
          extra={<Button onClick={closePdfViewer}>Close</Button>}
        >
          {loadingPdf ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              <Spin size="large" tip="Loading certificate..." />
            </div>
          ) : pdfObjectUrl ? (
            <iframe
              src={pdfObjectUrl}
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
        </Drawer>

        {/* Certificate Management Drawer */}
        <Drawer
          title="Certificate Management"
          width={600}
          onClose={onCloseCertificates}
          open={openCertificates}
          extra={<Button onClick={onCloseCertificates}>Close</Button>}
        >
          {selectedStudentId && (
            <div>
              {/* Find the selected student */}
              {students
                .filter((student) => student._id === selectedStudentId)
                .map((student) => (
                  <div key={student._id}>
                    <h3 style={{ marginBottom: '20px' }}>
                      Certificates for {student.firstname} {student.lastname}
                    </h3>

                    {/* Birth Certificate Section */}
                    <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #f0f0f0', borderRadius: '4px' }}>
                      <h4>Birth Certificate</h4>

                      {student.birthCertificate?.data ? (
                        <div style={{ marginTop: '15px' }}>
                          <div style={{ marginBottom: '10px' }}>
                            <Tag color="green">Birth Certificate on file</Tag>
                          </div>
                          <Space>
                            <Button
                              type="primary"
                              icon={<FilePdfOutlined />}
                              onClick={() => viewCertificate(student._id, 'birthCertificate')}
                            >
                              View
                            </Button>
                            <Button danger icon={<DeleteOutlined />} onClick={() => deleteCertificate(student._id, 'birthCertificate')}>
                              Delete
                            </Button>
                          </Space>
                        </div>
                      ) : (
                        <div style={{ marginTop: '15px' }}>
                          <Upload
                            customRequest={(options) => uploadCertificate(options, 'birthCertificate')}
                            showUploadList={false}
                            accept="application/pdf"
                          >
                            <Button icon={<UploadOutlined />} loading={uploading && certificateType === 'birthCertificate'}>
                              Upload Birth Certificate
                            </Button>
                          </Upload>
                          <div style={{ marginTop: '5px', fontSize: '12px', color: '#666' }}>Upload PDF file only (Max: 5MB)</div>
                        </div>
                      )}
                    </div>

                    {/* Supporting Certificate Section */}
                    <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #f0f0f0', borderRadius: '4px' }}>
                      <h4>Supporting Certificate</h4>

                      {student.deathCertificate?.data ? (
                        <div style={{ marginTop: '15px' }}>
                          <div style={{ marginBottom: '10px' }}>
                            <Tag color="green">Supporting Certificate on file</Tag>
                          </div>
                          <Space>
                            <Button
                              type="primary"
                              icon={<FilePdfOutlined />}
                              onClick={() => viewCertificate(student._id, 'deathCertificate')}
                            >
                              View
                            </Button>
                            <Button danger icon={<DeleteOutlined />} onClick={() => deleteCertificate(student._id, 'deathCertificate')}>
                              Delete
                            </Button>
                          </Space>
                        </div>
                      ) : (
                        <div style={{ marginTop: '15px' }}>
                          <Upload
                            customRequest={(options) => uploadCertificate(options, 'deathCertificate')}
                            showUploadList={false}
                            accept="application/pdf"
                          >
                            <Button icon={<UploadOutlined />} loading={uploading && certificateType === 'deathCertificate'}>
                              Upload Supporting Document
                            </Button>
                          </Upload>
                          <div style={{ marginTop: '5px', fontSize: '12px', color: '#666' }}>Upload PDF file only (Max: 5MB)</div>
                        </div>
                      )}
                    </div>

                    {/* Verification Section */}
                    {!student.isVerified && (
                      <div style={{ marginTop: '20px' }}>
                        <Button type="primary" onClick={() => verifyStudent(student._id)}>
                          Verify Student
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          )}
        </Drawer>

        {/* Advanced Filter Section */}
        <div style={{ marginBottom: '20px' }}>
          <Button
            type={showFilters ? 'primary' : 'default'}
            icon={<FilterOutlined />}
            onClick={() => setShowFilters(!showFilters)}
            style={{ marginRight: '10px' }}
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </Button>

          {showFilters && (
            <Form
              form={form}
              layout="vertical"
              style={{
                backgroundColor: '#f9f9f9',
                padding: '20px',
                borderRadius: '5px',
                marginTop: '10px'
              }}
            >
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item label="School">
                    <Select
                      placeholder="Select School"
                      allowClear
                      options={schools}
                      onChange={(value) => setSchoolFilter(value)}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="Grade">
                    <Select
                      placeholder="Select Grade"
                      allowClear
                      options={grades}
                      onChange={(value) => setGradeFilter(value)}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="Gender">
                    <Select
                      placeholder="Select Gender"
                      allowClear
                      options={[
                        { value: 'male', label: 'Male' },
                        { value: 'female', label: 'Female' }
                      ]}
                      onChange={(value) => setGenderFilter(value)}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item label="Status">
                    <Select
                      placeholder="Select Status"
                      allowClear
                      options={[
                        { value: 'active', label: 'Active' },
                        { value: 'inactive', label: 'Inactive' }
                      ]}
                      onChange={(value) => setStatusFilter(value)}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="Verification Status">
                    <Select
                      placeholder="Select Verification Status"
                      allowClear
                      options={[
                        { value: true, label: 'Verified' },
                        { value: false, label: 'Not Verified' }
                      ]}
                      onChange={(value) => setVerifiedFilter(value)}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="Registration Date Range">
                    <DatePicker.RangePicker style={{ width: '100%' }} onChange={(dates) => setDateRangeFilter(dates)} />
                  </Form.Item>
                </Col>
              </Row>
              <Row>
                <Col span={24} style={{ textAlign: 'right' }}>
                  <Button type="primary" onClick={applyFilters} style={{ marginRight: '10px' }}>
                    Apply Filters
                  </Button>
                  <Button onClick={resetFilters} icon={<ReloadOutlined />}>
                    Reset
                  </Button>
                </Col>
              </Row>
            </Form>
          )}
        </div>

        <TableContainer
          sx={{
            width: '100%',
            overflowX: 'auto',
            position: 'relative',
            display: 'block',
            maxWidth: '100%',
            '& td, & th': { whiteSpace: 'nowrap' }
          }}
        >
          <Table
            columns={studentColumns}
            dataSource={filteredStudents.map((student) => ({ ...student, key: student._id }))}
            size="small"
            pagination={{
              showSizeChanger: true,
              pageSizeOptions: ['10', '20', '50', '100']
            }}
          />

          <img
            style={{
              zIndex: 5,
              maxWidth: 100,
              display: 'block',
              margin: '0 auto'
            }}
            src={avatar1}
            alt="Beam"
          />
        </TableContainer>
      </Watermark>
    </Box>
  );
}

StudentTable.propTypes = {
  students: PropTypes.array.isRequired,
  searchTerm: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onStatusUpdate: PropTypes.func.isRequired,
  onCertificateUpdate: PropTypes.func
};
