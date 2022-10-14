/* eslint-disable camelcase */
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

// material-ui
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/system';
import { Add, AddPhotoAlternateRounded, Close, Edit } from '@mui/icons-material';
import {
    Backdrop,
    Badge,
    Button,
    CircularProgress,
    FormControl,
    FormHelperText,
    Grid,
    InputLabel,
    MenuItem,
    OutlinedInput,
    Select,
    Typography
} from '@mui/material';

// third party
import moment from 'moment';
import { Formik } from 'formik';
import { AvatarStyled, initialValues, StyledButton, StyledCloseButton, validationSchema } from './constant';

// hooks
import useScriptRef from 'hooks/useScriptRef';

// components

import MainCard from 'ui-component/cards/MainCard';

// Dropzone
import { URL_DOMAIN } from 'core/constant';
import { getUserById, updateUserById } from 'services/user';
import useProfile from 'hooks/useProfile';

// Network

const EditUserPage = (...others) => {
    const navigate = useNavigate();
    const params = useParams();
    const [isLoading, setIsLoading] = useState(false);

    const scriptedRef = useScriptRef();

    const get = async () => {
        setIsLoading(true);
        getUserById(async (res) => {
            const { name, email, phoneNumber, role, bank_name, bank_account, legal_number } = res.data;
            scriptedRef.current.setFieldValue('name', name);
            scriptedRef.current.setFieldValue('email', email);
            scriptedRef.current.setFieldValue('phoneNumber', phoneNumber);
            scriptedRef.current.setFieldValue('role', role);
            scriptedRef.current.setFieldValue('bank_name', bank_name);
            scriptedRef.current.setFieldValue('bank_account', bank_account);
            scriptedRef.current.setFieldValue('legal_number', legal_number);

            console.log(res.data);
            setIsLoading(false);
        }, params.id);
    };

    useEffect(() => {
        get();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const put = async (values) => {
        updateUserById({ ...values }, params.id).then((res) => {
            if (res.status === 200) {
                navigate('/app/users');
            }
            setIsLoading(false);
        });
    };

    const onSubmit = (values) => {
        setIsLoading(true);
        put(values);
    };

    return (
        <>
            <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 9999999 }} open={isLoading}>
                <CircularProgress color="inherit" />
            </Backdrop>
            <MainCard contentSX={{ height: '100%' }}>
                <Grid container direction="row">
                    <Formik
                        innerRef={scriptedRef}
                        enableReinitialize
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={async (values, { setErrors, setStatus, setSubmitting, resetForm }) => {
                            try {
                                if (scriptedRef.current) {
                                    onSubmit(values);
                                    setStatus({ success: true });
                                    setSubmitting(false);
                                    resetForm(initialValues);
                                }
                            } catch (err) {
                                if (scriptedRef.current) {
                                    setStatus({ success: false });
                                    setErrors({ submit: err.message });
                                    setSubmitting(false);
                                }
                            }
                        }}
                    >
                        {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                            <form noValidate onSubmit={handleSubmit} {...others}>
                                <Grid container direction="row" sx={{ mt: 1 }} spacing={2}>
                                    <Grid item md={12} lg={12} sm={12}>
                                        <Typography mb={1} variant="subtitle1">
                                            Nama
                                        </Typography>
                                        <FormControl fullWidth error={Boolean(touched.name && errors.name)}>
                                            <OutlinedInput
                                                id="name"
                                                type="text"
                                                value={values.name}
                                                name="name"
                                                onBlur={handleBlur}
                                                onChange={handleChange}
                                                size="small"
                                            />
                                            {touched.name && errors.name && (
                                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                                    {errors.name}
                                                </FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item md={12} lg={12} sm={12}>
                                        <Typography mb={1} variant="subtitle1">
                                            Email Address
                                        </Typography>
                                        <FormControl fullWidth error={Boolean(touched.email && errors.email)}>
                                            <OutlinedInput
                                                id="email"
                                                type="text"
                                                value={values.email}
                                                name="email"
                                                onBlur={handleBlur}
                                                onChange={handleChange}
                                                size="small"
                                                disabled
                                            />
                                            {touched.email && errors.email && (
                                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                                    {errors.email}
                                                </FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item md={12} lg={12} sm={12}>
                                        <Typography mb={1} variant="subtitle1">
                                            Nomor Telepon
                                        </Typography>
                                        <FormControl fullWidth error={Boolean(touched.phoneNumber && errors.phoneNumber)}>
                                            <OutlinedInput
                                                id="phoneNumber"
                                                type="text"
                                                value={values.phoneNumber}
                                                name="phoneNumber"
                                                onBlur={handleBlur}
                                                onChange={handleChange}
                                                size="small"
                                            />
                                            {touched.phoneNumber && errors.phoneNumber && (
                                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                                    {errors.phoneNumber}
                                                </FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item md={12} lg={12} sm={12}>
                                        <Typography mb={1} variant="subtitle1">
                                            Nama Bank
                                        </Typography>

                                        <FormControl fullWidth error={Boolean(touched.bank_name && errors.bank_name)}>
                                            <Select
                                                labelId="demo-simple-select-label"
                                                id="demo-simple-select"
                                                name="bank_name"
                                                placeholder="Pilih Bank"
                                                value={values.bank_name}
                                                size="small"
                                                onChange={(e) => setFieldValue('bank_name', e.target.value)}
                                            >
                                                <MenuItem value="BCA">BCA</MenuItem>
                                                <MenuItem value="BRI">BRI</MenuItem>
                                                <MenuItem value="MANDIRI">MANDIRI</MenuItem>
                                                <MenuItem value="BSI">BSI</MenuItem>
                                                <MenuItem value="BNI">BNI</MenuItem>
                                                <MenuItem value="BTN">BTN</MenuItem>
                                            </Select>
                                            {touched.bank_name && errors.bank_name && (
                                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                                    {errors.bank_name}
                                                </FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item md={12} lg={12} sm={12}>
                                        <Typography mb={1} variant="subtitle1">
                                            Nomor Rekening
                                        </Typography>
                                        <FormControl fullWidth error={Boolean(touched.bank_account && errors.bank_account)}>
                                            <OutlinedInput
                                                id="bank_account"
                                                type="text"
                                                value={values.bank_account}
                                                name="bank_account"
                                                onBlur={handleBlur}
                                                onChange={handleChange}
                                                size="small"
                                            />
                                            {touched.bank_account && errors.bank_account && (
                                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                                    {errors.bank_account}
                                                </FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item md={12} lg={12} sm={12}>
                                        <Typography mb={1} variant="subtitle1">
                                            No. SIUP
                                        </Typography>
                                        <FormControl fullWidth error={Boolean(touched.legal_number && errors.legal_number)}>
                                            <OutlinedInput
                                                id="legal_number"
                                                type="text"
                                                value={values.legal_number}
                                                name="legal_number"
                                                onBlur={handleBlur}
                                                onChange={handleChange}
                                                size="small"
                                            />
                                            {touched.legal_number && errors.legal_number && (
                                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                                    {errors.legal_number}
                                                </FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item md={12} lg={12} sm={12}>
                                        <Typography mb={1} variant="subtitle1">
                                            Terdaftar Sebagai
                                        </Typography>
                                        <FormControl fullWidth error={Boolean(touched.role && errors.role)}>
                                            <OutlinedInput
                                                id="role"
                                                type="text"
                                                value={values.role}
                                                name="role"
                                                onBlur={handleBlur}
                                                onChange={handleChange}
                                                size="small"
                                                disabled
                                            />
                                            {touched.role && errors.role && (
                                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                                    {errors.role}
                                                </FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item md={6}>
                                        <Box sx={{ mt: 2 }}>
                                            <Button
                                                disableElevation
                                                disabled={isSubmitting}
                                                size="medium"
                                                type="submit"
                                                variant="contained"
                                                color="secondary"
                                                endIcon={<Edit />}
                                            >
                                                Edit User
                                            </Button>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </form>
                        )}
                    </Formik>
                </Grid>
            </MainCard>
        </>
    );
};

export default EditUserPage;
