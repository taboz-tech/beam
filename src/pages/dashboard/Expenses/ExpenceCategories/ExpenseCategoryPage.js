import { Grid } from '@mui/material';
import MainCard from 'components/MainCard';
import { Button, Drawer, Space } from 'antd';
import { useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { InputAdornment, OutlinedInput } from '@mui/material';
import AddCategory from './AddCategory';
import CategoryTable from './CategoryTable';
import axiosInstance from 'configs/axiosConfig';

const ExpenseCategoryPage = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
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

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDeleteCategory = () => {
    // Fetch updated Category and set them to state
    axiosInstance
      .get('/expenseCategories')
      .then((response) => {
        setCategories(response.data);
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
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleAddCategory = () => {
    // Fetch updated category and set them to state
    axiosInstance
      .get(`/expenseCategories`)
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      <Drawer
        title="Add Category"
        width={500}
        onClose={onClose}
        open={open}
        extra={
          <Space>
            <Button>Cancel</Button>
            <Button type="primary">OK</Button>
          </Space>
        }
      >
        <AddCategory onAdd={handleAddCategory} onClose={onClose} />
      </Drawer>

      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Button variant="contained" color="primary" onClick={showDrawer}>
                New Category
              </Button>
            </Grid>
            <Grid item>
              <OutlinedInput
                size="small"
                id="header-search"
                startAdornment={
                  <InputAdornment position="start" sx={{ mr: -0.5 }}>
                    <SearchOutlined />
                  </InputAdornment>
                }
                aria-describedby="header-search-text"
                inputProps={{
                  'aria-label': 'weight'
                }}
                placeholder="Search Category"
                value={searchTerm}
                onChange={handleSearch}
              />
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <CategoryTable categories={categories} searchTerm={searchTerm} onDelete={handleDeleteCategory} onEdit={handleUpdateCategory} />
          </MainCard>
        </Grid>
      </Grid>
    </>
  );
};

export default ExpenseCategoryPage;
