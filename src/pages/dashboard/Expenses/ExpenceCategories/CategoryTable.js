import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState, useEffect } from 'react';
import { Button, Drawer, Space, Tooltip, Watermark } from 'antd';
import { BsTrashFill } from 'react-icons/bs';
import avatar1 from 'assets/images/users/logo3.jpg';
import { EditOutlined } from '@ant-design/icons';
import UpdateCategory from './UpdateCategory';
import DeleteCategory from './DeleteCategory';
import PropTypes from 'prop-types';
import axiosInstance from 'configs/axiosConfig';

export default function CategoryTable({ searchTerm }) {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get('/expenseCategories');
        setCategories(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const [open, setOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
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

  const categoriesColumn = [
    {
      title: ' Name',
      dataIndex: 'name',
      key: 'name'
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
          <Space size="middle">
            <Tooltip title="Delete Category" color="grey">
              <BsTrashFill size={12} color="#69a3de" style={{ cursor: 'pointer' }} onClick={() => showDrawer(record)} />
            </Tooltip>
          </Space>

          <Tooltip title="Update Category" color="grey">
            <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showUpdateDrawer(record)} />
          </Tooltip>
        </div>
      )
    }
  ];

  // Filter categories based on searchTerm
  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteCategory = () => {
    // Fetch updated Category and set them to state
    axiosInstance
      .get('/expenseCategories')
      .then((response) => {
        setCategories(response.data);
        onClose();
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleUpdateCategory = () => {
    // Fetch updated Category and set them to state
    axiosInstance
      .get('/expenseCategories')
      .then((response) => {
        setCategories(response.data);
        onCloseUpdate();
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
          <DeleteCategory categoryDetails={selectedRecord} onClose={handleDeleteCategory} />
        </Drawer>

        <Drawer
          title="Update Category"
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
          <UpdateCategory categoryDetails={selectedRecord} onClose={handleUpdateCategory} />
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
            columns={categoriesColumn}
            dataSource={filteredCategories.map((category) => ({ ...category, key: category._id }))}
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

CategoryTable.propTypes = {
  searchTerm: PropTypes.string.isRequired
};
