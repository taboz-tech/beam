import AuthWrapper from './AuthWrapper';
import { React, useState, useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Grid,
  Link,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography
} from '@mui/material';
import * as Yup from 'yup';
import { Formik } from 'formik';
import AnimateButton from 'components/@extended/AnimateButton';
import { EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess } from '../../store/reducers/auth';
import { jwtDecode } from 'jwt-decode';
import axiosInstance from 'configs/axiosConfig';

// ================================|| LOGIN ||================================ //

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  console.log('taboz');
  console.log(isAuthenticated);

  const [checked, setChecked] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  useEffect(() => {
    const checkAuthentication = async () => {
      if (isAuthenticated) {
        // Redirect to the dashboard if authenticated
        navigate('/dashboard/default');
      }
    };

    checkAuthentication();
  }, [isAuthenticated, navigate]);

  if (isAuthenticated) {
    // Do not render the login page if authenticated
    return null;
  }

  return (
    <AuthWrapper>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: { xs: -0.5, sm: 0.5 } }}>
            <Typography variant="h3">Welcome, Log in for a seamless experience.</Typography>
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <>
            <Formik
              initialValues={{
                email: 'info@codedthemes.com',
                password: '123456',
                submit: null
              }}
              validationSchema={Yup.object().shape({
                email: Yup.string().email('Must be a valid email').max(255).required('Email is required'),
                password: Yup.string().max(255).required('Password is required')
              })}
              onSubmit={async (values, { setErrors, setStatus, setSubmitting }) => {
                try {
                  // Make a POST request to your login endpoint using Axios
                  const response = await axiosInstance.post('/login', {
                    email: values?.email,
                    password: values?.password
                  });

                  if (response) {
                    // Check the status code to determine if the login was successful
                    if (response.status === 200) {
                      // Decode the token to extract user information
                      const decodedToken = jwtDecode(response.data.token);
                      console.log(decodedToken);

                      // Login is successful, dispatch the loginSuccess action with decoded information
                      dispatch(
                        loginSuccess({
                          token: response.data.token,
                          refreshToken: response.data.refreshToken,
                          userId: decodedToken.userId,
                          username: decodedToken.username,
                          gender: decodedToken.gender,
                          role: decodedToken.role
                        })
                      );
                    } else {
                      // Handle login errors
                      console.log(response);
                      setStatus({ success: false });
                      setSubmitting(false);
                    }
                  } else {
                    // Handle the case where response is undefined
                    console.log('Network error or failed login attempt');
                    setStatus({ success: false });
                    setSubmitting(false);
                  }
                } catch (err) {
                  // Handle other errors
                  console.log('Error during login:', err);
                  setStatus({ success: false });
                  setErrors({ submit: err.response?.data?.message || 'An error occurred during login.' });
                  setSubmitting(false);
                }
              }}
            >
              {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                <form noValidate onSubmit={handleSubmit}>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="email-login">Email Address</InputLabel>
                        <OutlinedInput
                          id="email-login"
                          type="email"
                          value={values.email}
                          name="email"
                          onBlur={handleBlur}
                          onChange={handleChange}
                          placeholder="Enter email address"
                          fullWidth
                          error={Boolean(touched.email && errors.email)}
                        />
                        {touched.email && errors.email && (
                          <FormHelperText error id="standard-weight-helper-text-email-login">
                            {errors.email}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>
                    <Grid item xs={12}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="password-login">Password</InputLabel>
                        <OutlinedInput
                          fullWidth
                          error={Boolean(touched.password && errors.password)}
                          id="-password-login"
                          type={showPassword ? 'text' : 'password'}
                          value={values.password}
                          name="password"
                          onBlur={handleBlur}
                          onChange={handleChange}
                          endAdornment={
                            <InputAdornment position="end">
                              <IconButton
                                aria-label="toggle password visibility"
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                edge="end"
                                size="large"
                              >
                                {showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                              </IconButton>
                            </InputAdornment>
                          }
                          placeholder="Enter password"
                        />
                        {touched.password && errors.password && (
                          <FormHelperText error id="standard-weight-helper-text-password-login">
                            {errors.password}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>

                    <Grid item xs={12} sx={{ mt: -1 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={checked}
                              onChange={(event) => setChecked(event.target.checked)}
                              name="checked"
                              color="primary"
                              size="small"
                            />
                          }
                          label={<Typography variant="h6">Keep me sign in</Typography>}
                        />
                        <Link variant="h6" component={RouterLink} to="" color="text.primary">
                          Forgot Password?
                        </Link>
                      </Stack>
                    </Grid>
                    {errors.submit && (
                      <Grid item xs={12}>
                        <FormHelperText error>{errors.submit}</FormHelperText>
                      </Grid>
                    )}
                    <Grid item xs={12}>
                      <AnimateButton>
                        <Button
                          disableElevation
                          disabled={isSubmitting}
                          fullWidth
                          size="large"
                          type="submit"
                          variant="contained"
                          color="primary"
                        >
                          Login
                        </Button>
                      </AnimateButton>
                    </Grid>
                  </Grid>
                </form>
              )}
            </Formik>
          </>
        </Grid>
      </Grid>
    </AuthWrapper>
  );
};

export default Login;
