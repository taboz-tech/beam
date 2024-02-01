import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState, useEffect } from 'react';
import { Button, Drawer, Space, Tooltip, Watermark } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import avatar1 from 'assets/images/users/logo3.jpg';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';
import EditMaintanance from './EditMaintanance';
import DeleteMaintenance from './DeleteMaintenance';
import { useSelector } from 'react-redux';

export default function MaintenanceTable({ searchTerm }) {
  const roles = useSelector((state) => state.auth.role);
  const [mantenance, setMantenance] = useState([]);
  useEffect(() => {
    axiosInstance
      .get('/assetMaintenance')
      .then((response) => {
        setMantenance(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const [mantenanceDetails, setMantenanceDetails] = useState(null);
  const [open, setOpen] = useState(false);
  const showDrawer = (record) => {
    setOpen(true);
    setMantenanceDetails(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [openEdit, setOpenEdit] = useState(false);
  const showEditDrawer = (record) => {
    setOpenEdit(true);
    setMantenanceDetails(record);
  };

  const onCloseEdit = () => {
    setOpenEdit(false);
  };

  const isAdmin = roles.includes('admin');

  const mantenanceColumn = [
    {
      title: 'Asset Name',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: 'Serial Number',
      dataIndex: 'serialNumber',
      key: 'serialNumber'
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description'
    },
    {
      title: 'Staff Name',
      dataIndex: 'staffName',
      key: 'staffName'
    },
    {
      title: 'Date',
      dataIndex: 'createdAt',
      key: 'createdAt'
    },
    {
      title: 'Action',
      key: 'action',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          {isAdmin && (
          <Space size="middle">
            <Tooltip title="Delete Maintenance" color="grey">
              <BsTrashFill size={12} color="#69a3de" style={{ cursor: 'pointer' }} onClick={() => showDrawer(record)} />
            </Tooltip>
          </Space>
          )}

          <Tooltip title="Edit Information" color="grey">
            <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showEditDrawer(record)} />
          </Tooltip>
        </div>
      )
    }
  ];

  // Filter mantenance based on searchTerm
  const filteredMantenance = mantenance.filter(
    (mantenance) =>
      mantenance.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mantenance.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mantenance.staffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mantenance.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteMantenance = () => {
    // Fetch updated mantenance and set them to state
    axiosInstance
      .get('/assetMaintenance')
      .then((response) => {
        setMantenance(response.data);
        onClose();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleEditMantenance = () => {
    // Fetch updated mantenance and set them to state
    axiosInstance
      .get('/assetMaintenance')
      .then((response) => {
        setMantenance(response.data);
        onCloseEdit();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <Box>
      <Watermark>
        <Drawer
          title="Delete Item"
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
          <DeleteMaintenance mantenanceDetails={mantenanceDetails} onClose={handleDeleteMantenance} />
        </Drawer>

        <Drawer
          title="Edit Information"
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
          <EditMaintanance mantenanceDetails={mantenanceDetails} onClose={handleEditMantenance} />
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
            columns={mantenanceColumn}
            dataSource={filteredMantenance.map((mantenance) => ({ ...mantenance, key: mantenance._id }))}
            size="small"
            pagination={{
              pageSize: 10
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
            alt="示例图片"
          />
        </TableContainer>
      </Watermark>
    </Box>
  );
}

MaintenanceTable.propTypes = {
  searchTerm: PropTypes.string.isRequired
};
