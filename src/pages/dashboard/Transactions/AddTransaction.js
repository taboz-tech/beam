import { useState, useEffect } from 'react';
import { CFormLabel } from '@coreui/react';
import { CTableHeaderCell, CTableDataCell, CTableRow } from '@coreui/react';
import { CTableFoot } from '@coreui/react';
import { BsTrashFill } from 'react-icons/bs';
import { Button, Input, Row, Col, Select, Table, Space, Card } from 'antd';
import axios from 'axios';
import swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';

function AddTransaction() {
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [mode, setMode] = useState();

  const buttonStyle3 = {
    backgroundColor: '#69A3DE',
    border: '1px solid #69A3DE',
    borderRadius: '50px',
    color: '#fff',
    variant: 'outline',
    padding: '2px 15px',
    margin: '5px',
    fontWeight: 'bold',
    cursor: 'pointer'
  };

  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get('/items');
        setProducts(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const selectedProduct = products?.find((item) => item.name === product);
  const unitPrice = selectedProduct?.unitPrice || 0;
  const [productsInCart, setProductsInCart] = useState([]);
  const [searchedItems, setSearchedItems] = useState([]);
  const [quantityError, setQuantityError] = useState('');
  const [selectedItem, setSelectedItem] = useState('');

  const items =
    searchedItems.length > 0
      ? searchedItems
      : [{ text: 'Search Item', value: '' }].concat(
          products?.map((product) => ({
            text: `${product.name} - ${product.code}`,
            value: product.name
          }))
        );

  const handleSearch = (value) => {
    // Filter items based on user input (value)
    const filteredItems = products.filter(
      (product) => product.name.toLowerCase().includes(value.toLowerCase()) || product.code.includes(value)
    );

    setSearchedItems(filteredItems.map((item) => ({ text: `${item.name} - ${item.code}`, value: item.name })));
  };

  const paymentMode = [
    { value: 'Cash', label: 'Cash' },
    { value: 'Ecocash', label: 'Ecocash' },
    { value: 'Transfer', label: 'Transfer' }
  ];

  const handleGenerateQuotation = () => {
    if (!quantity || quantity <= 0) {
      setQuantityError('Please enter a valid quantity');
      return;
    }
    if (quantity > selectedProduct?.quantity) {
      setQuantityError('Quantity exceeds available stock');
      return;
    }

    setQuantityError('');

    const productInCart = {
      name: product,
      unitPrice,
      quantity
    };
    setProductsInCart([...productsInCart, productInCart]);
    setSelectedItem('');
    setProduct('');
  };

  const removeItemFromCart = (index) => {
    const updatedCart = productsInCart.filter((_, i) => i !== index);
    setProductsInCart(updatedCart);
  };

  const handleChangeProduct = (value) => {
    setProduct(value);
  };

  const handleChangeQuantity = (e) => {
    setQuantity(parseInt(e.target.value));
  };

  const handleModeOfPayment = (value) => {
    setMode(value);
  };

  //calculator
  const computeTotalAndSubtotal = () => {
    let subtotal = 0;
    let total = 0;

    for (const product of productsInCart) {
      subtotal += product.unitPrice * product.quantity;
      total += product.unitPrice * product.quantity;
    }
    return { subtotal, total };
  };

  const [transaction, setTranscaction] = useState({
    amountTendered: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    product: '',
    unitPrice: '',
    quantity: '',
    subtotal: '',
    total: '',
    cumulativeAmount: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setTranscaction((prevRequest) => ({
      ...prevRequest,
      [name]: value
    }));
  };

  const sessionSuccess = () => {
    swal({
      title: 'Successful!',
      text: 'Transcation Completed!',
      icon: 'success'
    });
  };

  const sessionError = () => {
    swal({
      title: 'Error!',
      text: 'Opps something went wrong!',
      icon: 'error'
    });
  };

  function handleSubmit() {
    const { subtotal, total } = computeTotalAndSubtotal();
    const data = {
      products: productsInCart,
      unitPrice: selectedProduct.unitPrice,
      subtotal: subtotal,
      total: total,
      customerEmail: transaction.customerEmail,
      customerName: transaction.customerName,
      customerPhone: transaction.customerPhone,
      amountTendered: transaction.amountTendered,
      quantity: selectedProduct?.quantity,
      paymentMode: mode,
      change: '',
      cumulativeAmount: subtotal,
      casenumber: 'CSE' + Math.floor(Math.random() * 9999999),
      transactionid: 'T' + Math.floor(Math.random() * 9999999)
    };
    axios
      .post(process.env.REACT_APP_API_BASE_URL + `/transactions/create`, data)
      .then((response) => {
        console.log(response);
        sessionSuccess();
      })
      .catch((error) => {
        console.log(error);
        sessionError();
      });
  }

  const handleButtonClick = () => {
    handleSubmit();
  };

  const containerStyle = {
    border: '0.5px solid lightgrey',
    padding: '10px'
  };

  const columns = [
    {
      title: 'Item',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (text) => text?.toLocaleString()
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity'
    },
    {
      title: 'Price',
      dataIndex: 'total',
      key: 'total',
      render: (text, record) => record.price * record.quantity
    },
    {
      title: 'Action',
      key: 'action',
      render: (text, record, index) => (
        <Space size="middle">
          <BsTrashFill size={18} color="#69a3de" style={{ cursor: 'pointer' }} onClick={() => removeItemFromCart(index)} />
        </Space>
      )
    }
  ];

  const CartTable = () => {
    const dataSource = productsInCart.map((product, index) => ({
      key: index,
      name: product.name,
      unitPrice: product.unitPrice,
      quantity: product.quantity
    }));

    return <Table columns={columns} dataSource={dataSource} pagination={false} />;
  };

  const modeOfPayments = [{ text: 'Payments', value: '' }]?.concat(
    paymentMode?.map((product) => ({
      text: product?.value,
      value: product?.value
    }))
  );

  function calculateChange() {
    const amountTendered = transaction?.amountTendered || 0;
    const total = computeTotalAndSubtotal()?.subtotal || 0;
    const change = amountTendered - total;

    return change;
  }

  return (
    <>
      <div style={containerStyle}>
        <>
          <div style={{ backgroundColor: 'white' }}>
            <div style={{ marginLeft: '10px' }}>
              <h5> Add Transaction</h5>
              <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '30px' }}>
                <Card title="Product Information">
                  <Row gutter={[16, 16]}>
                    <Col span={12}>
                      <CFormLabel>Item</CFormLabel>
                      <Select
                        showSearch
                        optionFilterProp="children"
                        style={{
                          width: '100%'
                        }}
                        value={selectedItem}
                        onChange={(value) => {
                          setSelectedItem(value);
                          handleChangeProduct(value);
                        }}
                        onSearch={handleSearch}
                      >
                        {items.map((type, index) => (
                          <Select.Option key={index} value={type.value} label={type.text}>
                            {type.text}
                          </Select.Option>
                        ))}
                      </Select>
                    </Col>
                    <Col span={12}>
                      <CFormLabel>Available Quantity</CFormLabel>
                      <Input type="number" min={0} value={selectedProduct?.quantity} placeholder="Available Quantity" disabled />
                    </Col>
                    <Col span={12}>
                      <CFormLabel>Unity Price</CFormLabel>
                      <Input type="number" min={0} value={selectedProduct?.unitPrice} placeholder="Unity Price" disabled />
                    </Col>
                    <Col span={12}>
                      <CFormLabel>Quantity</CFormLabel>
                      <Input
                        type="number"
                        min={0}
                        value={selectedProduct ? quantity : ''}
                        onChange={handleChangeQuantity}
                        placeholder="Quantity"
                      />
                      <div style={{ color: 'red', marginTop: '5px' }}>{quantityError}</div>
                    </Col>
                    <Col span={8}>
                      <div style={{ display: 'flex', justifyContent: 'start', gap: '10px', marginTop: '20px' }}>
                        <Button
                          style={{ color: '#fff', border: 'none', backgroundColor: '#69a3de' }}
                          size="sm"
                          onClick={handleGenerateQuotation}
                        >
                          Add Order
                        </Button>
                      </div>
                    </Col>
                  </Row>
                </Card>
              </div>

              <div style={{ marginBottom: '30px' }}>
                <Card title="Transaction Information">
                  <Row gutter={[16, 16]}>
                    <Col span={8}>
                      <CFormLabel>Mode of Payment</CFormLabel>
                      <Select
                        defaultValue=""
                        style={{
                          width: '100%'
                        }}
                        onChange={handleModeOfPayment}
                      >
                        {modeOfPayments.map((type, index) => (
                          <Select.Option key={index} value={type.value} label={type.text}>
                            {type.text}
                          </Select.Option>
                        ))}
                      </Select>
                    </Col>
                    <Col span={8}>
                      <CFormLabel className="label-txt">Amount Tendered</CFormLabel>

                      <Input
                        type="text"
                        size="sm"
                        valid={transaction.amountTendered !== '' ? 'true' : 'false'}
                        name="amountTendered"
                        placeholder="Amount Tendered"
                        value={transaction.amountTendered}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col span={8}>
                      <CFormLabel className="label-txt">Customer Name</CFormLabel>

                      <Input
                        type="text"
                        size="sm"
                        valid={transaction.customerName !== '' ? 'true' : 'false'}
                        name="customerName"
                        placeholder="Customer Name"
                        value={transaction.customerName}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col span={8}>
                      <CFormLabel className="label-txt">Customer Phone</CFormLabel>
                      <Input
                        type="text"
                        size="sm"
                        valid={transaction.customerPhone !== '' ? 'true' : 'false'}
                        name="customerPhone"
                        placeholder="Customer Phone"
                        value={transaction.customerPhone}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col span={8}>
                      <CFormLabel className="label-txt">Customer Email</CFormLabel>
                      <Input
                        type="text"
                        size="sm"
                        valid={transaction.customerEmail !== '' ? 'true' : 'false'}
                        name="customerEmail"
                        placeholder="Customer Email"
                        value={transaction.customerEmail}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </Card>
              </div>

              <div style={{ marginBottom: '30px' }}>
                <Row gutter={[16, 16]}>
                  <Col span={16}>
                    <CartTable />
                    <hr />

                    <div style={{ display: 'flex', justifyContent: 'end', gap: '10px', marginTop: '0px' }}>
                      <CTableFoot>
                        <CTableRow>
                          <CTableHeaderCell colSpan="3" className="text-end">
                            Cumulative Ammount:
                          </CTableHeaderCell>
                          <CTableDataCell>
                            <span style={{ color: '#69a3de' }}>${computeTotalAndSubtotal()?.subtotal?.toLocaleString()}</span>
                          </CTableDataCell>
                        </CTableRow>
                        <CTableRow>
                          <CTableHeaderCell colSpan="3" className="text-end">
                            Amount Tendered:
                          </CTableHeaderCell>
                          <CTableDataCell>
                            <span style={{ color: '#69a3de' }}>{transaction?.amountTendered}</span>
                          </CTableDataCell>
                        </CTableRow>
                        <CTableRow>
                          <CTableHeaderCell colSpan="3" className="text-end">
                            Total Price:
                          </CTableHeaderCell>
                          <CTableDataCell>
                            <span style={{ color: '#69a3de' }}>{computeTotalAndSubtotal()?.subtotal?.toLocaleString()}</span>
                          </CTableDataCell>
                        </CTableRow>

                        <CTableRow>
                          <CTableHeaderCell colSpan="3" className="text-end">
                            Change:
                          </CTableHeaderCell>
                          <CTableDataCell>
                            <span style={{ color: '#69a3de' }}>{calculateChange()?.toLocaleString()}</span>
                          </CTableDataCell>
                        </CTableRow>
                      </CTableFoot>
                    </div>
                    <hr />
                    <div style={{ display: 'flex', justifyContent: 'end' }}>
                      <Button className="sb-3" size="sm" style={buttonStyle3} onClick={handleButtonClick}>
                        Confirm Order
                      </Button>{' '}
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          </div>
        </>
      </div>
    </>
  );
}
export default AddTransaction;
