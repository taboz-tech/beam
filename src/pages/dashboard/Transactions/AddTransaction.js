import { useState, useEffect } from 'react';
import { CFormLabel } from '@coreui/react';
import { CTableHeaderCell, CTableDataCell, CTableRow } from '@coreui/react';
import { CTableFoot } from '@coreui/react';
import { BsTrashFill } from 'react-icons/bs';
import { Button, Input, Row, Col, Select, Table, Space, Card } from 'antd';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';

function AddTransaction() {
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [mode, setMode] = useState('Cash');
  const [discountAmount, setDiscountAmount] = useState(0);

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
  const modeOfPayments = paymentMode.map((mode) => ({
    text: mode.value,
    value: mode.value
  }));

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
      code: selectedProduct.code,
      unitPrice,
      quantity,
      totalPrice: unitPrice * quantity
    };
    setProductsInCart([...productsInCart, productInCart]);
    setSelectedItem('');
    setProduct('');
    setQuantity('');

    // Reset amountTendered when cart items change
    setTransaction((prevRequest) => ({
      ...prevRequest,
      amountTendered: ''
    }));
  };

  const removeItemFromCart = (index) => {
    const updatedCart = productsInCart.filter((_, i) => i !== index);
    setProductsInCart(updatedCart);
  };

  const handleSelectProduct = (value) => {
    setProduct(value);
  };

  const handleQuantityChange = (e) => {
    setQuantity(parseInt(e.target.value));
  };

  const handleModeOfPayment = (value) => {
    setMode(value);
  };

  // Update the computeTotal function
  const computeTotal = () => {
    let total = 0;

    for (const product of productsInCart) {
      total += product.unitPrice * product.quantity;
    }

    // Subtract the discount amount from the total
    const discountedTotal = total - discountAmount;

    return { total: discountedTotal };
  };

  const [transaction, setTransaction] = useState({
    amountTendered: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    product: '',
    unitPrice: '',
    quantity: '',
    cumulativeAmount: '',
    discountPercentage: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setTransaction((prevRequest) => ({
      ...prevRequest,
      [name]: value
    }));

    // Calculate discount amount
    if (name === 'discountPercentage') {
      const discountPercentage = parseFloat(value) || 0;
      const total = computeTotal()?.total || 0;
      const calculatedDiscount = (discountPercentage / 100) * total;
      setDiscountAmount(calculatedDiscount.toFixed(2));
    }
  };

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: 'Transaction Completed!',
      icon: 'success'
    });
  };

  const sessionError = () => {
    Swal.fire({
      title: 'Error!',
      text: 'Opps something went wrong!',
      icon: 'error'
    });
  };

  const handleSubmit = async () => {
    try {
      if (productsInCart.length === 0) {
        // Display a message to the user
        Swal.fire({
          title: 'Error!',
          text: 'Please add items to the cart before confirming the order.',
          icon: 'error'
        });
        return;
      }

      const { total } = computeTotal();

      // Check if the amountTendered is less than the total
      if (parseFloat(transaction.amountTendered) < parseFloat(total)) {
        // Notify the user that the amount tendered is insufficient
        Swal.fire({
          title: 'Error!',
          text: 'Amount tendered is less than the total price. Please enter a valid amount.',
          icon: 'error'
        });
        return;
      }

      // Check if the amountTendered is null or empty
      if (!transaction.amountTendered) {
        // Notify the user to enter the amount tendered
        Swal.fire({
          title: 'Error!',
          text: 'Please enter the amount tendered before confirming the order.',
          icon: 'error'
        });
        return;
      }

      // Convert amountTendered to a number
      const amountTendered = parseFloat(transaction.amountTendered);

      // Assuming you have the necessary state variables, replace them accordingly
      const data = {
        items: productsInCart.map((product) => ({
          code: product.code,
          name: product.name,
          unitPrice: product.unitPrice,
          quantity: product.quantity,
          totalPrice: product.totalPrice
        })),
        customerDetails: {
          email: transaction.customerEmail,
          name: transaction.customerName,
          phone: transaction.customerPhone
        },
        amountTendered: amountTendered.toFixed(2),
        paymentMode: mode,
        change: calculateChange(),
        cumulativeAmount: total.toFixed(2),
        discountAmount: discountAmount
      };

      const response = await axiosInstance.post('/transactions', data);
      console.log(response);
      sessionSuccess();

      // Reset form values after successful order
      setProductsInCart([]);
      setProduct('');
      setQuantity('');
      setSelectedItem('');
      setTransaction({
        amountTendered: '',
        customerName: '',
        customerPhone: '',
        customerEmail: '',
        product: '',
        unitPrice: '',
        quantity: '',
        cumulativeAmount: '',
        discountPercentage: ''
      });
      setDiscountAmount(0);
    } catch (error) {
      console.error(error);
      sessionError();
    }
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
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
      render: (text) => text?.toLocaleString()
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity'
    },
    {
      title: 'Total Price',
      dataIndex: 'totalPrice',
      key: 'totalPrice'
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
      quantity: product.quantity,
      totalPrice: product.totalPrice
    }));

    return <Table columns={columns} dataSource={dataSource} pagination={false} />;
  };

  function calculateChange() {
    const amountTendered = parseFloat(transaction?.amountTendered) || 0;
    const total = computeTotal()?.total || 0;
    const change = amountTendered - total;

    return isNaN(change) ? 0 : change;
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
                          handleSelectProduct(value);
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
                        onChange={handleQuantityChange}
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
                        defaultValue="Cash"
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
                      <CFormLabel className="label-txt">Discount Percentage</CFormLabel>

                      <Input
                        type="number"
                        size="sm"
                        min={0}
                        max={100}
                        className={transaction.discountPercentage !== '' ? 'true' : 'false'}
                        name="discountPercentage"
                        placeholder="Discount Percentage"
                        value={transaction.discountPercentage}
                        onChange={handleChange}
                        suffix="%"
                      />
                    </Col>
                    <Col span={8}>
                      <CFormLabel className="label-txt">Amount Tendered</CFormLabel>

                      <Input
                        type="number"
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
                            <span style={{ color: '#69a3de' }}>${computeTotal()?.total?.toLocaleString()}</span>
                          </CTableDataCell>
                        </CTableRow>
                        <CTableRow>
                          <CTableHeaderCell colSpan="3" className="text-end">
                            Amount Tendered:
                          </CTableHeaderCell>
                          <CTableDataCell>
                            <span style={{ color: '#69a3de' }}>
                              {transaction?.amountTendered ? `$${transaction.amountTendered}` : '$--.--'}
                            </span>
                          </CTableDataCell>
                        </CTableRow>

                        <CTableRow>
                          <CTableHeaderCell colSpan="3" className="text-end">
                            Discount Amount:
                          </CTableHeaderCell>
                          <CTableDataCell>
                            <span style={{ color: '#69a3de' }}>{`$${discountAmount.toLocaleString()}`}</span>
                          </CTableDataCell>
                        </CTableRow>

                        <CTableRow>
                          <CTableHeaderCell colSpan="3" className="text-end">
                            Change:
                          </CTableHeaderCell>
                          <CTableDataCell>
                            <span style={{ color: '#69a3de' }}>
                              {transaction.amountTendered ? `$${calculateChange()?.toLocaleString()}` : '$--.--'}
                            </span>
                          </CTableDataCell>
                        </CTableRow>
                      </CTableFoot>
                    </div>
                    <hr />
                    <div style={{ display: 'flex', justifyContent: 'end' }}>
                      <Button className="sb-3" size="sm" style={buttonStyle3} onClick={handleSubmit}>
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
