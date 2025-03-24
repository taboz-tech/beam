import React, { useState, useEffect } from 'react';
import { Table, Input, Select, Row, Col } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

import StudentVerificationModal from './StudentVerificationModal';
import StudentTableColumns from './StudentTableColumns';
import { fetchSchools, fetchUnverifiedStudents } from './studentService';

const StudentVerification = () => {
  const [students, setStudents] = useState([]);
  const [schools, setSchools] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const [studentsResponse, schoolsResponse] = await Promise.all([fetchUnverifiedStudents(), fetchSchools()]);
      setStudents(studentsResponse.data);
      setSchools(schoolsResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  const handleVerificationSuccess = () => {
    setModalVisible(false);
    loadInitialData();
  };

  const filteredStudents = students.filter((student) => {
    const fullName = `${student.firstname} ${student.lastname}`.toLowerCase();
    const matchesSearch = fullName.includes(searchText.toLowerCase());
    const matchesSchool = !selectedSchool || student.school?._id === selectedSchool;
    return matchesSearch && matchesSchool;
  });

  return (
    <div className="p-5" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Row gutter={16} className="w-full" style={{ marginBottom: 16 }}>
        <Col xs={24} md={12} style={{ marginBottom: 16 }}>
          <Input
            placeholder="Search by student name"
            prefix={<SearchOutlined />}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
            size="large"
          />
        </Col>
        <Col xs={24} md={12}>
          <Select placeholder="Filter by School" className="w-full" size="large" allowClear onChange={(value) => setSelectedSchool(value)}>
            {schools.map((school) => (
              <Select.Option key={school._id} value={school._id}>
                {school.name}
              </Select.Option>
            ))}
          </Select>
        </Col>
      </Row>

      <div style={{ flex: 1, overflow: 'auto' }}>
        <Table
          columns={StudentTableColumns({
            onVerify: (student) => {
              setSelectedStudent(student);
              setModalVisible(true);
            }
          })}
          dataSource={filteredStudents}
          rowKey="_id"
          loading={loading}
          scroll={{ x: true }}
          bordered
        />
      </div>

      {selectedStudent && (
        <StudentVerificationModal
          visible={modalVisible}
          student={selectedStudent}
          onClose={() => setModalVisible(false)}
          onSuccess={handleVerificationSuccess}
        />
      )}
    </div>
  );
};

export default StudentVerification;
