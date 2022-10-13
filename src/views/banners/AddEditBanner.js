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
    OutlinedInput,
    Typography
} from '@mui/material';

// third party
import moment from 'moment';
import { Formik } from 'formik';
import { AvatarStyled, initialValues, StyledButton, StyledCloseButton, validationSchema } from './constants';

// hooks
import useScriptRef from 'hooks/useScriptRef';

// components

import MainCard from 'ui-component/cards/MainCard';

// Dropzone
import { URL_DOMAIN } from 'core/constant';
import { createBanner, getBannerById, updateBanner } from 'services/banner';
import useProfile from 'hooks/useProfile';

// Network

const BannersAddEdit = ({ ...others }) => {
    const navigate = useNavigate();
    const [profile] = useProfile();

    const params = useParams();
    const isAddMode = !params.id;

    const [isLoading, setIsLoading] = useState(false);
    const [oldImage, setOldImage] = useState(null);

    const scriptedRef = useScriptRef();
    const imageRef = useScriptRef();

    const getImage = async (_data) => {
        const response = await fetch(`${URL_DOMAIN}${_data?.path}`);
        // eslint-disable-next-line no-await-in-loop
        const data = await response.blob();
        const file = new File([data], _data?.filename, {
            type: data.type
        });

        return [file];
    };

    const get = async () => {
        setIsLoading(true);
        getBannerById(async (res) => {
            if (res.status === 200) {
                const { title, startDate, endDate, Upload } = res.data.data;
                scriptedRef.current.setFieldValue('title', title);
                scriptedRef.current.setFieldValue('startDate', startDate);
                scriptedRef.current.setFieldValue('endDate', endDate);

                if (Upload !== null) {
                    const data = await getImage(Upload);

                    scriptedRef.current.setFieldValue('image', data);
                    setOldImage(data);
                }
            }
            setIsLoading(false);
        }, params.id);
    };

    useEffect(() => {
        if (!isAddMode) {
            get();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleChangeThumbnail = (e, setFieldValue) => {
        e.preventDefault();
        const targetFiles = e.target.files;
        const targetFilesObject = [...targetFiles];

        const isValidImage =
            targetFilesObject[0].type === 'image/jpeg' ||
            targetFilesObject[0].type === 'image/jpg' ||
            targetFilesObject[0].type === 'image/png';

        if (isValidImage) {
            const isLt5MB = targetFilesObject[0].size <= 5242880;
            if (!isLt5MB) {
                // eslint-disable-next-line no-alert
                alert(`Invalid Size, Image cannot be more than 5 MB`, { position: 'top-center' });
            } else {
                setFieldValue('image', targetFilesObject);
            }
        }
    };

    const post = async (values) => {
        createBanner({ ...values, image: values.image[0] }, profile.jwt).then((res) => {
            if (res.status === 200) {
                navigate('/app/banners');
            }
            setIsLoading(false);
        });
    };

    const put = async (values) => {
        updateBanner({ ...values, id: params.id, image: values.image[0], oldImage: oldImage[0] }, profile.jwt).then((res) => {
            if (res.status === 200) {
                navigate('/app/banners');
            }
            setIsLoading(false);
        });
    };

    const onSubmit = (values) => {
        setIsLoading(true);
        if (isAddMode) {
            post(values);
        } else {
            put(values);
        }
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
                                            Judul
                                        </Typography>
                                        <FormControl fullWidth error={Boolean(touched.title && errors.title)}>
                                            <OutlinedInput
                                                id="title"
                                                type="text"
                                                value={values.title}
                                                name="title"
                                                onBlur={handleBlur}
                                                onChange={handleChange}
                                                size="small"
                                            />
                                            {touched.title && errors.title && (
                                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                                    {errors.title}
                                                </FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item md={6} lg={6} sm={12}>
                                        <Typography mb={1} variant="subtitle1">
                                            Tanggal Mulai
                                        </Typography>
                                        <FormControl fullWidth error={Boolean(touched.startDate && errors.startDate)}>
                                            <OutlinedInput
                                                id="startDate"
                                                type="date"
                                                value={moment(values.startDate).format('YYYY-MM-DD')}
                                                name="startDate"
                                                onBlur={handleBlur}
                                                onChange={handleChange}
                                                size="small"
                                                inputProps={{}}
                                            />
                                            {touched.startDate && errors.startDate && (
                                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                                    {errors.startDate}
                                                </FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item md={6} lg={6} sm={12} sx={{ mb: 2 }}>
                                        <Typography mb={1} variant="subtitle1">
                                            Tanggal Akhir
                                        </Typography>
                                        <FormControl fullWidth error={Boolean(touched.endDate && errors.endDate)}>
                                            <OutlinedInput
                                                id="endDate"
                                                type="date"
                                                value={moment(values.endDate).format('YYYY-MM-DD')}
                                                name="endDate"
                                                onBlur={handleBlur}
                                                onChange={handleChange}
                                                size="small"
                                                inputProps={{}}
                                            />
                                            {touched.endDate && errors.endDate && (
                                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                                    {errors.endDate}
                                                </FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item md={12} lg={12} sm={12}>
                                        <Grid item lg={4} md={4} sm={12}>
                                            <Typography variant="subtitle1">Gambar Banner</Typography>
                                            {values.image ? (
                                                <Badge
                                                    overlap="circular"
                                                    sx={{ mb: 2, mt: 1 }}
                                                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                                    badgeContent={
                                                        <StyledCloseButton aria-label="delete" onClick={() => setFieldValue('image', null)}>
                                                            <Close color="error" fontSize="36" />
                                                        </StyledCloseButton>
                                                    }
                                                >
                                                    <AvatarStyled
                                                        src={URL.createObjectURL(values.image[0])}
                                                        variant="square"
                                                        sx={{ borderRadius: 2 }}
                                                    />
                                                </Badge>
                                            ) : (
                                                <label htmlFor="image">
                                                    <input
                                                        accept=".jpg, .jpeg, .png"
                                                        id="image"
                                                        type="file"
                                                        ref={imageRef}
                                                        style={{ display: 'none' }}
                                                        onChange={(e) => handleChangeThumbnail(e, setFieldValue)}
                                                    />
                                                    <StyledButton aria-label="upload picture" component="span">
                                                        <AddPhotoAlternateRounded />
                                                    </StyledButton>
                                                </label>
                                            )}
                                            {touched.image && errors.image && (
                                                <FormHelperText error id="standard-weight-helper-text-email-login">
                                                    {errors.image}
                                                </FormHelperText>
                                            )}
                                        </Grid>
                                    </Grid>
                                    <Grid item md={6}>
                                        <Box sx={{ mt: 2 }}>
                                            {isAddMode ? (
                                                <Button
                                                    disableElevation
                                                    disabled={isSubmitting}
                                                    size="medium"
                                                    type="submit"
                                                    variant="contained"
                                                    color="secondary"
                                                    endIcon={<Add />}
                                                >
                                                    Tambah Banner
                                                </Button>
                                            ) : (
                                                <Button
                                                    disableElevation
                                                    disabled={isSubmitting}
                                                    size="medium"
                                                    type="submit"
                                                    variant="contained"
                                                    color="secondary"
                                                    endIcon={<Edit />}
                                                >
                                                    Edit Banner
                                                </Button>
                                            )}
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

export default BannersAddEdit;
