import * as Yup from 'yup';
import { styled } from '@mui/system';
import { Avatar, IconButton } from '@mui/material';

// Styled components
const properties = ['color', 'icon'];

const StyledButton = styled(IconButton, { shouldForwardProp: (prop) => !properties.includes(prop) })(({ theme }) => ({
    borderRadius: '1%',
    height: '157px',
    width: '282px',
    fontSize: '15px',
    marginTop: 5,
    marginBottom: 20,
    backgroundColor: '#FAFAFB',
    color: theme.palette.mode === 'dark' ? '#63697d' : '#bebebe',
    '& svg': {
        fontSize: '28px'
    },
    '&:hover': {
        color: '#030229'
    },
    '&.Mui-disabled': {
        backgroundColor: '#293357',
        color: '#666979'
    },
    [theme.breakpoints.down('sm')]: {
        height: '120px',
        width: '245px'
    }
}));

const StyledCloseButton = styled(IconButton)(({ theme }) => ({
    fontSize: '20px',
    backgroundColor: '#FAFAFB',
    '& svg': {
        fontSize: '20px'
    },
    '&:hover': {
        backgroundColor: theme.palette.error.light
    }
}));

const AvatarStyled = styled(Avatar)(({ theme }) => ({
    height: '157px !important',
    width: '282px !important',

    [theme.breakpoints.down('sm')]: {
        height: '120px',
        width: '245px'
    },
    '&:hover': {
        cursor: 'pointer'
    }
}));

const initialValues = {
    title: '',
    image: null,
    startDate: '',
    endDate: ''
};

const validationSchema = Yup.object().shape({
    title: Yup.string().required('Judul Banner tidak boleh kosong'),
    image: Yup.mixed()
        .required('Upload banner tidak boleh kosong')
        .test(
            'FILE_FORMAT',
            'Format file tidak valid, pastikan format file .png, .jpg atau .jpeg',
            (value) => !value || (value && ['image/jpg', 'image/jpeg', 'image/png'].includes(value[0].type))
        )
        .test('FILE_SIZE', 'Uploaded file is too big.', (value) => value && value[0].size <= 5242880),
    startDate: Yup.date().nullable().typeError('Format tanggal tidak valid').required('Tanggal Mulai tidak boleh kosong'),
    endDate: Yup.date('Format tidak valid')
        .when('startDate', (startDate, yup) => {
            if (startDate && startDate.toString() !== 'Invalid Date') {
                return yup.min(startDate, 'Tanggal akhir tidak valid');
            }
            return yup;
        })
        .nullable()
        .typeError('Format tanggal tidak valid')
        .required('Tanggal Selesai tidak boleh kosong')
});

export { initialValues, validationSchema, StyledButton, StyledCloseButton, AvatarStyled };
