import React, { useState } from 'react';
import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { Button, Switch, Drawer, Space, Tooltip, Watermark } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import DeleteDistrict from './DeleteDistrict';
import EditDistrictForm from './EditDistrict';
import avatar1 from 'assets/images/users/coatofarms.png';
import PropTypes from 'prop-types';
import moment from 'moment';

export default function DistrictTable({ districts, searchTerm, onDelete, onEdit, onStatusUpdate }) {
  const [districtDetails, setDistrictDetails] = useState(null);
  const [open, setOpen] = useState(false);

  const showDrawer = (record) => {
    setOpen(true);
    setDistrictDetails(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [openEdit, setOpenEdit] = useState(false);
  const [districtDetailsEdit, setDistrictDetailsEdit] = useState(null);

  const showEditDrawer = (record) => {
    setOpenEdit(true);
    setDistrictDetailsEdit(record);
  };

  const onCloseEdit = () => {
    setOpenEdit(false);
  };

  const handleDelete = () => {
    onDelete();
    onClose();
  };

  const handleEdit = () => {
    onEdit();
    onCloseEdit();
  };

  const districtColumns = [
    {
      title: 'District Name',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: 'Region',
      dataIndex: 'region',
      key: 'region'
    },
    {
      title: 'Province',
      dataIndex: 'province',
      key: 'province'
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status, record) => <Switch checked={status === 'active'} onChange={() => onStatusUpdate(record._id, status)} />
    },
    {
      title: 'Date Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt) => moment(createdAt).format('YYYY-MM-DD HH:mm:ss')
    },
    {
      title: 'Date Updated',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      render: (updatedAt) => moment(updatedAt).format('YYYY-MM-DD HH:mm:ss')
    },
    {
      title: 'Action',
      key: 'action',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          <Space size="middle">
            <Tooltip title="Delete District" color="grey">
              <BsTrashFill size={12} color="blue" style={{ cursor: 'pointer' }} onClick={() => showDrawer(record)} />
            </Tooltip>
            <Tooltip title="Edit District" color="grey">
              <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showEditDrawer(record)} />
            </Tooltip>
          </Space>
        </div>
      )
    }
  ];

  // Filter districts based on searchTerm
  const filteredDistricts = districts.filter(
    (district) =>
      district.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      district.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
      district.province.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Watermark>
        <Drawer
          title="Delete District"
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
          <DeleteDistrict districtDetails={districtDetails} onClose={handleDelete} />
        </Drawer>

        <Drawer
          title="Edit District"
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
          <EditDistrictForm districtDetails={districtDetailsEdit} onClose={handleEdit} />
        </Drawer>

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
            columns={districtColumns}
            dataSource={filteredDistricts.map((district) => ({ ...district, key: district._id }))}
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

DistrictTable.propTypes = {
  districts: PropTypes.array.isRequired,
  searchTerm: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onStatusUpdate: PropTypes.func.isRequired
};
