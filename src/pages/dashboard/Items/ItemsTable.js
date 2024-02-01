import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState, useEffect } from 'react';
import { Button, Drawer, Space, Tooltip, Watermark } from 'antd';
import { PlusOutlined, EditOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import DeleteItem from './DeleteItem';
import avatar1 from 'assets/images/users/logo3.jpg';
import UpdateStock from './UpdateStock';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';
import EditItemForm from './EditItem';
import { useSelector } from 'react-redux';

export default function OrderTable({ searchTerm }) {
  const roles = useSelector((state) => state.auth.role);
  const [items, setItems] = useState([]);
  useEffect(() => {
    axiosInstance
      .get('/items')
      .then((response) => {
        setItems(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  const [itemDetails, setItemDetails] = useState(null);
  const [open, setOpen] = useState(false);

  const showDrawer = (record) => {
    setOpen(true);
    setItemDetails(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [itemDetails1, setItemDetails1] = useState(null);
  const [open1, setOpen1] = useState(false);

  const showDrawer1 = (record) => {
    setOpen1(true);
    setItemDetails1(record);
  };

  const onClose1 = () => {
    setOpen1(false);
  };

  const [openEdit, setOpenEdit] = useState(false);
  const [itemDetailsEdit, setItemDetailsEdit] = useState(null);

  const showEditDrawer = (record) => {
    setOpenEdit(true);
    setItemDetailsEdit(record);
  };

  const onCloseEdit = () => {
    setOpenEdit(false);
  };
  const isAdmin = roles.includes('admin');

  const itemColumn = [
    {
      title: 'Code',
      dataIndex: 'code',
      key: 'code'
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name'
    },

    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description'
    },

    {
      title: 'Quantity in Stock',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (quantity) => <span style={{ color: quantity < 20 ? 'red' : 'inherit' }}>{quantity}</span>
    },

    {
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
      render: (unitPrice) => <span>${unitPrice}</span>
    },
    {
      title: 'Unit Cost',
      dataIndex: 'cost',
      key: 'cost',
      render: (cost) => <span>${cost}</span>
    },

    {
      title: 'Action',
      key: 'action',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          {isAdmin && (
            <Space size="middle">
              <Tooltip title="Delete Item" color="grey">
                <BsTrashFill size={12} color="blue" style={{ cursor: 'pointer' }} onClick={() => showDrawer(record)} />
              </Tooltip>
              <Tooltip title="Add Stock" color="grey">
                <PlusOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showDrawer1(record)} />
              </Tooltip>
            </Space>
          )}
          <Tooltip title="Edit Item" color="grey">
            <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showEditDrawer(record)} />
          </Tooltip>
        </div>
      )
    }
  ];

  // Filter items based on searchTerm
  const filteredItems = items.filter(
    (item) => item.code.toLowerCase().includes(searchTerm.toLowerCase()) || item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteItem = () => {
    // Fetch updated items and set them to state
    axiosInstance
      .get('/items')
      .then((response) => {
        setItems(response.data);
        onClose(); // Close the delete item drawer
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleUpdateItem = () => {
    // Fetch updated items and set them to state
    axiosInstance
      .get('/items')
      .then((response) => {
        setItems(response.data);
        onClose1(); // Close the update item drawer
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleEditItem = () => {
    // Fetch updated items and set them to state
    axiosInstance
      .get('/items')
      .then((response) => {
        setItems(response.data);
        onCloseEdit(); // Close the edit item drawer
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
          <DeleteItem itemDetails={itemDetails} onClose={handleDeleteItem} />
        </Drawer>

        <Drawer
          title="Update Stock"
          width={600}
          onClose={onClose1}
          open={open1}
          extra={
            <Space>
              <Button>Cancel</Button>
              <Button type="primary">OK</Button>
            </Space>
          }
        >
          <UpdateStock itemDetails={itemDetails1} onClose={handleUpdateItem} />
        </Drawer>

        <Drawer
          title="Edit Item"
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
          <EditItemForm itemDetails={itemDetailsEdit} onClose={handleEditItem} />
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
            columns={itemColumn}
            dataSource={filteredItems.map((item) => ({ ...item, key: item._id }))}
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
            alt="Inventory System"
          />
        </TableContainer>
      </Watermark>
    </Box>
  );
}

OrderTable.propTypes = {
  searchTerm: PropTypes.string.isRequired
};
