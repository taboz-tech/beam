import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState, useEffect } from 'react';
import { Button, Drawer, Space, Tooltip, Watermark } from 'antd';
import { EditOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import DeletePackage from './DeletePackage';
import avatar1 from 'assets/images/users/hotCourierLogo.jpg';
import UpdatePackage from './PackageDetails';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';
import EditPackageForm from './EditPackage';
import { useSelector } from 'react-redux';
import VisibilitySharp from '@mui/icons-material/VisibilitySharp';
import { AssignmentIndOutlined } from '@mui/icons-material';
import PackageAssignment from './PackageAssignment';

export default function PackageTable({ searchTerm }) {
  const roles = useSelector((state) => state.auth.role);
  const [packages, setPackages] = useState([]);
  useEffect(() => {
    axiosInstance
      .get('/packages')
      .then((response) => {
        setPackages(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  const [packageDetails, setPackageDetails] = useState(null);
  const [open, setOpen] = useState(false);

  const showDrawer = (record) => {
    setOpen(true);
    setPackageDetails(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [openUpdate, setOpenUpdate] = useState(false);

  const showDetailsDrawer = (record) => {
    setOpenUpdate(true);
    setPackageDetails(record);
  };

  const onCloseUpdate = () => {
    setOpenUpdate(false);
  };

  const [openEdit, setOpenEdit] = useState(false);

  const showEditDrawer = (record) => {
    setOpenEdit(true);
    setPackageDetails(record);
  };

  const onCloseEdit = () => {
    setOpenEdit(false);
  };

  const [openAssignment, setOpenAssignment] = useState(false);

  const showAssignmentDrawer = (record) => {
    setOpenAssignment(true);
    setPackageDetails(record);
  };

  const onCloseAssignment = () => {
    setOpenAssignment(false);
  };
  const isAdmin = roles.includes('admin');

  const packageColumn = [
    {
      title: 'Ref',
      dataIndex: 'ref',
      key: 'ref'
    },

    {
      title: 'Sender',
      dataIndex: 'senderName',
      key: 'senderName'
    },
    {
      title: 'Recipient',
      dataIndex: 'recipientName',
      key: 'recipientName'
    },
    {
      title: 'Description',
      dataIndex: 'packageDescription',
      key: 'packageDescription'
    },

    {
      title: 'From',
      dataIndex: 'senderLocation',
      key: 'senderLocation'
    },

    {
      title: 'To',
      dataIndex: 'recipientLocation',
      key: 'recipientLocation'
    },

    {
      title: 'Delivery Status',
      dataIndex: 'deliveryStatus',
      key: 'deliveryStatus'
    },

    {
      title: 'Sender No`',
      dataIndex: 'senderPhone',
      key: 'senderPhone'
    },

    {
      title: 'Recipient No`',
      dataIndex: 'recipientPhone',
      key: 'recipientPhone'
    },

    {
      title: 'Weight',
      dataIndex: 'weight',
      key: 'weight'
    },
    {
      title: 'Assigned',
      key: 'deliveryPerson',
      render: (record) => (
        <div>
          {record.deliveryPerson ? <CheckCircleOutlined style={{ color: 'green' }} /> : <CloseCircleOutlined style={{ color: 'red' }} />}
        </div>
      )
    },

    {
      title: 'Action',
      key: 'action',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          {isAdmin && (
            <Space size="middle">
              <Tooltip title="Assign Delivery Person" color="grey">
                <AssignmentIndOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showAssignmentDrawer(record)} />
              </Tooltip>
              <Tooltip title="Package Details" color="grey">
                <VisibilitySharp style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showDetailsDrawer(record)} />
              </Tooltip>
              <Tooltip title="Delete Package" color="grey">
                <BsTrashFill size={12} color="blue" style={{ cursor: 'pointer' }} onClick={() => showDrawer(record)} />
              </Tooltip>
            </Space>
          )}
          <Tooltip title="Edit Package" color="grey">
            <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showEditDrawer(record)} />
          </Tooltip>
        </div>
      )
    }
  ];

  // Filter packages based on searchTerm
  const filteredPackages = packages.filter(
    (packagy) =>
      packagy.senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      packagy.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      packagy.packageDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
      packagy.additionalNotes.toLowerCase().includes(searchTerm.toLowerCase()) ||
      packagy.ref.toLowerCase().includes(searchTerm.toLowerCase()) ||
      packagy.senderPhone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      packagy.recipientPhone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeletePackage = () => {
    // Fetch updated Package and set them to state
    axiosInstance
      .get('/packages')
      .then((response) => {
        setPackages(response.data);
        onClose(); // Close the delete Package drawer
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleUpdatePackage = () => {
    // Fetch updated Packages and set them to state
    axiosInstance
      .get('/packages')
      .then((response) => {
        setPackages(response.data);
        onCloseUpdate(); // Close the update package drawer
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleEditPackage = () => {
    // Fetch updated packages and set them to state
    axiosInstance
      .get('/packages')
      .then((response) => {
        setPackages(response.data);
        onCloseEdit(); // Close the edit Package drawer
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handlePackageAssignment = () => {
    // Fetch updated packages and set them to state
    axiosInstance
      .get('/packages')
      .then((response) => {
        setPackages(response.data);
        onCloseAssignment();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <Box>
      <Watermark>
        <Drawer
          title="Delete Package"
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
          <DeletePackage packageDetails={packageDetails} onClose={handleDeletePackage} />
        </Drawer>

        <Drawer
          title="Update Package"
          width={600}
          onClose={onCloseUpdate}
          open={openUpdate}
          extra={
            <Space>
              <Button>Cancel</Button>
              <Button type="primary">OK</Button>
            </Space>
          }
        >
          <UpdatePackage packageDetails={packageDetails} onClose={handleUpdatePackage} />
        </Drawer>

        <Drawer
          title="Edit Package"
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
          <EditPackageForm packageDetails={packageDetails} onClose={handleEditPackage} />
        </Drawer>

        <Drawer
          title="Package Assignment"
          width={600}
          onClose={onCloseAssignment}
          open={openAssignment}
          extra={
            <Space>
              <Button>Cancel</Button>
              <Button type="primary">OK</Button>
            </Space>
          }
        >
          <PackageAssignment packageDetails={packageDetails} onClose={handlePackageAssignment} />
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
            columns={packageColumn}
            dataSource={filteredPackages.map((packagy) => ({ ...packagy, key: packagy._id }))}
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
            alt="hotCourier"
          />
        </TableContainer>
      </Watermark>
    </Box>
  );
}

PackageTable.propTypes = {
  searchTerm: PropTypes.string.isRequired
};
