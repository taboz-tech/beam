import { CFormLabel } from '@coreui/react';
import { Button, Row, Col } from 'antd';
import Swal from 'sweetalert2';
import PropTypes from 'prop-types';
import axiosInstance from 'configs/axiosConfig';

function DeleteAsset({ assetDetails, onClose }) {
  const { name, serialNumber } = assetDetails;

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

  const assetId = assetDetails?._id;

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: `${name} with Serial ${serialNumber} was Successfully Deleted!`,
      icon: 'success'
    });
    onClose();
  };

  const sessionError = () => {
    Swal.fire({
      title: 'Error!',
      text: 'Oops, something went wrong!',
      icon: 'error'
    });
  };

  async function handleSubmit() {
    try {
      await axiosInstance.delete(`/assets/${assetId}`);

      sessionSuccess();
    } catch (error) {
      console.error(error);
      sessionError();
    }
  }

  DeleteAsset.propTypes = {
    assetDetails: PropTypes.any,
    onClose: PropTypes.func.isRequired
  };

  return (
    <>
      <div style={{ border: '0.5px solid lightgrey', padding: '10px' }}>
        <>
          <div style={{ backgroundColor: 'white', marginLeft: '10px' }}>
            <div style={{ marginLeft: '10px' }}>
              <h3> Delete Asset</h3>

              <div style={{ marginBottom: '30px' }}>
                <Row gutter={[16, 16]}>
                  <Col span={24}>
                    <CFormLabel style={{ fontSize: 'large' }}>
                      Are you sure you want to delete <strong>{name}</strong> with Serial Number: <strong>{serialNumber}</strong>?
                    </CFormLabel>
                  </Col>
                </Row>
              </div>

              <div style={{ marginBottom: '30px' }}>
                <Row gutter={[16, 16]}>
                  <Col span={24}>
                    <hr />
                    <div style={{ display: 'flex', justifyContent: 'end' }}>
                      <Button className="sb-3" size="sm" style={buttonStyle3} onClick={handleSubmit}>
                        Confirm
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
export default DeleteAsset;
