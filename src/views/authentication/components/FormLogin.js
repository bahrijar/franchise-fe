import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// material-ui
import { useTheme } from '@mui/material/styles';
import {
    Backdrop,
    Box,
    Button,
    Checkbox,
    CircularProgress,
    Divider,
    FormControl,
    FormControlLabel,
    FormHelperText,
    Grid,
    IconButton,
    InputAdornment,
    InputLabel,
    OutlinedInput,
    Stack,
    Typography,
    useMediaQuery
} from '@mui/material';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';

// project imports
import useScriptRef from 'hooks/useScriptRef';
import AnimateButton from 'ui-component/extended/AnimateButton';

// assets
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { login } from 'services/user';
import TextFieldCustom from 'ui-component/TextFieldCustom';

// ============================|| FIREBASE - LOGIN ||============================ //

const FormLogin = ({ ...others }) => {
    const theme = useTheme();
    const scriptedRef = useScriptRef();
    const matchDownSM = useMediaQuery(theme.breakpoints.down('md'));
    const customization = useSelector((state) => state.customization);
    const [checked, setChecked] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);
    const handleClickShowPassword = () => {
        setShowPassword(!showPassword);
    };

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const navigate = useNavigate();
    const [users, setUsers] = useState([]);

    const submitHandler = (value) => {
        setIsLoading(true);
        login(value)
            .then((val) => {
                setIsLoading(false);
                if (val.status !== 500) {
                    setUsers(val);
                    const userInfo = {
                        ...val.data.data,
                        jwt: val.data.jwt
                    };
                    localStorage.setItem('users', JSON.stringify(userInfo));
                    if (val.data.data.role === 'buyer') {
                        navigate('/');
                    } else {
                        navigate('/app');
                    }
                }
            })
            .catch((err) => {
                setIsLoading(false);
                console.log('err', err);
            });
    };

    return (
        <>
            <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }} open={isLoading}>
                <CircularProgress color="inherit" />
            </Backdrop>
            <Grid container direction="column" justifyContent="center" spacing={2}>
                <Grid item xs={8} container alignItems="center" justifyContent="center">
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle1">Masukan informasi akun untuk sign in</Typography>
                    </Box>
                </Grid>
            </Grid>

            <Formik
                initialValues={{
                    email: 'admin@bukafranchise.com',
                    password: 'test1234',
                    submit: null
                }}
                validationSchema={Yup.object().shape({
                    email: Yup.string().email('Must be a valid email').max(255).required('Email is required'),
                    password: Yup.string().max(255).required('Password is required')
                })}
                onSubmit={async (values, { setErrors, setStatus, setSubmitting }) => {
                    try {
                        if (scriptedRef.current) {
                            setStatus({ success: true });
                            setSubmitting(false);
                            submitHandler(values);
                        }
                    } catch (err) {
                        console.error(err);
                        if (scriptedRef.current) {
                            setStatus({ success: false });
                            setErrors({ submit: err.message });
                            setSubmitting(false);
                        }
                    }
                }}
            >
                {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                    <form noValidate onSubmit={handleSubmit} {...others}>
                        <TextFieldCustom
                            error={Boolean(touched.email && errors.email)}
                            placeholder="Alamat Email"
                            label="Alamat email"
                            onChange={handleChange}
                            id="email"
                            value={values.email}
                            styleFormControl={{ marginBottom: 3 }}
                            onBlur={handleBlur}
                            inputProps={{}}
                        >
                            {touched.email && errors.email && (
                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                    {errors.email}
                                </FormHelperText>
                            )}
                        </TextFieldCustom>

                        <TextFieldCustom
                            error={Boolean(touched.password && errors.password)}
                            placeholder="Kata Sandi"
                            label="Kata Sandi"
                            onChange={handleChange}
                            id="password"
                            value={values.password}
                            styleFormControl={{ marginBottom: 3 }}
                            onBlur={handleBlur}
                            inputProps={{}}
                            type={showPassword ? 'text' : 'password'}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={handleClickShowPassword}
                                        onMouseDown={handleMouseDownPassword}
                                        edge="end"
                                        size="large"
                                    >
                                        {showPassword ? <Visibility /> : <VisibilityOff />}
                                    </IconButton>
                                </InputAdornment>
                            }
                        >
                            {touched.password && errors.password && (
                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                    {errors.password}
                                </FormHelperText>
                            )}
                        </TextFieldCustom>

                        {errors.submit && (
                            <Box sx={{ mt: 3 }}>
                                <FormHelperText error>{errors.submit}</FormHelperText>
                            </Box>
                        )}

                        <Box sx={{ mt: 2 }}>
                            <AnimateButton>
                                <Button
                                    disableElevation
                                    disabled={isSubmitting}
                                    fullWidth
                                    size="large"
                                    type="submit"
                                    variant="contained"
                                    color="secondary"
                                >
                                    Sign in
                                </Button>
                            </AnimateButton>
                        </Box>
                    </form>
                )}
            </Formik>
        </>
    );
};

export default FormLogin;
