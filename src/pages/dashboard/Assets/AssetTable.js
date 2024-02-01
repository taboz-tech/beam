import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState, useEffect } from 'react';
import { Button, Drawer, Space, Tooltip, Watermark } from 'antd';
import { BsTrashFill } from 'react-icons/bs';
import DeleteAsset from './DeleteAsset';
import avatar1 from 'assets/images/users/logo3.jpg';
import EditAsset from './EditAsset';
import { EditOutlined, SettingOutlined } from '@ant-design/icons';
import AssetMantainance from './AssetMantainance';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import 'dayjs/locale/en';
import { useSelector } from 'react-redux';

export default function AssetTable({ searchTerm }) {
  const roles = useSelector((state) => state.auth.role);
  const [asset, setAsset] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get('/assets');
        setAsset(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const [open, setOpen] = useState(false);
  const showDrawer = (record) => {
    setOpen(true);
    setSelectedRecord(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [openUpdate, setOpenUpdate] = useState(false);
  const showUpdateDrawer = (record) => {
    setOpenUpdate(true);
    setSelectedRecord(record);
  };

  const onCloseUpdate = () => {
    setOpenUpdate(false);
  };

  const [openMaintanance, setOpenMaintanance] = useState(false);
  const showMaintananceDrawer = (record) => {
    setOpenMaintanance(true);
    setSelectedRecord(record);
  };

  const onCloseMaintanance = () => {
    setOpenMaintanance(false);
  };
  const isAdmin = roles.includes('admin');

  const assetsColumn = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name'
    },

    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category'
    },
    {
      title: 'Value',
      dataIndex: 'value',
      key: 'value',
      render: (record) => <div style={{ display: 'flex', gap: '10px' }}>$ {record}</div>
    },
    {
      title: 'Purchase Date',
      key: 'purchaseDate',
      render: (record) => <div style={{ display: 'flex', gap: '10px' }}>{dayjs(record.purchaseDate).format('DD/MM/YYYY')}</div>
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
      title: 'Action',
      key: 'action',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          {isAdmin && (
          <Space size="middle">
            <Tooltip title="Delete Asset" color="grey">
              <BsTrashFill size={12} color="#69a3de" style={{ cursor: 'pointer' }} onClick={() => showDrawer(record)} />
            </Tooltip>
          </Space>
          )}

          <Tooltip title="Update Information" color="grey">
            <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showUpdateDrawer(record)} />
          </Tooltip>

          <Tooltip title="Asset Maintenance" color="grey">
            <SettingOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showMaintananceDrawer(record)} />
          </Tooltip>
        </div>
      )
    }
  ];
  // Filter assets based on searchTerm
  const filteredAssets = asset.filter(
    (asset) =>
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteAsset = () => {
    // Fetch updated assets and set them to state
    axiosInstance
      .get('/assets')
      .then((response) => {
        setAsset(response.data);
        onClose();
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleUpdateAsset = () => {
    // Fetch updated asset and set them to state
    axiosInstance
      .get('/assets')
      .then((response) => {
        setAsset(response.data);
        onCloseUpdate();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleMantainance = () => {
    // Fetch updated asset and set them to state
    axiosInstance
      .get('/assets')
      .then((response) => {
        setAsset(response.data);
        onCloseMaintanance();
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
          <DeleteAsset assetDetails={selectedRecord} onClose={handleDeleteAsset} />
        </Drawer>

        <Drawer
          title="Update Asset Information"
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
          <EditAsset assetDetails={selectedRecord} onClose={handleUpdateAsset} />
        </Drawer>

        <Drawer
          title="Maintain Asset"
          width={600}
          onClose={onCloseMaintanance}
          open={openMaintanance}
          extra={
            <Space>
              <Button>Cancel</Button>
              <Button type="primary">OK</Button>
            </Space>
          }
        >
          <AssetMantainance assetDetails={selectedRecord} onClose={handleMantainance} />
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
            columns={assetsColumn}
            dataSource={filteredAssets.map((asset) => ({ ...asset, key: asset._id }))}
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

AssetTable.propTypes = {
  searchTerm: PropTypes.string.isRequired
};
