/* eslint-disable prettier/prettier */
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
  name: '',
  email: '',
  phoneNumber: '',
  role: '',
  bank_name: '',
  bank_account: '',
  legal_number: ''
};

const validationSchema = Yup.object().shape({
  name: Yup.string().required('Nama tidak boleh kosong'),
  email: Yup.string().required('Email tidak boleh kosong'),
  phoneNumber: Yup.string().required('Nomor telepon tidak boleh kosong'),
  role: Yup.string().required('Role tidak boleh kosong')
});

export { initialValues, validationSchema, StyledButton, StyledCloseButton, AvatarStyled };
