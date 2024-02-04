import { CFormLabel } from '@coreui/react';
import { Button, Row, Col } from 'antd';
import Swal from 'sweetalert2';
import PropTypes from 'prop-types';
import axiosInstance from 'configs/axiosConfig';
import avatar1 from 'assets/images/users/hotCourierLogo.jpg';

function DeleteAssignment({ assignmentDetails, onClose }) {
  const {
    package: { ref },
    assignedTo: { firstname, lastname }
  } = assignmentDetails;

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

  const assignmentId = assignmentDetails?._id;

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: `${ref} was Successfully Deleted!`,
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
      await axiosInstance.delete(`/assignment/${assignmentId}`);

      sessionSuccess();
    } catch (error) {
      console.error(error);
      sessionError();
    }
  }

  return (
    <>
      <div style={{ border: '0.5px solid lightgrey', padding: '10px' }}>
        <>
          <div style={{ backgroundColor: 'white', marginLeft: '10px' }}>
            <h3>Delete Assignment</h3>
            <div style={{ marginBottom: '30px' }}>
              <Row gutter={[16, 16]}>
                <Col span={24}>
                  <CFormLabel style={{ fontSize: 'large' }}>
                    Are you sure you want to delete <strong>{ref}</strong> assigned To: <strong>{`${firstname} ${lastname}`}</strong>?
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
        </>
      </div>
      <img
        style={{
          zIndex: 10,
          maxWidth: 100,
          display: 'block',
          margin: '0 auto'
        }}
        src={avatar1}
        alt="hotCourier"
      />
    </>
  );
}

DeleteAssignment.propTypes = {
  assignmentDetails: PropTypes.any,
  onClose: PropTypes.func.isRequired
};

export default DeleteAssignment;
